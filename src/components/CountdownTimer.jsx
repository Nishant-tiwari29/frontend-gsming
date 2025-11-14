import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference <= 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((difference % (1000 * 60)) / 1000),
      };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      const newTimeLeft = calculateTimeLeft();
      setTimeLeft(newTimeLeft);
      if (newTimeLeft.days === 0 && newTimeLeft.hours === 0 && newTimeLeft.minutes === 0 && newTimeLeft.seconds === 0) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (isExpired) {
    return (
      <div className="flex items-center gap-2 text-red-400">
        <Clock className="w-4 h-4" />
        <span className="font-bold">Expired</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      <Clock className="w-4 h-4 text-neon-blue" />
      <div className="flex gap-2">
        {timeLeft.days > 0 && (
          <div className="text-center">
            <div className="text-lg font-bold neon-text">{String(timeLeft.days).padStart(2, '0')}</div>
            <div className="text-xs text-gray-400">Days</div>
          </div>
        )}
        <div className="text-center">
          <div className="text-lg font-bold neon-text">{String(timeLeft.hours).padStart(2, '0')}</div>
          <div className="text-xs text-gray-400">Hours</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold neon-text">{String(timeLeft.minutes).padStart(2, '0')}</div>
          <div className="text-xs text-gray-400">Min</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold neon-text">{String(timeLeft.seconds).padStart(2, '0')}</div>
          <div className="text-xs text-gray-400">Sec</div>
        </div>
      </div>
    </div>
  );
};

export default CountdownTimer;

