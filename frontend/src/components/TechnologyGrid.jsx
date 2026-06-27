import { motion } from 'framer-motion';
import TechnologyCard from './TechnologyCard';
import { technologies } from '../utils/techData';
import { staggerContainer } from '../utils/techAnimations';

export default function TechnologyGrid() {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 mt-16"
    >
      {technologies.map((tech) => (
        <TechnologyCard key={tech.name} tech={tech} />
      ))}
    </motion.div>
  );
}
