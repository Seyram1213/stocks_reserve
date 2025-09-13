import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupLocalAuth, requireAuth } from "./localAuth";
import { setupAuth } from "./replitAuth";
import { requireAdmin } from "./adminAuth";
import { sendWelcomeEmail, sendPasswordResetEmail, sendVerificationEmail, generateVerificationToken } from "./emailService";
import crypto from "crypto";
import { insertWalletSchema, insertInvestmentSchema, insertTransactionSchema, insertReferralCodeSchema } from "@shared/schema";
import { z } from "zod";

// Helper function to get proper base URL
function getBaseUrl(): string {
  return process.env.BASE_URL || 
         (process.env.REPLIT_DEV_DOMAIN ? `https://${process.env.REPLIT_DEV_DOMAIN}` : 'http://localhost:5000');
}

// External API for cryptocurrency prices
const COINGECKO_API = "https://api.coingecko.com/api/v3";

async function fetchCryptoData() {
  try {
    const response = await fetch(
      `${COINGECKO_API}/simple/price?ids=bitcoin,ethereum,tether,ripple,shiba-inu,cardano,solana,dogecoin,matic-network,chainlink,litecoin,bitcoin-cash,stellar,avalanche-2,uniswap&vs_currencies=usd&include_24hr_change=true`
    );
    if (!response.ok) throw new Error('Failed to fetch crypto data');
    const data = await response.json();
    
    return {
      bitcoin: {
        symbol: 'BTCUSD',
        name: 'Bitcoin',
        price: data.bitcoin?.usd || 0,
        change: data.bitcoin?.usd_24h_change || 0,
      },
      ethereum: {
        symbol: 'ETHUSD',
        name: 'Ethereum', 
        price: data.ethereum?.usd || 0,
        change: data.ethereum?.usd_24h_change || 0,
      },
      tether: {
        symbol: 'USDTUSD',
        name: 'Tether',
        price: data.tether?.usd || 0,
        change: data.tether?.usd_24h_change || 0,
      },
      ripple: {
        symbol: 'XRPUSD',
        name: 'Ripple',
        price: data.ripple?.usd || 0,
        change: data.ripple?.usd_24h_change || 0,
      },
      'shiba-inu': {
        symbol: 'SHIBUSD',
        name: 'Shiba Inu',
        price: data['shiba-inu']?.usd || 0,
        change: data['shiba-inu']?.usd_24h_change || 0,
      },
      cardano: {
        symbol: 'ADAUSD',
        name: 'Cardano',
        price: data.cardano?.usd || 0,
        change: data.cardano?.usd_24h_change || 0,
      },
      solana: {
        symbol: 'SOLUSD',
        name: 'Solana',
        price: data.solana?.usd || 0,
        change: data.solana?.usd_24h_change || 0,
      },
      dogecoin: {
        symbol: 'DOGEUSD',
        name: 'Dogecoin',
        price: data.dogecoin?.usd || 0,
        change: data.dogecoin?.usd_24h_change || 0,
      },
      'matic-network': {
        symbol: 'MATICUSD',
        name: 'Polygon',
        price: data['matic-network']?.usd || 0,
        change: data['matic-network']?.usd_24h_change || 0,
      },
      chainlink: {
        symbol: 'LINKUSD',
        name: 'Chainlink',
        price: data.chainlink?.usd || 0,
        change: data.chainlink?.usd_24h_change || 0,
      },
      litecoin: {
        symbol: 'LTCUSD',
        name: 'Litecoin',
        price: data.litecoin?.usd || 0,
        change: data.litecoin?.usd_24h_change || 0,
      },
      'bitcoin-cash': {
        symbol: 'BCHUSD',
        name: 'Bitcoin Cash',
        price: data['bitcoin-cash']?.usd || 0,
        change: data['bitcoin-cash']?.usd_24h_change || 0,
      },
      stellar: {
        symbol: 'XLMUSD',
        name: 'Stellar',
        price: data.stellar?.usd || 0,
        change: data.stellar?.usd_24h_change || 0,
      },
      'avalanche-2': {
        symbol: 'AVAXUSD',
        name: 'Avalanche',
        price: data['avalanche-2']?.usd || 0,
        change: data['avalanche-2']?.usd_24h_change || 0,
      },
      uniswap: {
        symbol: 'UNIUSD',
        name: 'Uniswap',
        price: data.uniswap?.usd || 0,
        change: data.uniswap?.usd_24h_change || 0,
      },
    };
  } catch (error) {
    console.error('Error fetching crypto data:', error);
    return null;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup local authentication
  setupLocalAuth(app);
  
  // Setup Replit authentication (conditionally)
  try {
    await setupAuth(app);
  } catch (error) {
    console.error("Failed to setup Replit Auth:", error);
    console.warn("Continuing with local auth only...");
  }

  // Cryptocurrency market data
  app.get('/api/market/crypto', async (req, res) => {
    try {
      const cryptoData = await fetchCryptoData();
      if (!cryptoData) {
        return res.status(503).json({ message: "Market data temporarily unavailable" });
      }
      res.json(cryptoData);
    } catch (error) {
      console.error("Error fetching market data:", error);
      res.status(500).json({ message: "Failed to fetch market data" });
    }
  });

  // Wallet routes
  app.get('/api/wallet', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      let wallet = await storage.getUserWallet(userId);
      
      // Create wallet if it doesn't exist
      if (!wallet) {
        wallet = await storage.createWallet({
          userId,
          balance: '1000.00', // Starting balance
          currency: 'USD',
        });
      }
      
      res.json(wallet);
    } catch (error) {
      console.error("Error fetching wallet:", error);
      res.status(500).json({ message: "Failed to fetch wallet" });
    }
  });

  app.patch('/api/wallet/balance', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const userRole = req.user.role;
      const { amount } = req.body;
      
      // Only allow admin users to deposit funds, but all users can withdraw
      const isDeposit = parseFloat(amount) > 0;
      if (isDeposit && userRole !== 'admin') {
        return res.status(403).json({ 
          message: "Access denied. Only administrators can deposit funds." 
        });
      }
      
      if (!amount || isNaN(parseFloat(amount))) {
        return res.status(400).json({ message: "Invalid amount" });
      }
      
      const wallet = await storage.getUserWallet(userId);
      if (!wallet) {
        return res.status(404).json({ message: "Wallet not found" });
      }
      
      // For withdrawals, only allow profit withdrawals (not initial investment)
      if (!isDeposit && userRole !== 'admin') {
        const withdrawalAmount = Math.abs(parseFloat(amount));
        
        // Calculate total profits available for withdrawal
        const investments = await storage.getUserInvestments(userId);
        const totalInvestmentCost = investments.reduce((sum, inv) => {
          return sum + (parseFloat(inv.quantity) * parseFloat(inv.purchasePrice));
        }, 0);
        
        const totalCurrentValue = investments.reduce((sum, inv) => {
          return sum + parseFloat(inv.totalValue || '0');
        }, 0);
        
        const totalProfit = Math.max(0, totalCurrentValue - totalInvestmentCost);
        
        if (withdrawalAmount > totalProfit) {
          return res.status(400).json({ 
            message: `You can only withdraw profits ($${totalProfit.toFixed(2)} available). Initial investments cannot be withdrawn.` 
          });
        }
      }
      
      const newBalance = (parseFloat(wallet.balance) + parseFloat(amount)).toString();
      const updatedWallet = await storage.updateWalletBalance(wallet.id, newBalance);
      
      // Create transaction record
      await storage.createTransaction({
        userId,
        walletId: wallet.id,
        type: parseFloat(amount) > 0 ? 'deposit' : 'withdrawal',
        amount: Math.abs(parseFloat(amount)).toString(),
        currency: 'USD',
        status: 'completed',
        description: `Wallet ${parseFloat(amount) > 0 ? 'deposit' : 'withdrawal'}`,
      });
      
      res.json(updatedWallet);
    } catch (error) {
      console.error("Error updating wallet balance:", error);
      res.status(500).json({ message: "Failed to update wallet balance" });
    }
  });

  // Investment routes
  app.get('/api/investments', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const investments = await storage.getUserInvestments(userId);
      res.json(investments);
    } catch (error) {
      console.error("Error fetching investments:", error);
      res.status(500).json({ message: "Failed to fetch investments" });
    }
  });

  app.post('/api/investments', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const investmentData = insertInvestmentSchema.parse(req.body);
      
      const wallet = await storage.getUserWallet(userId);
      if (!wallet) {
        return res.status(404).json({ message: "Wallet not found" });
      }
      
      const totalCost = parseFloat(investmentData.quantity) * parseFloat(investmentData.purchasePrice);
      
      // Enforce minimum investment of $1000
      if (totalCost < 1000) {
        return res.status(400).json({ message: "Minimum investment amount is $1,000" });
      }
      
      if (parseFloat(wallet.balance) < totalCost) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      
      // Create investment
      const investment = await storage.createInvestment({
        userId,
        walletId: wallet.id,
        assetType: investmentData.assetType,
        assetSymbol: investmentData.assetSymbol,
        assetName: investmentData.assetName,
        quantity: investmentData.quantity,
        purchasePrice: investmentData.purchasePrice,
        currentPrice: investmentData.purchasePrice,
        totalValue: totalCost.toString(),
        profitLoss: '0',
        profitLossPercentage: '0',
        isActive: investmentData.isActive ?? true,
      });
      
      // Update wallet balance
      const newBalance = (parseFloat(wallet.balance) - totalCost).toString();
      await storage.updateWalletBalance(wallet.id, newBalance);
      
      // Create transaction record
      await storage.createTransaction({
        userId,
        walletId: wallet.id,
        investmentId: investment.id,
        type: 'buy',
        amount: totalCost.toString(),
        currency: 'USD',
        status: 'completed',
        description: `Bought ${investmentData.quantity} ${investmentData.assetSymbol}`,
      });
      
      res.json(investment);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid investment data", errors: error.errors });
      }
      console.error("Error creating investment:", error);
      res.status(500).json({ message: "Failed to create investment" });
    }
  });

  // Get available profits for withdrawal
  app.get('/api/wallet/profits', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      
      // Get user investments
      const investments = await storage.getUserInvestments(userId);
      
      // Calculate total investment cost (initial investment)
      const totalInvestmentCost = investments.reduce((sum, inv) => {
        return sum + (parseFloat(inv.quantity) * parseFloat(inv.purchasePrice));
      }, 0);
      
      // Calculate total current value
      const totalCurrentValue = investments.reduce((sum, inv) => {
        return sum + parseFloat(inv.totalValue || '0');
      }, 0);
      
      // Calculate total profit (current value - initial investment)
      const totalProfit = Math.max(0, totalCurrentValue - totalInvestmentCost);
      
      res.json({
        totalInvestmentCost,
        totalCurrentValue,
        totalProfit,
        withdrawableAmount: totalProfit
      });
    } catch (error) {
      console.error("Error calculating profits:", error);
      res.status(500).json({ message: "Failed to calculate profits" });
    }
  });

  // Transaction routes
  app.get('/api/transactions', requireAuth, async (req: any, res) => {
    try {
      const userId = req.user.id;
      const limit = parseInt(req.query.limit as string) || 50;
      const transactions = await storage.getUserTransactions(userId, limit);
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  // Admin routes
  app.get('/api/admin/users', requireAdmin, async (req: any, res) => {
    try {
      const users = await storage.getAllUsers();
      res.json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ message: "Failed to fetch users" });
    }
  });

  app.get('/api/admin/wallets', requireAdmin, async (req: any, res) => {
    try {
      const wallets = await storage.getAllWallets();
      res.json(wallets);
    } catch (error) {
      console.error("Error fetching wallets:", error);
      res.status(500).json({ message: "Failed to fetch wallets" });
    }
  });

  app.get('/api/admin/investments', requireAdmin, async (req: any, res) => {
    try {
      const investments = await storage.getAllInvestments();
      res.json(investments);
    } catch (error) {
      console.error("Error fetching investments:", error);
      res.status(500).json({ message: "Failed to fetch investments" });
    }
  });

  app.get('/api/admin/transactions', requireAdmin, async (req: any, res) => {
    try {
      const transactions = await storage.getAllTransactions();
      res.json(transactions);
    } catch (error) {
      console.error("Error fetching transactions:", error);
      res.status(500).json({ message: "Failed to fetch transactions" });
    }
  });

  app.patch('/api/admin/users/:id/role', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const { role } = req.body;
      
      if (!['admin', 'user'].includes(role)) {
        return res.status(400).json({ message: "Invalid role" });
      }

      const updatedUser = await storage.updateUserRole(id, role);
      res.json(updatedUser);
    } catch (error) {
      console.error("Error updating user role:", error);
      res.status(500).json({ message: "Failed to update user role" });
    }
  });

  app.delete('/api/admin/users/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteUser(id);
      res.json({ message: "User deleted successfully" });
    } catch (error) {
      console.error("Error deleting user:", error);
      res.status(500).json({ message: "Failed to delete user" });
    }
  });

  // Admin wallet management
  app.patch('/api/admin/wallets/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedWallet = await storage.updateWallet(id, updates);
      res.json(updatedWallet);
    } catch (error) {
      console.error("Error updating wallet:", error);
      res.status(500).json({ message: "Failed to update wallet" });
    }
  });

  app.delete('/api/admin/wallets/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteWallet(id);
      res.json({ message: "Wallet deleted successfully" });
    } catch (error) {
      console.error("Error deleting wallet:", error);
      res.status(500).json({ message: "Failed to delete wallet" });
    }
  });

  // Admin transaction management
  app.patch('/api/admin/transactions/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedTransaction = await storage.updateTransaction(id, updates);
      res.json(updatedTransaction);
    } catch (error) {
      console.error("Error updating transaction:", error);
      res.status(500).json({ message: "Failed to update transaction" });
    }
  });

  app.delete('/api/admin/transactions/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteTransaction(id);
      res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
      console.error("Error deleting transaction:", error);
      res.status(500).json({ message: "Failed to delete transaction" });
    }
  });

  // Admin investment management
  app.patch('/api/admin/investments/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedInvestment = await storage.updateInvestmentAdmin(id, updates);
      res.json(updatedInvestment);
    } catch (error) {
      console.error("Error updating investment:", error);
      res.status(500).json({ message: "Failed to update investment" });
    }
  });

  app.delete('/api/admin/investments/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      await storage.deleteInvestment(id);
      res.json({ message: "Investment deleted successfully" });
    } catch (error) {
      console.error("Error deleting investment:", error);
      res.status(500).json({ message: "Failed to delete investment" });
    }
  });

  // Admin referral code management
  app.get('/api/admin/referral-codes', requireAdmin, async (req: any, res) => {
    try {
      const referralCodes = await storage.getAllReferralCodes();
      res.json(referralCodes);
    } catch (error) {
      console.error("Error fetching referral codes:", error);
      res.status(500).json({ message: "Failed to fetch referral codes" });
    }
  });

  app.post('/api/admin/referral-codes', requireAdmin, async (req: any, res) => {
    try {
      // Set createdBy and generate code before validation
      const requestData = { ...req.body };
      requestData.createdBy = req.user.id;
      
      // Generate a unique code if not provided
      if (!requestData.code) {
        requestData.code = crypto.randomBytes(16).toString('hex').toUpperCase();
      }
      
      const referralCodeData = insertReferralCodeSchema.parse(requestData);
      const newCode = await storage.createReferralCode(referralCodeData);
      res.json(newCode);
    } catch (error) {
      console.error("Error creating referral code:", error);
      res.status(500).json({ message: "Failed to create referral code" });
    }
  });

  app.get('/api/admin/referrals', requireAdmin, async (req: any, res) => {
    try {
      const referrals = await storage.getAllReferrals();
      res.json(referrals);
    } catch (error) {
      console.error("Error fetching referrals:", error);
      res.status(500).json({ message: "Failed to fetch referrals" });
    }
  });

  app.patch('/api/admin/referral-codes/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const updates = req.body;
      const updatedCode = await storage.updateReferralCode(id, updates);
      res.json(updatedCode);
    } catch (error) {
      console.error("Error updating referral code:", error);
      res.status(500).json({ message: "Failed to update referral code" });
    }
  });

  app.delete('/api/admin/referral-codes/:id', requireAdmin, async (req: any, res) => {
    try {
      const { id } = req.params;
      const deactivatedCode = await storage.deactivateReferralCode(id);
      res.json({ 
        message: "Referral code deactivated successfully",
        code: deactivatedCode
      });
    } catch (error) {
      console.error("Error deactivating referral code:", error);
      res.status(500).json({ message: "Failed to deactivate referral code" });
    }
  });

  // Email verification endpoint
  app.get('/api/verify-email', async (req, res) => {
    try {
      const { token } = req.query;
      
      if (!token || typeof token !== 'string') {
        return res.status(400).send(`
          <html>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
              <h1 style="color: #ef4444;">Invalid Verification Link</h1>
              <p>The verification link is invalid or malformed.</p>
              <a href="${getBaseUrl()}" style="color: #1e40af;">Return to Stocks Reserve</a>
            </body>
          </html>
        `);
      }

      const user = await storage.verifyUserEmail(token);
      
      if (!user) {
        return res.status(400).send(`
          <html>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
              <h1 style="color: #ef4444;">Verification Failed</h1>
              <p>The verification link has expired or is invalid.</p>
              <a href="${getBaseUrl()}/auth" style="color: #1e40af;">Go to Login</a>
            </body>
          </html>
        `);
      }

      // Send welcome email
      if (user.email) {
        await sendWelcomeEmail(user.email, user.username);
      }

      // Auto-login the user after successful verification
      req.login(user, (loginErr) => {
        if (loginErr) {
          console.error('Auto-login after verification failed:', loginErr);
          // Fallback to manual login page
          return res.send(`
            <html>
              <head>
                <script>
                  // Set flag to prevent login error popup
                  sessionStorage.setItem('emailVerified', 'true');
                </script>
              </head>
              <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
                <h1 style="color: #10b981;">✅ Email Verified Successfully!</h1>
                <p>Welcome to Stocks Reserve, ${user.username}! Your account is now fully activated.</p>
                <a href="${getBaseUrl()}/auth" 
                   style="background: #1e40af; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; margin-top: 20px;">
                  Login to Your Account
                </a>
              </body>
            </html>
          `);
        }

        // Successful auto-login - redirect to dashboard
        res.send(`
          <html>
            <head>
              <meta http-equiv="refresh" content="3;url=${getBaseUrl()}/dashboard">
              <script>
                // Set flag to prevent login error popup
                sessionStorage.setItem('emailVerified', 'true');
              </script>
            </head>
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
              <h1 style="color: #10b981;">✅ Email Verified Successfully!</h1>
              <p>Welcome to Stocks Reserve, ${user.username}! Your account is now fully activated and you are logged in.</p>
              <div style="margin: 30px 0;">
                <div class="spinner" style="border: 4px solid #f3f3f3; border-top: 4px solid #1e40af; border-radius: 50%; width: 40px; height: 40px; animation: spin 1s linear infinite; margin: 0 auto;"></div>
                <p style="margin-top: 15px; color: #6b7280;">Redirecting you to your dashboard...</p>
              </div>
              <a href="${getBaseUrl()}/dashboard" 
                 style="background: #1e40af; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block;">
                Continue to Dashboard
              </a>
              <style>
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              </style>
            </body>
          </html>
        `);
      });
    } catch (error) {
      console.error("Email verification error:", error);
      res.status(500).send(`
        <html>
          <body style="font-family: Arial, sans-serif; text-align: center; padding: 50px;">
            <h1 style="color: #ef4444;">Verification Error</h1>
            <p>An error occurred during email verification. Please try again later.</p>
            <a href="${getBaseUrl()}" style="color: #1e40af;">Return to Stocks Reserve</a>
          </body>
        </html>
      `);
    }
  });

  // Resend verification email endpoint
  app.post('/api/resend-verification', async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      if (user.isEmailVerified) {
        return res.status(400).json({ message: "Email is already verified" });
      }

      // Generate new verification token
      const verificationToken = generateVerificationToken();
      const tokenExpires = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

      // Update user with new verification token
      await storage.updateUserVerificationToken(user.id, verificationToken, tokenExpires);

      // Send verification email
      const emailSent = await sendVerificationEmail(email, user.username, verificationToken);
      
      if (!emailSent) {
        return res.status(500).json({ message: "Failed to send verification email" });
      }

      res.status(200).json({ 
        message: "Verification email sent successfully. Please check your email." 
      });
    } catch (error) {
      console.error("Resend verification error:", error);
      res.status(500).json({ message: "Failed to resend verification email" });
    }
  });

  // Reset email verification status (admin only)
  app.post('/api/reset-verification/:userId', requireAuth, requireAdmin, async (req, res) => {
    try {
      const { userId } = req.params;
      
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const resetUser = await storage.resetEmailVerification(userId);
      
      res.status(200).json({ 
        message: "Email verification reset successfully",
        user: {
          id: resetUser.id,
          username: resetUser.username,
          email: resetUser.email,
          isEmailVerified: resetUser.isEmailVerified
        }
      });
    } catch (error) {
      console.error("Reset verification error:", error);
      res.status(500).json({ message: "Failed to reset email verification" });
    }
  });

  // Request password reset
  app.post('/api/forgot-password', async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: "Email is required" });
      }

      const user = await storage.getUserByEmail(email);
      
      if (!user) {
        // Don't reveal if email exists for security
        return res.status(200).json({ 
          message: "If an account with that email exists, a password reset link has been sent." 
        });
      }

      // Generate password reset token (1 hour expiry for security)
      const resetToken = crypto.randomBytes(32).toString('hex');
      const tokenExpires = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

      // Update user with reset token
      await storage.updateUserPasswordResetToken(user.id, resetToken, tokenExpires);

      // Send password reset email
      const emailSent = await sendPasswordResetEmail(email, user.username, resetToken);
      
      if (!emailSent) {
        console.error("Failed to send password reset email to:", email);
      }

      res.status(200).json({ 
        message: "If an account with that email exists, a password reset link has been sent." 
      });
    } catch (error) {
      console.error("Forgot password error:", error);
      res.status(500).json({ message: "Failed to process password reset request" });
    }
  });

  // Reset password with token
  app.post('/api/reset-password', async (req, res) => {
    try {
      const { token, newPassword } = req.body;
      
      if (!token || !newPassword) {
        return res.status(400).json({ message: "Token and new password are required" });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ message: "Password must be at least 6 characters long" });
      }

      const user = await storage.getUserByPasswordResetToken(token);
      
      if (!user) {
        return res.status(400).json({ message: "Invalid or expired reset token" });
      }

      // Hash the new password
      const { hashPassword } = await import('./localAuth');
      const hashedPassword = await hashPassword(newPassword);

      // Update user password and clear reset token
      await storage.updateUserPassword(user.id, hashedPassword);

      res.status(200).json({ 
        message: "Password reset successfully. You can now log in with your new password." 
      });
    } catch (error) {
      console.error("Reset password error:", error);
      res.status(500).json({ message: "Failed to reset password" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
