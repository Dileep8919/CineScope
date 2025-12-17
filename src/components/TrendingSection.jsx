import React from 'react';
import { Flame, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useTrendingNews } from '../hooks/useNews';
import { TrendingSkeleton } from './LoadingSkeleton';

const TrendingSection = () => {
  const { selectedIndustry } = useLanguage();
  const { trending, isLoading } = useTrendingNews(selectedIndustry);

  // Don't render section if no trending articles and not loading
  if (!isLoading && trending.length === 0) return null;

  return (
    <section className="py-12 bg-cinema-dark" id="trending">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Flame className="w-8 h-8 text-cinema-red animate-pulse" />
              <div className="absolute inset-0 bg-cinema-red/30 blur-xl"></div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white">Trending Now</h2>
              <p className="text-gray-400 text-sm">Hot topics everyone's talking about</p>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <TrendingSkeleton count={6} />
        ) : (
          /* Trending Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trending.map((article, index) => (
              <div
                key={article._id || article.id}
                className="group cursor-pointer relative bg-cinema-darker rounded-xl overflow-hidden border border-cinema-red/20 hover:border-cinema-red/60 transition-all"
              >
                {/* Rank Badge */}
                <div className="absolute top-4 left-4 z-10 bg-cinema-red text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  {index + 1}
                </div>

                {/* Image */}
                <div className="relative h-40 overflow-hidden">
                  <img
                    src={article.imageUrl || article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-cinema-darker to-transparent"></div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="bg-cinema-gold/20 text-cinema-gold text-xs font-semibold px-2 py-1 rounded capitalize">
                      {article.industry}
                    </span>
                    {article.views && (
                      <span className="text-xs text-gray-500">
                        {article.views.toLocaleString()} views
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-cinema-gold transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-400 text-sm line-clamp-2 mb-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center text-cinema-gold text-sm font-semibold group-hover:translate-x-2 transition-transform">
                    Read More <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default TrendingSection;

