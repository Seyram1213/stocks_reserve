import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, TrendingUp, Menu, X, Wallet, LogOut, User, Shield } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

function AuthUserMenu() {
  const { user, logoutMutation } = useAuth();
  const [, navigate] = useLocation();

  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        // Redirect to home page after successful logout
        navigate('/');
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2" data-testid="button-user-menu">
          <User className="h-4 w-4" />
          {user?.firstName || user?.username}
          <ChevronDown className="h-3 w-3" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem asChild>
          <Link href="/wallet" className="flex items-center gap-2">
            <Wallet className="h-4 w-4" />
            My Wallet
          </Link>
        </DropdownMenuItem>
        {user?.role === "admin" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/admin" className="flex items-center gap-2">
                <Shield className="h-4 w-4" />
                Admin Dashboard
              </Link>
            </DropdownMenuItem>
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          className="flex items-center gap-2 text-red-600"
          data-testid="button-logout"
        >
          <LogOut className="h-4 w-4" />
          {logoutMutation.isPending ? "Logging out..." : "Logout"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50" data-testid="header-main">
      <div className="max-w-7xl mx-auto mobile-container">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo Section */}
          <Link href="/" className="flex items-center touch-target">
            <div className="flex items-center space-x-2 sm:space-x-3" data-testid="logo-brand">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white h-4 w-4 sm:h-5 sm:w-5" />
              </div>
              <div className="hidden xs:block sm:block">
                <h1 className="text-lg sm:text-xl font-bold text-brand-navy">Stocks Reserve</h1>
                <p className="text-xs text-gray-500 hidden sm:block">Investment Platform</p>
              </div>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8" data-testid="nav-desktop">
            <Link 
              href="/" 
              className={`transition-colors font-medium ${
                isActive('/') ? 'text-brand-blue' : 'text-gray-700 hover:text-brand-blue'
              }`}
              data-testid="link-home"
            >
              Home
            </Link>
            
            {/* Wallet Link - Only for authenticated users */}
            {!isLoading && isAuthenticated && (
              <Link 
                href="/wallet" 
                className={`transition-colors font-medium flex items-center gap-1 ${
                  isActive('/wallet') ? 'text-brand-blue' : 'text-gray-700 hover:text-brand-blue'
                }`}
                data-testid="link-wallet"
              >
                <Wallet className="h-4 w-4" />
                Wallet
              </Link>
            )}
            
            {/* Company Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="text-gray-700 hover:text-brand-blue transition-colors font-medium flex items-center" data-testid="dropdown-company">
                Company <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/about" data-testid="link-about">About Us</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/plans-policy" data-testid="link-plans">Plans & Policy</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/news-announcements" data-testid="link-news">News & Announcements</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/terms-conditions" data-testid="link-terms">Terms & Conditions</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/faqs" data-testid="link-faqs">FAQs</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Services Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="text-gray-700 hover:text-brand-blue transition-colors font-medium flex items-center" data-testid="dropdown-services">
                Services <ChevronDown className="ml-1 h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/services#cryptocurrency" data-testid="link-services-cryptocurrency">Cryptocurrency</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#real-estate" data-testid="link-real-estate">Real Estate</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#forex" data-testid="link-forex">Foreign Exchange</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#oil-gas" data-testid="link-oil-gas">Oil & Gas</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#gold" data-testid="link-gold">Gold & Precious Metals</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#cannabis" data-testid="link-cannabis">Cannabis Industry</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#agriculture" data-testid="link-agriculture">Agricultural Farming</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/services#portfolio" data-testid="link-portfolio">Portfolio Management</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Link 
              href="/contact" 
              className={`transition-colors font-medium ${
                isActive('/contact') ? 'text-brand-blue' : 'text-gray-700 hover:text-brand-blue'
              }`}
              data-testid="link-contact"
            >
              Contact Us
            </Link>
          </nav>

          {/* CTA Button and Controls */}
          <div className="flex items-center space-x-2 sm:space-x-4" data-testid="header-actions">
            {/* Language Selector - Hidden on mobile */}
            <select className="hidden sm:block bg-white border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue touch-friendly" data-testid="select-language">
              <option>EN</option>
              <option>ES</option>
              <option>FR</option>
              <option>DE</option>
            </select>
            
            {!isLoading && !isAuthenticated ? (
              <Link href="/auth">
                <Button 
                  className="bg-brand-blue hover:bg-blue-700 text-white px-3 py-2 sm:px-6 sm:py-2 rounded-lg font-medium transition-colors text-sm sm:text-base touch-friendly"
                  data-testid="button-get-started"
                >
                  <span className="hidden sm:inline">Get Started</span>
                  <span className="sm:hidden">Join</span>
                </Button>
              </Link>
            ) : !isLoading ? (
              <AuthUserMenu />
            ) : null}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden touch-target p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="text-gray-700 h-5 w-5" />
              ) : (
                <Menu className="text-gray-700 h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4 bg-white" data-testid="nav-mobile">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                className="text-gray-700 hover:text-brand-blue font-medium py-3 px-2 rounded-lg hover:bg-gray-50 transition-colors touch-friendly" 
                data-testid="mobile-link-home"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              
              {/* Mobile Wallet Link - Only for authenticated users */}
              {!isLoading && isAuthenticated && (
                <Link 
                  href="/wallet" 
                  className="text-gray-700 hover:text-brand-blue font-medium flex items-center gap-2 py-3 px-2 rounded-lg hover:bg-gray-50 transition-colors touch-friendly" 
                  data-testid="mobile-link-wallet"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Wallet className="h-4 w-4" />
                  My Wallet
                </Link>
              )}
              
              <Link 
                href="/about" 
                className="text-gray-700 hover:text-brand-blue font-medium py-3 px-2 rounded-lg hover:bg-gray-50 transition-colors touch-friendly" 
                data-testid="mobile-link-about"
                onClick={() => setMobileMenuOpen(false)}
              >
                About Us
              </Link>
              <Link 
                href="/services" 
                className="text-gray-700 hover:text-brand-blue font-medium py-3 px-2 rounded-lg hover:bg-gray-50 transition-colors touch-friendly" 
                data-testid="mobile-link-services"
                onClick={() => setMobileMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                href="/contact" 
                className="text-gray-700 hover:text-brand-blue font-medium py-3 px-2 rounded-lg hover:bg-gray-50 transition-colors touch-friendly" 
                data-testid="mobile-link-contact"
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact Us
              </Link>
              
              {/* Mobile Language Selector */}
              <div className="py-3 px-2">
                <label className="text-sm font-medium text-gray-700 block mb-2">Language</label>
                <select className="w-full bg-white border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue touch-friendly" data-testid="select-language-mobile">
                  <option>English</option>
                  <option>Español</option>
                  <option>Français</option>
                  <option>Deutsch</option>
                </select>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
