import React from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import { HomePageSEO } from './components/SEO';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import NewsGrid from './components/NewsGrid';
import TrendingSection from './components/TrendingSection';
import Footer from './components/Footer';

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <HomePageSEO />
        <div className="min-h-screen bg-cinema-darker">
          <Header />
          <Hero />
          <TrendingSection />
          <CategoryFilter />
          <NewsGrid />
          <Footer />
        </div>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;

