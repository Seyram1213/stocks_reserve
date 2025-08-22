import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { HelpCircle, Search, TrendingUp, Wallet, Shield, Phone } from "lucide-react";
import { useState } from "react";

const faqCategories = [
  { id: "general", name: "General", icon: <HelpCircle className="h-4 w-4" />, color: "bg-blue-100 text-blue-800" },
  { id: "investing", name: "Investing", icon: <TrendingUp className="h-4 w-4" />, color: "bg-green-100 text-green-800" },
  { id: "account", name: "Account", icon: <Wallet className="h-4 w-4" />, color: "bg-purple-100 text-purple-800" },
  { id: "security", name: "Security", icon: <Shield className="h-4 w-4" />, color: "bg-red-100 text-red-800" },
];

const faqs = [
  {
    id: 1,
    category: "general",
    question: "What is Stocks Reserve?",
    answer: "Stocks Reserve is a comprehensive investment platform that offers diversified investment opportunities across multiple asset classes including cryptocurrency, real estate, foreign exchange, commodities, gold, cannabis, and agricultural farming. We provide professional portfolio management services to help you achieve your financial goals."
  },
  {
    id: 2,
    category: "general",
    question: "How do I get started with Stocks Reserve?",
    answer: "Getting started is simple! Create an account on our platform, complete the verification process, choose your investment plan, and make your first deposit. Our team will guide you through each step and help you select the best investment options for your goals."
  },
  {
    id: 3,
    category: "investing",
    question: "What is the minimum investment amount?",
    answer: "The minimum investment varies by plan: Basic Plan starts at $100, Premium Plan at $1,000, and VIP Plan at $10,000. These minimums allow us to provide appropriate investment strategies and returns for each tier."
  },
  {
    id: 4,
    category: "investing",
    question: "What returns can I expect?",
    answer: "Returns vary by investment plan and market conditions. Our Basic Plan typically generates 5-8% monthly returns, Premium Plan 10-15%, and VIP Plan 18-25%. Past performance does not guarantee future results, and all investments carry inherent risks."
  },
  {
    id: 5,
    category: "investing",
    question: "How are my investments diversified?",
    answer: "We diversify your portfolio across multiple asset classes including cryptocurrencies, real estate, forex, commodities, and precious metals. This diversification helps reduce risk and optimize returns based on market conditions."
  },
  {
    id: 6,
    category: "account",
    question: "How do I make deposits and withdrawals?",
    answer: "Deposits can be made via bank transfer, credit card, or cryptocurrency. Withdrawals are processed within 24-48 hours and can be made to your registered bank account or wallet. Minimum withdrawal amount is $50."
  },
  {
    id: 7,
    category: "account",
    question: "Are there any fees?",
    answer: "We maintain a transparent fee structure with management fees built into our returns calculations. There are no hidden fees, and all applicable charges are clearly disclosed before you invest."
  },
  {
    id: 8,
    category: "account",
    question: "Can I track my investment performance?",
    answer: "Yes! Our platform provides real-time portfolio tracking, detailed performance reports, and analytics. You can monitor your investments 24/7 through your dashboard or our mobile app."
  },
  {
    id: 9,
    category: "security",
    question: "How secure is my money?",
    answer: "Security is our top priority. We use bank-level encryption, cold storage for crypto assets, two-factor authentication, and regular security audits. Your funds are segregated and protected by industry-leading security measures."
  },
  {
    id: 10,
    category: "security",
    question: "Is Stocks Reserve regulated?",
    answer: "Yes, we operate in compliance with relevant financial regulations and maintain appropriate licenses. We follow strict compliance procedures and work with regulated custodians to ensure your investments are protected."
  },
  {
    id: 11,
    category: "investing",
    question: "Can I change my investment plan?",
    answer: "Yes, you can upgrade your investment plan at any time by contacting our support team. Plan changes take effect with your next investment cycle, and any additional minimum investment requirements will apply."
  },
  {
    id: 12,
    category: "general",
    question: "What support is available?",
    answer: "We offer 24/7 customer support via live chat, email, and phone. Premium and VIP plan members receive priority support and dedicated account managers for personalized assistance."
  },
  {
    id: 13,
    category: "investing",
    question: "What happens if I want to close my account?",
    answer: "You can close your account at any time. We'll process the return of your invested funds according to your investment agreements. Any accrued returns will be calculated and paid according to the terms of your specific plan."
  },
  {
    id: 14,
    category: "security",
    question: "How is my personal information protected?",
    answer: "We comply with GDPR and other privacy regulations. Your personal information is encrypted, stored securely, and never shared with third parties without your consent. We collect only the information necessary to provide our services."
  },
  {
    id: 15,
    category: "account",
    question: "Can I refer friends to earn rewards?",
    answer: "Yes! We offer a referral program where you can earn bonuses for successful referrals. Contact our support team for details about our current referral incentives and requirements."
  }
];

export default function FAQs() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = selectedCategory === "all" || faq.category === selectedCategory;
    const matchesSearch = searchTerm === "" || 
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50" data-testid="faqs-page">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-16" data-testid="faqs-header">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-xl flex items-center justify-center">
              <HelpCircle className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-brand-navy">Frequently Asked Questions</h1>
              <p className="text-gray-600">Get answers to common questions</p>
            </div>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Find quick answers to the most commonly asked questions about our investment platform and services.
          </p>
        </div>

        {/* Search Bar */}
        <Card className="mb-8" data-testid="search-bar">
          <CardContent className="p-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search FAQs..."
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="search-input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Category Filter */}
        <div className="mb-8" data-testid="category-filter">
          <div className="flex flex-wrap gap-2">
            <Badge
              variant={selectedCategory === "all" ? "default" : "outline"}
              className="cursor-pointer px-4 py-2"
              onClick={() => setSelectedCategory("all")}
              data-testid="category-all"
            >
              All Questions
            </Badge>
            {faqCategories.map(category => (
              <Badge
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                className={`cursor-pointer px-4 py-2 flex items-center gap-1 ${
                  selectedCategory === category.id ? "bg-brand-blue text-white" : ""
                }`}
                onClick={() => setSelectedCategory(category.id)}
                data-testid={`category-${category.id}`}
              >
                {category.icon}
                {category.name}
              </Badge>
            ))}
          </div>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-12">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map((faq) => {
              const category = faqCategories.find(cat => cat.id === faq.category);
              return (
                <Card key={faq.id} className="hover:shadow-md transition-shadow" data-testid={`faq-${faq.id}`}>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <CardTitle className="text-lg text-brand-navy flex-1">
                        {faq.question}
                      </CardTitle>
                      {category && (
                        <Badge className={`${category.color} flex items-center gap-1 shrink-0`}>
                          {category.icon}
                          {category.name}
                        </Badge>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </CardContent>
                </Card>
              );
            })
          ) : (
            <Card data-testid="no-results">
              <CardContent className="p-8 text-center">
                <HelpCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Found</h3>
                <p className="text-gray-600">
                  We couldn't find any FAQs matching your search. Try different keywords or browse all categories.
                </p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Still Need Help Section */}
        <Card className="bg-gradient-to-r from-brand-blue to-brand-light-blue text-white" data-testid="need-help">
          <CardContent className="p-8 text-center">
            <Phone className="h-12 w-12 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-4">Still Need Help?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Can't find the answer you're looking for? Our support team is available 24/7 to assist you with any questions or concerns.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-brand-blue hover:bg-gray-100" data-testid="button-contact-support">
                  Contact Support
                </Button>
              </Link>
              <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue" data-testid="button-live-chat">
                Start Live Chat
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Popular Topics */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-brand-navy mb-6 text-center">Popular Topics</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link href="/plans-policy">
              <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4" data-testid="topic-plans">
                <TrendingUp className="h-8 w-8 text-brand-blue mx-auto mb-2" />
                <h4 className="font-semibold text-brand-navy">Investment Plans</h4>
              </Card>
            </Link>
            <Link href="/terms-conditions">
              <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4" data-testid="topic-terms">
                <Shield className="h-8 w-8 text-brand-blue mx-auto mb-2" />
                <h4 className="font-semibold text-brand-navy">Terms & Conditions</h4>
              </Card>
            </Link>
            <Link href="/contact">
              <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4" data-testid="topic-contact">
                <Phone className="h-8 w-8 text-brand-blue mx-auto mb-2" />
                <h4 className="font-semibold text-brand-navy">Contact Support</h4>
              </Card>
            </Link>
            <Link href="/auth">
              <Card className="hover:shadow-md transition-shadow cursor-pointer text-center p-4" data-testid="topic-account">
                <Wallet className="h-8 w-8 text-brand-blue mx-auto mb-2" />
                <h4 className="font-semibold text-brand-navy">Account Setup</h4>
              </Card>
            </Link>
          </div>
        </div>
      </div>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}