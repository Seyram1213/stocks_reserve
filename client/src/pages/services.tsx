import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Link, useLocation } from "wouter";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Bitcoin, 
  Home, 
  ArrowRightLeft, 
  Flame, 
  Coins, 
  Leaf, 
  Sprout, 
  TrendingUp,
  Shield,
  Clock,
  Users
} from "lucide-react";

const services = [
  {
    id: "cryptocurrency",
    title: "Cryptocurrency",
    description: "Trade Bitcoin, Ethereum, and 100+ digital currencies with competitive rates and advanced security.",
    icon: Bitcoin,
    color: "bg-orange-500",
    features: ["100+ Cryptocurrencies", "Real-time Trading", "Cold Storage Security", "Low Fees"],
    minInvestment: "$10"
  },
  {
    id: "real-estate",
    title: "Real Estate",
    description: "Invest in premium real estate properties worldwide with fractional ownership opportunities.",
    icon: Home,
    color: "bg-green-600",
    features: ["Global Properties", "Fractional Ownership", "Professional Management", "Steady Returns"],
    minInvestment: "$1,000"
  },
  {
    id: "forex",
    title: "Foreign Exchange",
    description: "Trade major currency pairs with advanced tools and real-time market analytics.",
    icon: ArrowRightLeft,
    color: "bg-purple-600",
    features: ["Major Currency Pairs", "24/5 Trading", "Advanced Charts", "Expert Analysis"],
    minInvestment: "$100"
  },
  {
    id: "oil-gas",
    title: "Oil & Gas",
    description: "Energy sector investments with exposure to global oil and gas markets.",
    icon: Flame,
    color: "bg-red-600",
    features: ["Global Energy Markets", "Commodity Trading", "Risk Management", "Market Insights"],
    minInvestment: "$500"
  },
  {
    id: "gold",
    title: "Gold & Precious Metals",
    description: "Secure your wealth with precious metals and commodities trading.",
    icon: Coins,
    color: "bg-yellow-600",
    features: ["Physical Gold", "Silver & Platinum", "Secure Storage", "Inflation Hedge"],
    minInvestment: "$250"
  },
  {
    id: "cannabis",
    title: "Cannabis Industry",
    description: "Emerging market opportunities in the legal cannabis industry worldwide.",
    icon: Leaf,
    color: "bg-green-500",
    features: ["Legal Markets Only", "Growth Potential", "Diversified Exposure", "Regulatory Compliance"],
    minInvestment: "$500"
  },
  {
    id: "agriculture",
    title: "Agricultural Farming",
    description: "Sustainable agriculture investments with focus on food security and innovation.",
    icon: Sprout,
    color: "bg-orange-600",
    features: ["Sustainable Farming", "Food Security", "Technology Integration", "Environmental Impact"],
    minInvestment: "$1,000"
  },
  {
    id: "portfolio",
    title: "Portfolio Management",
    description: "Professional portfolio management with AI-driven insights and personalized strategies.",
    icon: TrendingUp,
    color: "bg-indigo-600",
    features: ["AI-Driven Insights", "Personal Manager", "Risk Assessment", "Regular Rebalancing"],
    minInvestment: "$5,000"
  }
];

export default function Services() {
  const { isAuthenticated, isLoading } = useAuth();
  const [, navigate] = useLocation();

  // Smooth scroll to section when page loads with hash
  useEffect(() => {
    if (window.location.hash) {
      const element = document.getElementById(window.location.hash.slice(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, []);

  const handleLearnMore = (serviceId: string, serviceTitle: string) => {
    if (!isLoading && isAuthenticated) {
      // Navigate to wallet page with service information
      navigate(`/wallet?service=${serviceId}&title=${encodeURIComponent(serviceTitle)}`);
    } else {
      // Navigate to contact page for more info
      navigate('/contact');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="services-page">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue py-20" data-testid="services-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="services-hero-title">
            Investment Services
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto" data-testid="services-hero-description">
            Diversify your portfolio with our comprehensive range of investment opportunities 
            across traditional and digital assets. Professional-grade tools and expert guidance 
            for every investor.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16" data-testid="services-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <Card 
                  key={service.id}
                  id={service.id}
                  className="hover:shadow-lg transition-shadow duration-200 scroll-mt-24"
                  data-testid={`service-card-${service.id}`}
                >
                  <CardHeader>
                    <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="text-white h-6 w-6" />
                    </div>
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-3 mb-4">
                      <div className="text-sm">
                        <span className="font-semibold text-gray-900">Min. Investment: </span>
                        <span className="text-brand-blue font-medium">{service.minInvestment}</span>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-2">Key Features:</h4>
                        <ul className="space-y-1">
                          {service.features.map((feature, featureIndex) => (
                            <li key={featureIndex} className="text-xs text-gray-600 flex items-center">
                              <span className="w-1.5 h-1.5 bg-brand-blue rounded-full mr-2"></span>
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full bg-brand-blue hover:bg-blue-700 text-sm"
                      onClick={() => handleLearnMore(service.id, service.title)}
                      data-testid={`button-learn-more-${service.id}`}
                    >
                      {!isLoading && isAuthenticated ? 'Start Investing' : 'Learn More'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white" data-testid="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="features-title">
              Why Choose Our Investment Services?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto" data-testid="features-description">
              We provide comprehensive investment solutions backed by cutting-edge technology, 
              expert analysis, and unwavering commitment to your financial success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="feature-security">
              <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Advanced Security</h3>
              <p className="text-gray-600">
                Bank-level security protocols, multi-factor authentication, and insurance coverage 
                for your investments across all asset classes.
              </p>
            </div>

            <div className="text-center" data-testid="feature-support">
              <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">24/7 Market Access</h3>
              <p className="text-gray-600">
                Trade and monitor your investments around the clock with our global market access 
                and continuous customer support.
              </p>
            </div>

            <div className="text-center" data-testid="feature-expertise">
              <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Guidance</h3>
              <p className="text-gray-600">
                Professional investment advisors and market analysts provide personalized guidance 
                for your investment strategy and portfolio optimization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investment Process */}
      <section className="py-16 bg-gray-50" data-testid="investment-process">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="process-title">
              How to Get Started
            </h2>
            <p className="text-lg text-gray-600" data-testid="process-description">
              Begin your investment journey in just a few simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="step-1">
              <div className="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                1
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Create Account</h3>
              <p className="text-gray-600 text-sm">
                Sign up and complete your profile with secure verification process.
              </p>
            </div>

            <div className="text-center" data-testid="step-2">
              <div className="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                2
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Fund Your Account</h3>
              <p className="text-gray-600 text-sm">
                Deposit funds using bank transfer, card, or cryptocurrency.
              </p>
            </div>

            <div className="text-center" data-testid="step-3">
              <div className="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                3
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Choose Investments</h3>
              <p className="text-gray-600 text-sm">
                Select from our wide range of investment opportunities and strategies.
              </p>
            </div>

            <div className="text-center" data-testid="step-4">
              <div className="w-12 h-12 bg-brand-blue text-white rounded-full flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                4
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Monitor & Grow</h3>
              <p className="text-gray-600 text-sm">
                Track your portfolio performance and optimize your investment strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brand-blue" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" data-testid="cta-title">
            Ready to Diversify Your Portfolio?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto" data-testid="cta-description">
            Join thousands of investors who trust Stocks Reserve with their financial future. 
            Start with any amount and grow your wealth across multiple asset classes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {!isLoading && !isAuthenticated ? (
              <Link href="/auth">
                <Button 
                  size="lg"
                  className="bg-white text-brand-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                  data-testid="cta-get-started"
                >
                  Start Investing Today
                </Button>
              </Link>
            ) : !isLoading ? (
              <Button 
                size="lg"
                className="bg-white text-brand-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
                onClick={() => navigate('/wallet')}
                data-testid="cta-get-started"
              >
                Go to Wallet
              </Button>
            ) : null}
            <Link href="/about">
              <Button 
                size="lg"
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-brand-blue px-8 py-4 text-lg font-semibold"
                data-testid="cta-learn-more"
              >
                Learn More
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
}
