import { useState } from 'react';
import { motion, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ChevronRight, Zap } from 'lucide-react';
import { fadeUp } from '../utils/techAnimations';

export default function TechnologyCard({ tech }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const Icon = tech.icon;

  return (
    <motion.div
      variants={fadeUp}
      onMouseMove={handleMouseMove}
      onClick={() => setIsExpanded(!isExpanded)}
      whileHover={{ y: -5, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="relative group p-[1px] rounded-2xl overflow-hidden cursor-pointer bg-white/5 border border-white/10 hover:border-transparent transition-colors duration-300"
    >
      {/* Animated Gradient Border on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-[#00F5FF] via-[#7B2EFF] to-[#14F195] transition-opacity duration-500 animate-spin-slow [animation-duration:4s]" />
      
      {/* Mouse Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              350px circle at ${mouseX}px ${mouseY}px,
              ${tech.color}15,
              transparent 80%
            )
          `,
        }}
      />

      <div className="relative h-full bg-[#0B1120]/90 backdrop-blur-xl rounded-2xl p-6 flex flex-col z-10">
        
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 group-hover:shadow-[0_0_20px_currentColor] transition-all duration-500" style={{ color: tech.color }}>
            <Icon className="w-6 h-6 group-hover:rotate-12 group-hover:scale-110 transition-transform duration-500" />
          </div>
          <Zap className="w-4 h-4 text-gray-500 group-hover:text-[#00F5FF] opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" />
        </div>

        {/* Content */}
        <h3 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-2 group-hover:bg-clip-text group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
          {tech.name}
        </h3>
        <p className="text-sm text-gray-400 font-['Inter'] leading-relaxed mb-4">
          {tech.description}
        </p>

        {/* Expanded Content / Use Cases */}
        <motion.div 
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="pt-4 border-t border-white/10 mt-auto">
            <span className="text-xs font-mono text-[#7B2EFF] uppercase tracking-wider mb-3 block">Real-World Applications</span>
            <ul className="space-y-2">
              {tech.useCases.map((useCase, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                  <div className="w-1 h-1 rounded-full bg-[#14F195]" />
                  {useCase}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Footer CTA */}
        <div className="mt-auto pt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-xs font-semibold" style={{ color: tech.color }}>
            {isExpanded ? 'Collapse' : 'View Workflows'}
          </span>
          <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isExpanded ? 'rotate-90' : 'group-hover:translate-x-1'}`} style={{ color: tech.color }} />
        </div>
      </div>
    </motion.div>
  );
}
