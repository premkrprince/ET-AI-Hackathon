import { ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Logo() {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className="flex items-center gap-2 cursor-pointer"
    >
      <div className="relative w-10 h-10 flex items-center justify-center bg-[#00F5FF]/10 rounded-lg border border-[#00F5FF]/30">
        <ShieldCheck className="w-6 h-6 text-[#00F5FF]" />
        <div className="absolute inset-0 bg-[#00F5FF] blur-xl opacity-20" />
      </div>
      <span className="text-xl font-bold tracking-tight text-white font-['Space_Grotesk']">
        Sentinel<span className="text-[#00F5FF]">X</span>
      </span>
    </motion.div>
  );
}
