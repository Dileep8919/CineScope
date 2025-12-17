import React from 'react';
import { Film, Mail, Twitter, Instagram, Facebook, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-cinema-dark border-t border-cinema-gold/20 pt-12 pb-6">
      <div className="container mx-auto px-4">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Film className="w-8 h-8 text-cinema-gold" />
              <h3 className="text-2xl font-bold text-white">
                Cine<span className="text-cinema-gold">Scope</span>
              </h3>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              India's first multilingual movie news platform bringing you the latest updates, 
              exclusive gossip, and breaking news from Telugu, Hindi, Tamil, Kannada, and 
              Malayalam film industries.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-cinema-darker rounded-full flex items-center justify-center hover:bg-cinema-gold hover:text-cinema-dark transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cinema-darker rounded-full flex items-center justify-center hover:bg-cinema-gold hover:text-cinema-dark transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-cinema-darker rounded-full flex items-center justify-center hover:bg-cinema-gold hover:text-cinema-dark transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-cinema-gold transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cinema-gold transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cinema-gold transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cinema-gold transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-lg">Industries</h4>
            <ul className="space-y-2">
              <li className="text-gray-400">🎭 Telugu Cinema</li>
              <li className="text-gray-400">🎪 Hindi Cinema</li>
              <li className="text-gray-400">🎨 Tamil Cinema</li>
              <li className="text-gray-400">🎯 Kannada Cinema</li>
              <li className="text-gray-400">🎸 Malayalam Cinema</li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="border-t border-cinema-gold/20 pt-8 mb-8">
          <div className="max-w-2xl mx-auto text-center">
            <Mail className="w-8 h-8 text-cinema-gold mx-auto mb-3" />
            <h4 className="text-white font-semibold mb-2 text-xl">Stay Updated</h4>
            <p className="text-gray-400 mb-4">
              Subscribe to get the latest movie news delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 bg-cinema-darker border border-cinema-gold/30 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-cinema-gold"
              />
              <button className="bg-cinema-gold text-cinema-dark font-semibold px-6 py-3 rounded-lg hover:bg-yellow-400 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-cinema-gold/20 pt-6 text-center">
          <p className="text-gray-400 text-sm flex items-center justify-center flex-wrap">
            <span className="mr-2">© {currentYear} CineScope. All rights reserved.</span>
            <span className="flex items-center">
              Made with <Heart className="w-4 h-4 text-cinema-red mx-1 fill-current" /> for movie lovers
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

