// TMDB API Configuration and Helper Functions
const TMDB_API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const TMDB_BASE_URL = import.meta.env.VITE_TMDB_BASE_URL || 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = import.meta.env.VITE_TMDB_IMAGE_BASE_URL || 'https://image.tmdb.org/t/p';

// Image size configurations
export const IMAGE_SIZES = {
  poster: {
    small: 'w185',
    medium: 'w342',
    large: 'w500',
    xlarge: 'w780',
    original: 'original'
  },
  backdrop: {
    small: 'w300',
    medium: 'w780',
    large: 'w1280',
    original: 'original'
  },
  profile: {
    small: 'w45',
    medium: 'w185',
    large: 'h632',
    original: 'original'
  }
};

// Generate image URL
export const getTMDBImageUrl = (path, size = 'medium', type = 'poster') => {
  if (!path) return null;
  const sizeString = IMAGE_SIZES[type][size] || IMAGE_SIZES.poster.medium;
  return `${TMDB_IMAGE_BASE_URL}/${sizeString}${path}`;
};

// Fetch movie details from TMDB
export const fetchMovieDetails = async (movieId) => {
  if (!TMDB_API_KEY) {
    console.warn('TMDB API key not configured');
    return null;
  }

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${movieId}?api_key=${TMDB_API_KEY}&language=en-US`
    );
    
    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }

    const data = await response.json();
    return {
      id: data.id,
      title: data.title,
      originalTitle: data.original_title,
      overview: data.overview,
      releaseDate: data.release_date,
      posterPath: data.poster_path,
      backdropPath: data.backdrop_path,
      rating: data.vote_average,
      voteCount: data.vote_count,
      runtime: data.runtime,
      genres: data.genres,
      status: data.status,
      tagline: data.tagline,
      popularity: data.popularity
    };
  } catch (error) {
    console.error('Error fetching movie details:', error);
    return null;
  }
};

// Search for movies
export const searchMovies = async (query, page = 1) => {
  if (!TMDB_API_KEY || !query) return { results: [], totalPages: 0 };

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&query=${encodeURIComponent(query)}&page=${page}`
    );

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }

    const data = await response.json();
    return {
      results: data.results.map(movie => ({
        id: movie.id,
        title: movie.title,
        releaseDate: movie.release_date,
        posterPath: movie.poster_path,
        rating: movie.vote_average,
        overview: movie.overview
      })),
      totalPages: data.total_pages,
      currentPage: data.page
    };
  } catch (error) {
    console.error('Error searching movies:', error);
    return { results: [], totalPages: 0 };
  }
};

// Get trending movies
export const getTrendingMovies = async (timeWindow = 'week') => {
  if (!TMDB_API_KEY) return [];

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/trending/movie/${timeWindow}?api_key=${TMDB_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }

    const data = await response.json();
    return data.results.map(movie => ({
      id: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      backdropPath: movie.backdrop_path,
      rating: movie.vote_average,
      releaseDate: movie.release_date
    }));
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    return [];
  }
};

// Get movie cast
export const getMovieCast = async (movieId) => {
  if (!TMDB_API_KEY) return [];

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/${movieId}/credits?api_key=${TMDB_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }

    const data = await response.json();
    return data.cast.slice(0, 10).map(person => ({
      id: person.id,
      name: person.name,
      character: person.character,
      profilePath: person.profile_path,
      order: person.order
    }));
  } catch (error) {
    console.error('Error fetching movie cast:', error);
    return [];
  }
};

// Get now playing movies (useful for current releases)
export const getNowPlayingMovies = async (region = 'IN', page = 1) => {
  if (!TMDB_API_KEY) return [];

  try {
    const response = await fetch(
      `${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&region=${region}&page=${page}`
    );

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }

    const data = await response.json();
    return data.results.map(movie => ({
      id: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      rating: movie.vote_average,
      releaseDate: movie.release_date,
      overview: movie.overview
    }));
  } catch (error) {
    console.error('Error fetching now playing movies:', error);
    return [];
  }
};

// Check if TMDB is configured
export const isTMDBConfigured = () => {
  return !!TMDB_API_KEY;
};

export default {
  getTMDBImageUrl,
  fetchMovieDetails,
  searchMovies,
  getTrendingMovies,
  getMovieCast,
  getNowPlayingMovies,
  isTMDBConfigured,
  IMAGE_SIZES
};

