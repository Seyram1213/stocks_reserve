import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Globe,
  Shield,
  Users,
  Headphones
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    inquiryType: "general"
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    try {
      // In a real implementation, this would send to your backend
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast({
        title: "Message Sent Successfully",
        description: "Thank you for contacting us. We'll get back to you within 24 hours.",
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        inquiryType: "general"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50" data-testid="contact-page">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-brand-navy to-brand-blue py-20" data-testid="contact-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6" data-testid="contact-hero-title">
            Contact Us
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto" data-testid="contact-hero-description">
            Get in touch with our expert team for personalized investment guidance, 
            technical support, or any questions about our services. We're here to help 
            you succeed in your investment journey.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white" data-testid="contact-methods">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center" data-testid="contact-method-phone">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Phone Support</h3>
                <p className="text-gray-600 text-sm mb-2">24/7 Customer Service</p>
                <p className="text-brand-blue font-semibold">+1 (555) 123-4567</p>
                <p className="text-gray-500 text-xs mt-1">Toll-free worldwide</p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="contact-method-email">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Email Support</h3>
                <p className="text-gray-600 text-sm mb-2">Response within 4 hours</p>
                <p className="text-brand-blue font-semibold text-sm">support@stocksreserve.com</p>
                <p className="text-gray-500 text-xs mt-1">General inquiries</p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="contact-method-chat">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Live Chat</h3>
                <p className="text-gray-600 text-sm mb-2">Instant assistance</p>
                <Button 
                  size="sm" 
                  className="bg-brand-blue hover:bg-blue-700"
                  data-testid="button-start-chat"
                >
                  Start Chat
                </Button>
                <p className="text-gray-500 text-xs mt-1">Available 24/7</p>
              </CardContent>
            </Card>

            <Card className="text-center" data-testid="contact-method-office">
              <CardContent className="pt-8">
                <div className="w-16 h-16 bg-brand-blue rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Office Visit</h3>
                <p className="text-gray-600 text-sm mb-2">Schedule appointment</p>
                <p className="text-brand-blue font-semibold text-sm">New York, NY 10001</p>
                <p className="text-gray-500 text-xs mt-1">Mon-Fri, 9AM-6PM</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form and Information */}
      <section className="py-16 bg-gray-50" data-testid="contact-form-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card data-testid="contact-form">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>
                  Fill out the form below and our team will get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="Enter your email"
                        data-testid="input-email"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="inquiryType">Inquiry Type</Label>
                    <select
                      id="inquiryType"
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleInputChange}
                      className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-blue"
                      data-testid="select-inquiry-type"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="investment">Investment Consultation</option>
                      <option value="technical">Technical Support</option>
                      <option value="account">Account Issues</option>
                      <option value="partnership">Partnership Opportunities</option>
                      <option value="press">Press & Media</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="subject">Subject *</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Brief description of your inquiry"
                      data-testid="input-subject"
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">Message *</Label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Please provide details about your inquiry..."
                      rows={6}
                      data-testid="textarea-message"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-brand-blue hover:bg-blue-700"
                    disabled={isSubmitting}
                    data-testid="button-submit-form"
                  >
                    {isSubmitting ? "Sending Message..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Business Hours */}
              <Card data-testid="business-hours">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-brand-blue" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Monday - Friday</span>
                      <span className="font-semibold">9:00 AM - 6:00 PM EST</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Saturday</span>
                      <span className="font-semibold">10:00 AM - 4:00 PM EST</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Sunday</span>
                      <span className="font-semibold">Closed</span>
                    </div>
                    <div className="border-t pt-3 mt-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Emergency Support</span>
                        <span className="font-semibold text-brand-blue">24/7 Available</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Locations */}
              <Card data-testid="office-locations">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-brand-blue" />
                    Office Locations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900">Headquarters</h4>
                      <p className="text-gray-600 text-sm">
                        123 Financial District<br/>
                        New York, NY 10001<br/>
                        United States
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">European Office</h4>
                      <p className="text-gray-600 text-sm">
                        45 Canary Wharf<br/>
                        London, E14 5AB<br/>
                        United Kingdom
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Asia Pacific</h4>
                      <p className="text-gray-600 text-sm">
                        88 Marina Bay<br/>
                        Singapore 018956<br/>
                        Singapore
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Support Types */}
              <Card data-testid="support-types">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Headphones className="h-5 w-5 text-brand-blue" />
                    Support Services
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Shield className="h-5 w-5 text-brand-blue mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">Account Security</h4>
                        <p className="text-gray-600 text-xs">24/7 fraud protection and security assistance</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-brand-blue mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">Investment Consultation</h4>
                        <p className="text-gray-600 text-xs">Expert guidance from certified financial advisors</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Globe className="h-5 w-5 text-brand-blue mt-0.5" />
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm">Global Support</h4>
                        <p className="text-gray-600 text-xs">Multi-language support in 15+ languages</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white" data-testid="faq-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4" data-testid="faq-title">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-gray-600" data-testid="faq-description">
              Quick answers to common questions about our services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div data-testid="faq-1">
                <h3 className="font-semibold text-gray-900 mb-2">How do I get started with investing?</h3>
                <p className="text-gray-600 text-sm">
                  Simply create an account, complete the verification process, fund your wallet, 
                  and start exploring our investment opportunities. Our team is available to guide you through each step.
                </p>
              </div>
              
              <div data-testid="faq-2">
                <h3 className="font-semibold text-gray-900 mb-2">What is the minimum investment amount?</h3>
                <p className="text-gray-600 text-sm">
                  Minimum investment varies by asset class, starting from as low as $10 for cryptocurrencies 
                  and $1,000 for real estate investments.
                </p>
              </div>
              
              <div data-testid="faq-3">
                <h3 className="font-semibold text-gray-900 mb-2">How secure are my investments?</h3>
                <p className="text-gray-600 text-sm">
                  We use bank-level security protocols, including cold storage for digital assets, 
                  multi-factor authentication, and comprehensive insurance coverage.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div data-testid="faq-4">
                <h3 className="font-semibold text-gray-900 mb-2">Can I withdraw my funds anytime?</h3>
                <p className="text-gray-600 text-sm">
                  Most investments offer flexible withdrawal options. Some assets may have 
                  minimum holding periods or early withdrawal fees, which are clearly disclosed upfront.
                </p>
              </div>
              
              <div data-testid="faq-5">
                <h3 className="font-semibold text-gray-900 mb-2">Do you provide investment advice?</h3>
                <p className="text-gray-600 text-sm">
                  Yes, we have certified financial advisors available for consultation. 
                  We also provide market analysis, research reports, and educational resources.
                </p>
              </div>
              
              <div data-testid="faq-6">
                <h3 className="font-semibold text-gray-900 mb-2">What fees do you charge?</h3>
                <p className="text-gray-600 text-sm">
                  Our fee structure is transparent with no hidden costs. Fees vary by service 
                  and are clearly outlined before you make any investment decision.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ChatWidget />
    </div>
  );
}
