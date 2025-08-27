import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { User, Wallet, Investment, Transaction } from "@shared/schema";
import Header from "@/components/Header";
import MarketTicker from "@/components/MarketTicker";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Wallet as WalletIcon, 
  TrendingUp, 
  TrendingDown,
  DollarSign, 
  ArrowUpCircle, 
  ArrowDownCircle,
  CreditCard,
  History,
  PieChart,
  RefreshCw,
  Plus,
  Minus,
  Bitcoin,
  Copy,
  QrCode
} from "lucide-react";

export default function WalletPortal() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  
  // Check if user is admin
  const isAdmin = user?.role === 'admin';
  const [depositAmount, setDepositAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [serviceContext, setServiceContext] = useState<string | null>(null);
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false);
  const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
  const [quickDepositAmount, setQuickDepositAmount] = useState("");
  const [quickWithdrawAmount, setQuickWithdrawAmount] = useState("");
  const [qrCodeUrl, setQrCodeUrl] = useState("");
  
  // Bitcoin deposit address
  const BITCOIN_ADDRESS = "bc1q0ekhzaw72c5ngfs8wp7xu835hsmuuft548a5f6";

  // Generate QR code for Bitcoin address
  useEffect(() => {
    const generateQRCode = async () => {
      try {
        const qrCodeDataUrl = await QRCode.toDataURL(BITCOIN_ADDRESS, {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        setQrCodeUrl(qrCodeDataUrl);
      } catch (error) {
        console.error('Error generating QR code:', error);
      }
    };

    generateQRCode();
  }, []);

  // Check for service context and redirect to login if not authenticated
  useEffect(() => {
    // Check URL parameters for service context
    const urlParams = new URLSearchParams(window.location.search);
    const service = urlParams.get('service');
    if (service) {
      setServiceContext(service);
      
      // Show welcome message for service context
      if (isAuthenticated) {
        const serviceNames: Record<string, string> = {
          'cryptocurrency': 'Cryptocurrency',
          'real-estate': 'Real Estate',
          'forex': 'Foreign Exchange',
          'oil-gas': 'Oil & Gas',
          'gold': 'Gold & Precious Metals',
          'cannabis': 'Cannabis Industry',
          'agriculture': 'Agricultural Farming',
          'portfolio': 'Portfolio Management'
        };
        
        toast({
          title: `Welcome to ${serviceNames[service] || service} Investing!`,
          description: "Start by depositing funds to begin your investment journey.",
        });
      }
    }

    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You need to log in to access your wallet.",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  // Fetch wallet data
  const { data: wallet, isLoading: walletLoading } = useQuery<Wallet>({
    queryKey: ["/api/wallet"],
    enabled: !!isAuthenticated,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Fetch investments
  const { data: investments, isLoading: investmentsLoading } = useQuery<Investment[]>({
    queryKey: ["/api/investments"],
    enabled: !!isAuthenticated,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Fetch transactions
  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/transactions"],
    enabled: !!isAuthenticated,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Fetch profit information
  const { data: profitInfo, isLoading: profitLoading } = useQuery<{
    totalInvestmentCost: number;
    totalCurrentValue: number;
    totalProfit: number;
    withdrawableAmount: number;
  }>({
    queryKey: ["/api/wallet/profits"],
    enabled: !!isAuthenticated && !isAdmin,
    retry: (failureCount, error) => {
      if (isUnauthorizedError(error as Error)) {
        return false;
      }
      return failureCount < 3;
    },
  });

  // Deposit mutation
  const depositMutation = useMutation({
    mutationFn: async (amount: string) => {
      await apiRequest("PATCH", "/api/wallet/balance", { amount });
    },
    onSuccess: () => {
      toast({
        title: "Deposit Successful",
        description: "Funds have been added to your wallet.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/wallet"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      setDepositAmount("");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Session expired. Please log in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Deposit Failed",
        description: error.message || "Failed to deposit funds",
        variant: "destructive",
      });
    },
  });

  // Withdraw mutation
  const withdrawMutation = useMutation({
    mutationFn: async (amount: string) => {
      await apiRequest("PATCH", "/api/wallet/balance", { amount: `-${amount}` });
    },
    onSuccess: () => {
      toast({
        title: "Withdrawal Successful",
        description: "Funds have been withdrawn from your wallet.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/wallet"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      queryClient.invalidateQueries({ queryKey: ["/api/wallet/profits"] });
      setWithdrawAmount("");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "Session expired. Please log in again.",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Withdrawal Failed",
        description: error.message || "Failed to withdraw funds",
        variant: "destructive",
      });
    },
  });

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid deposit amount",
        variant: "destructive",
      });
      return;
    }
    depositMutation.mutate(depositAmount);
  };

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!withdrawAmount || parseFloat(withdrawAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid withdrawal amount",
        variant: "destructive",
      });
      return;
    }
    // For non-admin users, check against profit limit
    if (!isAdmin && profitInfo) {
      if (parseFloat(withdrawAmount) > profitInfo.withdrawableAmount) {
        toast({
          title: "Withdrawal Restricted",
          description: `You can only withdraw profits ($${profitInfo.withdrawableAmount.toFixed(2)} available). Initial investments cannot be withdrawn.`,
          variant: "destructive",
        });
        return;
      }
    } else if (isAdmin && wallet && parseFloat(withdrawAmount) > parseFloat(wallet.balance)) {
      toast({
        title: "Insufficient Funds",
        description: "You don't have enough balance for this withdrawal",
        variant: "destructive",
      });
      return;
    }
    withdrawMutation.mutate(withdrawAmount);
  };

  // Quick action handlers for modals
  const handleQuickDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickDepositAmount || parseFloat(quickDepositAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid deposit amount",
        variant: "destructive",
      });
      return;
    }
    depositMutation.mutate(quickDepositAmount, {
      onSuccess: () => {
        setQuickDepositAmount("");
        setIsDepositModalOpen(false);
      }
    });
  };

  const handleQuickWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickWithdrawAmount || parseFloat(quickWithdrawAmount) <= 0) {
      toast({
        title: "Invalid Amount", 
        description: "Please enter a valid withdrawal amount",
        variant: "destructive",
      });
      return;
    }
    // For non-admin users, check against profit limit
    if (!isAdmin && profitInfo) {
      if (parseFloat(quickWithdrawAmount) > profitInfo.withdrawableAmount) {
        toast({
          title: "Withdrawal Restricted",
          description: `You can only withdraw profits ($${profitInfo.withdrawableAmount.toFixed(2)} available). Initial investments cannot be withdrawn.`,
          variant: "destructive",
        });
        return;
      }
    } else if (isAdmin && wallet && parseFloat(quickWithdrawAmount) > parseFloat(wallet.balance)) {
      toast({
        title: "Insufficient Funds",
        description: "You don't have enough balance for this withdrawal",
        variant: "destructive",
      });
      return;
    }
    withdrawMutation.mutate(quickWithdrawAmount, {
      onSuccess: () => {
        setQuickWithdrawAmount("");
        setIsWithdrawModalOpen(false);
        queryClient.invalidateQueries({ queryKey: ["/api/wallet/profits"] });
      }
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50" data-testid="wallet-loading">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-blue mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your wallet...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  const portfolioValue = investments?.reduce((sum, inv) => sum + parseFloat(inv.totalValue || "0"), 0) || 0;
  const totalBalance = parseFloat(wallet?.balance || "0") + portfolioValue;

  return (
    <div className="min-h-screen bg-gray-50" data-testid="wallet-portal">
      <Header />
      <MarketTicker />
      
      {/* Wallet Header */}
      <div className="bg-gradient-to-r from-brand-navy to-brand-blue py-8 sm:py-12">
        <div className="max-w-7xl mx-auto mobile-container">
          <div className="text-center text-white">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4" data-testid="wallet-title">
              Wallet Portal
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-blue-100 mb-6 sm:mb-8" data-testid="wallet-description">
              Manage your funds, track investments, and view transaction history
            </p>
            
            {/* Key Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
              <div className="bg-white bg-opacity-10 rounded-lg p-4 sm:p-6" data-testid="total-balance-card">
                <div className="flex items-center justify-center mb-2">
                  <WalletIcon className="h-6 w-6 sm:h-8 sm:w-8 text-blue-200" />
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1">
                  ${totalBalance.toLocaleString()}
                </div>
                <div className="text-blue-200 text-sm sm:text-base">Total Balance</div>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-lg p-4 sm:p-6" data-testid="available-funds-card">
                <div className="flex items-center justify-center mb-2">
                  <DollarSign className="h-6 w-6 sm:h-8 sm:w-8 text-green-200" />
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1">
                  {walletLoading ? "Loading..." : `$${parseFloat(wallet?.balance || "0").toLocaleString()}`}
                </div>
                <div className="text-blue-200 text-sm sm:text-base">Available Funds</div>
              </div>
              
              <div className="bg-white bg-opacity-10 rounded-lg p-4 sm:p-6 sm:col-span-2 lg:col-span-1" data-testid="invested-amount-card">
                <div className="flex items-center justify-center mb-2">
                  <PieChart className="h-6 w-6 sm:h-8 sm:w-8 text-yellow-200" />
                </div>
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1">
                  ${portfolioValue.toLocaleString()}
                </div>
                <div className="text-blue-200 text-sm sm:text-base">Invested Amount</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto mobile-container py-6 sm:py-8">
        <Tabs defaultValue="overview" className="space-y-6">
          <TabsList className={`grid w-full ${isAdmin ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2'}`}>
            <TabsTrigger value="overview" data-testid="tab-overview" className="text-xs sm:text-sm">Overview</TabsTrigger>
            <TabsTrigger value="transactions" data-testid="tab-transactions" className="text-xs sm:text-sm">Transactions</TabsTrigger>
            {isAdmin && <TabsTrigger value="deposit" data-testid="tab-deposit" className="text-xs sm:text-sm">Deposit</TabsTrigger>}
            {isAdmin && <TabsTrigger value="withdraw" data-testid="tab-withdraw" className="text-xs sm:text-sm">Withdraw</TabsTrigger>}
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              {/* Quick Actions */}
              <Card data-testid="quick-actions" className="mobile-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <RefreshCw className="h-5 w-5" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base">
                    Manage your wallet with quick deposit and withdrawal options
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-4">
                    {isAdmin ? (
                      <Dialog open={isDepositModalOpen} onOpenChange={setIsDepositModalOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            className="bg-green-600 hover:bg-green-700 text-white w-full touch-friendly"
                            data-testid="button-quick-deposit"
                          >
                            <ArrowUpCircle className="h-4 w-4 mr-2" />
                            Deposit Funds
                          </Button>
                        </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <ArrowUpCircle className="h-5 w-5 text-green-600" />
                            Quick Deposit
                          </DialogTitle>
                          <DialogDescription>
                            Add funds to your wallet instantly
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleQuickDeposit} className="space-y-4">
                          <div>
                            <Label htmlFor="quick-deposit-amount">Deposit Amount (USD)</Label>
                            <Input
                              id="quick-deposit-amount"
                              type="number"
                              placeholder="Enter amount to deposit"
                              value={quickDepositAmount}
                              onChange={(e) => setQuickDepositAmount(e.target.value)}
                              min="1"
                              step="0.01"
                              data-testid="input-quick-deposit-amount"
                            />
                          </div>
                          
                          <div className="grid grid-cols-3 gap-2">
                            {[100, 500, 1000].map((amount) => (
                              <Button
                                key={amount}
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={() => setQuickDepositAmount(amount.toString())}
                                data-testid={`button-quick-deposit-preset-${amount}`}
                              >
                                ${amount}
                              </Button>
                            ))}
                          </div>

                          <div className="flex gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              className="flex-1"
                              onClick={() => setIsDepositModalOpen(false)}
                              data-testid="button-cancel-quick-deposit"
                            >
                              Cancel
                            </Button>
                            <Button
                              type="submit"
                              className="flex-1 bg-green-600 hover:bg-green-700"
                              disabled={depositMutation.isPending}
                              data-testid="button-submit-quick-deposit"
                            >
                              {depositMutation.isPending ? (
                                <>
                                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                  Processing...
                                </>
                              ) : (
                                <>
                                  <Plus className="h-4 w-4 mr-2" />
                                  Deposit
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                    ) : (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
                        <div className="flex flex-col items-center space-y-4">
                          <Bitcoin className="h-10 w-10 text-orange-600" />
                          <h3 className="font-semibold text-orange-800 text-lg">Bitcoin Deposit</h3>
                          <p className="text-sm text-orange-700 text-center">Deposit Bitcoin to your account using the QR code or address below</p>
                          
                          {/* QR Code Section */}
                          <div className="bg-white border border-orange-200 rounded-lg p-4 flex flex-col items-center space-y-3">
                            {qrCodeUrl ? (
                              <img 
                                src={qrCodeUrl} 
                                alt="Bitcoin Address QR Code" 
                                className="w-32 h-32 border border-gray-200 rounded"
                                data-testid="bitcoin-qr-code"
                              />
                            ) : (
                              <QrCode className="h-20 w-20 text-gray-400 animate-pulse" />
                            )}
                            <p className="text-xs text-gray-600 text-center font-medium">
                              Scan QR code to send Bitcoin
                            </p>
                          </div>
                          
                          {/* Bitcoin Address Section */}
                          <div className="w-full space-y-2">
                            <Label className="text-sm font-medium text-orange-800">Bitcoin Address:</Label>
                            <div className="flex items-center space-x-2 bg-white border border-orange-200 rounded-lg p-3">
                              <Input
                                type="text"
                                value={BITCOIN_ADDRESS}
                                readOnly
                                className="border-none bg-transparent text-sm font-mono text-gray-800 cursor-default font-semibold"
                                data-testid="bitcoin-address-input"
                              />
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                className="shrink-0 border-orange-200 text-orange-600 hover:bg-orange-50"
                                onClick={() => {
                                  navigator.clipboard.writeText(BITCOIN_ADDRESS);
                                  toast({
                                    title: "Address Copied",
                                    description: "Bitcoin address copied to clipboard successfully",
                                  });
                                }}
                                data-testid="copy-bitcoin-address"
                              >
                                <Copy className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          
                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 w-full space-y-2">
                            <p className="text-xs text-blue-700 text-center">
                              <strong>Important:</strong> Only send Bitcoin (BTC) to this address. Sending other cryptocurrencies may result in permanent loss.
                            </p>
                          </div>
                          
                          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 w-full">
                            <p className="text-xs text-yellow-800 text-center">
                              <strong>Investment Policy:</strong> Minimum investment amount is $1,000. You can only withdraw profits from your investments, not the initial invested amount after three months.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <Dialog open={isWithdrawModalOpen} onOpenChange={setIsWithdrawModalOpen}>
                        <DialogTrigger asChild>
                          <Button 
                            variant="outline"
                            className="border-red-200 text-red-600 hover:bg-red-50 w-full touch-friendly"
                            data-testid="button-quick-withdraw"
                          >
                            <ArrowDownCircle className="h-4 w-4 mr-2" />
                            Withdraw Funds
                          </Button>
                        </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <ArrowDownCircle className="h-5 w-5 text-red-600" />
                            Quick Withdrawal
                          </DialogTitle>
                          <DialogDescription>
                            Withdraw funds from your wallet
                          </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleQuickWithdraw} className="space-y-4">
                          {!isAdmin && profitInfo ? (
                            <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 space-y-2">
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-orange-800">Available for Withdrawal (Profits Only):</span>
                                <span className="text-orange-900 font-bold">
                                  ${profitInfo.withdrawableAmount.toFixed(2)}
                                </span>
                              </div>
                              <div className="text-xs text-orange-700">
                                <div>Initial Investment: ${profitInfo.totalInvestmentCost.toFixed(2)}</div>
                                <div>Current Portfolio Value: ${profitInfo.totalCurrentValue.toFixed(2)}</div>
                                <div className="pt-1 border-t border-orange-200 mt-1">
                                  <strong>Note:</strong> You can only withdraw profits, not your initial investment amount after three months.
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                              <div className="flex justify-between items-center text-sm">
                                <span className="text-blue-800">Available Balance:</span>
                                <span className="text-blue-900 font-bold">
                                  ${parseFloat(wallet?.balance || "0").toLocaleString()}
                                </span>
                              </div>
                            </div>
                          )}

                          <div>
                            <Label htmlFor="quick-withdraw-amount">Withdrawal Amount (USD)</Label>
                            <Input
                              id="quick-withdraw-amount"
                              type="number"
                              placeholder="Enter amount to withdraw"
                              value={quickWithdrawAmount}
                              onChange={(e) => setQuickWithdrawAmount(e.target.value)}
                              min="10"
                              max={!isAdmin && profitInfo ? profitInfo.withdrawableAmount.toString() : (wallet?.balance || "0")}
                              step="0.01"
                              data-testid="input-quick-withdraw-amount"
                            />
                          </div>
                          
                          <div className="grid grid-cols-3 gap-2">
                            {[25, 50, 100].map((amount) => {
                              const availableAmount = !isAdmin && profitInfo ? profitInfo.withdrawableAmount : parseFloat(wallet?.balance || "0");
                              const isValidAmount = amount <= availableAmount;
                              
                              return (
                                <Button
                                  key={amount}
                                  type="button"
                                  variant={isValidAmount ? "outline" : "secondary"}
                                  size="sm"
                                  disabled={!isValidAmount}
                                  onClick={() => isValidAmount && setQuickWithdrawAmount(amount.toString())}
                                  data-testid={`button-quick-withdraw-preset-${amount}`}
                                >
                                  ${amount}
                                </Button>
                              );
                            })}
                          </div>

                          <div className="flex gap-2">
                            <Button
                              type="button"
                              variant="outline"
                              className="flex-1"
                              onClick={() => setIsWithdrawModalOpen(false)}
                              data-testid="button-cancel-quick-withdraw"
                            >
                              Cancel
                            </Button>
                            <Button
                              type="submit"
                              className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                              disabled={withdrawMutation.isPending}
                              data-testid="button-submit-quick-withdraw"
                            >
                              {withdrawMutation.isPending ? (
                                <>
                                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                                  Processing...
                                </>
                              ) : (
                                <>
                                  <Minus className="h-4 w-4 mr-2" />
                                  Withdraw
                                </>
                              )}
                            </Button>
                          </div>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card data-testid="recent-activity">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <History className="h-5 w-5" />
                    Recent Activity
                  </CardTitle>
                  <CardDescription>
                    Your latest transactions and investments
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {transactionsLoading ? (
                    <div className="text-center py-4">Loading recent activity...</div>
                  ) : transactions && transactions.length > 0 ? (
                    <div className="space-y-3">
                      {transactions.slice(0, 5).map((transaction, index) => (
                        <div key={transaction.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg" data-testid={`recent-transaction-${index}`}>
                          <div className="flex items-center gap-3">
                            {transaction.type === 'deposit' && <ArrowUpCircle className="h-4 w-4 text-green-600" />}
                            {transaction.type === 'withdrawal' && <ArrowDownCircle className="h-4 w-4 text-red-600" />}
                            {transaction.type === 'buy' && <TrendingUp className="h-4 w-4 text-blue-600" />}
                            {transaction.type === 'sell' && <TrendingDown className="h-4 w-4 text-orange-600" />}
                            <div>
                              <p className="font-medium capitalize">{transaction.type}</p>
                              <p className="text-sm text-gray-600">{transaction.description}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className={`font-medium ${
                              transaction.type === 'deposit' ? 'text-green-600' : 
                              transaction.type === 'withdrawal' ? 'text-red-600' : 
                              transaction.type === 'buy' ? 'text-blue-600' : 'text-orange-600'
                            }`}>
                              {transaction.type === 'buy' || transaction.type === 'withdrawal' ? '-' : '+'}
                              ${parseFloat(transaction.amount).toFixed(2)}
                            </p>
                            <p className="text-xs text-gray-500">
                              {transaction.createdAt ? new Date(transaction.createdAt).toLocaleDateString() : 'N/A'}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p>No recent activity</p>
                      <p className="text-sm">Your transactions will appear here</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Portfolio Overview */}
            {investments && investments.length > 0 && (
              <Card data-testid="portfolio-overview">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <PieChart className="h-5 w-5" />
                    Investment Portfolio
                  </CardTitle>
                  <CardDescription>
                    Your current investment positions and performance
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {investments.map((investment, index) => (
                      <div key={investment.id} className="border border-gray-200 rounded-lg p-4" data-testid={`portfolio-investment-${index}`}>
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-medium">{investment.assetName}</h4>
                            <p className="text-sm text-gray-600">{investment.assetSymbol}</p>
                          </div>
                          <Badge variant={parseFloat(investment.profitLoss || "0") >= 0 ? "default" : "destructive"}>
                            {parseFloat(investment.profitLossPercentage || "0") >= 0 ? '+' : ''}
                            {parseFloat(investment.profitLossPercentage || "0").toFixed(2)}%
                          </Badge>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Quantity:</span>
                            <span>{parseFloat(investment.quantity).toFixed(6)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Value:</span>
                            <span className="font-medium">${parseFloat(investment.totalValue || "0").toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">P&L:</span>
                            <span className={parseFloat(investment.profitLoss || "0") >= 0 ? "text-green-600" : "text-red-600"}>
                              {parseFloat(investment.profitLoss || "0") >= 0 ? '+' : ''}${parseFloat(investment.profitLoss || "0").toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <Card data-testid="transactions-history">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Transaction History
                </CardTitle>
                <CardDescription>
                  Complete history of all your wallet transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                {transactionsLoading ? (
                  <div className="text-center py-8">Loading transaction history...</div>
                ) : transactions && transactions.length > 0 ? (
                  <div className="space-y-3">
                    {transactions.map((transaction, index) => (
                      <div key={transaction.id} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg" data-testid={`transaction-history-${index}`}>
                        <div className="flex items-center gap-4">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            transaction.type === 'deposit' ? 'bg-green-100' :
                            transaction.type === 'withdrawal' ? 'bg-red-100' :
                            transaction.type === 'buy' ? 'bg-blue-100' : 'bg-orange-100'
                          }`}>
                            {transaction.type === 'deposit' && <ArrowUpCircle className="h-5 w-5 text-green-600" />}
                            {transaction.type === 'withdrawal' && <ArrowDownCircle className="h-5 w-5 text-red-600" />}
                            {transaction.type === 'buy' && <TrendingUp className="h-5 w-5 text-blue-600" />}
                            {transaction.type === 'sell' && <TrendingDown className="h-5 w-5 text-orange-600" />}
                          </div>
                          <div>
                            <p className="font-medium capitalize">{transaction.type}</p>
                            <p className="text-sm text-gray-600">{transaction.description}</p>
                            <p className="text-xs text-gray-500">
                              {transaction.createdAt ? new Date(transaction.createdAt).toLocaleString() : 'N/A'}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className={`text-lg font-medium ${
                            transaction.type === 'deposit' ? 'text-green-600' : 
                            transaction.type === 'withdrawal' ? 'text-red-600' : 
                            transaction.type === 'buy' ? 'text-blue-600' : 'text-orange-600'
                          }`}>
                            {transaction.type === 'buy' || transaction.type === 'withdrawal' ? '-' : '+'}
                            ${parseFloat(transaction.amount).toFixed(2)}
                          </p>
                          <Badge variant={transaction.status === 'completed' ? 'default' : 'secondary'}>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <History className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p className="text-lg font-medium mb-2">No transactions yet</p>
                    <p>Your transaction history will appear here once you start using your wallet</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Deposit Tab - Admin Only */}
          {isAdmin && (
            <TabsContent value="deposit">
              <Card data-testid="deposit-form">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ArrowUpCircle className="h-5 w-5 text-green-600" />
                    Deposit Funds
                  </CardTitle>
                  <CardDescription>
                    Add money to your wallet to start investing
                  </CardDescription>
                </CardHeader>
              <CardContent>
                <form onSubmit={handleDeposit} className="space-y-6">
                  <div>
                    <Label htmlFor="deposit-amount">Deposit Amount (USD)</Label>
                    <Input
                      id="deposit-amount"
                      type="number"
                      placeholder="Enter amount to deposit"
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      min="1"
                      step="0.01"
                      data-testid="input-deposit-amount"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[100, 500, 1000, 5000].map((amount) => (
                      <Button
                        key={amount}
                        type="button"
                        variant="outline"
                        onClick={() => setDepositAmount(amount.toString())}
                        data-testid={`button-preset-${amount}`}
                      >
                        ${amount}
                      </Button>
                    ))}
                  </div>

                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard className="h-4 w-4 text-green-600" />
                      <span className="font-medium text-green-800">Payment Methods</span>
                    </div>
                    <p className="text-sm text-green-700">
                      We accept all major credit cards, bank transfers, and cryptocurrency deposits. 
                      Funds are usually available within minutes.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={depositMutation.isPending}
                    data-testid="button-submit-deposit"
                  >
                    {depositMutation.isPending ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Processing Deposit...
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4 mr-2" />
                        Deposit Funds
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          )}

          {isAdmin && (
            <TabsContent value="withdraw">
              <Card data-testid="withdraw-form">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ArrowDownCircle className="h-5 w-5 text-red-600" />
                    Withdraw Funds
                  </CardTitle>
                  <CardDescription>
                    Withdraw money from your wallet to your bank account
                  </CardDescription>
                </CardHeader>
              <CardContent>
                <form onSubmit={handleWithdraw} className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex justify-between items-center">
                      <span className="text-blue-800 font-medium">Available Balance:</span>
                      <span className="text-blue-900 font-bold text-lg">
                        ${parseFloat(wallet?.balance || "0").toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="withdraw-amount">Withdrawal Amount (USD)</Label>
                    <Input
                      id="withdraw-amount"
                      type="number"
                      placeholder="Enter amount to withdraw"
                      value={withdrawAmount}
                      onChange={(e) => setWithdrawAmount(e.target.value)}
                      min="1"
                      max={wallet?.balance || "0"}
                      step="0.01"
                      data-testid="input-withdraw-amount"
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[100, 500, 1000, parseFloat(wallet?.balance || "0")].map((amount) => {
                      const availableBalance = parseFloat(wallet?.balance || "0");
                      const displayAmount = amount > availableBalance ? availableBalance : amount;
                      return (
                        <Button
                          key={amount}
                          type="button"
                          variant="outline"
                          onClick={() => setWithdrawAmount(displayAmount.toString())}
                          disabled={displayAmount <= 0}
                          data-testid={`button-withdraw-preset-${amount}`}
                        >
                          {amount === parseFloat(wallet?.balance || "0") ? "All" : `$${displayAmount}`}
                        </Button>
                      );
                    })}
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <CreditCard className="h-4 w-4 text-amber-600" />
                      <span className="font-medium text-amber-800">Withdrawal Information</span>
                    </div>
                    <ul className="text-sm text-amber-700 space-y-1">
                      <li>• Withdrawals are processed within 1-3 business days</li>
                      <li>• Minimum withdrawal amount: $10</li>
                      <li>• No fees for withdrawals over $100</li>
                    </ul>
                  </div>

                  <Button
                    type="submit"
                    variant="outline"
                    className="w-full border-red-200 text-red-600 hover:bg-red-50"
                    disabled={withdrawMutation.isPending || !wallet || parseFloat(wallet.balance) <= 0}
                    data-testid="button-submit-withdraw"
                  >
                    {withdrawMutation.isPending ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Processing Withdrawal...
                      </>
                    ) : (
                      <>
                        <Minus className="h-4 w-4 mr-2" />
                        Withdraw Funds
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
          )}
        </Tabs>
      </div>

      <Footer />
      <ChatWidget />
    </div>
  );
}