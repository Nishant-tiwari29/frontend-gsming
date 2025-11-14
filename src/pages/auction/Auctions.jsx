import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Clock, TrendingUp, Gavel } from 'lucide-react';
import apiService from '../../services/api';
import CountdownTimer from '../../components/CountdownTimer';
import BidModal from '../../components/BidModal';

const Auctions = () => {
  const navigate = useNavigate();
  const [auctions, setAuctions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAuction, setSelectedAuction] = useState(null);
  const [bidModalOpen, setBidModalOpen] = useState(false);

  useEffect(() => {
    loadAuctions();
  }, []);

  const loadAuctions = async () => {
    try {
      const data = await apiService.getAuctions();
      setAuctions(data);
    } catch (error) {
      console.error('Failed to load auctions:', error);
      // Mock data
      setAuctions(generateMockAuctions());
    } finally {
      setLoading(false);
    }
  };

  const generateMockAuctions = () => {
    return Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      racerId: i + 1,
      racerName: `Racer #${i + 1}`,
      racerImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 1}`,
      currentBid: (Math.random() * 3 + 0.5).toFixed(3),
      highestBidder: `0x${Math.random().toString(16).substr(2, 6)}...`,
      endTime: new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000),
      bidCount: Math.floor(Math.random() * 20) + 1,
      status: 'open',
    }));
  };

  const handleBidClick = (auction) => {
    setSelectedAuction(auction);
    setBidModalOpen(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-blue text-2xl">Loading auctions...</div>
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
          <div className="flex items-center gap-3 mb-2">
            <Gavel className="w-8 h-8 text-neon-blue" />
            <h1 className="text-4xl font-bold text-gradient">Active Auctions</h1>
          </div>
          <p className="text-gray-400">Place bids on your favorite racers</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {auctions.map((auction) => (
            <motion.div
              key={auction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className="relative mb-4">
                <img
                  src={auction.racerImage}
                  alt={auction.racerName}
                  className="w-full h-48 object-cover rounded-lg border border-neon-blue/30"
                />
                <div className="absolute top-2 right-2">
                  <span className={`glass-card px-3 py-1 text-xs font-bold ${
                    auction.status === 'open' ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {auction.status === 'open' ? 'OPEN' : 'CLOSED'}
                  </span>
                </div>
              </div>

              <h3 className="text-xl font-bold neon-text mb-2">{auction.racerName}</h3>

              <div className="mb-4 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400">Current Bid</span>
                  <span className="text-neon-blue font-bold text-lg">{auction.currentBid} ETH</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Bids</span>
                  <span className="text-white">{auction.bidCount}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">Highest Bidder</span>
                  <span className="text-white font-mono text-xs">{auction.highestBidder}</span>
                </div>
              </div>

              <div className="mb-4">
                <CountdownTimer targetDate={auction.endTime} />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => navigate(`/auctions/${auction.id}`)}
                  className="flex-1 neon-button-secondary text-sm py-2"
                >
                  View Details
                </button>
                <button
                  onClick={() => handleBidClick(auction)}
                  disabled={auction.status !== 'open'}
                  className="flex-1 neon-button text-sm py-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Place Bid
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedAuction && (
        <BidModal
          isOpen={bidModalOpen}
          onClose={() => {
            setBidModalOpen(false);
            setSelectedAuction(null);
          }}
          auctionId={selectedAuction.id}
          racerName={selectedAuction.racerName}
          currentBid={parseFloat(selectedAuction.currentBid)}
        />
      )}
    </div>
  );
};

export default Auctions;

