import { motion } from 'framer-motion';
import { TrendingUp, Zap, Gauge, Flame } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import StatsChip from './StatsChip';
import LivePriceTag from './LivePriceTag';

const RacerCard = ({ racer }) => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="glass-card glass-card-hover p-6 cursor-pointer"
      onClick={() => navigate(`/racers/${racer.id}`)}
    >
      <div className="relative mb-4">
        <img
          src={racer.image || `https://api.dicebear.com/7.x/avataaars/svg?seed=${racer.id}`}
          alt={racer.name}
          className="w-full h-48 object-cover rounded-lg border border-neon-blue/30"
        />
        <div className="absolute top-2 right-2">
          <LivePriceTag price={racer.currentPrice} />
        </div>
      </div>

      <h3 className="text-xl font-bold neon-text mb-2">{racer.name}</h3>
      
      <div className="flex flex-wrap gap-2 mb-4">
        <StatsChip icon={<Zap className="w-4 h-4" />} label="Speed" value={racer.speed} />
        <StatsChip icon={<Gauge className="w-4 h-4" />} label="Handling" value={racer.handling} />
        <StatsChip icon={<Flame className="w-4 h-4" />} label="Aggression" value={racer.aggression} />
      </div>

      {racer.lastRacePosition && (
        <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
          <TrendingUp className="w-4 h-4" />
          <span>Last Race: P{racer.lastRacePosition}</span>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/auctions/${racer.id}`);
          }}
          className="flex-1 neon-button-secondary text-sm py-2"
        >
          Bid Now
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/racers/${racer.id}`);
          }}
          className="flex-1 neon-button text-sm py-2"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default RacerCard;

