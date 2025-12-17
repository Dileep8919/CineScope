import React, { useState } from 'react';
import { Film, Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { selectedIndustry, setSelectedIndustry, industries } = useLanguage();

  const handleIndustryChange = (industryId) => {
    setSelectedIndustry(industryId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-cinema-dark/95 backdrop-blur-md border-b border-cinema-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative">
              <Film className="w-10 h-10 text-cinema-gold transform group-hover:rotate-180 transition-transform duration-500" />
              <div className="absolute inset-0 bg-cinema-gold/20 blur-xl group-hover:blur-2xl transition-all"></div>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Cine<span className="text-cinema-gold">Scope</span>
              </h1>
              <p className="text-xs text-gray-400 hidden md:block">Your Ultimate Movie News Hub</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className="text-gray-300 hover:text-cinema-gold transition-colors">
              Home
            </a>
            <a href="#trending" className="text-gray-300 hover:text-cinema-gold transition-colors">
              Trending
            </a>
            <a href="#latest" className="text-gray-300 hover:text-cinema-gold transition-colors">
              Latest
            </a>
          </nav>

          {/* Industry Selector - Desktop */}
          <div className="hidden md:block relative">
            <div className="flex items-center space-x-2 bg-cinema-darker px-4 py-2 rounded-lg border border-cinema-gold/30 hover:border-cinema-gold/60 transition-all glow">
              <Globe className="w-5 h-5 text-cinema-gold" />
              <select
                value={selectedIndustry}
                onChange={(e) => handleIndustryChange(e.target.value)}
                className="bg-transparent text-white font-medium cursor-pointer focus:outline-none pr-8"
              >
                {industries.map((industry) => (
                  <option key={industry.id} value={industry.id} className="bg-cinema-dark text-white">
                    {industry.flag} {industry.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white p-2 hover:bg-cinema-gold/20 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-cinema-gold/20 animate-fadeIn">
            <nav className="flex flex-col space-y-4 mb-4">
              <a
                href="#home"
                className="text-gray-300 hover:text-cinema-gold transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </a>
              <a
                href="#trending"
                className="text-gray-300 hover:text-cinema-gold transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Trending
              </a>
              <a
                href="#latest"
                className="text-gray-300 hover:text-cinema-gold transition-colors py-2"
                onClick={() => setMobileMenuOpen(false)}
              >
                Latest
              </a>
            </nav>
            
            {/* Industry Selector - Mobile */}
            <div className="pt-4 border-t border-cinema-gold/20">
              <p className="text-gray-400 text-sm mb-2 flex items-center">
                <Globe className="w-4 h-4 mr-2" />
                Select Industry
              </p>
              <div className="space-y-2">
                {industries.map((industry) => (
                  <button
                    key={industry.id}
                    onClick={() => handleIndustryChange(industry.id)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                      selectedIndustry === industry.id
                        ? 'bg-cinema-gold text-cinema-dark font-semibold'
                        : 'bg-cinema-darker text-gray-300 hover:bg-cinema-gold/20'
                    }`}
                  >
                    <span className="mr-2">{industry.flag}</span>
                    {industry.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

