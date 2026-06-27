import { motion } from 'framer-motion';

export default function KPICard({ data }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="p-6 rounded-2xl bg-[#0B1120] border border-white/10 relative overflow-hidden"
    >
      <div className="relative z-10">
        <p className="text-gray-400 text-xs mb-1 uppercase tracking-wider">{data.label}</p>
        <h3 className="text-3xl font-bold text-white mb-2">{data.value}</h3>
        <span className="text-[#14F195] text-xs font-bold">{data.change}</span>
      </div>
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-[#00F5FF]/10 to-transparent blur-2xl" />
    </motion.div>
  );
}
