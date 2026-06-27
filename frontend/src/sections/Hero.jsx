import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { ShieldCheck, ChevronRight, Play, CheckCircle2, ChevronDown } from 'lucide-react';
import AnimatedBackground from '../components/AnimatedBackground';
import FloatingCards from '../components/FloatingCards';
import Hero3D from '../components/Hero3D';
import { typewriterPhrases, trustIndicators } from '../utils/heroData';
import { staggerContainer, fadeUp } from '../utils/animationVariants';

export default function Hero() {
  const [typedText, setTypedText] = useState('');
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  // Typewriter Effect
  useEffect(() => {
    let currentText = '';
    let isDeleting = false;
    let timeout;

    const type = () => {
      const fullText = typewriterPhrases[phraseIndex];
      
      if (isDeleting) {
        currentText = fullText.substring(0, currentText.length - 1);
      } else {
        currentText = fullText.substring(0, currentText.length + 1);
      }
      
      setTypedText(currentText);

      let typeSpeed = isDeleting ? 30 : 80;

      if (!isDeleting && currentText === fullText) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && currentText === '') {
        isDeleting = false;
        setPhraseIndex((prev) => (prev + 1) % typewriterPhrases.length);
        typeSpeed = 500;
      }

      timeout = setTimeout(type, typeSpeed);
    };

    timeout = setTimeout(type, 500);
    return () => clearTimeout(timeout);
  }, [phraseIndex]);

  // Global Mouse Follower
  const handleMouseMove = (e) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen h-[100vh] flex items-center overflow-hidden bg-[#050816] font-['Inter'] selection:bg-[#00F5FF]/30 selection:text-white"
    >
      <AnimatedBackground />

      {/* Mouse Follower Glow */}
      <div 
        className="absolute w-[400px] h-[400px] bg-[#00F5FF]/10 rounded-full blur-[100px] pointer-events-none transition-transform duration-300 ease-out z-10"
        style={{ transform: `translate(${mousePosition.x - 200}px, ${mousePosition.y - 200}px)` }}
      />

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center pt-20 lg:pt-0">
        
        {/* Left Side: Content */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-6"
        >
         
          
          {/* Headline */}
          <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-['Space_Grotesk'] tracking-tight text-white leading-[1.1] pt-16">
            Secure the Digital <br />
            World with <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00F5FF] via-[#7B2EFF] to-[#14F195]">AI-Powered</span> <br />
            Cyber Intelligence
          </motion.h1>
          
          {/* Dynamic Typewriter */}
          <motion.div variants={fadeUp} className="h-8">
            <span className="text-xl sm:text-2xl font-mono text-[#14F195]">
              {typedText}
              <span className="animate-pulse">_</span>
            </span>
          </motion.div>

          {/* Description */}
          <motion.p variants={fadeUp} className="text-sm sm:text-base text-gray-400 max-w-xl leading-relaxed">
            Neutralizing threats before they breach. Our engine utilizes advanced NLP, LLMs, and Computer Vision for real-time <strong className="text-gray-200 font-semibold">Scam Call Detection, Digital Arrest Mitigation, Fake Currency Identification,</strong> and multi-layered <strong className="text-gray-200 font-semibold">Fraud Detection</strong>.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-4 mt-4">
            <button className="relative group overflow-hidden rounded-lg px-8 py-4 font-semibold text-[#050816] bg-[#00F5FF] shadow-[0_0_20px_rgba(0,245,255,0.4)] transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
              <span className="relative z-10 flex items-center gap-2">
                Get Started <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out" />
            </button>
            <button className="rounded-lg px-8 py-4 font-semibold text-white bg-[#111827]/50 border border-gray-700 backdrop-blur-md hover:bg-[#111827] hover:border-[#7B2EFF]/50 transition-all hover:shadow-[0_0_20px_rgba(123,46,255,0.2)] flex items-center gap-2 group">
              <Play className="w-5 h-5 text-[#7B2EFF] group-hover:text-[#00F5FF] transition-colors" />
              Explore Features
            </button>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-4 pt-6 border-t border-gray-800/50">
            {trustIndicators.map((item, i) => (
              <div key={i} className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#14F195]" />
                <span className="text-xs font-medium text-gray-400">{item}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side: 3D Scene & Floating Cards */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="relative w-full h-[50vh] lg:h-[80vh]"
        >
          <div className="absolute inset-0 cursor-crosshair">
            <Canvas camera={{ position: [0, 0, 5.5], fov: 60 }} dpr={[1, 2]}>
              <Hero3D />
            </Canvas>
          </div>
          <FloatingCards />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-none"
      >
        <span className="text-[10px] font-mono text-gray-500 tracking-widest uppercase">
          System Init
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-[#00F5FF]/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}
