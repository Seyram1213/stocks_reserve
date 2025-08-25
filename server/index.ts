import express, { type Request, Response, NextFunction } from "express";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  // Validate critical environment variables
  const requiredEnvVars = ['DATABASE_URL', 'SESSION_SECRET'];
  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Missing required environment variables:', missingVars);
    console.error('');
    console.error('For deployment, make sure these are set in your secrets:');
    missingVars.forEach(varName => {
      if (varName === 'DATABASE_URL') {
        console.error(`  ${varName}: Your PostgreSQL database connection string`);
      } else if (varName === 'SESSION_SECRET') {
        console.error(`  ${varName}: A secure random string for session encryption`);
      }
    });
    console.error('');
    console.error('Please configure these environment variables and redeploy.');
    process.exit(1);
  }

  // Validate optional but recommended environment variables for deployment
  const optionalVars = ['REPLIT_DOMAINS', 'REPL_ID'];
  const missingOptional = optionalVars.filter(varName => !process.env[varName]);
  
  if (missingOptional.length > 0) {
    console.warn('⚠️  Optional environment variables not set:', missingOptional);
    console.warn('   Replit Auth will be disabled. The app will use local authentication only.');
    if (process.env.NODE_ENV === 'production') {
      console.warn('   For full authentication features in production, configure:');
      console.warn('   - REPLIT_DOMAINS: Your deployment domain(s)');
      console.warn('   - REPL_ID: Your Replit project ID');
    }
  } else {
    console.log('✅ All environment variables configured');
  }

  try {
    const server = await registerRoutes(app);

    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";

      res.status(status).json({ message });
      throw err;
    });

    // importantly only setup vite in development and after
    // setting up all the other routes so the catch-all route
    // doesn't interfere with the other routes
    if (app.get("env") === "development") {
      await setupVite(app, server);
    } else {
      serveStatic(app);
    }

    // ALWAYS serve the app on the port specified in the environment variable PORT
    // Other ports are firewalled. Default to 5000 if not specified.
    // this serves both the API and the client.
    // It is the only port that is not firewalled.
    const port = parseInt(process.env.PORT || '5000', 10);
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      log(`serving on port ${port}`);
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    console.error('');
    console.error('Common deployment issues:');
    console.error('  1. Database connection failed - check DATABASE_URL is correct');
    console.error('  2. Missing environment variables - ensure all secrets are configured');
    console.error('  3. Database tables not created - run database migration first');
    console.error('');
    console.error('For deployment help, check your environment configuration.');
    process.exit(1);
  }
})();
