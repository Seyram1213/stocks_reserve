import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Express } from "express";
import session from "express-session";
import { scrypt, randomBytes, timingSafeEqual } from "crypto";
import { promisify } from "util";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";
import { sendWelcomeEmail, sendVerificationEmail, generateVerificationToken } from "./emailService";
import type { User } from "@shared/schema";

declare global {
  namespace Express {
    interface User extends Omit<import("@shared/schema").User, 'password'> {
      id: string;
    }
  }
}

const scryptAsync = promisify(scrypt);

export async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const buf = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${buf.toString("hex")}.${salt}`;
}

async function comparePasswords(supplied: string, stored: string): Promise<boolean> {
  const [hashed, salt] = stored.split(".");
  const hashedBuf = Buffer.from(hashed, "hex");
  const suppliedBuf = (await scryptAsync(supplied, salt, 64)) as Buffer;
  return timingSafeEqual(hashedBuf, suppliedBuf);
}

export function setupLocalAuth(app: Express) {
  // Session configuration
  const PostgresSessionStore = connectPg(session);
  const sessionStore = new PostgresSessionStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false, // Table already exists from schema
  });

  const sessionSettings: session.SessionOptions = {
    secret: process.env.SESSION_SECRET || "stocks-reserve-secret",
    resave: false,
    saveUninitialized: false,
    store: sessionStore,
    cookie: {
      httpOnly: true,
      secure: false, // Set to true in production with HTTPS
      maxAge: 7 * 24 * 60 * 60 * 1000, // 1 week
    },
  };

  app.set("trust proxy", 1);
  app.use(session(sessionSettings));
  app.use(passport.initialize());
  app.use(passport.session());

  // Local strategy for username/password authentication
  passport.use(
    new LocalStrategy(async (username, password, done) => {
      try {
        const user = await storage.getUserByUsername(username);
        if (!user || !(await comparePasswords(password, user.password))) {
          return done(null, false, { message: "Invalid username or password" });
        }
        return done(null, user);
      } catch (error) {
        return done(error);
      }
    })
  );

  passport.serializeUser((user, done) => done(null, user.id));
  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await storage.getUser(id);
      done(null, user);
    } catch (error) {
      done(error);
    }
  });

  // Register endpoint
  app.post("/api/register", async (req, res, next) => {
    try {
      const { username, email, password, firstName, lastName, referralCode } = req.body;

      // Check if username already exists
      const existingUser = await storage.getUserByUsername(username);
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }

      // Check if email already exists
      if (email) {
        const existingEmailUser = await storage.getUserByEmail(email);
        if (existingEmailUser) {
          return res.status(400).json({ message: "Email address already registered" });
        }
      }

      // Validate referral code if provided
      let referralCodeData = null;
      let referrerUserId = null;
      
      if (referralCode) {
        referralCodeData = await storage.getReferralCodeByCode(referralCode);
        if (!referralCodeData) {
          return res.status(400).json({ message: "Invalid referral code" });
        }
        
        if (!referralCodeData.isActive) {
          return res.status(400).json({ message: "Referral code is no longer active" });
        }
        
        if (referralCodeData.expiresAt && new Date() > referralCodeData.expiresAt) {
          return res.status(400).json({ message: "Referral code has expired" });
        }
        
        if (referralCodeData.maxUses && referralCodeData.usedCount >= referralCodeData.maxUses) {
          return res.status(400).json({ message: "Referral code has reached its usage limit" });
        }
        
        // Set the referrer user ID - could be the creator or assigned user
        referrerUserId = referralCodeData.assignedToUserId || referralCodeData.createdBy;
      }

      // Hash password 
      const hashedPassword = await hashPassword(password);
      
      // Create user, wallet, and referral record atomically
      let user;
      if (referralCodeData) {
        // Atomic registration with referral code
        user = await storage.createUserWithReferral({
          username,
          email,
          password: hashedPassword,
          firstName: firstName || null,
          lastName: lastName || null,
          profileImageUrl: null,
          role: "user",
          isEmailVerified: false,
          emailVerificationToken: null,
          emailVerificationExpires: null,
          passwordResetToken: null,
          passwordResetExpires: null,
          referredByUserId: referrerUserId,
          referredByCode: referralCode,
        }, referralCodeData.id, referrerUserId || undefined);
      } else {
        // Standard registration without referral
        user = await storage.createUser({
          username,
          email,
          password: hashedPassword,
          firstName: firstName || null,
          lastName: lastName || null,
          profileImageUrl: null,
          role: "user",
          isEmailVerified: false,
          emailVerificationToken: null,
          emailVerificationExpires: null,
          passwordResetToken: null,
          passwordResetExpires: null,
          referredByUserId: null,
          referredByCode: null,
        });
        
        // Create wallet for new user
        await storage.createWallet({
          userId: user.id,
          balance: "0", // Users start with $0
          currency: "USD",
        });
      }

      // Send verification email
      if (email) {
        const verificationToken = generateVerificationToken();
        const tokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

        // Update user with verification token
        await storage.updateUserVerificationToken(user.id, verificationToken, tokenExpires);

        // Send verification email
        const emailSent = await sendVerificationEmail(email, username, verificationToken, req);
        if (!emailSent) {
          console.error("Failed to send verification email to:", email);
        }

        return res.status(201).json({
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          isEmailVerified: false,
          message: "Registration successful! Please check your email to verify your account."
        });
      }

      // If no email, still require verification for security
      res.status(201).json({
        id: user.id,
        username: user.username,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        isEmailVerified: false,
        message: "Registration successful! Please contact support for account activation since no email was provided."
      });
    } catch (error) {
      console.error("Registration error:", error);
      res.status(500).json({ message: "Registration failed" });
    }
  });

  // Login endpoint
  app.post("/api/login", (req, res, next) => {
    passport.authenticate("local", (err: any, user: User, info: any) => {
      if (err) {
        console.error("Login authentication error:", err);
        return res.status(500).json({ message: "Login error" });
      }
      if (!user) {
        return res.status(401).json({ message: info?.message || "Invalid credentials" });
      }

      // Check if email is verified - required for all users
      if (!user.isEmailVerified) {
        return res.status(401).json({ 
          message: "Please verify your email address before logging in. Check your inbox for the verification link." 
        });
      }

      req.login(user, (loginErr) => {
        if (loginErr) {
          return res.status(500).json({ message: "Login failed" });
        }
        res.json({
          id: user.id,
          username: user.username,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          isEmailVerified: user.isEmailVerified,
        });
      });
    })(req, res, next);
  });

  // Logout endpoint
  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) return next(err);
      res.json({ message: "Logged out successfully" });
    });
  });

  // Current user endpoint
  app.get("/api/user", (req, res) => {
    if (!req.isAuthenticated()) {
      return res.status(401).json({ message: "Not authenticated" });
    }
    const user = req.user as User;
    
    // Check if email is verified - required for all authenticated users
    if (!user.isEmailVerified) {
      return res.status(401).json({ 
        message: "Please verify your email address before accessing your account. Check your inbox for the verification link." 
      });
    }
    
    res.json({
      id: user.id,
      username: user.username,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isEmailVerified: user.isEmailVerified,
    });
  });
}

// Authentication middleware for protected routes
export function requireAuth(req: any, res: any, next: any) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Authentication required" });
  }
  
  const user = req.user as User;
  // Check if email is verified - required for all protected routes
  if (!user.isEmailVerified) {
    return res.status(401).json({ 
      message: "Please verify your email address before accessing this feature. Check your inbox for the verification link." 
    });
  }
  
  next();
}