import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, Youtube, Mail, ArrowRight } from 'lucide-react';
import FooterStatus from '../components/FooterStatus';
import { footerLinks } from '../utils/footerData';

export default function Footer() {
  return (
    <footer className="relative bg-[#050816] pt-24 pb-12 overflow-hidden border-t border-white/10">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-[#7B2EFF]/10 via-[#050816] to-[#050816]" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Top CTA Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-[#0B1120] to-[#050816] border border-white/10 p-12 rounded-3xl mb-20 text-center relative overflow-hidden group"
        >
          <h2 className="text-4xl font-bold text-white mb-4">Protect the Digital Future with AI</h2>
          <p className="text-gray-400 mb-8 max-w-lg mx-auto">Join the next generation of AI-powered cyber security, fraud detection and digital public safety.</p>
          <div className="flex gap-4 justify-center">
            <button className="px-8 py-3 bg-[#00F5FF] text-[#050816] font-bold rounded-lg hover:shadow-[0_0_20px_#00F5FF] transition-all">Explore Platform</button>
            <button className="px-8 py-3 border border-white/20 text-white font-bold rounded-lg hover:bg-white/5 transition-all">View Live Dashboard</button>
          </div>
        </motion.div>

        {/* Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold text-white mb-4">CyberGuard AI</h3>
            <p className="text-sm text-gray-400 mb-6">Intelligent AI systems that protect citizens against cyber threats, fraud, and digital crime.</p>
            <div className="flex gap-4">
              {[Github, Linkedin, Twitter, Youtube, Mail].map((Icon, i) => (
                <a key={i} href="#" className="p-2 bg-white/5 rounded-lg hover:bg-[#00F5FF]/20 hover:text-[#00F5FF] transition-colors">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          
          {Object.entries(footerLinks).map(([key, links]) => (
            <div key={key}>
              <h4 className="text-white font-bold mb-6 capitalize">{key}</h4>
              <ul className="space-y-4">
                {links.map(link => (
                  <li key={link}><a href="#" className="text-sm text-gray-400 hover:text-[#00F5FF] transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <FooterStatus />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-gray-500 font-mono">
          <p>� 2026 CyberGuard AI. All rights reserved.</p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Security", "Cookies"].map(item => <a key={item} href="#">{item}</a>)}
          </div>
          <p>Built with React + Tailwind + AI</p>
        </div>
      </div>
    </footer>
  );
}
