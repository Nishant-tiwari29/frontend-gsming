import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Gavel, TrendingUp, Clock, Users } from 'lucide-react';
import apiService from '../../services/api';
import CountdownTimer from '../../components/CountdownTimer';
import BidModal from '../../components/BidModal';

const AuctionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [auction, setAuction] = useState(null);
  const [bidHistory, setBidHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [bidModalOpen, setBidModalOpen] = useState(false);

  useEffect(() => {
    loadAuctionData();
  }, [id]);

  const loadAuctionData = async () => {
    try {
      const [auctionData, bidsData] = await Promise.all([
        apiService.getAuction(id),
        apiService.getAuction(id).then(() => []), // Mock bid history
      ]);
      
      setAuction(auctionData);
      setBidHistory(bidsData);
    } catch (error) {
      console.error('Failed to load auction:', error);
      // Mock data
      setAuction({
        id: parseInt(id),
        racerId: parseInt(id),
        racerName: `Racer #${id}`,
        racerImage: `https://api.dicebear.com/7.x/avataaars/svg?seed=${id}`,
        currentBid: 2.5,
        highestBidder: '0x1234567890abcdef...',
        endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
        bidCount: 15,
        status: 'open',
        description: 'Legendary racer with exceptional speed and handling.',
      });
      setBidHistory(generateMockBidHistory());
    } finally {
      setLoading(false);
    }
  };

  const generateMockBidHistory = () => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      bidder: `0x${Math.random().toString(16).substr(2, 10)}...`,
      amount: (2.5 - (15 - i) * 0.1).toFixed(3),
      time: new Date(Date.now() - (15 - i) * 60 * 60 * 1000),
    })).reverse();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-blue text-2xl">Loading...</div>
      </div>
    );
  }

  if (!auction) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400 text-xl">Auction not found</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate('/auctions')}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Auctions
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Auction Info */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6 mb-6"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <img
                  src={auction.racerImage}
                  alt={auction.racerName}
                  className="w-full md:w-64 h-64 object-cover rounded-lg border-2 border-neon-blue/50"
                />
                <div className="flex-1">
                  <h1 className="text-4xl font-bold neon-text mb-4">{auction.racerName}</h1>
                  <p className="text-gray-300 mb-4">{auction.description}</p>
                  
                  <div className="flex items-center gap-4 mb-4">
                    <div className="stat-badge">
                      <Users className="w-4 h-4 inline mr-2" />
                      {auction.bidCount} Bids
                    </div>
                    <div className={`stat-badge ${
                      auction.status === 'open' ? 'border-green-500/50' : 'border-red-500/50'
                    }`}>
                      {auction.status === 'open' ? 'OPEN' : 'CLOSED'}
                    </div>
                  </div>

                  <div className="mb-4">
                    <CountdownTimer targetDate={auction.endTime} />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Bid History */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <h2 className="text-2xl font-bold neon-text mb-4 flex items-center gap-2">
                <TrendingUp className="w-6 h-6" />
                Bid History
              </h2>
              <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hide">
                {bidHistory.map((bid, index) => (
                  <div
                    key={bid.id}
                    className={`glass-card p-3 flex justify-between items-center ${
                      index === 0 ? 'border-neon-blue/50' : ''
                    }`}
                  >
                    <div>
                      <p className="font-bold text-white font-mono text-sm">{bid.bidder}</p>
                      <p className="text-xs text-gray-400">{bid.time.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-neon-blue font-bold">{bid.amount} ETH</p>
                      {index === 0 && (
                        <p className="text-xs text-green-400">Highest</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar - Bid Panel */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-6 sticky top-6"
            >
              <h2 className="text-2xl font-bold neon-text mb-4 flex items-center gap-2">
                <Gavel className="w-6 h-6" />
                Place Bid
              </h2>

              <div className="mb-6">
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-1">Current Highest Bid</p>
                  <p className="text-3xl font-bold neon-text">{auction.currentBid} ETH</p>
                </div>
                <div className="mb-4">
                  <p className="text-gray-400 text-sm mb-1">Highest Bidder</p>
                  <p className="text-white font-mono text-sm">{auction.highestBidder}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Time Remaining</p>
                  <CountdownTimer targetDate={auction.endTime} />
                </div>
              </div>

              <button
                onClick={() => setBidModalOpen(true)}
                disabled={auction.status !== 'open'}
                className="w-full neon-button py-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Place Bid
              </button>

              <div className="mt-6 pt-6 border-t border-neon-blue/30">
                <h3 className="font-bold text-white mb-3">Auction Rules</h3>
                <ul className="space-y-2 text-sm text-gray-300">
                  <li>• Minimum bid increment: 0.1 ETH</li>
                  <li>• Bids are final and cannot be withdrawn</li>
                  <li>• Winner will be determined at auction end</li>
                  <li>• NFT stats will update after race completion</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <BidModal
        isOpen={bidModalOpen}
        onClose={() => setBidModalOpen(false)}
        auctionId={id}
        racerName={auction.racerName}
        currentBid={auction.currentBid}
      />
    </div>
  );
};

export default AuctionDetail;

