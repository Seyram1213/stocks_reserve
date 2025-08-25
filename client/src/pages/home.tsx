import { useEffect } from "react";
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
import { Wallet as WalletIcon, TrendingUp, DollarSign, PlusCircle } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [selectedCrypto, setSelectedCrypto] = useState("bitcoin");

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Unauthorized",
        description: "You are logged out. Logging in again...",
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

  // Create investment mutation
  const createInvestmentMutation = useMutation({
    mutationFn: async (investmentData: any) => {
      await apiRequest("POST", "/api/investments", investmentData);
    },
    onSuccess: () => {
      toast({
        title: "Investment Created",
        description: "Your investment has been successfully created!",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/wallet"] });
      queryClient.invalidateQueries({ queryKey: ["/api/investments"] });
      queryClient.invalidateQueries({ queryKey: ["/api/transactions"] });
      setInvestmentAmount("");
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Investment Failed",
        description: error.message || "Failed to create investment",
        variant: "destructive",
      });
    },
  });

  // Handle investment submission
  const handleInvestment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!investmentAmount || parseFloat(investmentAmount) <= 0) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a valid investment amount",
        variant: "destructive",
      });
      return;
    }

    const cryptoData = {
      bitcoin: { symbol: "BTC", name: "Bitcoin", price: 45000 },
      ethereum: { symbol: "ETH", name: "Ethereum", price: 2800 },
      ripple: { symbol: "XRP", name: "Ripple", price: 0.6 },
    };

    const crypto = cryptoData[selectedCrypto as keyof typeof cryptoData];
    const amount = parseFloat(investmentAmount);
    const quantity = amount / crypto.price;

    createInvestmentMutation.mutate({
      assetType: "cryptocurrency",
      assetSymbol: crypto.symbol,
      assetName: crypto.name,
      quantity: quantity.toString(),
      purchasePrice: crypto.price.toString(),
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50" data-testid="home-loading">
        <Header />
        <div className="flex items-center justify-center py-32">
          <div className="text-center">
            <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-brand-blue mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Will redirect in useEffect
  }

  return (
    <div className="min-h-screen bg-gray-50" data-testid="home-page">
      <Header />
      <MarketTicker />
      
      {/* Dashboard Content */}
      <div className="max-w-7xl mx-auto mobile-container py-6 sm:py-8">
        {/* Welcome Section */}
        <div className="mb-6 sm:mb-8" data-testid="welcome-section">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.firstName || "Investor"}!
          </h1>
          <p className="text-gray-600 text-sm sm:text-base">
            Manage your portfolio and explore new investment opportunities.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          <Card data-testid="wallet-card" className="mobile-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Wallet Balance</CardTitle>
              <WalletIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold" data-testid="wallet-balance">
                {walletLoading ? "Loading..." : `$${parseFloat(wallet?.balance || "0").toLocaleString()}`}
              </div>
              <p className="text-xs text-muted-foreground">Available for investment</p>
            </CardContent>
          </Card>

          <Card data-testid="investments-card" className="mobile-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Active Investments</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold" data-testid="investments-count">
                {investmentsLoading ? "Loading..." : investments?.length || 0}
              </div>
              <p className="text-xs text-muted-foreground">Portfolio positions</p>
            </CardContent>
          </Card>

          <Card data-testid="portfolio-value-card" className="mobile-card sm:col-span-2 lg:col-span-1">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs sm:text-sm font-medium">Portfolio Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-xl sm:text-2xl font-bold" data-testid="portfolio-value">
                {investmentsLoading ? "Loading..." : 
                  `$${investments?.reduce((sum, inv) => 
                    sum + parseFloat(inv.totalValue || "0"), 0).toLocaleString() || "0"}`
                }
              </div>
              <p className="text-xs text-muted-foreground">Total investment value</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {/* Investment Form */}
          <Card data-testid="investment-form" className="mobile-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                <PlusCircle className="h-5 w-5" />
                Make New Investment
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Invest in cryptocurrencies and grow your portfolio
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleInvestment} className="space-y-4">
                <div>
                  <Label htmlFor="crypto-select" className="text-sm sm:text-base">Select Cryptocurrency</Label>
                  <select
                    id="crypto-select"
                    value={selectedCrypto}
                    onChange={(e) => setSelectedCrypto(e.target.value)}
                    className="w-full mt-1 p-3 sm:p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue touch-friendly"
                    data-testid="input-crypto-select"
                  >
                    <option value="bitcoin">Bitcoin (BTC)</option>
                    <option value="ethereum">Ethereum (ETH)</option>
                    <option value="ripple">Ripple (XRP)</option>
                  </select>
                </div>
                
                <div>
                  <Label htmlFor="investment-amount" className="text-sm sm:text-base">Investment Amount ($)</Label>
                  <Input
                    id="investment-amount"
                    type="number"
                    placeholder="Enter amount in USD"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                    min="1"
                    step="0.01"
                    className="touch-friendly"
                    data-testid="input-investment-amount"
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand-blue hover:bg-blue-700 touch-friendly"
                  disabled={createInvestmentMutation.isPending}
                  data-testid="button-create-investment"
                >
                  {createInvestmentMutation.isPending ? "Creating Investment..." : "Invest Now"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Recent Transactions */}
          <Card data-testid="transactions-list" className="mobile-card">
            <CardHeader>
              <CardTitle className="text-lg sm:text-xl">Recent Transactions</CardTitle>
              <CardDescription className="text-sm sm:text-base">Your latest investment activities</CardDescription>
            </CardHeader>
            <CardContent>
              {transactionsLoading ? (
                <div className="text-center py-4">Loading transactions...</div>
              ) : transactions && transactions.length > 0 ? (
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((transaction, index) => (
                    <div key={transaction.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3 bg-gray-50 rounded-lg gap-2 sm:gap-0" data-testid={`transaction-${index}`}>
                      <div className="flex-1">
                        <p className="font-medium capitalize text-sm sm:text-base">{transaction.type}</p>
                        <p className="text-xs sm:text-sm text-gray-600 truncate">{transaction.description}</p>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className={`font-medium text-sm sm:text-base ${
                          transaction.type === 'buy' || transaction.type === 'deposit' 
                            ? 'text-profit-green' 
                            : 'text-loss-red'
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
                  <p className="text-sm sm:text-base">No transactions yet</p>
                  <p className="text-xs sm:text-sm">Start investing to see your transaction history</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Portfolio Overview */}
        {investments && investments.length > 0 && (
          <Card className="mt-8" data-testid="portfolio-overview">
            <CardHeader>
              <CardTitle>Your Portfolio</CardTitle>
              <CardDescription>Current investment positions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {investments.map((investment, index) => (
                  <div key={investment.id} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg" data-testid={`investment-${index}`}>
                    <div>
                      <h4 className="font-medium">{investment.assetName} ({investment.assetSymbol})</h4>
                      <p className="text-sm text-gray-600">
                        Quantity: {parseFloat(investment.quantity).toFixed(6)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-medium">${parseFloat(investment.totalValue || "0").toFixed(2)}</p>
                      <p className="text-sm text-gray-600">
                        Purchase: ${parseFloat(investment.purchasePrice).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <Footer />
      <ChatWidget />
    </div>
  );
}
