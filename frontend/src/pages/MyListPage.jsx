import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import MovieModal from '../components/MovieModal';
import { getImageUrl } from '../services/tmdb';
import { Toaster } from '../components/ui/toaster';

const MyListPage = () => {
  const [myList, setMyList] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [selectedMediaType, setSelectedMediaType] = useState('movie');
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    loadMyList();
    // Listen for storage changes
    window.addEventListener('storage', loadMyList);
    return () => window.removeEventListener('storage', loadMyList);
  }, []);

  // Also reload when modal closes in case item was removed
  useEffect(() => {
    if (!modalOpen) {
      loadMyList();
    }
  }, [modalOpen]);

  const loadMyList = () => {
    const list = JSON.parse(localStorage.getItem('myList') || '[]');
    setMyList(list);
  };

  const handleMovieClick = (movie, mediaType) => {
    setSelectedMovie(movie);
    setSelectedMediaType(mediaType || 'movie');
    setModalOpen(true);
  };

  return (
    <div className="bg-black min-h-screen">
      <Navbar />
      
      <div className="pt-28 px-4 md:px-12 pb-16">
        <h1 className="text-white text-3xl md:text-4xl font-bold mb-8">My List</h1>

        {myList.length === 0 ? (
          <div className="text-gray-400 text-center py-20">
            <p className="text-2xl mb-3 font-semibold">Your list is empty</p>
            <p className="text-base">Add movies and TV shows to your list to watch them later.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
            {myList.map((item) => (
              <div
                key={item.id}
                onClick={() => handleMovieClick(item, item.mediaType)}
                className="cursor-pointer transition-all duration-300 hover:scale-110 group"
              >
                <div className="relative overflow-hidden rounded-lg shadow-2xl">
                  <img
                    src={getImageUrl(item.poster_path || item.backdrop_path, 'w500')}
                    alt={item.title || item.name}
                    className="w-full h-[300px] object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="mt-3 space-y-1">
                  <p className="text-white text-sm font-semibold line-clamp-2">
                    {item.title || item.name}
                  </p>
                  <p className="text-gray-400 text-xs font-medium">
                    {item.mediaType === 'movie' ? 'Movie' : 'TV Show'}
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

export default MyListPage;
