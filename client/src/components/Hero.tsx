import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useState, useEffect } from "react";
import analyticsImage from "@assets/generated_images/Clear_professional_analytics_dashboard_e12ecb42.png";
import cryptoTradingImage from "@assets/generated_images/Clear_cryptocurrency_trading_interface_34c4e3e7.png";
import portfolioImage from "@assets/generated_images/Clear_portfolio_management_dashboard_da39dcfd.png";
import financialGrowthImage from "@assets/generated_images/Clear_financial_growth_charts_ffb064ec.png";
import investmentSuccessImage from "@assets/generated_images/Clear_investment_success_visualization_6692558f.png";

export default function Hero() {
  const { isAuthenticated, isLoading } = useAuth();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Multiple hero images showcasing different aspects
  const heroImages = [
    {
      url: cryptoTradingImage,
      title: 'Cryptocurrency Trading',
      description: 'Advanced trading tools and real-time market data'
    },
    {
      url: portfolioImage,
      title: 'Portfolio Management',
      description: 'Track and manage your investments efficiently'
    },
    {
      url: financialGrowthImage,
      title: 'Financial Growth',
      description: 'Build wealth with our comprehensive platform'
    },
    {
      url: analyticsImage,
      title: 'Market Analytics',
      description: 'Data-driven insights for smarter decisions'
    },
    {
      url: investmentSuccessImage,
      title: 'Investment Success',
      description: 'Join thousands of successful investors'
    }
  ];

  // Auto-advance images every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [heroImages.length]);

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => (prevIndex - 1 + heroImages.length) % heroImages.length);
  };

  return (
    <section className="relative bg-gradient-to-r from-brand-navy to-brand-blue overflow-hidden" data-testid="hero-section">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      {/* Background Images Carousel */}
      <div className="absolute inset-0">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${
              index === currentImageIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url('${image.url}')`
            }}
            data-testid={`hero-image-${index}`}
          ></div>
        ))}
      </div>

      {/* Image Navigation Dots */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-10">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentImageIndex(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentImageIndex 
                ? 'bg-white' 
                : 'bg-white bg-opacity-50 hover:bg-opacity-75'
            }`}
            data-testid={`hero-dot-${index}`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 z-10">
        <div className="max-w-3xl">
          {/* Current Image Badge */}
          <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4" data-testid="image-badge">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">{heroImages[currentImageIndex].title}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" data-testid="hero-title">
            Trusted Excellence, <br/>
            <span className="text-blue-300">Decade Strong</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed" data-testid="hero-description">
            {heroImages[currentImageIndex].description}. 
            Build your portfolio with confidence and join thousands of successful investors worldwide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {!isLoading && !isAuthenticated ? (
              <>
                <Button 
                  className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  onClick={() => window.location.href = '/faqs'}
                  data-testid="button-hero-faqs"
                >
                  FAQs
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors"
                  onClick={() => window.location.href = '/about'}
                  data-testid="button-hero-about"
                >
                  About Us
                </Button>
              </>
            ) : !isLoading ? (
              <>
                <Button 
                  className="bg-white text-brand-blue px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  onClick={() => window.location.href = '/home'}
                  data-testid="button-hero-dashboard"
                >
                  View Dashboard
                </Button>
                <Button 
                  variant="outline"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-brand-blue transition-colors"
                  onClick={() => window.location.href = '/wallet'}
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
          onClick={prevImage}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          data-testid="button-hero-prev"
          aria-label="Previous image"
        >
          <ChevronLeft />
        </button>
      </div>
      <div className="absolute right-4 top-1/2 transform -translate-y-1/2">
        <button 
          onClick={nextImage}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors"
          data-testid="button-hero-next"
          aria-label="Next image"
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
