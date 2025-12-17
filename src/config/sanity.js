import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';

// Sanity client configuration
export const sanityClient = createClient({
  projectId: import.meta.env.VITE_SANITY_PROJECT_ID || 'demo-project',
  dataset: import.meta.env.VITE_SANITY_DATASET || 'production',
  apiVersion: import.meta.env.VITE_SANITY_API_VERSION || '2024-01-01',
  useCdn: true, // Use CDN which has CORS enabled by default
  token: undefined, // Don't use token for read operations
  perspective: 'published', // Only return published documents
  withCredentials: false, // Don't send credentials
});

// Helper to generate image URLs from Sanity image refs
const builder = imageUrlBuilder(sanityClient);

export const urlFor = (source) => {
  return builder.image(source);
};

// GROQ Queries for fetching data
export const queries = {
  // Get all articles with optional filters
  getAllArticles: `*[_type == "article" && !(_id in path("drafts.**"))] | order(publishedAt desc) {
    _id,
    title,
    slug,
    excerpt,
    content,
    publishedAt,
    industry,
    category,
    trending,
    featured,
    views,
    "imageUrl": image.asset->url,
    "author": author->{
      name,
      "avatar": avatar.asset->url,
      bio
    },
    "movieData": movieData{
      tmdbId,
      title,
      releaseDate,
      rating
    },
    sourceUrl,
    seo
  }`,

  // Get filtered articles
  getFilteredArticles: (industry, category) => {
    let filter = '_type == "article" && !(_id in path("drafts.**"))';
    if (industry && industry !== 'all') {
      filter += ` && industry == "${industry}"`;
    }
    if (category && category !== 'all') {
      filter += ` && category == "${category}"`;
    }
    return `*[${filter}] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      publishedAt,
      industry,
      category,
      trending,
      views,
      "imageUrl": image.asset->url,
      "author": author->{name},
      "movieData": movieData{tmdbId}
    }`;
  },

  // Get trending articles
  getTrendingArticles: (industry = 'all') => {
    let filter = '_type == "article" && trending == true && !(_id in path("drafts.**"))';
    if (industry !== 'all') {
      filter += ` && industry == "${industry}"`;
    }
    return `*[${filter}] | order(views desc, publishedAt desc)[0...6] {
      _id,
      title,
      slug,
      excerpt,
      industry,
      category,
      "imageUrl": image.asset->url,
      views
    }`;
  },

  // Get single article by slug
  getArticleBySlug: (slug) => `*[_type == "article" && slug.current == "${slug}"][0] {
    _id,
    title,
    slug,
    excerpt,
    content,
    publishedAt,
    industry,
    category,
    trending,
    views,
    "imageUrl": image.asset->url,
    "author": author->{
      name,
      "avatar": avatar.asset->url,
      bio
    },
    "movieData": movieData{
      tmdbId,
      title,
      releaseDate,
      rating
    },
    sourceUrl,
    seo
  }`,
};

// Fetch functions with error handling
export const fetchAllArticles = async () => {
  try {
    // Use CDN endpoint directly to avoid CORS
    const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '9olsbsff';
    const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
    const query = encodeURIComponent(queries.getAllArticles);
    
    const response = await fetch(
      `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${query}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch articles');
    }
    
    const data = await response.json();
    return data.result || [];
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

export const fetchFilteredArticles = async (industry = 'all', category = 'all') => {
  try {
    // Use /api for both development and production
    const apiUrl = import.meta.env.DEV 
      ? 'http://localhost:5000/api/articles'
      : '/api/articles';
    
    const response = await fetch(
      `${apiUrl}?industry=${industry}&category=${category}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch filtered articles');
    }
    
    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('Error fetching filtered articles:', error);
    return [];
  }
};

export const fetchTrendingArticles = async (industry = 'all') => {
  try {
    // Use /api for both development and production
    const apiUrl = import.meta.env.DEV 
      ? 'http://localhost:5000/api/trending'
      : '/api/trending';
    
    const response = await fetch(
      `${apiUrl}?industry=${industry}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch trending articles');
    }
    
    const data = await response.json();
    return data.articles || [];
  } catch (error) {
    console.error('Error fetching trending articles:', error);
    return [];
  }
};

export const fetchArticleBySlug = async (slug) => {
  try {
    const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || '9olsbsff';
    const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
    const query = encodeURIComponent(queries.getArticleBySlug(slug));
    
    const response = await fetch(
      `https://${projectId}.apicdn.sanity.io/v2024-01-01/data/query/${dataset}?query=${query}`
    );
    
    if (!response.ok) {
      throw new Error('Failed to fetch article');
    }
    
    const data = await response.json();
    return data.result || null;
  } catch (error) {
    console.error('Error fetching article:', error);
    return null;
  }
};

export default sanityClient;

