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
      <div className="relative h-[80vh] bg-black flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  const truncateText = (text, maxLength) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  return (
    <div className="relative h-[80vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={getImageUrl(featured.backdrop_path, 'original')}
          alt={featured.title || featured.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center px-4 md:px-12">
        <div className="max-w-2xl space-y-4">
          <h1 className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
            {featured.title || featured.name}
          </h1>
          
          <div className="flex items-center space-x-4 text-sm md:text-base">
            <span className="text-green-500 font-semibold">
              {Math.round(featured.vote_average * 10)}% Match
            </span>
            <span className="text-gray-300">
              {featured.release_date?.substring(0, 4) || featured.first_air_date?.substring(0, 4)}
            </span>
          </div>

          <p className="text-white text-base md:text-lg drop-shadow-lg leading-relaxed">
            {truncateText(featured.overview, 200)}
          </p>

          <div className="flex space-x-3 pt-2">
            <Button
              onClick={() => onOpenModal(featured, 'movie')}
              className="bg-white text-black hover:bg-gray-200 px-8 py-6 text-lg font-semibold flex items-center space-x-2 transition-all"
            >
              <Play className="w-6 h-6 fill-current" />
              <span>Play</span>
            </Button>
            <Button
              onClick={() => onOpenModal(featured, 'movie')}
              className="bg-gray-500/70 text-white hover:bg-gray-500/50 px-8 py-6 text-lg font-semibold flex items-center space-x-2 transition-all"
            >
              <Info className="w-6 h-6" />
              <span>More Info</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
