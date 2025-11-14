import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, TrendingUp, ArrowRight, Award } from 'lucide-react';
import apiService from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const RaceResults = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRaceResults();
  }, [id]);

  const loadRaceResults = async () => {
    try {
      const data = await apiService.getRaceResults(id);
      setResults(data);
    } catch (error) {
      console.error('Failed to load race results:', error);
      // Mock data
      setResults({
        raceId: id,
        raceName: 'Turbo Championship',
        finishedAt: new Date(),
        standings: Array.from({ length: 8 }, (_, i) => ({
          racerId: i + 1,
          racerName: `Racer #${i + 1}`,
          position: i + 1,
          finalSpeed: Math.floor(Math.random() * 50) + 50,
          finalHandling: Math.floor(Math.random() * 50) + 50,
          finalAggression: Math.floor(Math.random() * 50) + 50,
          xpGained: (i + 1) * 10,
          ratingChange: i === 0 ? 50 : i === 1 ? 30 : i === 2 ? 20 : -10,
          finalPrice: (Math.random() * 3 + 1).toFixed(3),
        })),
        winner: {
          racerId: 1,
          racerName: 'Racer #1',
        },
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-neon-blue text-2xl">Loading results...</div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-400 text-xl">Results not found</div>
      </div>
    );
  }

  const chartData = results.standings.map((s) => ({
    name: s.racerName,
    position: s.position,
    xp: s.xpGained,
    rating: s.ratingChange,
  }));

  const COLORS = ['#FFD700', '#C0C0C0', '#CD7F32', '#00f0ff', '#00f0ff', '#00f0ff', '#00f0ff', '#00f0ff'];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gradient mb-2">Race Results</h1>
          <p className="text-gray-400">{results.raceName}</p>
        </motion.div>

        {/* Winner Highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card p-8 mb-6 border-yellow-400/50"
        >
          <div className="flex items-center gap-4">
            <Trophy className="w-16 h-16 text-yellow-400" />
            <div>
              <p className="text-gray-400 mb-1">Winner</p>
              <h2 className="text-3xl font-bold text-yellow-400">{results.winner.racerName}</h2>
              <p className="text-gray-400 text-sm mt-1">
                Race finished at {results.finishedAt.toLocaleString()}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Standings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6"
        >
          <h2 className="text-2xl font-bold neon-text mb-4">Final Standings</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-neon-blue/30">
                  <th className="text-left py-3 px-4 text-gray-400">Position</th>
                  <th className="text-left py-3 px-4 text-gray-400">Racer</th>
                  <th className="text-right py-3 px-4 text-gray-400">Speed</th>
                  <th className="text-right py-3 px-4 text-gray-400">Handling</th>
                  <th className="text-right py-3 px-4 text-gray-400">Aggression</th>
                  <th className="text-right py-3 px-4 text-gray-400">XP Gained</th>
                  <th className="text-right py-3 px-4 text-gray-400">Rating</th>
                  <th className="text-right py-3 px-4 text-gray-400">Final Price</th>
                </tr>
              </thead>
              <tbody>
                {results.standings.map((standing, index) => (
                  <motion.tr
                    key={standing.racerId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`border-b border-neon-blue/10 hover:bg-neon-blue/5 ${
                      index < 3 ? 'bg-yellow-400/5' : ''
                    }`}
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        {index === 0 && <Trophy className="w-5 h-5 text-yellow-400" />}
                        {index === 1 && <Award className="w-5 h-5 text-gray-300" />}
                        {index === 2 && <Award className="w-5 h-5 text-orange-400" />}
                        <span className={`font-bold ${index < 3 ? 'text-yellow-400' : 'text-white'}`}>
                          {standing.position}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-bold text-white">{standing.racerName}</td>
                    <td className="py-4 px-4 text-right text-neon-blue">{standing.finalSpeed}</td>
                    <td className="py-4 px-4 text-right text-neon-blue">{standing.finalHandling}</td>
                    <td className="py-4 px-4 text-right text-neon-blue">{standing.finalAggression}</td>
                    <td className="py-4 px-4 text-right text-green-400">+{standing.xpGained}</td>
                    <td className="py-4 px-4 text-right">
                      <span className={standing.ratingChange > 0 ? 'text-green-400' : 'text-red-400'}>
                        {standing.ratingChange > 0 ? '+' : ''}{standing.ratingChange}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right font-bold text-neon-blue">
                      {standing.finalPrice} ETH
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold neon-text mb-4">XP Gained</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2749" />
                <XAxis dataKey="name" stroke="#00f0ff" />
                <YAxis stroke="#00f0ff" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid #00f0ff' }}
                />
                <Bar dataKey="xp" fill="#00f0ff">
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6"
          >
            <h3 className="text-xl font-bold neon-text mb-4">Rating Changes</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2749" />
                <XAxis dataKey="name" stroke="#00f0ff" />
                <YAxis stroke="#00f0ff" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#1a1f3a', border: '1px solid #00f0ff' }}
                />
                <Bar dataKey="rating" fill="#00f0ff">
                  {chartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.rating > 0 ? '#00ff00' : '#ff0000'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <button
            onClick={() => navigate('/racers')}
            className="neon-button flex items-center gap-2 mx-auto"
          >
            Go to Racers
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default RaceResults;

