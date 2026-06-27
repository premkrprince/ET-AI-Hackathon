import { motion } from 'framer-motion';

export default function Skeleton({ className, ...props }) {
  return (
    <motion.div
      animate={{ opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      className={`bg-white/[0.04] border border-white/5 rounded-xl ${className}`}
      {...props}
    />
  );
}
