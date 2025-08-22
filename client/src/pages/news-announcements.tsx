import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ChatWidget from "@/components/ChatWidget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";
import { Newspaper, Calendar, TrendingUp, Award, Zap, Globe } from "lucide-react";

const newsItems = [
  {
    id: 1,
    title: "Stocks Reserve Reaches $1 Billion in Assets Under Management",
    excerpt: "We're proud to announce that we've crossed the $1 billion milestone in total assets under management, reflecting the trust our investors place in our platform.",
    date: "2024-08-20",
    category: "Company News",
    featured: true,
    readTime: "3 min read"
  },
  {
    id: 2,
    title: "New Cryptocurrency Investment Options Now Available",
    excerpt: "Introducing expanded cryptocurrency investment opportunities including Ethereum, Cardano, and Solana to diversify your crypto portfolio.",
    date: "2024-08-15",
    category: "Product Update",
    featured: false,
    readTime: "2 min read"
  },
  {
    id: 3,
    title: "Partnership Announcement: Real Estate Investment Expansion",
    excerpt: "Strategic partnership with leading real estate firms to offer exclusive investment opportunities in premium commercial and residential properties.",
    date: "2024-08-10",
    category: "Partnership",
    featured: true,
    readTime: "4 min read"
  },
  {
    id: 4,
    title: "Q2 2024 Performance Report: Exceptional Returns Achieved",
    excerpt: "Our Q2 performance report shows outstanding results with average returns of 22% across all investment categories, exceeding market benchmarks.",
    date: "2024-08-05",
    category: "Performance",
    featured: false,
    readTime: "5 min read"
  },
  {
    id: 5,
    title: "New Mobile App Features: Enhanced Portfolio Management",
    excerpt: "Latest app update includes real-time notifications, advanced analytics, and improved user interface for better investment management experience.",
    date: "2024-08-01",
    category: "Product Update",
    featured: false,
    readTime: "3 min read"
  },
  {
    id: 6,
    title: "Award Recognition: Best Investment Platform 2024",
    excerpt: "Stocks Reserve has been recognized as the 'Best Investment Platform 2024' by the Global Finance Awards for our innovative approach and exceptional returns.",
    date: "2024-07-25",
    category: "Awards",
    featured: true,
    readTime: "2 min read"
  }
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Company News":
      return <Globe className="h-4 w-4" />;
    case "Product Update":
      return <Zap className="h-4 w-4" />;
    case "Partnership":
      return <TrendingUp className="h-4 w-4" />;
    case "Performance":
      return <TrendingUp className="h-4 w-4" />;
    case "Awards":
      return <Award className="h-4 w-4" />;
    default:
      return <Newspaper className="h-4 w-4" />;
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case "Company News":
      return "bg-blue-100 text-blue-800";
    case "Product Update":
      return "bg-green-100 text-green-800";
    case "Partnership":
      return "bg-purple-100 text-purple-800";
    case "Performance":
      return "bg-orange-100 text-orange-800";
    case "Awards":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export default function NewsAnnouncements() {
  const featuredNews = newsItems.filter(item => item.featured);
  const regularNews = newsItems.filter(item => !item.featured);

  return (
    <div className="min-h-screen bg-gray-50" data-testid="news-announcements-page">
      <Header />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-16" data-testid="news-header">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-xl flex items-center justify-center">
              <Newspaper className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-brand-navy">News & Announcements</h1>
              <p className="text-gray-600">Stay updated with our latest news</p>
            </div>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get the latest updates on our platform developments, market insights, partnerships, and company milestones.
          </p>
        </div>

        {/* Featured News Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-brand-navy mb-8">Featured News</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredNews.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow cursor-pointer" data-testid={`featured-news-${item.id}`}>
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={`${getCategoryColor(item.category)} flex items-center gap-1`}>
                      {getCategoryIcon(item.category)}
                      {item.category}
                    </Badge>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {new Date(item.date).toLocaleDateString()}
                    </div>
                  </div>
                  <CardTitle className="text-xl text-brand-navy line-clamp-2">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600 mb-4 line-clamp-3">
                    {item.excerpt}
                  </CardDescription>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{item.readTime}</span>
                    <Button size="sm" variant="outline">
                      Read More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Recent News Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-brand-navy mb-8">Recent Updates</h2>
          <div className="space-y-6">
            {regularNews.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow cursor-pointer" data-testid={`news-${item.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <Badge className={`${getCategoryColor(item.category)} flex items-center gap-1`}>
                          {getCategoryIcon(item.category)}
                          {item.category}
                        </Badge>
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(item.date).toLocaleDateString()}
                        </div>
                        <span className="text-sm text-gray-500">{item.readTime}</span>
                      </div>
                      <h3 className="text-xl font-semibold text-brand-navy mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.excerpt}</p>
                    </div>
                    <Button variant="outline" className="shrink-0">
                      Read More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Newsletter Signup */}
        <Card className="bg-gradient-to-r from-brand-blue to-brand-light-blue text-white" data-testid="newsletter-signup">
          <CardContent className="p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Subscribe to our newsletter to receive the latest news, updates, and investment insights directly in your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                data-testid="input-email"
              />
              <Button className="bg-white text-brand-blue hover:bg-gray-100" data-testid="button-subscribe">
                Subscribe
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <h3 className="text-2xl font-bold text-brand-navy mb-4">Ready to Start Investing?</h3>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            Join our community of successful investors and start building your financial future today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth">
              <Button size="lg" className="bg-brand-blue hover:bg-blue-700" data-testid="button-get-started">
                Get Started Today
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" data-testid="button-contact">
                Contact Us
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