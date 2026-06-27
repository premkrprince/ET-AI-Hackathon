export const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

export const pulse = {
  animate: { opacity: [0.5, 1, 0.5], transition: { duration: 2, repeat: Infinity } }
};
