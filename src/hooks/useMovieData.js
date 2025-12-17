import { useState, useEffect } from 'react';
import { fetchMovieDetails, getTMDBImageUrl, isTMDBConfigured } from '../config/tmdb';

// Hook for fetching movie details from TMDB
export const useMovieDetails = (movieId) => {
  const [movie, setMovie] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId || !isTMDBConfigured()) {
      setMovie(null);
      return;
    }

    const loadMovie = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const data = await fetchMovieDetails(movieId);
        setMovie(data);
      } catch (err) {
        setError(err.message);
        setMovie(null);
      } finally {
        setIsLoading(false);
      }
    };

    loadMovie();
  }, [movieId]);

  return {
    movie,
    isLoading,
    error,
    posterUrl: movie?.posterPath ? getTMDBImageUrl(movie.posterPath, 'large') : null,
    backdropUrl: movie?.backdropPath ? getTMDBImageUrl(movie.backdropPath, 'large', 'backdrop') : null,
  };
};

// Hook to enhance article data with TMDB movie information
export const useEnhancedArticle = (article) => {
  const movieId = article?.movieData?.tmdbId;
  const { movie, posterUrl, backdropUrl, isLoading } = useMovieDetails(movieId);

  const enhancedArticle = article ? {
    ...article,
    movieData: movie ? {
      ...article.movieData,
      ...movie,
      posterUrl,
      backdropUrl,
    } : article.movieData,
  } : null;

  return {
    article: enhancedArticle,
    isLoadingMovie: isLoading,
  };
};

// Check if TMDB is configured
export const useTMDBStatus = () => {
  return {
    isConfigured: isTMDBConfigured(),
    isDemoMode: !isTMDBConfigured(),
  };
};

