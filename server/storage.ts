import {
  users,
  wallets,
  investments,
  transactions,
  type User,
  type UpsertUser,
  type Wallet,
  type InsertWallet,
  type Investment,
  type InsertInvestment,
  type Transaction,
  type InsertTransaction,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations - supporting both Replit Auth and local auth
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Wallet operations
  getUserWallet(userId: string): Promise<Wallet | undefined>;
  createWallet(wallet: InsertWallet): Promise<Wallet>;
  updateWalletBalance(walletId: string, balance: string): Promise<Wallet>;
  
  // Investment operations
  getUserInvestments(userId: string): Promise<Investment[]>;
  createInvestment(investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Investment>;
  updateInvestment(id: string, updates: Partial<Investment>): Promise<Investment>;
  
  // Transaction operations
  getUserTransactions(userId: string, limit?: number): Promise<Transaction[]>;
  createTransaction(transaction: InsertTransaction): Promise<Transaction>;

  // Email verification operations
  updateUserVerificationToken(userId: string, token: string, expires: Date): Promise<User>;
  verifyUserEmail(token: string): Promise<User | null>;
  resetEmailVerification(userId: string): Promise<User>;

  // Password reset operations
  updateUserPasswordResetToken(userId: string, token: string, expires: Date): Promise<User>;
  getUserByPasswordResetToken(token: string): Promise<User | null>;
  updateUserPassword(userId: string, hashedPassword: string): Promise<User>;

  // Admin operations
  getAllUsers(): Promise<User[]>;
  getAllWallets(): Promise<Wallet[]>;
  getAllInvestments(): Promise<Investment[]>;
  getAllTransactions(): Promise<Transaction[]>;
  updateUserRole(userId: string, role: string): Promise<User>;
  deleteUser(userId: string): Promise<void>;
  
  // Admin CRUD operations
  updateWallet(id: string, updates: Partial<Omit<Wallet, 'id' | 'createdAt'>>): Promise<Wallet>;
  deleteWallet(id: string): Promise<void>;
  updateTransaction(id: string, updates: Partial<Omit<Transaction, 'id' | 'createdAt'>>): Promise<Transaction>;
  deleteTransaction(id: string): Promise<void>;
  updateInvestmentAdmin(id: string, updates: Partial<Omit<Investment, 'id' | 'createdAt'>>): Promise<Investment>;
  deleteInvestment(id: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  // (IMPORTANT) these user operations are mandatory for Replit Auth.

  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Promise<User> {
    const [user] = await db.insert(users).values(userData).returning();
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Wallet operations
  async getUserWallet(userId: string): Promise<Wallet | undefined> {
    const [wallet] = await db.select().from(wallets).where(eq(wallets.userId, userId));
    return wallet;
  }

  async createWallet(wallet: InsertWallet): Promise<Wallet> {
    const [newWallet] = await db.insert(wallets).values(wallet).returning();
    return newWallet;
  }

  async updateWalletBalance(walletId: string, balance: string): Promise<Wallet> {
    const [updatedWallet] = await db
      .update(wallets)
      .set({ balance, updatedAt: new Date() })
      .where(eq(wallets.id, walletId))
      .returning();
    return updatedWallet;
  }

  // Investment operations
  async getUserInvestments(userId: string): Promise<Investment[]> {
    return await db
      .select()
      .from(investments)
      .where(and(eq(investments.userId, userId), eq(investments.isActive, true)))
      .orderBy(desc(investments.createdAt));
  }

  async createInvestment(investment: Omit<Investment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Investment> {
    const [newInvestment] = await db.insert(investments).values(investment).returning();
    return newInvestment;
  }

  async updateInvestment(id: string, updates: Partial<Investment>): Promise<Investment> {
    const [updatedInvestment] = await db
      .update(investments)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(investments.id, id))
      .returning();
    return updatedInvestment;
  }

  // Transaction operations
  async getUserTransactions(userId: string, limit: number = 50): Promise<Transaction[]> {
    return await db
      .select()
      .from(transactions)
      .where(eq(transactions.userId, userId))
      .orderBy(desc(transactions.createdAt))
      .limit(limit);
  }

  async createTransaction(transaction: InsertTransaction): Promise<Transaction> {
    const [newTransaction] = await db.insert(transactions).values(transaction).returning();
    return newTransaction;
  }

  // Admin operations
  async getAllUsers(): Promise<User[]> {
    return await db.select().from(users).orderBy(desc(users.createdAt));
  }

  async getAllWallets(): Promise<Wallet[]> {
    return await db.select().from(wallets).orderBy(desc(wallets.createdAt));
  }

  async getAllInvestments(): Promise<Investment[]> {
    return await db.select().from(investments).orderBy(desc(investments.createdAt));
  }

  async getAllTransactions(): Promise<Transaction[]> {
    return await db.select().from(transactions).orderBy(desc(transactions.createdAt));
  }

  async updateUserRole(userId: string, role: string): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ role, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }

  async deleteUser(userId: string): Promise<void> {
    await db.delete(users).where(eq(users.id, userId));
  }

  // Email verification operations
  async updateUserVerificationToken(userId: string, token: string, expires: Date): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ 
        emailVerificationToken: token,
        emailVerificationExpires: expires,
        updatedAt: new Date() 
      })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }

  async verifyUserEmail(token: string): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.emailVerificationToken, token));
    
    if (!user || !user.emailVerificationExpires) {
      return null;
    }

    // Check if token is expired
    if (new Date() > user.emailVerificationExpires) {
      return null;
    }

    // Mark email as verified and clear verification token
    const [verifiedUser] = await db
      .update(users)
      .set({
        isEmailVerified: true,
        emailVerificationToken: null,
        emailVerificationExpires: null,
        updatedAt: new Date()
      })
      .where(eq(users.id, user.id))
      .returning();

    return verifiedUser;
  }

  async resetEmailVerification(userId: string): Promise<User> {
    const [resetUser] = await db
      .update(users)
      .set({
        isEmailVerified: false,
        emailVerificationToken: null,
        emailVerificationExpires: null,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId))
      .returning();
    return resetUser;
  }

  // Password reset operations
  async updateUserPasswordResetToken(userId: string, token: string, expires: Date): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({ 
        passwordResetToken: token,
        passwordResetExpires: expires,
        updatedAt: new Date() 
      })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }

  async getUserByPasswordResetToken(token: string): Promise<User | null> {
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.passwordResetToken, token));
    
    if (!user || !user.passwordResetExpires) {
      return null;
    }

    // Check if token is expired
    if (new Date() > user.passwordResetExpires) {
      return null;
    }

    return user;
  }

  async updateUserPassword(userId: string, hashedPassword: string): Promise<User> {
    const [updatedUser] = await db
      .update(users)
      .set({
        password: hashedPassword,
        passwordResetToken: null,
        passwordResetExpires: null,
        updatedAt: new Date()
      })
      .where(eq(users.id, userId))
      .returning();
    return updatedUser;
  }

  // Admin CRUD operations
  async updateWallet(id: string, updates: Partial<Omit<Wallet, 'id' | 'createdAt'>>): Promise<Wallet> {
    // Filter out timestamp fields and any undefined values
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([key, value]) => 
        key !== 'createdAt' && 
        key !== 'updatedAt' && 
        value !== undefined
      )
    );
    
    const [updatedWallet] = await db
      .update(wallets)
      .set({ ...cleanUpdates, updatedAt: new Date() })
      .where(eq(wallets.id, id))
      .returning();
    return updatedWallet;
  }

  async deleteWallet(id: string): Promise<void> {
    await db.delete(wallets).where(eq(wallets.id, id));
  }

  async updateTransaction(id: string, updates: Partial<Omit<Transaction, 'id' | 'createdAt'>>): Promise<Transaction> {
    // Filter out timestamp fields and any undefined values
    // Note: transactions table doesn't have updatedAt field
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([key, value]) => 
        key !== 'createdAt' && 
        key !== 'updatedAt' && 
        value !== undefined
      )
    );
    
    const [updatedTransaction] = await db
      .update(transactions)
      .set(cleanUpdates)
      .where(eq(transactions.id, id))
      .returning();
    return updatedTransaction;
  }

  async deleteTransaction(id: string): Promise<void> {
    await db.delete(transactions).where(eq(transactions.id, id));
  }

  async updateInvestmentAdmin(id: string, updates: Partial<Omit<Investment, 'id' | 'createdAt'>>): Promise<Investment> {
    // Filter out timestamp fields and any undefined values
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([key, value]) => 
        key !== 'createdAt' && 
        key !== 'updatedAt' && 
        value !== undefined
      )
    );
    
    const [updatedInvestment] = await db
      .update(investments)
      .set({ ...cleanUpdates, updatedAt: new Date() })
      .where(eq(investments.id, id))
      .returning();
    return updatedInvestment;
  }

  async deleteInvestment(id: string): Promise<void> {
    await db.delete(investments).where(eq(investments.id, id));
  }
}

export const storage = new DatabaseStorage();
