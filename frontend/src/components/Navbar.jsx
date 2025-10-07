import React, { useState, useEffect } from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-black shadow-lg' : 'bg-gradient-to-b from-black via-black/70 to-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-5">
        {/* Left section */}
        <div className="flex items-center space-x-10">
          <h1
            className="text-red-600 text-3xl md:text-4xl font-black cursor-pointer tracking-tighter hover:text-red-500 transition-colors"
            onClick={() => navigate('/')}
            style={{ fontFamily: 'Impact, sans-serif' }}
          >
            MYFLIX
          </h1>
          <div className="hidden md:flex space-x-8">
            <a href="/" className="text-white hover:text-gray-300 transition-colors text-sm font-semibold">
              Home
            </a>
            <a href="/" className="text-white hover:text-gray-300 transition-colors text-sm font-semibold">
              TV Shows
            </a>
            <a href="/" className="text-white hover:text-gray-300 transition-colors text-sm font-semibold">
              Movies
            </a>
            <a href="/mylist" className="text-white hover:text-gray-300 transition-colors text-sm font-semibold">
              My List
            </a>
          </div>
        </div>

        {/* Right section */}
        <div className="flex items-center space-x-5">
          {/* Search */}
          <div className="relative">
            {showSearch ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Titles, people, genres"
                  className="bg-black/95 border border-gray-400 text-white px-4 py-2 w-64 rounded focus:outline-none focus:border-white transition"
                  autoFocus
                  onBlur={() => {
                    if (!searchQuery) {
                      setTimeout(() => setShowSearch(false), 200);
                    }
                  }}
                />
                <Search
                  className="text-white w-6 h-6 cursor-pointer ml-2 hover:text-gray-300 transition"
                  onClick={() => setShowSearch(false)}
                />
              </form>
            ) : (
              <Search
                className="text-white w-6 h-6 cursor-pointer hover:text-gray-300 transition hover:scale-110"
                onClick={() => setShowSearch(true)}
              />
            )}
          </div>

          <Bell className="text-white w-6 h-6 cursor-pointer hover:text-gray-300 transition hover:scale-110 hidden md:block" />
          
          <div className="flex items-center space-x-2 cursor-pointer hover:opacity-80 transition">
            <div className="w-9 h-9 bg-gradient-to-br from-red-600 to-red-700 rounded flex items-center justify-center shadow-lg">
              <span className="text-white text-sm font-bold">M</span>
            </div>
            <ChevronDown className="text-white w-4 h-4 hidden md:block" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
