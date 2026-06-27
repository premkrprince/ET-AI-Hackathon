import { motion } from 'framer-motion';
import { statusIndicators } from '../utils/footerData';
import { pulse } from '../utils/footerAnimations';

export default function FooterStatus() {
  return (
    <div className="flex flex-wrap gap-4 py-6 border-y border-white/10 mb-12">
      {statusIndicators.map((status, i) => (
        <div key={i} className="flex items-center gap-2 px-3 py-1 bg-[#050816] rounded-full border border-white/5">
          <motion.div variants={pulse} animate="animate" className="w-2 h-2 rounded-full bg-[#14F195]" />
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest">{status}</span>
        </div>
      ))}
    </div>
  );
}
