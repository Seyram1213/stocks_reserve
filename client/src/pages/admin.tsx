import React, { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { Shield, Users, Wallet, TrendingUp, Receipt, Trash2, Edit, Save, X, Menu } from "lucide-react";
import type { User, Wallet as WalletType, Investment, Transaction } from "@shared/schema";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function AdminPage() {
  const [, setLocation] = useLocation();
  const { user, isLoading } = useAuth();
  const { toast } = useToast();
  const [editingWallet, setEditingWallet] = useState<string | null>(null);
  const [editingTransaction, setEditingTransaction] = useState<string | null>(null);
  const [editingInvestment, setEditingInvestment] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<any>({});

  // Redirect if not admin
  useEffect(() => {
    if (!isLoading && (!user || user.role !== "admin")) {
      toast({
        title: "Access Denied",
        description: "Admin privileges required to access this page.",
        variant: "destructive",
      });
      setLocation("/");
    }
  }, [user, isLoading, setLocation, toast]);

  // Fetch admin data
  const { data: users, isLoading: usersLoading } = useQuery<User[]>({
    queryKey: ["/api/admin/users"],
    enabled: !!(user && user.role === "admin"),
  });

  const { data: wallets, isLoading: walletsLoading } = useQuery<WalletType[]>({
    queryKey: ["/api/admin/wallets"],
    enabled: !!(user && user.role === "admin"),
  });

  const { data: investments, isLoading: investmentsLoading } = useQuery<Investment[]>({
    queryKey: ["/api/admin/investments"],
    enabled: !!(user && user.role === "admin"),
  });

  const { data: transactions, isLoading: transactionsLoading } = useQuery<Transaction[]>({
    queryKey: ["/api/admin/transactions"],
    enabled: !!(user && user.role === "admin"),
  });

  // Mutations
  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: string }) => {
      const res = await apiRequest("PATCH", `/api/admin/users/${userId}/role`, { role });
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({
        title: "Role Updated",
        description: "User role has been updated successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Update Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: async (userId: string) => {
      await apiRequest("DELETE", `/api/admin/users/${userId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/users"] });
      toast({
        title: "User Deleted",
        description: "User has been deleted successfully.",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Delete Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Wallet mutations
  const updateWalletMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const res = await apiRequest("PATCH", `/api/admin/wallets/${id}`, updates);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/wallets"] });
      setEditingWallet(null);
      setEditValues({});
      toast({ title: "Success", description: "Wallet updated successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" });
    },
  });

  const deleteWalletMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/wallets/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/wallets"] });
      toast({ title: "Success", description: "Wallet deleted successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Delete Failed", description: error.message, variant: "destructive" });
    },
  });

  // Transaction mutations
  const updateTransactionMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const res = await apiRequest("PATCH", `/api/admin/transactions/${id}`, updates);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/transactions"] });
      setEditingTransaction(null);
      setEditValues({});
      toast({ title: "Success", description: "Transaction updated successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" });
    },
  });

  const deleteTransactionMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/transactions/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/transactions"] });
      toast({ title: "Success", description: "Transaction deleted successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Delete Failed", description: error.message, variant: "destructive" });
    },
  });

  // Investment mutations
  const updateInvestmentMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: any }) => {
      const res = await apiRequest("PATCH", `/api/admin/investments/${id}`, updates);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/investments"] });
      setEditingInvestment(null);
      setEditValues({});
      toast({ title: "Success", description: "Investment updated successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" });
    },
  });

  const deleteInvestmentMutation = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("DELETE", `/api/admin/investments/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/investments"] });
      toast({ title: "Success", description: "Investment deleted successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Delete Failed", description: error.message, variant: "destructive" });
    },
  });

  const handleRoleToggle = (userId: string, currentRole: string | null) => {
    const newRole = currentRole === "admin" ? "user" : "admin";
    updateRoleMutation.mutate({ userId, role: newRole });
  };

  const handleDeleteUser = (userId: string) => {
    if (confirm("Are you sure you want to delete this user? This action cannot be undone.")) {
      deleteUserMutation.mutate(userId);
    }
  };

  const startEdit = (type: string, id: string, currentValues: any) => {
    if (type === "wallet") setEditingWallet(id);
    else if (type === "transaction") setEditingTransaction(id);
    else if (type === "investment") setEditingInvestment(id);
    setEditValues(currentValues);
  };

  const cancelEdit = () => {
    setEditingWallet(null);
    setEditingTransaction(null);
    setEditingInvestment(null);
    setEditValues({});
  };

  const saveEdit = (type: string, id: string) => {
    if (type === "wallet") {
      updateWalletMutation.mutate({ id, updates: editValues });
    } else if (type === "transaction") {
      updateTransactionMutation.mutate({ id, updates: editValues });
    } else if (type === "investment") {
      updateInvestmentMutation.mutate({ id, updates: editValues });
    }
  };

  if (isLoading || !user || user.role !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Admin Access Required</h1>
          <p className="text-gray-600">Checking permissions...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      {/* Admin Header */}
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto mobile-container py-4 sm:py-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0">
            <div className="flex items-center space-x-3">
              <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 text-sm sm:text-base">Manage users and database records</p>
              </div>
            </div>
            <Button onClick={() => setLocation("/")} variant="outline" className="touch-friendly text-sm sm:text-base">
              Back to App
            </Button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{users?.length || 0}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Wallets</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{wallets?.length || 0}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Investments</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{investments?.length || 0}</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
              <Receipt className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{transactions?.length || 0}</div>
            </CardContent>
          </Card>
        </div>

        {/* Data Tables */}
        <Tabs defaultValue="users" className="space-y-4">
          <TabsList>
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="wallets">Wallets</TabsTrigger>
            <TabsTrigger value="investments">Investments</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Users Management</CardTitle>
                <CardDescription>
                  Manage user accounts and roles
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Username</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users?.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.username}</TableCell>
                        <TableCell>{user.email || "—"}</TableCell>
                        <TableCell>{`${user.firstName || ""} ${user.lastName || ""}`.trim() || "—"}</TableCell>
                        <TableCell>
                          <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                            {user.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{new Date(user.createdAt!).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleRoleToggle(user.id, user.role!)}
                              disabled={updateRoleMutation.isPending}
                            >
                              {user.role === "admin" ? "Make User" : "Make Admin"}
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleDeleteUser(user.id)}
                              disabled={deleteUserMutation.isPending}
                            >
                              <Trash2 className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="wallets">
            <Card>
              <CardHeader>
                <CardTitle>Wallets Management</CardTitle>
                <CardDescription>
                  View and edit user wallets and balances
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Wallet ID</TableHead>
                      <TableHead>User ID</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Currency</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {wallets?.map((wallet) => (
                      <TableRow key={wallet.id}>
                        <TableCell className="font-mono text-xs">{wallet.id}</TableCell>
                        <TableCell className="font-mono text-xs">{wallet.userId}</TableCell>
                        <TableCell>
                          {editingWallet === wallet.id ? (
                            <Input
                              type="number"
                              step="0.01"
                              value={editValues.balance || wallet.balance}
                              onChange={(e) => setEditValues({...editValues, balance: e.target.value})}
                              className="w-24"
                            />
                          ) : (
                            <span className="font-bold">${wallet.balance}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {editingWallet === wallet.id ? (
                            <Select 
                              value={editValues.currency || wallet.currency} 
                              onValueChange={(value) => setEditValues({...editValues, currency: value})}
                            >
                              <SelectTrigger className="w-20">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="USD">USD</SelectItem>
                                <SelectItem value="EUR">EUR</SelectItem>
                                <SelectItem value="GBP">GBP</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            wallet.currency
                          )}
                        </TableCell>
                        <TableCell>{new Date(wallet.createdAt!).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {editingWallet === wallet.id ? (
                              <>
                                <Button size="sm" onClick={() => saveEdit("wallet", wallet.id!)} disabled={updateWalletMutation.isPending}>
                                  <Save className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="outline" onClick={cancelEdit}>
                                  <X className="h-3 w-3" />
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button size="sm" variant="outline" onClick={() => startEdit("wallet", wallet.id, wallet)}>
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => {
                                  if (confirm("Delete this wallet?")) deleteWalletMutation.mutate(wallet.id);
                                }}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="investments">
            <Card>
              <CardHeader>
                <CardTitle>Investments Management</CardTitle>
                <CardDescription>
                  View and edit user investments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Asset</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Purchase Price</TableHead>
                      <TableHead>Current Value</TableHead>
                      <TableHead>P&L</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {investments?.map((investment) => (
                      <TableRow key={investment.id}>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Input
                              value={editValues.assetSymbol || investment.assetSymbol}
                              onChange={(e) => setEditValues({...editValues, assetSymbol: e.target.value})}
                              className="w-20"
                            />
                          ) : (
                            <span className="font-medium">{investment.assetSymbol}</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Select 
                              value={editValues.assetType || investment.assetType} 
                              onValueChange={(value) => setEditValues({...editValues, assetType: value})}
                            >
                              <SelectTrigger className="w-28">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="crypto">Crypto</SelectItem>
                                <SelectItem value="stock">Stock</SelectItem>
                                <SelectItem value="real_estate">Real Estate</SelectItem>
                                <SelectItem value="forex">Forex</SelectItem>
                                <SelectItem value="commodity">Commodity</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            investment.assetType
                          )}
                        </TableCell>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Input
                              type="number"
                              step="0.00001"
                              value={editValues.quantity || investment.quantity}
                              onChange={(e) => setEditValues({...editValues, quantity: e.target.value})}
                              className="w-24"
                            />
                          ) : (
                            investment.quantity
                          )}
                        </TableCell>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Input
                              type="number"
                              step="0.01"
                              value={editValues.purchasePrice || investment.purchasePrice}
                              onChange={(e) => setEditValues({...editValues, purchasePrice: e.target.value})}
                              className="w-24"
                            />
                          ) : (
                            `$${investment.purchasePrice}`
                          )}
                        </TableCell>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Input
                              type="number"
                              step="0.01"
                              value={editValues.totalValue || investment.totalValue}
                              onChange={(e) => setEditValues({...editValues, totalValue: e.target.value})}
                              className="w-24"
                            />
                          ) : (
                            `$${investment.totalValue}`
                          )}
                        </TableCell>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Input
                              type="number"
                              step="0.01"
                              value={editValues.profitLoss || investment.profitLoss}
                              onChange={(e) => setEditValues({...editValues, profitLoss: e.target.value})}
                              className="w-24"
                            />
                          ) : (
                            <span className={parseFloat(investment.profitLoss) >= 0 ? "text-green-600" : "text-red-600"}>
                              ${investment.profitLoss}
                            </span>
                          )}
                        </TableCell>
                        <TableCell>
                          {editingInvestment === investment.id ? (
                            <Select 
                              value={editValues.isActive !== undefined ? String(editValues.isActive) : String(investment.isActive)} 
                              onValueChange={(value) => setEditValues({...editValues, isActive: value === "true"})}
                            >
                              <SelectTrigger className="w-20">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="true">Active</SelectItem>
                                <SelectItem value="false">Inactive</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <Badge variant={investment.isActive ? "default" : "secondary"}>
                              {investment.isActive ? "Active" : "Inactive"}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {editingInvestment === investment.id ? (
                              <>
                                <Button size="sm" onClick={() => saveEdit("investment", investment.id)} disabled={updateInvestmentMutation.isPending}>
                                  <Save className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="outline" onClick={cancelEdit}>
                                  <X className="h-3 w-3" />
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button size="sm" variant="outline" onClick={() => startEdit("investment", investment.id, investment)}>
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => {
                                  if (confirm("Delete this investment?")) deleteInvestmentMutation.mutate(investment.id);
                                }}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Transactions Management</CardTitle>
                <CardDescription>
                  View and edit user transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User ID</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Currency</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions?.map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell className="font-mono text-xs">{transaction.userId}</TableCell>
                        <TableCell>
                          {editingTransaction === transaction.id ? (
                            <Select 
                              value={editValues.type || transaction.type} 
                              onValueChange={(value) => setEditValues({...editValues, type: value})}
                            >
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="deposit">Deposit</SelectItem>
                                <SelectItem value="withdrawal">Withdrawal</SelectItem>
                                <SelectItem value="investment">Investment</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <Badge variant={transaction.type === "deposit" ? "default" : "secondary"}>
                              {transaction.type}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {editingTransaction === transaction.id ? (
                            <Input
                              type="number"
                              step="0.01"
                              value={editValues.amount || transaction.amount}
                              onChange={(e) => setEditValues({...editValues, amount: e.target.value})}
                              className="w-24"
                            />
                          ) : (
                            `$${transaction.amount}`
                          )}
                        </TableCell>
                        <TableCell>
                          {editingTransaction === transaction.id ? (
                            <Select 
                              value={editValues.currency || transaction.currency} 
                              onValueChange={(value) => setEditValues({...editValues, currency: value})}
                            >
                              <SelectTrigger className="w-20">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="USD">USD</SelectItem>
                                <SelectItem value="EUR">EUR</SelectItem>
                                <SelectItem value="GBP">GBP</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            transaction.currency
                          )}
                        </TableCell>
                        <TableCell>
                          {editingTransaction === transaction.id ? (
                            <Select 
                              value={editValues.status || transaction.status} 
                              onValueChange={(value) => setEditValues({...editValues, status: value})}
                            >
                              <SelectTrigger className="w-24">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="completed">Completed</SelectItem>
                                <SelectItem value="failed">Failed</SelectItem>
                              </SelectContent>
                            </Select>
                          ) : (
                            <Badge variant={transaction.status === "completed" ? "default" : "secondary"}>
                              {transaction.status}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          {editingTransaction === transaction.id ? (
                            <Input
                              value={editValues.description || transaction.description}
                              onChange={(e) => setEditValues({...editValues, description: e.target.value})}
                              className="w-32"
                            />
                          ) : (
                            transaction.description
                          )}
                        </TableCell>
                        <TableCell>{new Date(transaction.createdAt!).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            {editingTransaction === transaction.id ? (
                              <>
                                <Button size="sm" onClick={() => saveEdit("transaction", transaction.id)} disabled={updateTransactionMutation.isPending}>
                                  <Save className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="outline" onClick={cancelEdit}>
                                  <X className="h-3 w-3" />
                                </Button>
                              </>
                            ) : (
                              <>
                                <Button size="sm" variant="outline" onClick={() => startEdit("transaction", transaction.id, transaction)}>
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="destructive" onClick={() => {
                                  if (confirm("Delete this transaction?")) deleteTransactionMutation.mutate(transaction.id);
                                }}>
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}