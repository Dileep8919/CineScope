import React from 'react';
import { Clock, User, TrendingUp } from 'lucide-react';

const NewsCard = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    
    if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else {
      const diffDays = Math.floor(diffHours / 24);
      return `${diffDays} days ago`;
    }
  };

  // Support both old (date) and new (publishedAt) format
  const articleDate = article.publishedAt || article.date;
  // Support both old (image) and new (imageUrl) format
  const articleImage = article.imageUrl || article.image;
  // Support both old (author string) and new (author object) format
  const authorName = typeof article.author === 'string' ? article.author : article.author?.name || 'Anonymous';

  return (
    <article className="news-card bg-cinema-dark rounded-xl overflow-hidden border border-cinema-gold/10 hover:border-cinema-gold/40 group cursor-pointer">
      {/* Image */}
      <div className="relative h-48 md:h-56 overflow-hidden">
        <img
          src={articleImage}
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          loading="lazy"
        />
        {article.trending && (
          <div className="absolute top-3 right-3 bg-cinema-red px-3 py-1 rounded-full flex items-center space-x-1">
            <TrendingUp className="w-4 h-4 text-white" />
            <span className="text-white text-xs font-semibold">Trending</span>
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cinema-dark to-transparent h-20"></div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Industry & Category Badge */}
        <div className="flex items-center space-x-2 mb-3">
          <span className="bg-cinema-gold/20 text-cinema-gold text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {article.industry}
          </span>
          <span className="bg-cinema-purple/20 text-cinema-purple text-xs font-semibold px-3 py-1 rounded-full capitalize">
            {article.category.replace('-', ' ')}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg md:text-xl font-bold text-white mb-2 line-clamp-2 group-hover:text-cinema-gold transition-colors">
          {article.title}
        </h3>

        {/* Excerpt */}
        <p className="text-gray-400 text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>

        {/* Meta Info */}
        <div className="flex items-center justify-between text-xs text-gray-500 pt-4 border-t border-cinema-gold/10">
          <div className="flex items-center space-x-1">
            <User className="w-3 h-3" />
            <span>{authorName}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3 h-3" />
            <span>{formatDate(articleDate)}</span>
          </div>
        </div>
      </div>
    </article>
  );
};

export default NewsCard;

