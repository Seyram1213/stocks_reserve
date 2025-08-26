import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import naturalMeetingImage from "@assets/generated_images/Natural_realistic_investment_meeting_e5865a7b.png";

export default function Hero() {
  const { isAuthenticated, isLoading } = useAuth();
  
  // Single hero image
  const heroImage = {
    url: naturalMeetingImage,
    title: 'Professional Investment Consultation',
    description: 'Expert financial advisors and personalized investment strategies for your success'
  };

  return (
    <section className="relative bg-gradient-to-r from-brand-navy to-brand-blue overflow-hidden" data-testid="hero-section">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('${heroImage.url}')`
        }}
        data-testid="hero-image"
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 z-10">
        <div className="max-w-3xl">
          {/* Platform Badge */}
          <div className="inline-flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-4" data-testid="platform-badge">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">{heroImage.title}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight" data-testid="hero-title">
            Trusted Excellence, <br/>
            <span className="text-blue-300">Decade Strong</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 leading-relaxed" data-testid="hero-description">
            {heroImage.description}. 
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
    </section>
  );
}