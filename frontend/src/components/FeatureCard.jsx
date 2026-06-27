import { motion } from 'framer-motion';

export default function FeatureCard({ feature, onClick }) {
  const Icon = feature.icon;
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group relative h-full p-6 rounded-2xl bg-[#0B1120] border border-white/10 hover:border-transparent transition-all duration-300"
      onClick={onClick}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#00F5FF]/10 to-[#7B2EFF]/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative z-10">
        <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-4" style={{ color: feature.color }}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
        <p className="text-sm text-gray-400 mb-4">{feature.desc}</p>
        <span className="text-[10px] uppercase tracking-widest font-mono" style={{ color: feature.color }}>{feature.status}</span>
      </div>
    </motion.div>
  );
}
