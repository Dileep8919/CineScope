import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth tokens if needed
api.interceptors.request.use(
  (config) => {
    // Add any auth tokens here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      // Server responded with error
      console.error('API Error:', error.response.data);
      throw new Error(error.response.data.message || 'An error occurred');
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.request);
      throw new Error('Network error - please check your connection');
    } else {
      // Something else happened
      console.error('Error:', error.message);
      throw new Error(error.message);
    }
  }
);

// News API calls
export const newsAPI = {
  // Get all articles with optional filters
  getArticles: async (params = {}) => {
    const { industry = 'all', category = 'all', page = 1, limit = 20 } = params;
    return api.get('/news', { params: { industry, category, page, limit } });
  },

  // Get trending articles
  getTrending: async (industry = 'all') => {
    return api.get('/news/trending', { params: { industry } });
  },

  // Get single article by ID or slug
  getArticle: async (id) => {
    return api.get(`/news/${id}`);
  },

  // Increment article views
  incrementViews: async (id) => {
    return api.post(`/news/${id}/views`);
  },
};

// Movie API calls (TMDB proxy)
export const movieAPI = {
  // Get movie details
  getMovie: async (movieId) => {
    return api.get(`/movies/${movieId}`);
  },

  // Search movies
  searchMovies: async (query, page = 1) => {
    return api.get('/movies/search', { params: { query, page } });
  },

  // Get trending movies
  getTrending: async (timeWindow = 'week') => {
    return api.get('/movies/trending', { params: { timeWindow } });
  },

  // Get now playing
  getNowPlaying: async (region = 'IN') => {
    return api.get('/movies/now-playing', { params: { region } });
  },
};

// Fallback data generator (for development when API is down)
export const generateFallbackData = () => {
  const industries = ['telugu', 'hindi', 'tamil', 'kannada', 'malayalam'];
  const categories = ['releases', 'gossip', 'announcements', 'behind-scenes', 'trending'];
  const authors = ['Rajesh Kumar', 'Priya Menon', 'Vikram Singh', 'Ananya Sharma', 'Karthik Reddy'];

  return Array.from({ length: 20 }, (_, i) => ({
    _id: `fallback-${i + 1}`,
    title: `Sample Movie News Article ${i + 1}`,
    excerpt: 'This is sample data. Please configure Sanity CMS for real content.',
    industry: industries[i % industries.length],
    category: categories[i % categories.length],
    publishedAt: new Date(Date.now() - i * 86400000).toISOString(),
    trending: i % 3 === 0,
    views: Math.floor(Math.random() * 10000),
    imageUrl: `https://images.unsplash.com/photo-${1594908900066 + i}?w=800&q=80`,
    author: {
      name: authors[i % authors.length],
    },
  }));
};

export default api;

