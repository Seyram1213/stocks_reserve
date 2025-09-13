import {
  users,
  wallets,
  investments,
  transactions,
  referralCodes,
  referrals,
  type User,
  type UpsertUser,
  type Wallet,
  type InsertWallet,
  type Investment,
  type InsertInvestment,
  type Transaction,
  type InsertTransaction,
  type ReferralCode,
  type InsertReferralCode,
  type Referral,
  type InsertReferral,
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
  createUserWithReferral(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>, referralCodeId: string, inviterUserId?: string): Promise<User>;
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

  // Referral operations
  createReferralCode(code: InsertReferralCode): Promise<ReferralCode>;
  getReferralCodeByCode(code: string): Promise<ReferralCode | undefined>;
  getReferralCodeById(id: string): Promise<ReferralCode | undefined>;
  getAllReferralCodes(userId?: string): Promise<ReferralCode[]>;
  updateReferralCode(id: string, updates: Partial<Omit<ReferralCode, 'id' | 'createdAt'>>): Promise<ReferralCode>;
  deactivateReferralCode(id: string): Promise<ReferralCode>;
  useReferralCode(codeId: string, referredUserId: string, inviterUserId?: string): Promise<Referral>;
  getAllReferrals(userId?: string): Promise<Referral[]>;
  getReferralsByCode(code: string): Promise<Referral[]>;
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

  async createUserWithReferral(
    userData: Omit<User, 'id' | 'createdAt' | 'updatedAt'>,
    referralCodeId: string,
    inviterUserId?: string
  ): Promise<User> {
    return await db.transaction(async (tx) => {
      // Lock the referral code row for update and re-check constraints
      const [referralCode] = await tx
        .select()
        .from(referralCodes)
        .where(and(eq(referralCodes.id, referralCodeId), eq(referralCodes.isActive, true)))
        .for('update');

      if (!referralCode) {
        throw new Error('Referral code not found or is inactive');
      }

      // Re-check expiry and usage limits within transaction
      if (referralCode.expiresAt && new Date() > referralCode.expiresAt) {
        throw new Error('Referral code has expired');
      }

      if (referralCode.maxUses && referralCode.usedCount >= referralCode.maxUses) {
        throw new Error('Referral code has reached its usage limit');
      }

      // Create the user
      const [user] = await tx.insert(users).values(userData).returning();

      // Create wallet for new user
      await tx.insert(wallets).values({
        userId: user.id,
        balance: "0",
        currency: "USD",
      });

      // Create the referral record
      await tx.insert(referrals).values({
        codeId: referralCodeId,
        code: referralCode.code,
        inviterUserId,
        referredUserId: user.id,
        status: 'completed'
      });

      // Update the used count and deactivate if needed
      const newUsedCount = referralCode.usedCount + 1;
      await tx
        .update(referralCodes)
        .set({ 
          usedCount: newUsedCount,
          isActive: referralCode.maxUses ? newUsedCount < referralCode.maxUses : true,
          updatedAt: new Date() 
        })
        .where(eq(referralCodes.id, referralCodeId));

      return user;
    });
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

    // Check if token is expired (24 hours)
    if (new Date() > user.emailVerificationExpires) {
      return null;
    }

    // Mark email as verified and clear token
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

  // Referral operations
  async createReferralCode(codeData: InsertReferralCode): Promise<ReferralCode> {
    const [newCode] = await db.insert(referralCodes).values(codeData).returning();
    return newCode;
  }

  async getReferralCodeByCode(code: string): Promise<ReferralCode | undefined> {
    const [referralCode] = await db
      .select()
      .from(referralCodes)
      .where(and(eq(referralCodes.code, code), eq(referralCodes.isActive, true)));
    return referralCode;
  }

  async getReferralCodeById(id: string): Promise<ReferralCode | undefined> {
    const [referralCode] = await db
      .select()
      .from(referralCodes)
      .where(eq(referralCodes.id, id));
    return referralCode;
  }

  async getAllReferralCodes(userId?: string): Promise<ReferralCode[]> {
    const query = db.select().from(referralCodes).orderBy(desc(referralCodes.createdAt));
    
    if (userId) {
      return await query.where(eq(referralCodes.createdBy, userId));
    }
    
    return await query;
  }

  async updateReferralCode(id: string, updates: Partial<Omit<ReferralCode, 'id' | 'createdAt'>>): Promise<ReferralCode> {
    const cleanUpdates = Object.fromEntries(
      Object.entries(updates).filter(([key, value]) => 
        key !== 'createdAt' && 
        key !== 'id' && 
        value !== undefined
      )
    );
    
    const [updatedCode] = await db
      .update(referralCodes)
      .set({ ...cleanUpdates, updatedAt: new Date() })
      .where(eq(referralCodes.id, id))
      .returning();
    return updatedCode;
  }

  async deactivateReferralCode(id: string): Promise<ReferralCode> {
    const [deactivatedCode] = await db
      .update(referralCodes)
      .set({ isActive: false, updatedAt: new Date() })
      .where(eq(referralCodes.id, id))
      .returning();
    return deactivatedCode;
  }

  async useReferralCode(codeId: string, referredUserId: string, inviterUserId?: string): Promise<Referral> {
    return await db.transaction(async (tx) => {
      // Lock the referral code row for update and re-check constraints
      const [referralCode] = await tx
        .select()
        .from(referralCodes)
        .where(and(eq(referralCodes.id, codeId), eq(referralCodes.isActive, true)))
        .for('update');

      if (!referralCode) {
        throw new Error('Referral code not found or is inactive');
      }

      // Re-check expiry and usage limits within transaction
      if (referralCode.expiresAt && new Date() > referralCode.expiresAt) {
        throw new Error('Referral code has expired');
      }

      if (referralCode.maxUses && referralCode.usedCount >= referralCode.maxUses) {
        throw new Error('Referral code has reached its usage limit');
      }

      // Create the referral record
      const [newReferral] = await tx.insert(referrals).values({
        codeId,
        code: referralCode.code,
        inviterUserId,
        referredUserId,
        status: 'completed'
      }).returning();

      // Update the used count
      const newUsedCount = referralCode.usedCount + 1;
      await tx
        .update(referralCodes)
        .set({ 
          usedCount: newUsedCount,
          // Deactivate if reached max uses
          isActive: referralCode.maxUses ? newUsedCount < referralCode.maxUses : true,
          updatedAt: new Date() 
        })
        .where(eq(referralCodes.id, codeId));

      return newReferral;
    });
  }

  async getAllReferrals(userId?: string): Promise<Referral[]> {
    const query = db.select().from(referrals).orderBy(desc(referrals.createdAt));
    
    if (userId) {
      return await query.where(eq(referrals.inviterUserId, userId));
    }
    
    return await query;
  }

  async getReferralsByCode(code: string): Promise<Referral[]> {
    return await db
      .select()
      .from(referrals)
      .where(eq(referrals.code, code))
      .orderBy(desc(referrals.createdAt));
  }
}

export const storage = new DatabaseStorage();
