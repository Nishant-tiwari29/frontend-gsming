import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import apiService from '../../services/api';
import RacerCard from '../../components/RacerCard';

const Racers = () => {
  const [racers, setRacers] = useState([]);
  const [filteredRacers, setFilteredRacers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    minSpeed: '',
    maxSpeed: '',
    minRating: '',
    maxRating: '',
    minAggression: '',
    maxAggression: '',
    minPrice: '',
    maxPrice: '',
  });

  useEffect(() => {
    loadRacers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [racers, searchTerm, filters]);

  const loadRacers = async () => {
    try {
      const data = await apiService.getRacers();
      setRacers(data);
      setFilteredRacers(data);
    } catch (error) {
      console.error('Failed to load racers:', error);
      // Mock data for development
      setRacers(generateMockRacers());
      setFilteredRacers(generateMockRacers());
    } finally {
      setLoading(false);
    }
  };

  const generateMockRacers = () => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i + 1,
      name: `Racer #${i + 1}`,
      image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 1}`,
      speed: Math.floor(Math.random() * 50) + 50,
      handling: Math.floor(Math.random() * 50) + 50,
      aggression: Math.floor(Math.random() * 50) + 50,
      currentPrice: (Math.random() * 5 + 0.5).toFixed(3),
      lastRacePosition: Math.floor(Math.random() * 10) + 1,
      rating: Math.floor(Math.random() * 1000) + 500,
    }));
  };

  const applyFilters = () => {
    let filtered = [...racers];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter((racer) =>
        racer.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Speed filter
    if (filters.minSpeed) {
      filtered = filtered.filter((r) => r.speed >= parseInt(filters.minSpeed));
    }
    if (filters.maxSpeed) {
      filtered = filtered.filter((r) => r.speed <= parseInt(filters.maxSpeed));
    }

    // Rating filter
    if (filters.minRating) {
      filtered = filtered.filter((r) => r.rating >= parseInt(filters.minRating));
    }
    if (filters.maxRating) {
      filtered = filtered.filter((r) => r.rating <= parseInt(filters.maxRating));
    }

    // Aggression filter
    if (filters.minAggression) {
      filtered = filtered.filter((r) => r.aggression >= parseInt(filters.minAggression));
    }
    if (filters.maxAggression) {
      filtered = filtered.filter((r) => r.aggression <= parseInt(filters.maxAggression));
    }

    // Price filter
    if (filters.minPrice) {
      filtered = filtered.filter((r) => parseFloat(r.currentPrice) >= parseFloat(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter((r) => parseFloat(r.currentPrice) <= parseFloat(filters.maxPrice));
    }

    setFilteredRacers(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      minSpeed: '',
      maxSpeed: '',
      minRating: '',
      maxRating: '',
      minAggression: '',
      maxAggression: '',
      minPrice: '',
      maxPrice: '',
    });
    setSearchTerm('');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-blue text-2xl">Loading racers...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gradient mb-2">All Racers</h1>
          <p className="text-gray-400">Browse and filter AI racers</p>
        </motion.div>

        {/* Search and Filters */}
        <div className="glass-card p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search racers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-neon-blue"
              />
            </div>
            <button
              onClick={clearFilters}
              className="neon-button-secondary px-4"
            >
              Clear Filters
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Speed</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minSpeed}
                  onChange={(e) => handleFilterChange('minSpeed', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxSpeed}
                  onChange={(e) => handleFilterChange('maxSpeed', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Rating</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minRating}
                  onChange={(e) => handleFilterChange('minRating', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxRating}
                  onChange={(e) => handleFilterChange('maxRating', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Aggression</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.minAggression}
                  onChange={(e) => handleFilterChange('minAggression', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.maxAggression}
                  onChange={(e) => handleFilterChange('maxAggression', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-1">Price (ETH)</label>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="0.001"
                  placeholder="Min"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
                <input
                  type="number"
                  step="0.001"
                  placeholder="Max"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded px-2 py-1 text-white text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-400">
            Showing <span className="text-neon-blue font-bold">{filteredRacers.length}</span> racers
          </p>
        </div>

        {/* Racers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRacers.map((racer) => (
            <RacerCard key={racer.id} racer={racer} />
          ))}
        </div>

        {filteredRacers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No racers found matching your filters</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Racers;

