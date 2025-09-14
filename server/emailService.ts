import nodemailer from 'nodemailer';
import crypto from 'crypto';

// Email service configuration
const createTransporter = () => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASSWORD || !process.env.SMTP_HOST) {
    throw new Error('EMAIL_USER, EMAIL_PASSWORD, and SMTP_HOST environment variables must be set');
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465', // true for 465, false for other ports
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASSWORD,
    },
    tls: {
      ciphers: 'SSLv3'
    }
  });
};

// Generate verification token
export function generateVerificationToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

// Helper function to get proper base URL
export function getBaseUrl(req?: any): string {
  // Priority order: BASE_URL (custom domain) > request host > REPLIT_DEV_DOMAIN (replit.app) > localhost
  
  // 1. If BASE_URL is explicitly set (for custom domains), use it
  if (process.env.BASE_URL) {
    return process.env.BASE_URL;
  }
  
  // 2. If we have a request object, try to get the host from headers
  if (req && req.get) {
    const host = req.get('host');
    if (host) {
      // Use https for production domains, http for localhost
      const protocol = host.includes('localhost') ? 'http' : 'https';
      return `${protocol}://${host}`;
    }
  }
  
  // 3. Fall back to REPLIT_DEV_DOMAIN for replit.app domains
  if (process.env.REPLIT_DEV_DOMAIN) {
    return `https://${process.env.REPLIT_DEV_DOMAIN}`;
  }
  
  // 4. Local development fallback
  return 'http://localhost:5000';
}

// Send verification email
export async function sendVerificationEmail(
  to: string,
  username: string,
  verificationToken: string,
  req?: any
): Promise<boolean> {
  try {
    const transporter = createTransporter();
    
    const verificationUrl = `${getBaseUrl(req)}/api/verify-email?token=${verificationToken}`;
    
    const mailOptions = {
      from: {
        name: "Stocks Reserve",
        address: process.env.EMAIL_USER!
      },
      to: to,
      subject: 'Verify Your Stocks Reserve Account',
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: linear-gradient(135deg, #1e40af 0%, #3b82f6 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">Stocks Reserve</h1>
            <p style="color: #e0e7ff; margin: 10px 0 0 0;">Welcome to the Future of Investment</p>
          </div>
          
          <div style="padding: 40px 30px; background: #ffffff;">
            <h2 style="color: #1f2937; margin-bottom: 20px;">Welcome, ${username}!</h2>
            
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
              Thank you for registering with Stocks Reserve. To complete your account setup and start investing, 
              please verify your email address by clicking the button below:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${verificationUrl}" 
                 style="background: #1e40af; color: white; padding: 15px 30px; text-decoration: none; 
                        border-radius: 8px; font-weight: bold; display: inline-block;">
                Verify Email Address
              </a>
            </div>
            
            <p style="color: #6b7280; font-size: 14px; line-height: 1.5;">
              If the button doesn't work, copy and paste this link into your browser:<br>
              <a href="${verificationUrl}" style="color: #1e40af; word-break: break-all;">${verificationUrl}</a>
            </p>
            
            <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
              This verification link will expire in 24 hours. If you didn't create an account with Stocks Reserve, 
              please ignore this email.
            </p>
          </div>
          
          <div style="background: #f9fafb; padding: 20px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 12px; margin: 0;">
              © 2025 Stocks Reserve. All rights reserved.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Email sending failed:', error);
    return false;
  }
}

// Send welcome email after registration
export async function sendWelcomeEmail(
  to: string,
  username: string
): Promise<boolean> {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: {
        name: "Stocks Reserve",
        address: process.env.EMAIL_USER!
      },
      to: to,
      subject: 'Welcome to Stocks Reserve - Account Verified!',
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: linear-gradient(135deg, #10b981 0%, #06d6a0 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Account Verified!</h1>
            <p style="color: #d1fae5; margin: 10px 0 0 0;">You're all set to start investing</p>
          </div>
          
          <div style="padding: 40px 30px; background: #ffffff;">
            <h2 style="color: #1f2937; margin-bottom: 20px;">Welcome to Stocks Reserve, ${username}!</h2>
            
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
              Your email has been successfully verified! You now have full access to:
            </p>
            
            <ul style="color: #4b5563; font-size: 16px; line-height: 1.8; padding-left: 20px;">
              <li><strong>Real-time Market Data</strong> - Live cryptocurrency prices</li>
              <li><strong>Investment Portfolio</strong> - Track your investments</li>
              <li><strong>Secure Wallet</strong> - Manage your funds safely</li>
              <li><strong>Multi-Asset Trading</strong> - Crypto, real estate, forex & more</li>
            </ul>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${getBaseUrl()}" 
                 style="background: #1e40af; color: white; padding: 15px 30px; text-decoration: none; 
                        border-radius: 8px; font-weight: bold; display: inline-block;">
                Start Investing Now
              </a>
            </div>
            
            <p style="color: #6b7280; font-size: 14px; line-height: 1.5;">
              Need help getting started? Visit our platform and explore the dashboard to familiarize 
              yourself with all the features.
            </p>
          </div>
          
          <div style="background: #f9fafb; padding: 20px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 12px; margin: 0;">
              © 2025 Stocks Reserve. All rights reserved.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Welcome email sending failed:', error);
    return false;
  }
}

// Send password reset email
export async function sendPasswordResetEmail(
  to: string,
  username: string,
  resetToken: string
): Promise<boolean> {
  try {
    const transporter = createTransporter();
    
    const resetUrl = `${getBaseUrl()}/reset-password?token=${resetToken}`;
    
    const mailOptions = {
      from: {
        name: "Stocks Reserve",
        address: process.env.EMAIL_USER!
      },
      to: to,
      subject: 'Reset Your Stocks Reserve Password',
      html: `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: linear-gradient(135deg, #dc2626 0%, #ef4444 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 28px;">🔒 Password Reset</h1>
            <p style="color: #fee2e2; margin: 10px 0 0 0;">Secure your Stocks Reserve account</p>
          </div>
          
          <div style="padding: 40px 30px; background: #ffffff;">
            <h2 style="color: #1f2937; margin-bottom: 20px;">Hello, ${username}!</h2>
            
            <p style="color: #4b5563; font-size: 16px; line-height: 1.6;">
              We received a request to reset your password for your Stocks Reserve account. 
              If you made this request, click the button below to reset your password:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="${resetUrl}" 
                 style="background: #dc2626; color: white; padding: 15px 30px; text-decoration: none; 
                        border-radius: 8px; font-weight: bold; display: inline-block;">
                Reset Password
              </a>
            </div>
            
            <p style="color: #6b7280; font-size: 14px; line-height: 1.5;">
              If the button doesn't work, copy and paste this link into your browser:<br>
              <a href="${resetUrl}" style="color: #dc2626; word-break: break-all;">${resetUrl}</a>
            </p>
            
            <div style="background: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #dc2626;">
              <p style="color: #7f1d1d; font-size: 14px; margin: 0; font-weight: 500;">
                ⚠️ Security Notice: This password reset link will expire in 1 hour for your security.
              </p>
            </div>
            
            <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
              If you didn't request a password reset, please ignore this email. Your account remains secure.
              If you're concerned about your account security, please contact our support team immediately.
            </p>
          </div>
          
          <div style="background: #f9fafb; padding: 20px 30px; text-align: center; border-top: 1px solid #e5e7eb;">
            <p style="color: #6b7280; font-size: 12px; margin: 0;">
              © 2025 Stocks Reserve. All rights reserved.<br>
              This is an automated security message.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error('Password reset email sending failed:', error);
    return false;
  }
}