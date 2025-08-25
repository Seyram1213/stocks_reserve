import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";

import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import memoize from "memoizee";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

// Environment variable validation will be done conditionally in setupAuth function

let getOidcConfig: any = null;

function createOidcConfig() {
  if (!process.env.REPL_ID) {
    throw new Error("REPL_ID environment variable is required for OIDC configuration");
  }
  
  return memoize(
    async () => {
      return await client.discovery(
        new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
        process.env.REPL_ID!
      );
    },
    { maxAge: 3600 * 1000 }
  );
}

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  
  if (!process.env.DATABASE_URL || !process.env.SESSION_SECRET) {
    throw new Error("DATABASE_URL and SESSION_SECRET environment variables are required for session configuration");
  }
  
  try {
    const pgStore = connectPg(session);
    const sessionStore = new pgStore({
      conString: process.env.DATABASE_URL,
      createTableIfMissing: false,
      ttl: sessionTtl,
      tableName: "sessions",
    });
    
    return session({
      secret: process.env.SESSION_SECRET!,
      store: sessionStore,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        maxAge: sessionTtl,
      },
    });
  } catch (error) {
    console.error("Failed to setup session store:", error);
    throw new Error("Database connection failed. Please check your DATABASE_URL configuration.");
  }
}

function updateUserSession(
  user: any,
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
) {
  user.claims = tokens.claims();
  user.access_token = tokens.access_token;
  user.refresh_token = tokens.refresh_token;
  user.expires_at = user.claims?.exp;
}

async function upsertUser(
  claims: any,
) {
  await storage.upsertUser({
    id: claims["sub"],
    email: claims["email"],
    firstName: claims["first_name"],
    lastName: claims["last_name"],
    profileImageUrl: claims["profile_image_url"],
    username: claims["username"] || claims["email"] || claims["sub"],
    password: "", // OAuth users don't need passwords
  });
}

export async function setupAuth(app: Express) {
  // Validate required environment variables for Replit Auth
  if (!process.env.REPLIT_DOMAINS || !process.env.REPL_ID) {
    console.warn("Replit Auth environment variables not configured. Skipping Replit Auth setup.");
    console.warn("Missing variables:", {
      REPLIT_DOMAINS: !process.env.REPLIT_DOMAINS ? "missing" : "present",
      REPL_ID: !process.env.REPL_ID ? "missing" : "present"
    });
    return;
  }

  try {
    // Create OIDC config only when environment variables are available
    getOidcConfig = createOidcConfig();
    
    app.set("trust proxy", 1);
    app.use(getSession());
    app.use(passport.initialize());
    app.use(passport.session());

    const config = await getOidcConfig();

    const verify: VerifyFunction = async (
      tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
      verified: passport.AuthenticateCallback
    ) => {
      const claims = tokens.claims();
      if (!claims?.sub) {
        return verified(new Error("Invalid token claims"), false);
      }
      
      const user = {
        id: claims.sub as string,
        username: (claims.username || claims.email || claims.sub) as string,
        email: claims.email as string || null,
        password: "", // OAuth users don't need passwords
        firstName: claims.first_name as string || null,
        lastName: claims.last_name as string || null,
        profileImageUrl: claims.profile_image_url as string || null,
        role: "user" as string,
        isEmailVerified: true, // Replit auth implies verified email
        emailVerificationToken: null,
        emailVerificationExpires: null,
        passwordResetToken: null,
        passwordResetExpires: null,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      
      updateUserSession(user, tokens);
      await upsertUser(claims);
      verified(null, user);
    };

    for (const domain of process.env.REPLIT_DOMAINS.split(",")) {
      const strategy = new Strategy(
        {
          name: `replitauth:${domain}`,
          config,
          scope: "openid email profile offline_access",
          callbackURL: `https://${domain}/api/callback`,
        },
        verify,
      );
      passport.use(strategy);
    }

    passport.serializeUser((user: Express.User, cb) => cb(null, user));
    passport.deserializeUser((user: Express.User, cb) => cb(null, user));

    app.get("/api/replit-login", (req, res, next) => {
      passport.authenticate(`replitauth:${req.hostname}`, {
        prompt: "login consent",
        scope: ["openid", "email", "profile", "offline_access"],
      })(req, res, next);
    });

    app.get("/api/callback", (req, res, next) => {
      passport.authenticate(`replitauth:${req.hostname}`, {
        successReturnToOrRedirect: "/",
        failureRedirect: "/api/login",
      })(req, res, next);
    });

    app.get("/api/replit-logout", (req, res) => {
      req.logout(() => {
        res.redirect(
          client.buildEndSessionUrl(config, {
            client_id: process.env.REPL_ID!,
            post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
          }).href
        );
      });
    });

    console.log("Replit Auth configured successfully");
  } catch (error) {
    console.error("Failed to setup Replit Auth:", error);
    console.warn("Continuing without Replit Auth...");
  }
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  if (!req.isAuthenticated() || !user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    if (!getOidcConfig) {
      res.status(401).json({ message: "Unauthorized - Auth not configured" });
      return;
    }
    
    const config = await getOidcConfig();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    return next();
  } catch (error) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
};
