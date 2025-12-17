import useSWR from 'swr';
import { fetchFilteredArticles, fetchTrendingArticles, fetchArticleBySlug } from '../config/sanity';
import { generateFallbackData } from '../services/api';

// Custom fetcher for SWR that handles Sanity queries
const fetcher = async ({ queryFn, params }) => {
  try {
    console.log('🔍 Fetching data with params:', params);
    const data = await queryFn(...params);
    console.log('✅ Data fetched successfully:', data?.length || 0, 'articles');
    return data;
  } catch (error) {
    console.error('❌ Error fetching data:', error);
    console.error('Stack:', error.stack);
    // Don't return fallback, throw error so we can see it
    throw error;
  }
};

// Hook for fetching filtered articles
export const useFilteredNews = (industry = 'all', category = 'all') => {
  const { data, error, isLoading, mutate } = useSWR(
    { key: 'filtered-news', industry, category },
    () => fetcher({
      queryFn: fetchFilteredArticles,
      params: [industry, category]
    }),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      dedupingInterval: 60000, // Cache for 1 minute
    }
  );

  return {
    articles: data || [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
};

// Hook for fetching trending articles
export const useTrendingNews = (industry = 'all') => {
  const { data, error, isLoading, mutate } = useSWR(
    { key: 'trending-news', industry },
    () => fetcher({
      queryFn: fetchTrendingArticles,
      params: [industry]
    }),
    {
      revalidateOnFocus: false,
      dedupingInterval: 300000, // Cache for 5 minutes
    }
  );

  return {
    trending: data || [],
    isLoading,
    isError: error,
    refresh: mutate,
  };
};

// Hook for fetching single article
export const useArticle = (slug) => {
  const { data, error, isLoading } = useSWR(
    slug ? { key: 'article', slug } : null,
    () => fetcher({
      queryFn: fetchArticleBySlug,
      params: [slug]
    }),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    article: data,
    isLoading,
    isError: error,
  };
};

// Check if Sanity is configured
export const useSanityStatus = () => {
  const projectId = import.meta.env.VITE_SANITY_PROJECT_ID;
  const isConfigured = !!projectId && projectId !== 'demo-project';
  
  return {
    isConfigured,
    isDemoMode: !isConfigured,
  };
};

