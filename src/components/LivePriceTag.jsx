import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useState, useEffect } from 'react';

const LivePriceTag = ({ price, previousPrice = null }) => {
  const [isUpdating, setIsUpdating] = useState(false);
  const [direction, setDirection] = useState(null);

  useEffect(() => {
    if (previousPrice !== null && price !== previousPrice) {
      setIsUpdating(true);
      setDirection(price > previousPrice ? 'up' : 'down');
      const timer = setTimeout(() => setIsUpdating(false), 1000);
      return () => clearTimeout(timer);
    }
  }, [price, previousPrice]);

  const formatPrice = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'ETH',
      minimumFractionDigits: 3,
    }).format(value);
  };

  return (
    <motion.div
      animate={isUpdating ? { scale: [1, 1.2, 1] } : {}}
      className={`glass-card px-3 py-1 flex items-center gap-2 ${
        direction === 'up' ? 'border-green-500/50' : direction === 'down' ? 'border-red-500/50' : ''
      }`}
    >
      {direction === 'up' && <TrendingUp className="w-4 h-4 text-green-400" />}
      {direction === 'down' && <TrendingDown className="w-4 h-4 text-red-400" />}
      <span className="text-sm font-bold neon-text">{formatPrice(price)}</span>
    </motion.div>
  );
};

export default LivePriceTag;

