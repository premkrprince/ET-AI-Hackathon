import { motion } from 'framer-motion';
import { floatingCardsData } from '../utils/heroData';
import { floatVariant } from '../utils/animationVariants';

export default function FloatingCards() {
  return (
    <div className="absolute inset-0 z-20 pointer-events-none">
      {floatingCardsData.map((card) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={card.id}
            variants={floatVariant(card.delay)}
            initial="animate"
            animate="animate"
            className={`absolute ${card.position} p-3 sm:p-4 rounded-xl bg-[#0B1120]/60 backdrop-blur-md border ${card.borderColor} shadow-[0_0_15px_rgba(0,0,0,0.5)] flex items-center gap-3 pointer-events-auto hover:bg-[#111827]/80 hover:scale-105 transition-all duration-300 cursor-default group`}
          >
            <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${card.color} group-hover:shadow-[0_0_10px_currentColor] transition-shadow`}>
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-white font-['Space_Grotesk'] tracking-wide">{card.title}</h4>
              <p className={`text-[10px] sm:text-xs font-mono ${card.color}`}>{card.value}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
