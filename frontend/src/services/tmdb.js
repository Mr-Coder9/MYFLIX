import axios from 'axios';

const API_KEY = '06a9dbc882565437670d74d32f454ebe';
const ACCESS_TOKEN = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwNmE5ZGJjODgyNTY1NDM3NjcwZDc0ZDMyZjQ1NGViZSIsIm5iZiI6MTc1OTgxNDQwNS4yNTQwMDAyLCJzdWIiOiI2OGU0YTMwNWYwZTA3OTg5ZWQ5Y2I1OTAiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.oUHz1ylR3XH-IchXQrpGGUd4gxuBQpNBTDwNCjefROU';
const BASE_URL = 'https://api.themoviedb.org/3';

const tmdbAxios = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: `Bearer ${ACCESS_TOKEN}`,
  },
});

export const tmdbService = {
  // Get trending movies/TV shows
  getTrending: async (mediaType = 'all', timeWindow = 'week') => {
    const response = await tmdbAxios.get(`/trending/${mediaType}/${timeWindow}`);
    return response.data.results;
  },

  // Get popular movies
  getPopularMovies: async () => {
    const response = await tmdbAxios.get('/movie/popular');
    return response.data.results;
  },

  // Get top rated movies
  getTopRatedMovies: async () => {
    const response = await tmdbAxios.get('/movie/top_rated');
    return response.data.results;
  },

  // Get upcoming movies
  getUpcomingMovies: async () => {
    const response = await tmdbAxios.get('/movie/upcoming');
    return response.data.results;
  },

  // Get popular TV shows
  getPopularTVShows: async () => {
    const response = await tmdbAxios.get('/tv/popular');
    return response.data.results;
  },

  // Get top rated TV shows
  getTopRatedTVShows: async () => {
    const response = await tmdbAxios.get('/tv/top_rated');
    return response.data.results;
  },

  // Get movies by genre
  getMoviesByGenre: async (genreId) => {
    const response = await tmdbAxios.get('/discover/movie', {
      params: { with_genres: genreId },
    });
    return response.data.results;
  },

  // Get TV shows by genre
  getTVShowsByGenre: async (genreId) => {
    const response = await tmdbAxios.get('/discover/tv', {
      params: { with_genres: genreId },
    });
    return response.data.results;
  },

  // Search multi (movies and TV shows)
  searchMulti: async (query) => {
    const response = await tmdbAxios.get('/search/multi', {
      params: { query },
    });
    return response.data.results;
  },

  // Get movie details
  getMovieDetails: async (movieId) => {
    const response = await tmdbAxios.get(`/movie/${movieId}`, {
      params: { append_to_response: 'videos,credits' },
    });
    return response.data;
  },

  // Get TV show details
  getTVShowDetails: async (tvId) => {
    const response = await tmdbAxios.get(`/tv/${tvId}`, {
      params: { append_to_response: 'videos,credits' },
    });
    return response.data;
  },

  // Get movie videos (trailers)
  getMovieVideos: async (movieId) => {
    const response = await tmdbAxios.get(`/movie/${movieId}/videos`);
    return response.data.results;
  },

  // Get TV show videos (trailers)
  getTVShowVideos: async (tvId) => {
    const response = await tmdbAxios.get(`/tv/${tvId}/videos`);
    return response.data.results;
  },
};

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

export const getImageUrl = (path, size = 'original') => {
  if (!path) return null;
  return `${IMAGE_BASE_URL}/${size}${path}`;
};
