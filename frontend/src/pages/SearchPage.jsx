import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MovieModal from '../components/MovieModal';
import { tmdbService, getImageUrl } from '../services/tmdb';
import { Toaster } from '../components/ui/toaster';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedMediaType, setSelectedMediaType] = useState('movie');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (query) {
      searchContent();
    }
  }, [query]);

  const searchContent = async () => {
    try {
      setLoading(true);
      const searchResults = await tmdbService.searchMulti(query);
      // Filter to only show movies and TV shows
      const filtered = searchResults.filter(
        (item) => item.media_type === 'movie' || item.media_type === 'tv'
      );
      setResults(filtered);
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (movie, mediaType) => {
    setSelectedMovie(movie);
    setSelectedMediaType(mediaType);
    setModalOpen(true);
  };

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      <div className="pt-24 px-4 md:px-12 pb-16">
        <h1 className="text-white text-2xl md:text-3xl font-semibold mb-6">
          {query ? `Search results for "${query}"` : 'Search'}
        </h1>

        {loading ? (
          <div className="text-white text-center py-12">Searching...</div>
        ) : results.length === 0 ? (
          <div className="text-gray-400 text-center py-12">
            {query ? 'No results found. Try a different search term.' : 'Enter a search term to find movies and TV shows.'}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {results.map((item) => (
              <div
                key={item.id}
                onClick={() => handleMovieClick(item, item.media_type)}
                className="cursor-pointer transition-all duration-300 hover:scale-105"
              >
                <img
                  src={getImageUrl(item.poster_path || item.backdrop_path, 'w500')}
                  alt={item.title || item.name}
                  className="w-full h-[300px] object-cover rounded-md shadow-lg"
                  loading="lazy"
                />
                <div className="mt-2 space-y-1">
                  <p className="text-white text-sm font-medium line-clamp-2">
                    {item.title || item.name}
                  </p>
                  <p className="text-gray-400 text-xs">
                    {item.media_type === 'movie' ? 'Movie' : 'TV Show'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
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

export default SearchPage;
