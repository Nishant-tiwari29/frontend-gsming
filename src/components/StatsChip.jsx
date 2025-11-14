const StatsChip = ({ icon, label, value, color = 'neon-blue' }) => {
  const colorClasses = {
    'neon-blue': 'text-neon-blue',
    'neon-cyan': 'text-neon-cyan',
    'neon-purple': 'text-neon-purple',
    'green': 'text-green-400',
    'red': 'text-red-400',
  };
  
  return (
    <div className="stat-badge flex items-center gap-2">
      <span className={colorClasses[color] || colorClasses['neon-blue']}>{icon}</span>
      <span className="text-gray-300">{label}:</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  );
};

export default StatsChip;

