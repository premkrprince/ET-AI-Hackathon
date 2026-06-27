import { motion } from 'framer-motion';
import { 
  PhoneOff, AudioLines, Banknote, ShieldAlert, 
  Siren, Radar, Map, Bot, ArrowUpRight 
} from 'lucide-react';
import './Features.css';

const featuresList = [
  { 
    title: 'Scam Call Detection', 
    desc: 'Real-time NLP analysis of incoming calls to detect coercive language and spoofed caller IDs.', 
    icon: PhoneOff, 
    color: '#00F0FF',
    borderClass: 'border-cyber-blue/30',
    textClass: 'text-cyber-blue'
  },
  { 
    title: 'Voice AI Analysis', 
    desc: 'Deepfake audio detection using spectral analysis to verify vocal biometric authenticity.', 
    icon: AudioLines, 
    color: '#8A2BE2',
    borderClass: 'border-cyber-purple/30',
    textClass: 'text-cyber-purple'
  },
  { 
    title: 'Fake Currency Detection', 
    desc: 'Computer vision algorithms scanning high-res imagery for micro-printing and watermark anomalies.', 
    icon: Banknote, 
    color: '#00FFFF',
    borderClass: 'border-cyber-cyan/30',
    textClass: 'text-cyber-cyan'
  },
  { 
    title: 'Fraud Detection', 
    desc: 'Multi-layered behavioral analytics tracking transactional velocity to block unauthorized transfers.', 
    icon: ShieldAlert, 
    color: '#00F0FF',
    borderClass: 'border-cyber-blue/30',
    textClass: 'text-cyber-blue'
  },
  { 
    title: 'Digital Arrest Detection', 
    desc: 'Identifying extortion patterns and false law enforcement impersonation in digital communications.', 
    icon: Siren, 
    color: '#8A2BE2',
    borderClass: 'border-cyber-purple/30',
    textClass: 'text-cyber-purple'
  },
  { 
    title: 'Threat Intelligence', 
    desc: 'Continuous ingestion of dark web telemetry and zero-day exploit chatter for proactive defense.', 
    icon: Radar, 
    color: '#00FFFF',
    borderClass: 'border-cyber-cyan/30',
    textClass: 'text-cyber-cyan'
  },
  { 
    title: 'Crime Heatmap', 
    desc: 'Geospatial visualization of cyber incidents, clustering threat vectors by regional IPs.', 
    icon: Map, 
    color: '#00F0FF',
    borderClass: 'border-cyber-blue/30',
    textClass: 'text-cyber-blue'
  },
  { 
    title: 'RAG Assistant', 
    desc: 'Retrieval-Augmented Generation bot instantly parsing legal statutes and internal security protocols.', 
    icon: Bot, 
    color: '#8A2BE2',
    borderClass: 'border-cyber-purple/30',
    textClass: 'text-cyber-purple'
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 50, damping: 20 }
  }
};

function FeatureCard({ feature }) {
  const Icon = feature.icon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.03, y: -5 }}
      whileTap={{ scale: 0.97 }}
      className="feature-card group"
      style={{ '--glow-color': feature.color }}
    >
      {/* Background Radial Glow */}
      <div className="feature-glow-bg" />
      
      {/* Top Border Accent */}
      <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-${feature.color.replace('#', 'cyber-')} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} style={{ backgroundColor: feature.color }} />

      <div className="relative z-10 flex flex-col h-full">
        <div className="flex justify-between items-start mb-4">
          <motion.div 
            className={`feature-icon-wrapper ${feature.borderClass}`}
            whileHover={{ rotate: [0, -10, 10, 0] }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <div className="feature-icon-glow" style={{ backgroundColor: feature.color }} />
            <Icon className={`w-6 h-6 relative z-10 ${feature.textClass}`} />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: -10 }}
            whileHover={{ opacity: 1, x: 0 }}
            className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center border border-white/10"
          >
            <ArrowUpRight className={`w-4 h-4 ${feature.textClass}`} />
          </motion.div>
        </div>

        <h3 className="text-xl font-bold tracking-wide text-white mb-3 font-sans group-hover:text-transparent group-hover:bg-clip-text transition-all duration-300" style={{ backgroundImage: `linear-gradient(to right, #FFF, ${feature.color})` }}>
          {feature.title}
        </h3>
        
        <p className="text-sm leading-relaxed text-cyber-gray font-sans mt-auto">
          {feature.desc}
        </p>
      </div>
    </motion.div>
  );
}

export default function Features() {
  return (
    <section className="features-container" id="threat-intel">
      {/* Abstract Background Vectors */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LD,I1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 relative z-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xs font-mono tracking-widest text-cyber-purple uppercase mb-3 flex items-center gap-2">
              <span className="w-2 h-2 bg-cyber-purple rounded-full animate-pulse" />
              Active Countermeasures
            </h2>
            <h3 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              Comprehensive <br />
              <span className="text-gradient">Threat Mitigation</span>
            </h3>
          </div>
          <p className="text-cyber-gray text-sm md:text-base max-w-md font-mono border-l-2 border-cyber-purple/50 pl-4 py-1">
            Deploying multi-vector analysis to neutralize sophisticated digital fraud and social engineering tactics before exploitation.
          </p>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="features-grid"
      >
        {featuresList.map((feature) => (
          <FeatureCard key={feature.title} feature={feature} />
        ))}
      </motion.div>
    </section>
  );
}
