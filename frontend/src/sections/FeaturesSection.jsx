import { motion } from 'framer-motion';
import { features } from '../utils/featureData';
import FeatureCard from '../components/FeatureCard';

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-[#050816] relative overflow-hidden" id="features">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono text-[#00F5FF] mb-4 uppercase tracking-[0.2em]">INTELLIGENT SECURITY MODULES</h2>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">AI Solutions Protecting Citizens</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Our platform combines advanced AI to detect cyber threats, financial fraud, and suspicious activities in real time.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => <FeatureCard key={f.id} feature={f} />)}
        </div>
      </div>
    </section>
  );
}
