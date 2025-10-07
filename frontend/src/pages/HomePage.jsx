import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import MovieRow from '../components/MovieRow';
import MovieModal from '../components/MovieModal';
import { tmdbService } from '../services/tmdb';
import { Toaster } from '../components/ui/toaster';

const HomePage = () => {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedMediaType, setSelectedMediaType] = useState('movie');
  const [modalOpen, setModalOpen] = useState(false);
  const [content, setContent] = useState({
    trending: [],
    popularMovies: [],
    topRatedMovies: [],
    upcomingMovies: [],
    popularTVShows: [],
    topRatedTVShows: [],
    actionMovies: [],
    comedyMovies: [],
    horrorMovies: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAllContent();
  }, []);

  const loadAllContent = async () => {
    try {
      setLoading(true);
      const [trending, popularMovies, topRatedMovies, upcomingMovies, popularTVShows, topRatedTVShows, actionMovies, comedyMovies, horrorMovies] = await Promise.all([
        tmdbService.getTrending('all', 'week'),
        tmdbService.getPopularMovies(),
        tmdbService.getTopRatedMovies(),
        tmdbService.getUpcomingMovies(),
        tmdbService.getPopularTVShows(),
        tmdbService.getTopRatedTVShows(),
        tmdbService.getMoviesByGenre(28), // Action
        tmdbService.getMoviesByGenre(35), // Comedy
        tmdbService.getMoviesByGenre(27), // Horror
      ]);

      setContent({
        trending,
        popularMovies,
        topRatedMovies,
        upcomingMovies,
        popularTVShows,
        topRatedTVShows,
        actionMovies,
        comedyMovies,
        horrorMovies,
      });
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (movie, mediaType = 'movie') => {
    setSelectedMovie(movie);
    setSelectedMediaType(mediaType);
    setModalOpen(true);
  };

  const handleOpenModal = (movie, mediaType) => {
    handleMovieClick(movie, mediaType);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white text-2xl">Loading Myflix...</div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      <Hero onOpenModal={handleOpenModal} />
      
      <div className="relative -mt-32 z-10 space-y-8 pb-16">
        <MovieRow
          title="Trending Now"
          movies={content.trending}
          onMovieClick={(movie) => handleMovieClick(movie, movie.title ? 'movie' : 'tv')}
        />
        <MovieRow
          title="Popular Movies"
          movies={content.popularMovies}
          onMovieClick={(movie) => handleMovieClick(movie, 'movie')}
        />
        <MovieRow
          title="Top Rated Movies"
          movies={content.topRatedMovies}
          onMovieClick={(movie) => handleMovieClick(movie, 'movie')}
        />
        <MovieRow
          title="Upcoming Movies"
          movies={content.upcomingMovies}
          onMovieClick={(movie) => handleMovieClick(movie, 'movie')}
        />
        <MovieRow
          title="Popular TV Shows"
          movies={content.popularTVShows}
          onMovieClick={(movie) => handleMovieClick(movie, 'tv')}
        />
        <MovieRow
          title="Top Rated TV Shows"
          movies={content.topRatedTVShows}
          onMovieClick={(movie) => handleMovieClick(movie, 'tv')}
        />
        <MovieRow
          title="Action Movies"
          movies={content.actionMovies}
          onMovieClick={(movie) => handleMovieClick(movie, 'movie')}
        />
        <MovieRow
          title="Comedy Movies"
          movies={content.comedyMovies}
          onMovieClick={(movie) => handleMovieClick(movie, 'movie')}
        />
        <MovieRow
          title="Horror Movies"
          movies={content.horrorMovies}
          onMovieClick={(movie) => handleMovieClick(movie, 'movie')}
        />
      </div>

      <MovieModal
        movie={selectedMovie}
        mediaType={selectedMediaType}
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
      />
      
      <Toaster />
    </div>
  );
};

export default HomePage;
