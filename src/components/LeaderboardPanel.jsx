import { motion } from 'framer-motion';
import { Trophy, TrendingUp, AlertTriangle } from 'lucide-react';

const LeaderboardPanel = ({ racers, highlightChanges = true }) => {
  const getPositionColor = (position) => {
    if (position === 1) return 'text-yellow-400';
    if (position === 2) return 'text-gray-300';
    if (position === 3) return 'text-orange-400';
    return 'text-gray-400';
  };

  return (
    <div className="glass-card p-4 h-full overflow-y-auto scrollbar-hide">
      <h3 className="text-xl font-bold neon-text mb-4 flex items-center gap-2">
        <Trophy className="w-5 h-5" />
        Live Leaderboard
      </h3>
      
      <div className="space-y-2">
        {racers.map((racer, index) => (
          <motion.div
            key={racer.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`glass-card p-3 flex items-center gap-3 ${
              racer.positionChange === 'up' ? 'border-green-500/50' : 
              racer.positionChange === 'down' ? 'border-red-500/50' : ''
            }`}
          >
            <div className={`text-2xl font-bold ${getPositionColor(racer.position)}`}>
              {racer.position}
            </div>
            
            <div className="flex-1">
              <div className="font-bold text-white">{racer.name}</div>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                <span>Speed: {racer.speed}</span>
                <span>Lap: {racer.lap}/{racer.totalLaps}</span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1">
              {racer.positionChange === 'up' && (
                <TrendingUp className="w-4 h-4 text-green-400" />
              )}
              {racer.eventType === 'crash' && (
                <AlertTriangle className="w-4 h-4 text-red-400" />
              )}
              <div className="text-xs text-neon-blue font-bold">
                {racer.livePrice ? `${racer.livePrice.toFixed(3)} ETH` : ''}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LeaderboardPanel;

