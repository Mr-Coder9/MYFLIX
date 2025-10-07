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
          className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-30 bg-black/80 hover:bg-black text-white p-3 md:p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-2xl hover:scale-110"
          style={{ marginTop: '1rem' }}
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      )}

      {/* Movies Container */}
      <div
        ref={rowRef}
        onScroll={handleScroll}
        className="flex space-x-2 md:space-x-3 overflow-x-scroll scrollbar-hide scroll-smooth"
      >
        {movies.map((movie) => (
          <div
            key={movie.id}
            onClick={() => onMovieClick(movie)}
            onMouseEnter={() => setHoveredMovie(movie.id)}
            onMouseLeave={() => setHoveredMovie(null)}
            className="min-w-[150px] md:min-w-[200px] lg:min-w-[250px] cursor-pointer transition-all duration-300 hover:scale-110 hover:z-10 relative"
          >
            <div className="relative overflow-hidden rounded-md shadow-2xl">
              <img
                src={getImageUrl(movie.poster_path || movie.backdrop_path, 'w500')}
                alt={movie.title || movie.name}
                className="w-full h-[225px] md:h-[300px] lg:h-[375px] object-cover"
                loading="lazy"
              />
              {hoveredMovie === movie.id && (
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="space-y-1">
                    <p className="text-white text-sm font-semibold line-clamp-2">
                      {movie.title || movie.name}
                    </p>
                    <div className="flex items-center space-x-2 text-xs">
                      <span className="text-green-400 font-semibold">
                        {Math.round(movie.vote_average * 10)}%
                      </span>
                      <span className="text-gray-300">
                        {movie.release_date?.substring(0, 4) || movie.first_air_date?.substring(0, 4)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Right Arrow */}
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-30 bg-black/80 hover:bg-black text-white p-3 md:p-4 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-2xl hover:scale-110"
          style={{ marginTop: '1rem' }}
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      )}
    </div>
  );
};

export default MovieRow;
