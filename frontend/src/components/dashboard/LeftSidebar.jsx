import { 
  LayoutDashboard, 
  Radio, 
  AudioWaveform, 
  Focus, 
  ShieldAlert, 
  Bot, 
  FileClock, 
  Sliders, 
  Server, 
  X, 
  Terminal, 
  Network 
} from 'lucide-react';
import { useDashboardUi } from '../../contexts/DashboardUiContext';
import { motion, AnimatePresence } from 'framer-motion';

// Enterprise SOC Pipeline Navigation Configuration Array Map
const navigationItems = [
  { name: 'Overview', icon: LayoutDashboard },
  { name: 'Live SOC Streams', icon: Radio },
  { name: 'Voice Forensics Engine', icon: AudioWaveform },
  { name: 'Currency Verification', icon: Focus },
  { name: 'Fraud Triage Cell', icon: ShieldAlert },
  { name: 'AI Investigation Desk', icon: Bot },
  { name: 'Incident Records', icon: FileClock },
  { name: 'Profile Configuration', icon: Sliders },
  { name: 'Infrastructure Command', icon: Server }
];

export default function LeftSidebar() {
  const { isSidebarOpen, setIsSidebarOpen, activeTab, setActiveTab } = useDashboardUi();

  const handleLinkSelect = (tabName) => {
    setActiveTab(tabName);
    setIsSidebarOpen(false); // Clean execution sweep to lock sidebar drawer on mobile click routes
  };

  const SidebarContent = () => (
    <div className="w-64 h-full bg-[#050816] border-r border-white/10 flex flex-col justify-between p-6 z-50">
      <div>
        
        {/* Branding Frame Wrapper */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#00F5FF]/10 border border-[#00F5FF]/30 flex items-center justify-center">
              <Network className="w-4 h-4 text-[#00F5FF]" />
            </div>
            <span className="text-lg font-bold font-['Space_Grotesk'] tracking-tight text-white">
              Sentinel<span className="text-[#00F5FF]">X</span>
            </span>
          </div>

          <button 
            onClick={() => setIsSidebarOpen(false)}
            className="p-1 text-gray-500 hover:text-white lg:hidden transition-colors"
            aria-label="Close Sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Dynamic Route Links Mapping Array */}
        <nav className="space-y-1.5 font-['Inter']">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isTabActive = activeTab === item.name;
            return (
              <button
                key={item.name}
                onClick={() => handleLinkSelect(item.name)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 text-left relative overflow-hidden group ${
                  isTabActive ? 'text-[#00F5FF]' : 'text-gray-400 hover:text-white hover:bg-white/[0.02]'
                }`}
              >
                {/* Micro Sliding Focus Background Glow Panel */}
                {isTabActive && (
                  <motion.div 
                    layoutId="activeTabIndicatorGlow"
                    className="absolute inset-0 bg-gradient-to-r from-[#00F5FF]/5 to-transparent border-l-2 border-[#00F5FF] z-0"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-4 h-4 z-10 relative group-hover:scale-105 transition-transform ${isTabActive ? 'text-[#00F5FF]' : 'text-gray-400'}`} />
                <span className="z-10 relative tracking-wide text-xs font-mono">{item.name}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Panel Bottom Infrastructure Telemetry Output */}
      <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 font-mono text-[9px] text-gray-500">
        <div className="flex items-center gap-1.5 text-gray-400 mb-1 font-bold">
          <Terminal className="w-3 h-3 text-[#14F195]" />
          <span>GW_STATUS</span>
        </div>
        <div className="truncate">SYSTEM // ENCLAVE_SECURE</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Structural Columns */}
      <aside className="hidden lg:block w-64 h-screen shrink-0 sticky top-0 bg-[#050816] overflow-y-auto">
        <SidebarContent />
      </aside>

      {/* Mobile Drawer Slide-out Context Enclosure */}
      <AnimatePresence>
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Overlay Drawer Sheet Tint Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            {/* Slide-out Sheet Container */}
            <motion.div
              initial={{ x: -260 }}
              animate={{ x: 0 }}
              exit={{ x: -260 }}
              transition={{ type: "tween", duration: 0.3 }}
              className="relative z-50 h-full"
            >
              <SidebarContent />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
