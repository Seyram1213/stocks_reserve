import React, { useState, useEffect } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SplashScreen } from "@/components/SplashScreen";
import { useAuth } from "@/hooks/useAuth";
import Landing from "@/pages/landing";
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Contact from "@/pages/contact";
import Wallet from "@/pages/wallet";
import Auth from "@/pages/auth";
import Admin from "@/pages/admin";
import ResetPassword from "@/pages/reset-password";
import NotFound from "@/pages/not-found";
import PlansPolicy from "@/pages/plans-policy";
import NewsAnnouncements from "@/pages/news-announcements";
import TermsConditions from "@/pages/terms-conditions";
import FAQs from "@/pages/faqs";

function Router() {
  const { isAuthenticated, isLoading } = useAuth();
  const [showSplash, setShowSplash] = useState(true);
  
  // Hide splash screen after auth loads or timeout
  useEffect(() => {
    if (!isLoading) {
      // Small delay to ensure smooth transition
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  // Show splash screen during initial loading or forced display
  if (isLoading || showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <Switch>
      <Route path="/auth" component={Auth} />
      <Route path="/reset-password" component={ResetPassword} />
      {!isAuthenticated ? (
        <>
          <Route path="/" component={Landing} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/contact" component={Contact} />
          <Route path="/plans-policy" component={PlansPolicy} />
          <Route path="/news-announcements" component={NewsAnnouncements} />
          <Route path="/terms-conditions" component={TermsConditions} />
          <Route path="/faqs" component={FAQs} />
        </>
      ) : (
        <>
          <Route path="/" component={Home} />
          <Route path="/dashboard" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/contact" component={Contact} />
          <Route path="/wallet" component={Wallet} />
          <Route path="/admin" component={Admin} />
          <Route path="/plans-policy" component={PlansPolicy} />
          <Route path="/news-announcements" component={NewsAnnouncements} />
          <Route path="/terms-conditions" component={TermsConditions} />
          <Route path="/faqs" component={FAQs} />
        </>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
