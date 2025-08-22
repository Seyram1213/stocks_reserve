import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Hero() {
  const { isAuthenticated, isLoading } = useAuth();

  return (
    <section className="relative bg-gradient-to-r from-brand-navy to-brand-blue" data-testid="hero-section">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      {/* Background image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')`
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" data-testid="hero-title">
            Trusted Excellence, <br/>
            <span className="text-blue-300">Decade Strong</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed" data-testid="hero-description">
            Invest in the future of finance with our comprehensive cryptocurrency platform. 
            Build your portfolio with confidence and join thousands of successful investors.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {!isLoading && !isAuthenticated ? (
              <>
                <Button 
                  className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-hero-get-started"
                >
                  Get Started Today
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors"
                  onClick={() => window.location.href = '/api/login'}
                  data-testid="button-hero-portfolio"
                >
                  View Portfolio
                </Button>
              </>
            ) : !isLoading ? (
              <>
                <Button 
                  className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  data-testid="button-hero-dashboard"
                >
                  View Dashboard
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors"
                  data-testid="button-hero-invest"
                >
                  Start Investing
                </Button>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
        <button 
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          data-testid="button-hero-prev"
        >
          <ChevronLeft />
        </button>
      </div>
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <button 
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          data-testid="button-hero-next"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
