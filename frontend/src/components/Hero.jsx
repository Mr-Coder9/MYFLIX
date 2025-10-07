import React, { useState, useEffect } from 'react';
import { Play, Info } from 'lucide-react';
import { tmdbService, getImageUrl } from '../services/tmdb';
import { Button } from './ui/button';

const Hero = ({ onOpenModal }) => {
  const [featured, setFeatured] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeatured();
  }, []);

  const loadFeatured = async () => {
    try {
      const trending = await tmdbService.getTrending('movie', 'week');
      if (trending && trending.length > 0) {
        const randomIndex = Math.floor(Math.random() * Math.min(5, trending.length));
        setFeatured(trending[randomIndex]);
      }
    } catch (error) {
      console.error('Error loading featured content:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !featured) {
    return (
      <div className="relative h-[90vh] bg-black flex items-center justify-center mb-8">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="relative h-[90vh] w-full mb-8">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={getImageUrl(featured.backdrop_path, 'original')}
          alt={featured.title || featured.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center px-4 md:px-12 z-10">
        <div className="max-w-2xl space-y-5 pb-20 md:pb-32">
          <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-2xl tracking-tight">
            {featured.title || featured.name}
          </h1>
          
          <div className="flex items-center space-x-4 text-sm md:text-base">
            <span className="text-green-400 font-bold text-lg">
              {Math.round(featured.vote_average * 10)}% Match
            </span>
            <span className="text-gray-200 font-medium">
              {featured.release_date?.substring(0, 4) || featured.first_air_date?.substring(0, 4)}
            </span>
            <span className="border border-gray-400 px-2 py-0.5 text-gray-300 text-xs">
              HD
            </span>
          </div>

          <p className="text-white text-lg md:text-xl drop-shadow-2xl leading-relaxed font-light max-w-xl">
            {truncateText(featured.overview, 200)}
          </p>

          <div className="flex space-x-4 pt-4">
            <Button
              onClick={() => onOpenModal(featured, 'movie')}
              className="bg-white text-black hover:bg-white/80 px-10 py-3 rounded text-xl font-bold flex items-center space-x-3 transition-all shadow-lg hover:scale-105"
            >
              <Play className="w-7 h-7 fill-current" />
              <span>Play</span>
            </Button>
            <Button
              onClick={() => onOpenModal(featured, 'movie')}
              className="bg-gray-600/80 text-white hover:bg-gray-600/60 px-10 py-3 rounded text-xl font-bold flex items-center space-x-3 transition-all backdrop-blur-sm shadow-lg hover:scale-105"
            >
              <Info className="w-7 h-7" />
              <span>More Info</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
