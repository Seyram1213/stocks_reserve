import type { Request, Response, NextFunction } from "express";

// Middleware to check if user is authenticated and has admin role
export function requireAdmin(req: any, res: Response, next: NextFunction) {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ message: "Authentication required" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }

  next();
}

// Check if user has admin role
export function isAdmin(user: any): boolean {
  return user && user.role === "admin";
}