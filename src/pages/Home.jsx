import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, TrendingUp, Clock, Zap, ArrowRight } from 'lucide-react';
import apiService from '../services/api';
import RacerCard from '../components/RacerCard';

const Home = () => {
  const navigate = useNavigate();
  const [upcomingRaces, setUpcomingRaces] = useState([]);
  const [liveRace, setLiveRace] = useState(null);
  const [topRacers, setTopRacers] = useState([]);
  const [topBids, setTopBids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      // Mock data - replace with actual API calls
      const racers = await apiService.getRacers();
      setTopRacers(racers.slice(0, 6));
      
      // Mock upcoming races
      setUpcomingRaces([
        { id: 1, name: 'Night Circuit', time: new Date(Date.now() + 3600000), racers: 8 },
        { id: 2, name: 'Cyber Speedway', time: new Date(Date.now() + 7200000), racers: 10 },
      ]);

      // Mock live race
      setLiveRace({
        id: 1,
        name: 'Turbo Championship',
        racers: 8,
        currentLap: 3,
        totalLaps: 5,
      });

      // Mock top bids
      setTopBids([
        { racerId: 1, racerName: 'Neon Racer', bid: 2.5, bidder: '0x123...' },
        { racerId: 2, racerName: 'Cyber Speed', bid: 2.1, bidder: '0x456...' },
        { racerId: 3, racerName: 'Turbo AI', bid: 1.9, bidder: '0x789...' },
      ]);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-blue text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-5xl font-bold text-gradient mb-2">TurboTradeX</h1>
          <p className="text-gray-400 text-lg">AI Racing GameFi Dashboard</p>
        </motion.div>

        {/* Live Race Banner */}
        {liveRace && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-6 mb-8 border-neon-blue/50 animate-pulse-neon cursor-pointer"
            onClick={() => navigate('/live-race')}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                  <span className="text-red-400 font-bold">LIVE</span>
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">{liveRace.name}</h2>
                <p className="text-gray-400">
                  Lap {liveRace.currentLap}/{liveRace.totalLaps} • {liveRace.racers} Racers
                </p>
              </div>
              <button className="neon-button flex items-center gap-2">
                Watch Live
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        )}

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <Trophy className="w-8 h-8 text-yellow-400" />
              <div>
                <p className="text-gray-400 text-sm">Total Races</p>
                <p className="text-2xl font-bold neon-text">1,234</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-neon-blue" />
              <div>
                <p className="text-gray-400 text-sm">Active Racers</p>
                <p className="text-2xl font-bold neon-text">48</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <div>
                <p className="text-gray-400 text-sm">Total Volume</p>
                <p className="text-2xl font-bold neon-text">1,234 ETH</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-4"
          >
            <div className="flex items-center gap-3">
              <Clock className="w-8 h-8 text-neon-cyan" />
              <div>
                <p className="text-gray-400 text-sm">Upcoming</p>
                <p className="text-2xl font-bold neon-text">{upcomingRaces.length}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Upcoming Races */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2"
          >
            <div className="glass-card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold neon-text flex items-center gap-2">
                  <Clock className="w-6 h-6" />
                  Upcoming Races
                </h2>
                <button
                  onClick={() => navigate('/races')}
                  className="text-neon-blue hover:text-neon-cyan transition-colors"
                >
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {upcomingRaces.map((race) => (
                  <div
                    key={race.id}
                    className="glass-card p-4 flex items-center justify-between"
                  >
                    <div>
                      <h3 className="font-bold text-white mb-1">{race.name}</h3>
                      <p className="text-sm text-gray-400">
                        {race.time.toLocaleString()} • {race.racers} Racers
                      </p>
                    </div>
                    <button className="neon-button-secondary text-sm">
                      Details
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Top Bids */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="glass-card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold neon-text flex items-center gap-2">
                  <TrendingUp className="w-6 h-6" />
                  Top Bids Today
                </h2>
                <button
                  onClick={() => navigate('/auctions')}
                  className="text-neon-blue hover:text-neon-cyan transition-colors"
                >
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {topBids.map((bid, index) => (
                  <div key={index} className="glass-card p-3">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-white">{bid.racerName}</span>
                      <span className="text-neon-blue font-bold">{bid.bid} ETH</span>
                    </div>
                    <p className="text-xs text-gray-400">{bid.bidder}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Top Racers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold neon-text flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              Top Racers
            </h2>
            <button
              onClick={() => navigate('/racers')}
              className="neon-button-secondary flex items-center gap-2"
            >
              View All Racers
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {topRacers.map((racer) => (
              <RacerCard key={racer.id} racer={racer} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;

