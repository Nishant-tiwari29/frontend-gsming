import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, TrendingUp, Clock, Zap, Gauge, Flame, Wallet, Play } from 'lucide-react';
import apiService from '../../services/api';
import blockchainService from '../../services/blockchain';
import StatsChip from '../../components/StatsChip';
import LivePriceTag from '../../components/LivePriceTag';
import BidModal from '../../components/BidModal';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const RacerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [racer, setRacer] = useState(null);
  const [priceHistory, setPriceHistory] = useState([]);
  const [performance, setPerformance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bidModalOpen, setBidModalOpen] = useState(false);
  const [walletConnected, setWalletConnected] = useState(false);

  useEffect(() => {
    loadRacerData();
    checkWalletConnection();
  }, [id]);

  const checkWalletConnection = async () => {
    const connected = await blockchainService.isConnected();
    setWalletConnected(connected);
  };

  const loadRacerData = async () => {
    try {
      const [racerData, priceData, perfData] = await Promise.all([
        apiService.getRacer(id),
        apiService.getRacerPriceHistory(id),
        apiService.getRacerPerformance(id),
      ]);
      
      setRacer(racerData);
      setPriceHistory(priceData);
      setPerformance(perfData);
    } catch (error) {
      console.error('Failed to load racer data:', error);
      // Mock data
      setRacer({
        id: parseInt(id),
        name: `Racer #${id}`,
        image: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
        speed: 85,
        handling: 78,
        aggression: 92,
        currentPrice: 2.5,
        rarity: 'Legendary',
        winRate: 0.65,
        totalRaces: 42,
        avgPosition: 2.3,
        traits: ['Turbo Boost', 'Precision Handling', 'Aggressive Overtake'],
        currentBids: [
          { bidder: '0x123...', amount: 2.4, time: new Date() },
          { bidder: '0x456...', amount: 2.3, time: new Date() },
        ],
      });
      setPriceHistory(generateMockPriceHistory());
      setPerformance(generateMockPerformance());
    } finally {
      setLoading(false);
    }
  };

  const generateMockPriceHistory = () => {
    return Array.from({ length: 30 }, (_, i) => ({
      date: new Date(Date.now() - (30 - i) * 24 * 60 * 60 * 1000).toLocaleDateString(),
      price: (Math.random() * 2 + 1).toFixed(3),
    }));
  };

  const generateMockPerformance = () => {
    return Array.from({ length: 10 }, (_, i) => ({
      race: `Race ${i + 1}`,
      position: Math.floor(Math.random() * 10) + 1,
      points: Math.floor(Math.random() * 100),
    }));
  };

  const handleConnectWallet = async () => {
    const result = await blockchainService.connectWallet();
    if (result.success) {
      setWalletConnected(true);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-blue text-2xl">Loading...</div>
      </div>
    );
  }

  if (!racer) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400 text-xl">Racer not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate('/racers')}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Racers
        </button>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative">
              <img
                src={racer.image}
                alt={racer.name}
                className="w-64 h-64 object-cover rounded-lg border-2 border-neon-blue/50"
              />
              <div className="absolute top-2 right-2">
                <span className="glass-card px-3 py-1 text-sm font-bold text-yellow-400">
                  {racer.rarity || 'Rare'}
                </span>
              </div>
            </div>

            <div className="flex-1">
              <h1 className="text-4xl font-bold neon-text mb-4">{racer.name}</h1>
              
              <div className="flex flex-wrap gap-3 mb-4">
                <StatsChip icon={<Zap className="w-5 h-5" />} label="Speed" value={racer.speed} />
                <StatsChip icon={<Gauge className="w-5 h-5" />} label="Handling" value={racer.handling} />
                <StatsChip icon={<Flame className="w-5 h-5" />} label="Aggression" value={racer.aggression} />
              </div>

              <div className="flex items-center gap-4 mb-4">
                <LivePriceTag price={racer.currentPrice} />
                <div className="stat-badge">
                  <Trophy className="w-4 h-4 inline mr-2" />
                  Win Rate: {(racer.winRate * 100).toFixed(1)}%
                </div>
                <div className="stat-badge">
                  <Clock className="w-4 h-4 inline mr-2" />
                  Races: {racer.totalRaces}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setBidModalOpen(true)}
                  className="neon-button flex items-center gap-2"
                >
                  <Wallet className="w-5 h-5" />
                  Place Bid
                </button>
                <button
                  onClick={() => navigate('/live-race')}
                  className="neon-button-secondary flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Watch Live Race
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-bold text-gray-300 mb-2">Average Position</h3>
            <p className="text-3xl font-bold neon-text">{racer.avgPosition?.toFixed(1) || 'N/A'}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-bold text-gray-300 mb-2">Total Races</h3>
            <p className="text-3xl font-bold neon-text">{racer.totalRaces || 0}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-bold text-gray-300 mb-2">Win Rate</h3>
            <p className="text-3xl font-bold neon-text">{(racer.winRate * 100).toFixed(1) || 0}%</p>
          </motion.div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold neon-text mb-4">Price History</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={priceHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2749" />
                <XAxis dataKey="date" stroke="#00f0ff" />
                <YAxis stroke="#00f0ff" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid #00f0ff' }}
                  labelStyle={{ color: '#00f0ff' }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#00f0ff"
                  strokeWidth={2}
                  dot={{ fill: '#00f0ff' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold neon-text mb-4">Race Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={performance}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2749" />
                <XAxis dataKey="race" stroke="#00f0ff" />
                <YAxis stroke="#00f0ff" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid #00f0ff' }}
                  labelStyle={{ color: '#00f0ff' }}
                />
                <Bar dataKey="position" fill="#00f0ff" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Traits and Bids */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold neon-text mb-4">NFT Traits</h3>
            <div className="space-y-2">
              {racer.traits?.map((trait, index) => (
                <div key={index} className="stat-badge">
                  {trait}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold neon-text mb-4">Current Bids</h3>
            <div className="space-y-3">
              {racer.currentBids?.map((bid, index) => (
                <div key={index} className="flex justify-between items-center p-3 glass-card">
                  <div>
                    <p className="font-bold text-white">{bid.bidder}</p>
                    <p className="text-sm text-gray-400">{bid.time.toLocaleString()}</p>
                  </div>
                  <p className="text-neon-blue font-bold">{bid.amount} ETH</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <BidModal
        isOpen={bidModalOpen}
        onClose={() => setBidModalOpen(false)}
        auctionId={id}
        racerName={racer.name}
        currentBid={racer.currentPrice}
      />
    </div>
  );
};

export default RacerDetails;

