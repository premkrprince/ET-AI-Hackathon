import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import TechnologyGrid from '../components/TechnologyGrid';
import { workflowPipeline } from '../utils/techData';
import { staggerContainer, fadeUp } from '../utils/techAnimations';

export default function TechnologySection() {
  return (
    <section className="relative w-full py-32 bg-[#050816] overflow-hidden selection:bg-[#7B2EFF]/30 selection:text-white" id="technology">
      
      {/* Animated Futuristic Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* Cyber Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_100%_100%_at_50%_50%,#000_10%,transparent_80%)]" />
        
        {/* Moving Gradient Mesh */}
        <div className="absolute top-1/4 left-0 w-full h-[500px] bg-[#7B2EFF]/5 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-[#00F5FF]/5 blur-[150px] rounded-full mix-blend-screen" />
        
        {/* Binary Dots / Particles (CSS approach for performance) */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjAsMjQxLDE0OSwwLjE1KSIvPjwvc3ZnPg==')] opacity-30 animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Section Headers */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#7B2EFF]/10 border border-[#7B2EFF]/30 mb-6 backdrop-blur-sm">
            <span className="text-xs font-mono text-[#00F5FF] tracking-[0.2em] uppercase">
              OUR AI ECOSYSTEM
            </span>
          </motion.div>
          
          <motion.h2 variants={fadeUp} className="text-3xl md:text-5xl lg:text-6xl font-bold font-['Space_Grotesk'] text-white tracking-tight mb-8">
            The Technologies Powering <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00F5FF] via-[#7B2EFF] to-[#14F195]">Intelligent Digital Public Safety</span>
          </motion.h2>
          
          <motion.p variants={fadeUp} className="text-base md:text-lg text-gray-400 font-['Inter'] leading-relaxed max-w-3xl mx-auto">
            Our platform combines Artificial Intelligence, Machine Learning, Deep Learning, Computer Vision, Natural Language Processing, Speech AI, Multi-Agent Systems, and Retrieval-Augmented Generation to detect cyber threats, financial fraud, digital arrest scams, fake currency, and suspicious activities in real time.
          </motion.p>
        </motion.div>
      </div>

      {/* 4x3 Grid */}
      <TechnologyGrid />

      {/* Bottom Visual: AI Workflow Pipeline */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 mt-32">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="p-8 rounded-3xl bg-[#0B1120]/80 backdrop-blur-xl border border-white/10 shadow-[0_0_40px_rgba(123,46,255,0.1)] relative overflow-hidden"
        >
          {/* Internal Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-[#00F5FF] to-transparent opacity-50" />
          
          <h3 className="text-sm font-mono text-center text-gray-400 uppercase tracking-widest mb-12">
            Real-Time Autonomous Pipeline
          </h3>

          <div className="flex flex-wrap lg:flex-nowrap items-center justify-center gap-2 sm:gap-4 relative">
            
            {/* Animated Data Packet (Absolute moving across the flex items) */}
            <motion.div 
              className="hidden lg:block absolute top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-[#14F195] shadow-[0_0_10px_#14F195] z-20"
              animate={{ left: ["0%", "100%"] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />

            {workflowPipeline.map((step, idx) => (
              <div key={step} className="flex items-center gap-2 sm:gap-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-[#7B2EFF]/20 blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative px-3 sm:px-4 py-2 rounded-lg bg-[#050816] border border-white/10 text-xs sm:text-sm font-medium text-white whitespace-nowrap transition-colors group-hover:border-[#00F5FF]">
                    {step}
                  </div>
                </div>
                
                {idx < workflowPipeline.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-[#7B2EFF] animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
