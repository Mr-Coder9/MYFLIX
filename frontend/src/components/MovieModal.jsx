import React, { useState, useEffect } from 'react';
import { X, Play, Plus, ThumbsUp, Volume2, VolumeX } from 'lucide-react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { tmdbService, getImageUrl } from '../services/tmdb';
import { useToast } from '../hooks/use-toast';

const MovieModal = ({ movie, mediaType, isOpen, onClose }) => {
  const [details, setDetails] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isInMyList, setIsInMyList] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (movie && isOpen) {
      loadDetails();
      checkIfInMyList();
    }
  }, [movie, isOpen]);

  const loadDetails = async () => {
    try {
      setLoading(true);
      const isMovie = mediaType === 'movie' || movie.title;
      
      // Get details
      const detailsData = isMovie
        ? await tmdbService.getMovieDetails(movie.id)
        : await tmdbService.getTVShowDetails(movie.id);
      
      setDetails(detailsData);

      // Get trailer
      const videos = detailsData.videos?.results || [];
      const trailerVideo = videos.find(
        (video) => video.type === 'Trailer' && video.site === 'YouTube'
      ) || videos.find((video) => video.site === 'YouTube');
      
      setTrailer(trailerVideo);
    } catch (error) {
      console.error('Error loading details:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkIfInMyList = () => {
    const myList = JSON.parse(localStorage.getItem('myList') || '[]');
    setIsInMyList(myList.some((item) => item.id === movie.id));
  };

  const toggleMyList = () => {
    const myList = JSON.parse(localStorage.getItem('myList') || '[]');
    
    if (isInMyList) {
      const updatedList = myList.filter((item) => item.id !== movie.id);
      localStorage.setItem('myList', JSON.stringify(updatedList));
      setIsInMyList(false);
      toast({
        title: 'Removed from My List',
        description: `${movie.title || movie.name} has been removed from your list.`,
      });
    } else {
      myList.push({ ...movie, mediaType });
      localStorage.setItem('myList', JSON.stringify(myList));
      setIsInMyList(true);
      toast({
        title: 'Added to My List',
        description: `${movie.title || movie.name} has been added to your list.`,
      });
    }
  };

  if (!movie) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 bg-zinc-900 text-white border-none overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="relative">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-50 bg-black/60 hover:bg-black/80 rounded-full p-2 transition"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Hero Section with Trailer/Image */}
          <div className="relative aspect-video">
            {trailer && !loading ? (
              <div className="relative w-full h-full">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=${isMuted ? 1 : 0}&controls=0&modestbranding=1`}
                  className="w-full h-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
                <div className="absolute bottom-24 left-8 space-y-4">
                  <h1 className="text-4xl font-bold drop-shadow-lg">
                    {details?.title || details?.name}
                  </h1>
                  <div className="flex space-x-3">
                    <Button className="bg-white text-black hover:bg-gray-200 px-6 py-2 flex items-center space-x-2">
                      <Play className="w-5 h-5 fill-current" />
                      <span>Play</span>
                    </Button>
                    <button
                      onClick={toggleMyList}
                      className="bg-zinc-800/80 hover:bg-zinc-700 border-2 border-gray-500 rounded-full p-2 transition"
                    >
                      <Plus className={`w-5 h-5 ${isInMyList ? 'rotate-45' : ''} transition-transform`} />
                    </button>
                    <button className="bg-zinc-800/80 hover:bg-zinc-700 border-2 border-gray-500 rounded-full p-2 transition">
                      <ThumbsUp className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="absolute bottom-24 right-8 bg-zinc-800/80 hover:bg-zinc-700 border-2 border-gray-500 rounded-full p-2 transition"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent pointer-events-none" />
              </div>
            ) : (
              <div className="relative">
                <img
                  src={getImageUrl(movie.backdrop_path || movie.poster_path, 'original')}
                  alt={movie.title || movie.name}
                  className="w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                <div className="absolute bottom-8 left-8 space-y-4">
                  <h1 className="text-4xl font-bold drop-shadow-lg">
                    {movie.title || movie.name}
                  </h1>
                  <div className="flex space-x-3">
                    <Button className="bg-white text-black hover:bg-gray-200 px-6 py-2 flex items-center space-x-2">
                      <Play className="w-5 h-5 fill-current" />
                      <span>Play</span>
                    </Button>
                    <button
                      onClick={toggleMyList}
                      className="bg-zinc-800/80 hover:bg-zinc-700 border-2 border-gray-500 rounded-full p-2 transition"
                    >
                      <Plus className={`w-5 h-5 ${isInMyList ? 'rotate-45' : ''} transition-transform`} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="p-8 space-y-6">
            {loading ? (
              <div className="text-center py-8">
                <p>Loading details...</p>
              </div>
            ) : (
              <>
                <div className="flex items-start space-x-8">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-green-500 font-semibold">
                        {Math.round(details?.vote_average * 10)}% Match
                      </span>
                      <span className="text-gray-300">
                        {details?.release_date?.substring(0, 4) || details?.first_air_date?.substring(0, 4)}
                      </span>
                      {details?.runtime && (
                        <span className="text-gray-300">
                          {Math.floor(details.runtime / 60)}h {details.runtime % 60}m
                        </span>
                      )}
                      {details?.number_of_seasons && (
                        <span className="text-gray-300">
                          {details.number_of_seasons} Season{details.number_of_seasons > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    <p className="text-gray-300 leading-relaxed">{details?.overview}</p>
                  </div>

                  <div className="flex-shrink-0 space-y-3 text-sm">
                    {details?.genres && details.genres.length > 0 && (
                      <div>
                        <span className="text-gray-400">Genres: </span>
                        <span className="text-white">
                          {details.genres.map((g) => g.name).join(', ')}
                        </span>
                      </div>
                    )}
                    {details?.vote_average && (
                      <div>
                        <span className="text-gray-400">Rating: </span>
                        <span className="text-white">{details.vote_average.toFixed(1)}/10</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MovieModal;
