import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Card, CardContent } from "@/components/ui/card";
import { Check, Shield, Users, Award, Globe, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50" data-testid="about-page">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue py-20" data-testid="about-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="about-hero-title">
            About Stocks Reserve
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto" data-testid="about-hero-description">
            A decade of trust, innovation, and excellence in financial services. 
            We're committed to empowering investors with cutting-edge technology and professional expertise.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white" data-testid="company-story">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6" data-testid="story-title">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed" data-testid="story-description">
                Founded in 2014, Stocks Reserve emerged from a vision to democratize investment opportunities 
                and make financial markets accessible to everyone. What started as a small fintech startup 
                has grown into a trusted platform serving over 250,000 active investors worldwide.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our journey began with cryptocurrency trading, but we've evolved to offer comprehensive 
                investment solutions across multiple asset classes including real estate, commodities, 
                and traditional securities.
              </p>
              <div className="flex items-center space-x-6">
                <div className="text-center" data-testid="founding-year">
                  <div className="text-3xl font-bold text-brand-blue">2014</div>
                  <div className="text-sm text-gray-600">Founded</div>
                </div>
                <div className="text-center" data-testid="global-reach">
                  <div className="text-3xl font-bold text-brand-blue">50+</div>
                  <div className="text-sm text-gray-600">Countries</div>
                </div>
                <div className="text-center" data-testid="team-size">
                  <div className="text-3xl font-bold text-brand-blue">200+</div>
                  <div className="text-sm text-gray-600">Team Members</div>
                </div>
              </div>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600" 
                alt="Professional team meeting" 
                className="rounded-xl shadow-lg w-full h-auto"
                data-testid="story-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 bg-gray-50" data-testid="mission-values">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="mission-title">
              Our Mission & Values
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto" data-testid="mission-description">
              We believe that everyone deserves access to professional-grade investment opportunities. 
              Our mission is to break down barriers and provide the tools, knowledge, and support 
              needed for financial success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center" data-testid="value-transparency">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Transparency</h3>
                <p className="text-gray-600">
                  Complete transparency in all our operations, fees, and investment processes. 
                  No hidden costs, no surprises.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="value-innovation">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Innovation</h3>
                <p className="text-gray-600">
                  Cutting-edge technology and innovative solutions to stay ahead 
                  in the rapidly evolving financial landscape.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="value-integrity">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Integrity</h3>
                <p className="text-gray-600">
                  Ethical business practices and regulatory compliance to ensure 
                  the highest standards of financial service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 bg-white" data-testid="key-features">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="features-title">
              What Makes Us Different
            </h2>
            <p className="text-lg text-gray-600" data-testid="features-description">
              We combine traditional financial expertise with modern technology to deliver 
              exceptional investment experiences.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="flex items-start space-x-4" data-testid="feature-security">
              <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="text-white h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Bank-Level Security</h4>
                <p className="text-gray-600 text-sm">
                  Multi-layer security protocols, cold storage, and insurance coverage for digital assets.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4" data-testid="feature-support">
              <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="text-white h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">24/7 Expert Support</h4>
                <p className="text-gray-600 text-sm">
                  Round-the-clock customer support with dedicated account managers for premium clients.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4" data-testid="feature-global">
              <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="text-white h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Global Market Access</h4>
                <p className="text-gray-600 text-sm">
                  Access to international markets and investment opportunities worldwide.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4" data-testid="feature-analysis">
              <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="text-white h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Professional Analysis</h4>
                <p className="text-gray-600 text-sm">
                  Market insights and investment recommendations from certified financial analysts.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4" data-testid="feature-technology">
              <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="text-white h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Advanced Technology</h4>
                <p className="text-gray-600 text-sm">
                  AI-powered portfolio optimization and real-time market data analytics.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4" data-testid="feature-compliance">
              <div className="w-8 h-8 bg-brand-blue rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Check className="text-white h-4 w-4" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Regulatory Compliance</h4>
                <p className="text-gray-600 text-sm">
                  Licensed and regulated in multiple jurisdictions with full compliance oversight.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-brand-blue" data-testid="statistics">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4" data-testid="stats-title">
              Trusted by Investors Worldwide
            </h2>
            <p className="text-xl text-blue-100" data-testid="stats-description">
              Our track record speaks for itself
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center" data-testid="stat-users">
              <div className="text-4xl font-bold text-white mb-2">250K+</div>
              <div className="text-blue-200">Active Users</div>
            </div>
            <div className="text-center" data-testid="stat-assets">
              <div className="text-4xl font-bold text-white mb-2">$2.5B+</div>
              <div className="text-blue-200">Assets Under Management</div>
            </div>
            <div className="text-center" data-testid="stat-countries">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-blue-200">Countries Served</div>
            </div>
            <div className="text-center" data-testid="stat-uptime">
              <div className="text-4xl font-bold text-white mb-2">99.9%</div>
              <div className="text-blue-200">Platform Uptime</div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
}
