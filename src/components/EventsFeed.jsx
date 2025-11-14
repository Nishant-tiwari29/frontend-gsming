import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, AlertTriangle, Flag, Zap } from 'lucide-react';

const EventsFeed = ({ events }) => {
  const getEventIcon = (eventType) => {
    switch (eventType) {
      case 'overtake':
        return <TrendingUp className="w-4 h-4 text-green-400" />;
      case 'crash':
        return <AlertTriangle className="w-4 h-4 text-red-400" />;
      case 'lap':
        return <Flag className="w-4 h-4 text-neon-blue" />;
      case 'boost':
        return <Zap className="w-4 h-4 text-yellow-400" />;
      default:
        return <Zap className="w-4 h-4 text-neon-cyan" />;
    }
  };

  const getEventColor = (eventType) => {
    switch (eventType) {
      case 'overtake':
        return 'border-green-500/50 bg-green-500/10';
      case 'crash':
        return 'border-red-500/50 bg-red-500/10';
      case 'lap':
        return 'border-neon-blue/50 bg-neon-blue/10';
      default:
        return 'border-neon-cyan/50 bg-neon-cyan/10';
    }
  };

  return (
    <div className="glass-card p-4 h-full overflow-y-auto scrollbar-hide">
      <h3 className="text-xl font-bold neon-text mb-4">Live Events</h3>
      
      <div className="space-y-2">
        <AnimatePresence>
          {events.map((event, index) => (
            <motion.div
              key={`${event.timestamp}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className={`glass-card p-3 border ${getEventColor(event.eventType)}`}
            >
              <div className="flex items-start gap-2">
                {getEventIcon(event.eventType)}
                <div className="flex-1">
                  <p className="text-sm text-white font-medium">{event.message}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default EventsFeed;

