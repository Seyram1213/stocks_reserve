import { Link } from "wouter";
import { TrendingUp } from "lucide-react";
import { Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white" data-testid="footer-main">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4" data-testid="footer-logo">
              <div className="w-10 h-10 bg-gradient-to-br from-brand-blue to-brand-light-blue rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white text-lg" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Stocks Reserve</h3>
                <p className="text-sm text-gray-300">Investment Platform</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-4" data-testid="footer-description">
              Your trusted partner for cryptocurrency and traditional asset investments.
            </p>
            <div className="flex space-x-4" data-testid="social-links">
              <a href="#" className="text-gray-300 hover:text-white" data-testid="social-twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white" data-testid="social-facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white" data-testid="social-linkedin">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white" data-testid="social-instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-company-title">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="text-gray-300 hover:text-white" data-testid="footer-link-about">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/plans-policy" className="text-gray-300 hover:text-white" data-testid="footer-link-plans">
                  Plans & Policy
                </Link>
              </li>
              <li>
                <Link href="/news-announcements" className="text-gray-300 hover:text-white" data-testid="footer-link-news">
                  News & Announcements
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="text-gray-300 hover:text-white" data-testid="footer-link-terms">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="text-gray-300 hover:text-white" data-testid="footer-link-faqs">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-services-title">Services</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/services" className="text-gray-300 hover:text-white" data-testid="footer-link-crypto">
                  Cryptocurrency
                </Link>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-link-real-estate">
                  Real Estate
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-link-forex">
                  Foreign Exchange
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-link-oil-gas">
                  Oil & Gas
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-white" data-testid="footer-link-gold">
                  Gold
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4" data-testid="footer-contact-title">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li className="flex items-center" data-testid="contact-email">
                <span className="mr-2">✉</span>
                support@stocksreserve.com
              </li>
              <li className="flex items-center" data-testid="contact-phone">
                <span className="mr-2">📞</span>
                +1 (555) 123-4567
              </li>
              <li className="flex items-center" data-testid="contact-address">
                <span className="mr-2">📍</span>
                New York, NY 10001
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-sm text-gray-400" data-testid="footer-copyright">
          <p>&copy; 2024 Stocks Reserve. All rights reserved. | Licensed and regulated financial services provider.</p>
        </div>
      </div>
    </footer>
  );
}
