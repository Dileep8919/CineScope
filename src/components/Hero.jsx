import React from 'react';
import { Sparkles, TrendingUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Hero = () => {
  const { selectedIndustry, industries } = useLanguage();
  const currentIndustry = industries.find(ind => ind.id === selectedIndustry);

  return (
    <section className="relative py-16 md:py-24 overflow-hidden" id="home">
      {/* Animated background */}
      <div className="absolute inset-0 cinema-gradient opacity-50"></div>
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80')] bg-cover bg-center opacity-5"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-cinema-gold/10 border border-cinema-gold/30 rounded-full px-6 py-2 mb-6 animate-pulse">
            <Sparkles className="w-4 h-4 text-cinema-gold" />
            <span className="text-cinema-gold font-semibold text-sm">
              India's First Multilingual Movie News Platform
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            Your Gateway to
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cinema-gold via-yellow-400 to-cinema-gold animate-shimmer">
              Indian Cinema
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Breaking news, exclusive gossip, and behind-the-scenes stories from{' '}
            <span className="text-cinema-gold font-semibold">
              {currentIndustry?.name === 'All Industries' 
                ? 'Telugu, Hindi, Tamil, Kannada & Malayalam' 
                : currentIndustry?.name}
            </span>{' '}
            film industries
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            {[
              { label: 'Industries', value: '5+' },
              { label: 'Daily Updates', value: '50+' },
              { label: 'Exclusive Stories', value: '100+' },
              { label: 'Readers', value: '1M+' }
            ].map((stat, index) => (
              <div
                key={index}
                className="bg-cinema-dark/50 backdrop-blur-sm border border-cinema-gold/20 rounded-xl p-4 hover:border-cinema-gold/60 transition-all"
              >
                <div className="text-2xl md:text-3xl font-bold text-cinema-gold mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Trending indicator */}
          <div className="mt-12 flex items-center justify-center space-x-2 text-gray-400">
            <TrendingUp className="w-5 h-5 text-cinema-gold animate-bounce" />
            <span className="text-sm">Scroll down for trending stories</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

