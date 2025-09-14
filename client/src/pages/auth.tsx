import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, registerSchema } from "@shared/schema";
import type { LoginData, RegisterData } from "@shared/schema";
import { useLocation } from "wouter";
import { Loader2, TrendingUp, Shield, DollarSign, AlertCircle, CheckCircle, KeyRound } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { z } from "zod";

const forgotPasswordSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotPasswordData = z.infer<typeof forgotPasswordSchema>;

export default function AuthPage() {
  const [, setLocation] = useLocation();
  const { user, isLoading, loginMutation, registerMutation } = useAuth();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("login");
  const [forgotPasswordOpen, setForgotPasswordOpen] = useState(false);
  const [forgotPasswordLoading, setForgotPasswordLoading] = useState(false);
  const [forgotPasswordSent, setForgotPasswordSent] = useState(false);
  const [loginErrorOpen, setLoginErrorOpen] = useState(false);
  const [loginErrorMessage, setLoginErrorMessage] = useState("");
  const [suppressLoginErrors, setSuppressLoginErrors] = useState(false);
  
  // Check if user is coming from email verification to suppress login errors
  const isFromEmailVerification = window.location.search.includes('verified') || 
    window.location.hash.includes('verified') || 
    sessionStorage.getItem('emailVerified') === 'true';

  // Redirect if already authenticated
  useEffect(() => {
    if (!isLoading && user) {
      setLocation("/");
    }
  }, [user, isLoading, setLocation]);

  const loginForm = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const registerForm = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      firstName: "",
      lastName: "",
    },
  });

  const forgotPasswordForm = useForm<ForgotPasswordData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onLogin = (data: LoginData) => {
    loginMutation.mutate(data, {
      onError: (error: any) => {
        // Don't show login error popup if errors are being suppressed
        if (isFromEmailVerification || suppressLoginErrors) {
          console.log('Suppressing login error popup');
          // Clear the flags
          sessionStorage.removeItem('emailVerified');
          setSuppressLoginErrors(false);
          return;
        }
        
        // Clean up error message - remove HTTP status codes and JSON formatting
        let cleanMessage = "Invalid username or password. Please check your credentials and try again.";
        
        if (error.message) {
          const message = error.message.toString();
          if (message.includes("Invalid username or password")) {
            cleanMessage = "Invalid username or password. Please check your credentials and try again.";
          } else if (message.includes("401:")) {
            // Remove "401:" prefix and parse JSON if present
            const cleanedMessage = message.replace(/^401:\s*/, '');
            try {
              const parsed = JSON.parse(cleanedMessage);
              cleanMessage = parsed.message || cleanMessage;
            } catch {
              cleanMessage = cleanedMessage.replace(/[{}",]/g, '').replace(/message:/, '').trim();
            }
          } else {
            cleanMessage = message;
          }
        }
        
        setLoginErrorMessage(cleanMessage);
        setLoginErrorOpen(true);
      }
    });
  };

  const onRegister = (data: RegisterData) => {
    registerMutation.mutate(data, {
      onSuccess: () => {
        // Clear the registration form after successful registration
        registerForm.reset();
      }
    });
  };

  const onForgotPassword = async (data: ForgotPasswordData) => {
    setForgotPasswordLoading(true);
    try {
      const response = await apiRequest("POST", "/api/forgot-password", data);
      setForgotPasswordSent(true);
      // Suppress login errors for a short time after requesting password reset
      setSuppressLoginErrors(true);
      setTimeout(() => setSuppressLoginErrors(false), 5000); // Reset after 5 seconds
      
      toast({
        title: "Reset Link Sent",
        description: "If an account with that email exists, a password reset link has been sent.",
      });
    } catch (error: any) {
      console.error("Forgot password error:", error);
      toast({
        title: "Password Reset Error", 
        description: error.message || "Failed to send reset email. Please try again.",
        variant: "destructive",
      });
    } finally {
      setForgotPasswordLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white flex flex-col lg:flex-row">
      {/* Auth Form Section */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-blue-900 mb-2 cursor-pointer hover:text-blue-800 transition-colors" onClick={() => setLocation("/")} data-testid="logo-stocks-reserve">
              Stocks Reserve
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">Your gateway to intelligent investing</p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 h-12 touch-friendly">
              <TabsTrigger value="login" className="text-sm sm:text-base">Login</TabsTrigger>
              <TabsTrigger value="register" className="text-sm sm:text-base">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <Card className="mobile-card">
                <CardHeader className="text-center sm:text-left">
                  <CardTitle className="text-xl sm:text-2xl">Welcome Back</CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    Sign in to your account to continue investing
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={loginForm.handleSubmit(onLogin)} className="space-y-4 sm:space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="username" className="text-sm sm:text-base">Username</Label>
                      <Input
                        id="username"
                        data-testid="input-username"
                        {...loginForm.register("username")}
                        placeholder="Enter your username"
                        className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      />
                      {loginForm.formState.errors.username && (
                        <p className="text-sm text-red-600">
                          {loginForm.formState.errors.username.message}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm sm:text-base">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        data-testid="input-password"
                        {...loginForm.register("password")}
                        placeholder="Enter your password"
                        className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      />
                      {loginForm.formState.errors.password && (
                        <p className="text-sm text-red-600">
                          {loginForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    
                    <Button
                      type="submit"
                      className="w-full h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      data-testid="button-login"
                      disabled={loginMutation.isPending}
                    >
                      {loginMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          Signing In...
                        </>
                      ) : (
                        "Sign In"
                      )}
                    </Button>

                    {/* Forgot Password Link */}
                    <div className="text-center">
                      <Dialog open={forgotPasswordOpen} onOpenChange={setForgotPasswordOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="link" 
                            className="text-sm text-blue-600 hover:text-blue-800 p-0 h-auto"
                            data-testid="button-forgot-password"
                          >
                            Forgot your password?
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md mx-4 sm:mx-0">
                          <DialogHeader>
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                              <KeyRound className="h-6 w-6 text-blue-600" />
                            </div>
                            <DialogTitle className="text-center">Reset Your Password</DialogTitle>
                            <DialogDescription className="text-center">
                              Enter your email address and we'll send you a link to reset your password.
                            </DialogDescription>
                          </DialogHeader>
                          
                          {forgotPasswordSent ? (
                            <div className="text-center space-y-4">
                              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                                <CheckCircle className="h-8 w-8 text-green-600" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-gray-900">Check Your Email</h3>
                                <p className="text-sm text-gray-600 mt-2">
                                  If an account with that email exists, we've sent a password reset link.
                                </p>
                              </div>
                              <Button 
                                onClick={() => {
                                  setForgotPasswordOpen(false);
                                  setForgotPasswordSent(false);
                                  forgotPasswordForm.reset();
                                }}
                                className="w-full touch-friendly"
                                data-testid="button-close-forgot-password"
                              >
                                Close
                              </Button>
                            </div>
                          ) : (
                            <form onSubmit={forgotPasswordForm.handleSubmit(onForgotPassword)} className="space-y-4" onClick={(e) => e.stopPropagation()}>
                              <div className="space-y-2">
                                <Label htmlFor="forgot-email">Email Address</Label>
                                <Input
                                  id="forgot-email"
                                  type="email"
                                  placeholder="Enter your email address"
                                  {...forgotPasswordForm.register("email")}
                                  data-testid="input-forgot-email"
                                />
                                {forgotPasswordForm.formState.errors.email && (
                                  <p className="text-sm text-red-600">
                                    {forgotPasswordForm.formState.errors.email.message}
                                  </p>
                                )}
                              </div>
                              
                              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                                <Button
                                  type="button"
                                  variant="outline"
                                  onClick={() => setForgotPasswordOpen(false)}
                                  className="flex-1 touch-friendly"
                                  data-testid="button-cancel-forgot-password"
                                >
                                  Cancel
                                </Button>
                                <Button
                                  type="submit"
                                  disabled={forgotPasswordLoading}
                                  className="flex-1 bg-blue-600 hover:bg-blue-700 touch-friendly"
                                  data-testid="button-send-reset-email"
                                >
                                  {forgotPasswordLoading ? (
                                    <>
                                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                      Sending...
                                    </>
                                  ) : (
                                    "Send Reset Link"
                                  )}
                                </Button>
                              </div>
                            </form>
                          )}
                        </DialogContent>
                      </Dialog>
                    </div>

                    {/* Login Error Popup Dialog */}
                    <Dialog open={loginErrorOpen} onOpenChange={setLoginErrorOpen}>
                      <DialogContent className="sm:max-w-md mx-4 sm:mx-0">
                        <DialogHeader>
                          <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <AlertCircle className="h-6 w-6 text-red-600" />
                          </div>
                          <DialogTitle className="text-center">Login Failed</DialogTitle>
                          <DialogDescription className="text-center">
                            {loginErrorMessage}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="flex justify-center">
                          <Button 
                            onClick={() => setLoginErrorOpen(false)}
                            className="w-full max-w-xs touch-friendly"
                            data-testid="button-close-login-error"
                          >
                            Try Again
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="register">
              <Card className="mobile-card">
                <CardHeader className="text-center sm:text-left">
                  <CardTitle className="text-xl sm:text-2xl">Create Account</CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    Join thousands of smart investors on our platform
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={registerForm.handleSubmit(onRegister)} className="space-y-4 sm:space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName" className="text-sm sm:text-base">First Name</Label>
                        <Input
                          id="firstName"
                          data-testid="input-firstName"
                          {...registerForm.register("firstName")}
                          placeholder="First name"
                          className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName" className="text-sm sm:text-base">Last Name</Label>
                        <Input
                          id="lastName"
                          data-testid="input-lastName"
                          {...registerForm.register("lastName")}
                          placeholder="Last name"
                          className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="register-username" className="text-sm sm:text-base">Username</Label>
                      <Input
                        id="register-username"
                        data-testid="input-register-username"
                        {...registerForm.register("username")}
                        placeholder="Choose a username"
                        className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      />
                      {registerForm.formState.errors.username && (
                        <p className="text-sm text-red-600">
                          {registerForm.formState.errors.username.message}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm sm:text-base">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        data-testid="input-email"
                        {...registerForm.register("email")}
                        placeholder="Enter your email"
                        className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      />
                      {registerForm.formState.errors.email && (
                        <p className="text-sm text-red-600">
                          {registerForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="register-password" className="text-sm sm:text-base">Password</Label>
                      <Input
                        id="register-password"
                        type="password"
                        data-testid="input-register-password"
                        {...registerForm.register("password")}
                        placeholder="Create a password"
                        className="h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      />
                      {registerForm.formState.errors.password && (
                        <p className="text-sm text-red-600">
                          {registerForm.formState.errors.password.message}
                        </p>
                      )}
                    </div>

                    {/* Registration Error Display */}
                    {registerMutation.isError && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>
                          {registerMutation.error?.message || "Registration failed. Please check your information and try again."}
                        </AlertDescription>
                      </Alert>
                    )}
                    
                    <Button
                      type="submit"
                      className="w-full h-12 sm:h-10 text-base sm:text-sm touch-friendly"
                      data-testid="button-register"
                      disabled={registerMutation.isPending}
                    >
                      {registerMutation.isPending ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin mr-2" />
                          Creating Account...
                        </>
                      ) : (
                        "Create Account"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Hero Section - Hidden on mobile, visible on large screens */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white items-center justify-center">
        <div className="max-w-lg text-center">
          <div className="mb-8">
            <TrendingUp className="h-16 w-16 mx-auto mb-4 text-blue-200" />
            <h2 className="text-4xl font-bold mb-4">Smart Investing Made Simple</h2>
            <p className="text-xl text-blue-100 mb-8">
              Join the future of investment with our comprehensive platform offering cryptocurrency, 
              real estate, forex, and commodity trading.
            </p>
          </div>
          
          <div className="grid grid-cols-1 gap-6">
            <div className="flex items-center space-x-4">
              <Shield className="h-8 w-8 text-blue-200" />
              <div className="text-left">
                <h3 className="font-semibold">Secure & Regulated</h3>
                <p className="text-blue-100 text-sm">Industry-leading security protocols</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <DollarSign className="h-8 w-8 text-blue-200" />
              <div className="text-left">
                <h3 className="font-semibold">Multi-Asset Platform</h3>
                <p className="text-blue-100 text-sm">Crypto, real estate, forex, and more</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <TrendingUp className="h-8 w-8 text-blue-200" />
              <div className="text-left">
                <h3 className="font-semibold">Real-Time Analytics</h3>
                <p className="text-blue-100 text-sm">Live market data and insights</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Mobile Hero Section - Only visible on mobile */}
      <div className="lg:hidden bg-gradient-to-r from-blue-600 to-blue-800 p-6 text-white text-center">
        <div className="max-w-sm mx-auto">
          <TrendingUp className="h-12 w-12 mx-auto mb-3 text-blue-200" />
          <h2 className="text-xl font-bold mb-2">Smart Investing Made Simple</h2>
          <p className="text-blue-100 text-sm">
            Join thousands of investors on our secure platform
          </p>
        </div>
      </div>
    </div>
  );
}