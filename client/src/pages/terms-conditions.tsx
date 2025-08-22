import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { FileText, Shield, AlertTriangle, CheckCircle } from "lucide-react";

const sections = [
  {
    id: "acceptance",
    title: "Acceptance of Terms",
    icon: <CheckCircle className="h-6 w-6 text-green-600" />,
    content: `By accessing and using the Stocks Reserve platform, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you must not use our services.`
  },
  {
    id: "services",
    title: "Description of Services",
    icon: <FileText className="h-6 w-6 text-blue-600" />,
    content: `Stocks Reserve provides investment management services across multiple asset classes including cryptocurrency, real estate, foreign exchange, commodities, and other financial instruments. Our platform facilitates investment opportunities and portfolio management services.`
  },
  {
    id: "eligibility",
    title: "User Eligibility",
    icon: <Shield className="h-6 w-6 text-purple-600" />,
    content: `To use our services, you must be at least 18 years old and have the legal capacity to enter into binding agreements. You must provide accurate and complete information during registration and maintain the security of your account credentials.`
  },
  {
    id: "investments",
    title: "Investment Risks",
    icon: <AlertTriangle className="h-6 w-6 text-orange-600" />,
    content: `All investments carry inherent risks, and past performance does not guarantee future results. You may lose some or all of your invested capital. We recommend diversifying your investments and only investing amounts you can afford to lose.`
  },
  {
    id: "fees",
    title: "Fees and Charges",
    icon: <FileText className="h-6 w-6 text-gray-600" />,
    content: `Our fee structure is transparent and disclosed in your investment agreement. Fees may include management fees, performance fees, and transaction costs. All applicable fees will be clearly communicated before you make any investment decisions.`
  },
  {
    id: "withdrawals",
    title: "Withdrawals and Redemptions",
    icon: <CheckCircle className="h-6 w-6 text-green-600" />,
    content: `You may request withdrawals according to the terms of your specific investment plan. Processing times vary by plan type and may take 24-48 hours for standard requests. Minimum withdrawal amounts and processing fees may apply.`
  },
  {
    id: "privacy",
    title: "Privacy and Data Protection",
    icon: <Shield className="h-6 w-6 text-blue-600" />,
    content: `We are committed to protecting your personal information in accordance with applicable privacy laws. Our Privacy Policy, which forms part of these terms, details how we collect, use, and protect your data.`
  },
  {
    id: "prohibited",
    title: "Prohibited Activities",
    icon: <AlertTriangle className="h-6 w-6 text-red-600" />,
    content: `Users are prohibited from engaging in fraudulent activities, money laundering, market manipulation, or any illegal activities. Violation of these terms may result in account suspension or termination and legal action.`
  }
];

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gray-50" data-testid="terms-conditions-page">
      <Header />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-16" data-testid="terms-header">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-xl flex items-center justify-center">
              <FileText className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-brand-navy">Terms & Conditions</h1>
              <p className="text-gray-600">Last updated: August 22, 2024</p>
            </div>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these Terms and Conditions carefully before using our investment platform services.
          </p>
        </div>

        {/* Introduction */}
        <Card className="mb-8" data-testid="terms-introduction">
          <CardHeader>
            <CardTitle className="text-2xl text-brand-navy">Introduction</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 leading-relaxed">
              These Terms and Conditions ("Terms") govern your use of the Stocks Reserve investment platform and services. 
              By creating an account and using our services, you enter into a legally binding agreement with Stocks Reserve. 
              These terms apply to all users of our platform, including investors, account holders, and visitors.
            </p>
          </CardContent>
        </Card>

        {/* Terms Sections */}
        <div className="space-y-6 mb-12">
          {sections.map((section, index) => (
            <Card key={section.id} className="hover:shadow-md transition-shadow" data-testid={`terms-section-${section.id}`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-xl text-brand-navy">
                  {section.icon}
                  {index + 1}. {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 leading-relaxed">
                  {section.content}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Important Terms */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card data-testid="terms-liability">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-brand-navy">
                <Shield className="h-5 w-5" />
                Limitation of Liability
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm leading-relaxed">
                Stocks Reserve shall not be liable for any direct, indirect, incidental, special, or consequential damages 
                resulting from your use of our services, except as required by applicable law. Our liability is limited to 
                the amount of fees paid by you in the 12 months preceding the claim.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="terms-modifications">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-brand-navy">
                <FileText className="h-5 w-5" />
                Modifications to Terms
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm leading-relaxed">
                We reserve the right to modify these Terms at any time. Material changes will be communicated to users 
                via email and platform notifications. Continued use of our services after modifications constitutes 
                acceptance of the updated terms.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="terms-termination">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-brand-navy">
                <AlertTriangle className="h-5 w-5" />
                Account Termination
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm leading-relaxed">
                Either party may terminate the account relationship at any time. Upon termination, you remain responsible 
                for any outstanding obligations, and we will process the return of your invested funds according to the 
                terms of your specific investment agreements.
              </p>
            </CardContent>
          </Card>

          <Card data-testid="terms-governing-law">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-brand-navy">
                <CheckCircle className="h-5 w-5" />
                Governing Law
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-sm leading-relaxed">
                These Terms are governed by the laws of the jurisdiction in which Stocks Reserve operates. Any disputes 
                will be resolved through binding arbitration in accordance with applicable arbitration rules, unless 
                otherwise required by law.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Information */}
        <Card className="bg-gradient-to-r from-brand-blue to-brand-light-blue text-white" data-testid="terms-contact">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Questions About These Terms?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              If you have any questions about these Terms and Conditions, please don't hesitate to contact our legal team.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/contact">
                <Button className="bg-white text-brand-blue hover:bg-gray-100" data-testid="button-contact-legal">
                  Contact Legal Team
                </Button>
              </Link>
              <Link href="/plans-policy">
                <Button variant="outline" className="border-white text-white hover:bg-white hover:text-brand-blue" data-testid="button-view-policies">
                  View Our Policies
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Agreement Confirmation */}
        <div className="text-center mt-12 p-6 bg-gray-50 rounded-lg" data-testid="terms-agreement">
          <p className="text-gray-600 mb-4">
            By using the Stocks Reserve platform, you confirm that you have read, understood, and agree to these Terms and Conditions.
          </p>
          <p className="text-sm text-gray-500">
            These terms were last updated on August 22, 2024, and are effective immediately.
          </p>
        </div>
      </div>
      
      <Footer />
      <ChatWidget />
    </div>
  );
}