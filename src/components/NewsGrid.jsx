import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useFilteredNews, useSanityStatus } from '../hooks/useNews';
import NewsCard from './NewsCard';
import { NewsGridSkeleton } from './LoadingSkeleton';
import ErrorMessage from './ErrorMessage';
import { Newspaper, AlertTriangle } from 'lucide-react';

const NewsGrid = () => {
  const { selectedIndustry, selectedCategory } = useLanguage();
  const { articles, isLoading, isError, refresh } = useFilteredNews(selectedIndustry, selectedCategory);
  const { isConfigured, isDemoMode } = useSanityStatus();

  // Show loading state
  if (isLoading) {
    return (
      <section className="py-12 bg-cinema-darker" id="latest">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center">
                <Newspaper className="w-8 h-8 mr-3 text-cinema-gold" />
                Latest News
              </h2>
              <p className="text-gray-400">Loading articles...</p>
            </div>
          </div>
          <NewsGridSkeleton count={6} />
        </div>
      </section>
    );
  }

  // Show error state
  if (isError) {
    return (
      <section className="py-12 bg-cinema-darker" id="latest">
        <div className="container mx-auto px-4">
          <ErrorMessage 
            message="We couldn't load the articles. Please check your connection and try again."
            onRetry={refresh}
          />
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 bg-cinema-darker" id="latest">
      <div className="container mx-auto px-4">
        {/* Demo Mode Warning */}
        {isDemoMode && (
          <div className="mb-8 p-4 bg-yellow-900/20 border border-yellow-600/30 rounded-lg flex items-start space-x-3">
            <AlertTriangle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-yellow-200 font-semibold">Demo Mode Active</p>
              <p className="text-yellow-300/80 text-sm">
                You're viewing sample data. Configure Sanity CMS to display real movie news.
                Check <code className="text-yellow-400">SANITY_SETUP.md</code> for instructions.
              </p>
            </div>
          </div>
        )}

        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-2 flex items-center">
              <Newspaper className="w-8 h-8 mr-3 text-cinema-gold" />
              Latest News
            </h2>
            <p className="text-gray-400">
              {articles.length} article{articles.length !== 1 ? 's' : ''} found
            </p>
          </div>
        </div>

        {/* News Grid */}
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <NewsCard key={article._id || article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-cinema-dark rounded-full mb-4">
              <Newspaper className="w-10 h-10 text-gray-600" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-400 mb-2">No articles found</h3>
            <p className="text-gray-500">Try selecting a different industry or category</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewsGrid;

