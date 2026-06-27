import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import NavLinks from './NavLinks';
import { navVariants, menuVariants } from '../utils/animations';
import { useAppNavigation } from '../contexts/NavigationContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { navigateTo } = useAppNavigation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      variants={navVariants}
      initial="hidden"
      animate="visible"
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${
        isScrolled ? 'bg-[#050816]/80 backdrop-blur-xl border-white/10 py-4' : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div onClick={() => navigateTo('landing')}>
          <Logo />
        </div>
        <NavLinks />
        
        <div className="hidden lg:flex items-center gap-4">
          <button 
            onClick={() => navigateTo('login')}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            Live Demo
          </button>
          <button 
            onClick={() => navigateTo('login')}
            className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#00F5FF] to-[#7B2EFF] text-sm font-bold text-white shadow-[0_0_15px_rgba(0,245,255,0.3)] hover:scale-105 transition-transform"
          >
            Get Started
          </button>
        </div>

        <button className="lg:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            variants={menuVariants} initial="closed" animate="open" exit="closed"
            className="fixed inset-0 bg-[#050816] z-[90] flex flex-col items-center justify-center gap-8"
          >
             {/* Mobile links */}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
