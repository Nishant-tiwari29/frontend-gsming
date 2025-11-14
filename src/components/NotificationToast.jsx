import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, AlertCircle, Info, TrendingUp } from 'lucide-react';
import { useEffect } from 'react';

const NotificationToast = ({ notification, onClose }) => {
  useEffect(() => {
    if (notification.autoClose !== false) {
      const timer = setTimeout(() => {
        onClose();
      }, notification.duration || 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, onClose]);

  const getIcon = () => {
    switch (notification.type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-green-400" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-400" />;
      case 'info':
        return <Info className="w-5 h-5 text-neon-blue" />;
      case 'race':
        return <TrendingUp className="w-5 h-5 text-neon-cyan" />;
      default:
        return <Info className="w-5 h-5 text-neon-blue" />;
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, x: 300 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 300 }}
        className="glass-card p-4 mb-3 flex items-start gap-3 min-w-[300px] max-w-md"
      >
        <div className="flex-shrink-0">{getIcon()}</div>
        <div className="flex-1">
          <h4 className="font-bold text-white mb-1">{notification.title}</h4>
          <p className="text-sm text-gray-300">{notification.message}</p>
        </div>
        <button
          onClick={onClose}
          className="flex-shrink-0 text-gray-400 hover:text-white transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
};

export default NotificationToast;

