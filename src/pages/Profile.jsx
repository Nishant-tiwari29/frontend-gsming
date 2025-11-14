import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, Heart, Award, History, LogOut } from 'lucide-react';
import blockchainService from '../services/blockchain';
import apiService from '../services/api';
import RacerCard from '../components/RacerCard';

const Profile = () => {
  const [walletAddress, setWalletAddress] = useState(null);
  const [connected, setConnected] = useState(false);
  const [myBids, setMyBids] = useState([]);
  const [favoriteRacers, setFavoriteRacers] = useState([]);
  const [biddingHistory, setBiddingHistory] = useState([]);
  const [rewards, setRewards] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const isConnected = await blockchainService.isConnected();
      if (isConnected) {
        const address = await blockchainService.getWalletAddress();
        setWalletAddress(address);
        setConnected(true);

        // Load user data
        const [userData, bidsData] = await Promise.all([
          apiService.getUser(),
          apiService.getUserBids(),
        ]);

        setMyBids(bidsData);
        setBiddingHistory(bidsData);
        setRewards({
          totalEarnings: userData.totalEarnings || 0,
          totalBids: userData.totalBids || 0,
          wins: userData.wins || 0,
        });
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
      // Mock data
      setMyBids([
        { id: 1, racerName: 'Racer #1', amount: 2.5, status: 'active', time: new Date() },
        { id: 2, racerName: 'Racer #2', amount: 1.8, status: 'outbid', time: new Date() },
      ]);
      setBiddingHistory([
        { id: 1, racerName: 'Racer #1', amount: 2.5, status: 'active', time: new Date() },
        { id: 2, racerName: 'Racer #2', amount: 1.8, status: 'outbid', time: new Date() },
      ]);
      setRewards({
        totalEarnings: 5.2,
        totalBids: 12,
        wins: 3,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleConnectWallet = async () => {
    const result = await blockchainService.connectWallet();
    if (result.success) {
      setWalletAddress(result.address);
      setConnected(true);
      loadProfileData();
    }
  };

  const handleDisconnect = () => {
    setWalletAddress(null);
    setConnected(false);
    setMyBids([]);
    setBiddingHistory([]);
    setRewards(null);
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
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
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gradient mb-2">My Profile</h1>
          <p className="text-gray-400">Manage your wallet, bids, and rewards</p>
        </motion.div>

        {/* Wallet Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Wallet className="w-8 h-8 text-neon-blue" />
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Wallet</h2>
                {connected ? (
                  <p className="text-gray-400 font-mono">{formatAddress(walletAddress)}</p>
                ) : (
                  <p className="text-gray-400">Not connected</p>
                )}
              </div>
            </div>
            {connected ? (
              <button
                onClick={handleDisconnect}
                className="neon-button-secondary flex items-center gap-2"
              >
                <LogOut className="w-5 h-5" />
                Disconnect
              </button>
            ) : (
              <button onClick={handleConnectWallet} className="neon-button">
                Connect Wallet
              </button>
            )}
          </div>
        </motion.div>

        {/* Rewards Stats */}
        {rewards && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-yellow-400" />
                <div>
                  <p className="text-gray-400 text-sm">Total Earnings</p>
                  <p className="text-2xl font-bold neon-text">{rewards.totalEarnings} ETH</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3">
                <History className="w-8 h-8 text-neon-blue" />
                <div>
                  <p className="text-gray-400 text-sm">Total Bids</p>
                  <p className="text-2xl font-bold neon-text">{rewards.totalBids}</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-green-400" />
                <div>
                  <p className="text-gray-400 text-sm">Wins</p>
                  <p className="text-2xl font-bold neon-text">{rewards.wins}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* My Bids */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6"
        >
          <h2 className="text-2xl font-bold neon-text mb-4 flex items-center gap-2">
            <History className="w-6 h-6" />
            My Active Bids
          </h2>
          {myBids.length > 0 ? (
            <div className="space-y-3">
              {myBids.map((bid) => (
                <div
                  key={bid.id}
                  className="glass-card p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-white">{bid.racerName}</p>
                    <p className="text-sm text-gray-400">{bid.time.toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-neon-blue font-bold">{bid.amount} ETH</span>
                    <span
                      className={`px-3 py-1 rounded-lg text-xs font-bold ${
                        bid.status === 'active'
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {bid.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No active bids</p>
          )}
        </motion.div>

        {/* Bidding History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6"
        >
          <h2 className="text-2xl font-bold neon-text mb-4 flex items-center gap-2">
            <History className="w-6 h-6" />
            Bidding History
          </h2>
          {biddingHistory.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neon-blue/30">
                    <th className="text-left py-3 px-4 text-gray-400">Racer</th>
                    <th className="text-right py-3 px-4 text-gray-400">Amount</th>
                    <th className="text-left py-3 px-4 text-gray-400">Status</th>
                    <th className="text-left py-3 px-4 text-gray-400">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {biddingHistory.map((bid) => (
                    <tr
                      key={bid.id}
                      className="border-b border-neon-blue/10 hover:bg-neon-blue/5"
                    >
                      <td className="py-4 px-4 font-bold text-white">{bid.racerName}</td>
                      <td className="py-4 px-4 text-right text-neon-blue font-bold">
                        {bid.amount} ETH
                      </td>
                      <td className="py-4 px-4">
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${
                            bid.status === 'active'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-red-500/20 text-red-400'
                          }`}
                        >
                          {bid.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-400 text-sm">
                        {bid.time.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-gray-400">No bidding history</p>
          )}
        </motion.div>

        {/* Favorite Racers */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6"
        >
          <h2 className="text-2xl font-bold neon-text mb-4 flex items-center gap-2">
            <Heart className="w-6 h-6" />
            Favorite Racers
          </h2>
          {favoriteRacers.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {favoriteRacers.map((racer) => (
                <RacerCard key={racer.id} racer={racer} />
              ))}
            </div>
          ) : (
            <p className="text-gray-400">No favorite racers yet</p>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;

