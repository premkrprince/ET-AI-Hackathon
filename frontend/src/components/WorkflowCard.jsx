import { motion } from 'framer-motion';
import { cardVariants } from '../utils/workflowAnimations';

export default function WorkflowCard({ stage, index }) {
  return (
    <motion.div 
      variants={cardVariants}
      className="relative group p-6 rounded-xl bg-[#0B1120] border border-white/10 hover:border-[#00F5FF]/50 transition-all duration-300 w-full lg:w-48"
    >
      <div className="absolute -top-3 left-4 px-2 py-0.5 rounded bg-[#050816] text-[10px] font-mono text-[#7B2EFF] border border-[#7B2EFF]/30">0{index + 1}</div>
      <h4 className="text-white font-bold mb-2 text-sm">{stage.title}</h4>
      <p className="text-gray-400 text-xs leading-relaxed">{stage.desc}</p>
      
      {/* Animated Data Packet */}
      <div className="absolute -bottom-2 left-1/2 w-2 h-2 rounded-full bg-[#14F195] opacity-0 group-hover:opacity-100 transition-opacity animate-ping" />
    </motion.div>
  );
}
