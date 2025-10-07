import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { getImageUrl } from '../services/tmdb';

const MovieRow = ({ title, movies, onMovieClick }) => {
  const rowRef = useRef(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [hoveredMovie, setHoveredMovie] = useState(null);

  const handleScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    handleScroll();
  }, [movies]);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = rowRef.current.clientWidth * 0.8;
      rowRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="relative group px-4 md:px-12 mb-10">
      <h2 className="text-white text-xl md:text-2xl font-bold mb-5 tracking-tight">{title}</h2>
      
      {/* Left Arrow */}
      {showLeftArrow && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 md:p-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{ marginTop: '1rem' }}
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      )}

      {/* Movies Container */}
      <div
        ref={rowRef}
        onScroll={handleScroll}
        className="flex space-x-2 overflow-x-scroll scrollbar-hide scroll-smooth"
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => onMovieClick(movie)}
            className="min-w-[150px] md:min-w-[200px] lg:min-w-[250px] cursor-pointer transition-all duration-300 hover:scale-105 hover:z-10"
          >
            <img
              src={getImageUrl(movie.poster_path || movie.backdrop_path, 'w500')}
              alt={movie.title || movie.name}
              className="w-full h-[225px] md:h-[300px] lg:h-[375px] object-cover rounded-md shadow-lg"
              loading="lazy"
            />
            <p className="text-white text-sm mt-2 line-clamp-1">
              {movie.title || movie.name}
            </p>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/60 hover:bg-black/80 text-white p-2 md:p-4 opacity-0 group-hover:opacity-100 transition-all duration-300"
          style={{ marginTop: '1rem' }}
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      )}
    </div>
  );
};

export default MovieRow;
