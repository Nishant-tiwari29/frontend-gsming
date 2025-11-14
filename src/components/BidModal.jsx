import { motion, AnimatePresence } from 'framer-motion';
import { X, Wallet } from 'lucide-react';
import { useState } from 'react';
import blockchainService from '../services/blockchain';
import apiService from '../services/api';

const BidModal = ({ isOpen, onClose, auctionId, racerName, currentBid }) => {
  const [bidAmount, setBidAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleBid = async () => {
    if (!bidAmount || parseFloat(bidAmount) <= currentBid) {
      setError('Bid must be higher than current bid');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      // Connect wallet if not connected
      const walletStatus = await blockchainService.connectWallet();
      if (!walletStatus.success) {
        setError(walletStatus.error || 'Failed to connect wallet');
        setIsSubmitting(false);
        return;
      }

      // Place bid via API
      await apiService.placeBid(auctionId, parseFloat(bidAmount));
      
      onClose();
      setBidAmount('');
    } catch (err) {
      setError(err.message || 'Failed to place bid');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="glass-card p-6 max-w-md w-full"
        >
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold neon-text">Place Bid</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          <div className="mb-4">
            <p className="text-gray-300 mb-2">Racer: <span className="text-white font-bold">{racerName}</span></p>
            <p className="text-gray-300">Current Bid: <span className="text-neon-blue font-bold">{currentBid} ETH</span></p>
          </div>

          <div className="mb-4">
            <label className="block text-sm text-gray-300 mb-2">Bid Amount (ETH)</label>
            <input
              type="number"
              step="0.001"
              min={currentBid + 0.001}
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              className="w-full bg-cyber-light/50 border border-neon-blue/30 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-neon-blue"
              placeholder="Enter bid amount"
            />
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 neon-button-secondary py-2"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              onClick={handleBid}
              disabled={isSubmitting || !bidAmount}
              className="flex-1 neon-button py-2 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                'Processing...'
              ) : (
                <>
                  <Wallet className="w-4 h-4" />
                  Place Bid
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default BidModal;

