import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useWebSocket } from '../../contexts/WebSocketContext';
import LeaderboardPanel from '../../components/LeaderboardPanel';
import EventsFeed from '../../components/EventsFeed';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const LiveRace = () => {
  const navigate = useNavigate();
  const { connect, disconnect, isConnected, raceData, messages } = useWebSocket();
  const [racers, setRacers] = useState([]);
  const [events, setEvents] = useState([]);
  const [priceData, setPriceData] = useState([]);
  const [raceId] = useState(1); // Get from route params or state

  const getEventMessage = useCallback((data) => {
    switch (data.eventType) {
      case 'overtake':
        return `Racer #${data.racerId} overtook into P${data.position}!`;
      case 'crash':
        return `Racer #${data.racerId} crashed!`;
      case 'lap':
        return `Racer #${data.racerId} completed lap ${data.lap}`;
      default:
        return `Race update: Racer #${data.racerId}`;
    }
  }, []);

  useEffect(() => {
    connect(raceId);
    return () => disconnect();
  }, [raceId, connect, disconnect]);

  useEffect(() => {
    if (raceData) {
      // Update racers from race data
      setRacers(raceData.racers || []);
      
      // Add to events feed
      if (raceData.eventType) {
        const message = getEventMessage(raceData);
        setEvents((prev) => [
          {
            eventType: raceData.eventType,
            message,
            timestamp: new Date().toISOString(),
          },
          ...prev,
        ]);
      }

      // Update price data
      if (raceData.livePrice) {
        setPriceData((prev) => [
          ...prev.slice(-19),
          {
            time: new Date().toLocaleTimeString(),
            price: raceData.livePrice,
          },
        ]);
      }
    }
  }, [raceData, getEventMessage]);

  useEffect(() => {
    // Process WebSocket messages
    messages.forEach((msg) => {
      if (msg.type === 'race-update') {
        const { racerId, speed, position, lap, eventType, livePrice } = msg.payload;
        
        setRacers((prev) => {
          const updated = [...prev];
          const index = updated.findIndex((r) => r.id === racerId);
          
          if (index >= 0) {
            updated[index] = {
              ...updated[index],
              speed,
              position,
              lap,
              livePrice,
              positionChange: updated[index].position < position ? 'down' : updated[index].position > position ? 'up' : null,
            };
          } else {
            updated.push({
              id: racerId,
              speed,
              position,
              lap,
              livePrice,
              name: `Racer #${racerId}`,
            });
          }
          
          return updated.sort((a, b) => a.position - b.position);
        });

        if (eventType) {
          setEvents((prev) => [
            {
              eventType,
              message: getEventMessage(msg.payload),
              timestamp: new Date().toISOString(),
            },
            ...prev,
          ]);
        }
      }
    });
  }, [messages, getEventMessage]);

  // Mock initial racers if no data
  useEffect(() => {
    if (racers.length === 0) {
      setRacers(
        Array.from({ length: 8 }, (_, i) => ({
          id: i + 1,
          name: `Racer #${i + 1}`,
          position: i + 1,
          speed: Math.floor(Math.random() * 50) + 50,
          lap: 2,
          totalLaps: 5,
          livePrice: (Math.random() * 2 + 1).toFixed(3),
        }))
      );
    }
  }, []);

  return (
    <div className="min-h-screen p-6 bg-cyber-darker">
      <div className="max-w-[1800px] mx-auto">
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-red-400 font-bold">LIVE</span>
            </div>
            <h1 className="text-4xl font-bold text-gradient">Live Race</h1>
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></div>
            <span className="text-sm text-gray-400">{isConnected ? 'Connected' : 'Disconnected'}</span>
          </div>
        </div>

        {/* Main Race View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)]">
          {/* Left Panel - Leaderboard */}
          <div className="lg:col-span-3">
            <LeaderboardPanel racers={racers} highlightChanges={true} />
          </div>

          {/* Center - Race Viewer */}
          <div className="lg:col-span-6">
            <div className="glass-card p-6 h-full flex flex-col">
              <h2 className="text-2xl font-bold neon-text mb-4">Race View</h2>
              
              {/* 3D Viewer Placeholder or Progress Bars */}
              <div className="flex-1 flex flex-col justify-center gap-4">
                {racers.map((racer, index) => (
                  <motion.div
                    key={racer.id}
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <div className="flex items-center gap-4 mb-2">
                      <div className="w-12 text-center font-bold text-neon-blue">
                        P{racer.position}
                      </div>
                      <div className="flex-1">
                        <div className="text-white font-bold">{racer.name}</div>
                        <div className="text-xs text-gray-400">
                          Speed: {racer.speed} • Lap {racer.lap}/5
                        </div>
                      </div>
                      <div className="text-neon-blue font-bold">
                        {racer.livePrice} ETH
                      </div>
                    </div>
                    <div className="relative h-8 bg-cyber-light rounded-lg overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-neon-blue to-neon-cyan"
                        initial={{ width: 0 }}
                        animate={{ width: `${(racer.speed / 100) * 100}%` }}
                        transition={{ duration: 0.5 }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                        {racer.speed} km/h
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Race Info */}
              <div className="mt-4 pt-4 border-t border-neon-blue/30">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-gray-400 text-sm">Current Lap</p>
                    <p className="text-2xl font-bold neon-text">
                      {racers[0]?.lap || 0}/5
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Racers</p>
                    <p className="text-2xl font-bold neon-text">{racers.length}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Status</p>
                    <p className="text-2xl font-bold text-green-400">Racing</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel - Price Chart & Events */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Live Price Chart */}
            <div className="glass-card p-4 flex-1">
              <h3 className="text-lg font-bold neon-text mb-4">Live Price</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={priceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e2749" />
                  <XAxis dataKey="time" stroke="#00f0ff" />
                  <YAxis stroke="#00f0ff" />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid #00f0ff' }}
                  />
                  <Line
                    type="monotone"
                    dataKey="price"
                    stroke="#00f0ff"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Events Feed */}
            <div className="flex-1 min-h-0">
              <EventsFeed events={events} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveRace;

