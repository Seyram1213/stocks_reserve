import Header from "@/components/Header";
import Hero from "@/components/Hero";
import MarketTicker from "@/components/MarketTicker";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Button } from "@/components/ui/button";
import { Check, Shield, Users, Clock } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-50" data-testid="landing-page">
      <Header />
      <Hero />
      <MarketTicker />
      
      {/* About Section */}
      <section className="py-16 bg-white" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6" data-testid="about-title">
                ABOUT US – Transfer & Exchange Your Money
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed" data-testid="about-description">
                Stocks Reserve is your trusted partner in the world of digital investments. 
                With over a decade of excellence in financial services, we provide secure, 
                reliable, and profitable investment opportunities across multiple asset classes.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white h-3 w-3" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900" data-testid="feature-secure-title">Secure & Regulated</h4>
                    <p className="text-gray-600" data-testid="feature-secure-description">Licensed and regulated financial services with bank-level security</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white h-3 w-3" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900" data-testid="feature-support-title">24/7 Support</h4>
                    <p className="text-gray-600" data-testid="feature-support-description">Round-the-clock customer support and trading assistance</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Check className="text-white h-3 w-3" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900" data-testid="feature-global-title">Global Access</h4>
                    <p className="text-gray-600" data-testid="feature-global-description">Investment opportunities worldwide with multi-language support</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional team meeting" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="about-image"
              />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-gray-50 rounded-lg p-4" data-testid="stat-users">
                  <div className="text-2xl font-bold text-brand-blue">250K+</div>
                  <div className="text-sm text-gray-600">Active Users</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4" data-testid="stat-assets">
                  <div className="text-2xl font-bold text-brand-blue">$2.5B+</div>
                  <div className="text-sm text-gray-600">Assets Managed</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4" data-testid="stat-experience">
                  <div className="text-2xl font-bold text-brand-blue">10+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gray-50" data-testid="trust-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4" data-testid="trust-title">
              Why Choose Stocks Reserve?
            </h2>
            <p className="text-lg text-gray-600" data-testid="trust-description">
              Trusted by investors worldwide for our commitment to security, transparency, and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center" data-testid="trust-security">
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Digital security and encryption" 
                className="rounded-xl shadow-lg w-full h-48 object-cover mb-6"
              />
              <div className="flex justify-center mb-4">
                <Shield className="h-12 w-12 text-brand-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Bank-Level Security</h3>
              <p className="text-gray-600">
                Advanced encryption, multi-factor authentication, and cold storage protection 
                for your digital assets.
              </p>
            </div>

            <div className="text-center" data-testid="trust-analysis">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Financial analysts and data analysis" 
                className="rounded-xl shadow-lg w-full h-48 object-cover mb-6"
              />
              <div className="flex justify-center mb-4">
                <Users className="h-12 w-12 text-brand-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Expert Analysis</h3>
              <p className="text-gray-600">
                Professional market analysis and investment insights from our team of 
                certified financial experts.
              </p>
            </div>

            <div className="text-center" data-testid="trust-support">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Customer service and support" 
                className="rounded-xl shadow-lg w-full h-48 object-cover mb-6"
              />
              <div className="flex justify-center mb-4">
                <Clock className="h-12 w-12 text-brand-blue" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">24/7 Support</h3>
              <p className="text-gray-600">
                Round-the-clock customer support with dedicated account managers 
                for premium investors.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-brand-blue" data-testid="cta-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6" data-testid="cta-title">
            Ready to Start Your Investment Journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto" data-testid="cta-description">
            Join thousands of successful investors who trust Stocks Reserve with their financial future.
          </p>
          <Button 
            size="lg"
            className="bg-white text-brand-blue hover:bg-gray-100 px-8 py-4 text-lg font-semibold"
            onClick={() => window.location.href = '/api/login'}
            data-testid="cta-get-started"
          >
            Get Started Today
          </Button>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
}
