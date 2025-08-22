import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { FileText, Shield, CheckCircle, AlertTriangle } from "lucide-react";

export default function PlansPolicy() {
  return (
    <div className="min-h-screen bg-gray-50" data-testid="plans-policy-page">
      <Header />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-16" data-testid="plans-header">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-xl flex items-center justify-center">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-brand-navy">Plans & Policy</h1>
              <p className="text-gray-600">Our Investment Plans and Policies</p>
            </div>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our transparent investment plans and comprehensive policies designed to protect your investments and maximize returns.
          </p>
        </div>

        {/* Investment Plans Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-brand-navy mb-8 text-center">Investment Plans</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="hover:shadow-lg transition-shadow" data-testid="plan-basic">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-brand-navy">Basic Plan</CardTitle>
                <CardDescription>Perfect for beginners</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-brand-navy">5-8%</div>
                  <div className="text-gray-600">Monthly Returns</div>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Minimum Investment: $100
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Low-risk portfolio
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    24/7 support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Monthly withdrawals
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow border-brand-blue border-2 relative" data-testid="plan-premium">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="bg-brand-blue text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              </div>
              <CardHeader className="text-center pb-4 pt-8">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-6 w-6 text-brand-blue" />
                </div>
                <CardTitle className="text-2xl text-brand-navy">Premium Plan</CardTitle>
                <CardDescription>For serious investors</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-brand-navy">10-15%</div>
                  <div className="text-gray-600">Monthly Returns</div>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Minimum Investment: $1,000
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Diversified portfolio
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Priority support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Weekly withdrawals
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Personal advisor
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow" data-testid="plan-vip">
              <CardHeader className="text-center pb-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <AlertTriangle className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle className="text-2xl text-brand-navy">VIP Plan</CardTitle>
                <CardDescription>Maximum returns</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-brand-navy">18-25%</div>
                  <div className="text-gray-600">Monthly Returns</div>
                </div>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Minimum Investment: $10,000
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    High-yield strategies
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Dedicated manager
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    Daily withdrawals
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-500" />
                    VIP events access
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Policies Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-brand-navy mb-8 text-center">Our Policies</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card data-testid="policy-investment">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-brand-blue" />
                  Investment Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  Our investment strategy focuses on diversified portfolios across multiple asset classes including cryptocurrency, real estate, forex, and commodities.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Risk management through diversification</li>
                  <li>• Regular portfolio rebalancing</li>
                  <li>• Transparent fee structure</li>
                  <li>• Professional fund management</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="policy-withdrawal">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  Withdrawal Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  We provide flexible withdrawal options to ensure you have access to your funds when needed.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Minimum withdrawal: $50</li>
                  <li>• Processing time: 24-48 hours</li>
                  <li>• Multiple payment methods</li>
                  <li>• No hidden fees</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="policy-security">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-red-600" />
                  Security Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  Your security is our top priority. We implement industry-leading security measures to protect your investments.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• SSL encryption</li>
                  <li>• Two-factor authentication</li>
                  <li>• Cold storage for crypto assets</li>
                  <li>• Regular security audits</li>
                </ul>
              </CardContent>
            </Card>

            <Card data-testid="policy-privacy">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-purple-600" />
                  Privacy Policy
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600">
                  We are committed to protecting your personal information and maintaining your privacy.
                </p>
                <ul className="space-y-2 text-gray-600">
                  <li>• Data encryption at rest</li>
                  <li>• Limited data collection</li>
                  <li>• No third-party sharing</li>
                  <li>• GDPR compliance</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-brand-navy mb-4">Ready to Start Investing?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied investors who trust Stocks Reserve with their financial future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" className="bg-brand-blue hover:bg-blue-700" data-testid="button-get-started">
                Get Started Today
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-contact-advisor">
                Contact an Advisor
              </Button>
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}