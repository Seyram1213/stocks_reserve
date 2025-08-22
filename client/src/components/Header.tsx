import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, TrendingUp, Menu, X, Wallet } from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();

  const isActive = (path: string) => location === path;

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50" data-testid="header-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <Link href="/" className="flex items-center">
            <div className="flex items-center space-x-3" data-testid="logo-brand">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-brand-navy">Stocks Reserve</h1>
                <p className="text-xs text-gray-500">Investment Platform</p>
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
                <DropdownMenuItem>
                  <span data-testid="link-plans">Plans & Policy</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-news">News & Announcements</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-terms">Terms & Conditions</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-faqs">FAQs</span>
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
                  <Link href="/services" data-testid="link-services">Cryptocurrency</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-real-estate">Real Estate</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-forex">Foreign Exchange</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-oil-gas">Oil & Gas</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-gold">Gold</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-cannabis">Cannabis</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <span data-testid="link-agriculture">Agricultural Farming</span>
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
          <div className="flex items-center space-x-4" data-testid="header-actions">
            {/* Language Selector */}
            <select className="bg-white border border-gray-300 rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue" data-testid="select-language">
              <option>EN</option>
              <option>ES</option>
              <option>FR</option>
              <option>DE</option>
            </select>
            
            {!isLoading && !isAuthenticated ? (
              <Button 
                className="bg-brand-blue hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            ) : !isLoading ? (
              <Button 
                variant="outline"
                onClick={() => window.location.href = '/api/logout'}
                data-testid="button-logout"
              >
                Logout
              </Button>
            ) : null}

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? (
                <X className="text-gray-700" />
              ) : (
                <Menu className="text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 py-4" data-testid="nav-mobile">
            <nav className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-700 hover:text-brand-blue font-medium" data-testid="mobile-link-home">
                Home
              </Link>
              
              {/* Mobile Wallet Link - Only for authenticated users */}
              {!isLoading && isAuthenticated && (
                <Link href="/wallet" className="text-gray-700 hover:text-brand-blue font-medium flex items-center gap-2" data-testid="mobile-link-wallet">
                  <Wallet className="h-4 w-4" />
                  My Wallet
                </Link>
              )}
              
              <Link href="/about" className="text-gray-700 hover:text-brand-blue font-medium" data-testid="mobile-link-about">
                About Us
              </Link>
              <Link href="/services" className="text-gray-700 hover:text-brand-blue font-medium" data-testid="mobile-link-services">
                Services
              </Link>
              <Link href="/contact" className="text-gray-700 hover:text-brand-blue font-medium" data-testid="mobile-link-contact">
                Contact Us
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
