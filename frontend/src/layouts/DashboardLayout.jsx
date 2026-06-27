import { motion, AnimatePresence } from 'framer-motion';
import { DashboardUiProvider, useDashboardUi } from '../contexts/DashboardUiContext';
import LeftSidebar from '../components/dashboard/LeftSidebar';
import TopNavbar from '../components/dashboard/TopNavbar';

// Core Application Module Imports
import DashboardSection from '../sections/DashboardSection';
import LiveAnalytics from '../components/dashboard/LiveAnalytics';
import ScamCallModule from '../components/dashboard/ScamCallModule';
import CurrencyModule from '../components/dashboard/CurrencyModule';
import FraudModule from '../components/dashboard/FraudModule';
import RagModule from '../components/dashboard/RagModule';
import ReportsModule from '../components/dashboard/ReportsModule';
import ProfileSettingsModule from '../components/dashboard/ProfileSettingsModule';
import AdminModule from '../components/dashboard/AdminModule';

function DashboardLayoutContent() {
  const { activeTab } = useDashboardUi();

  // Unified Memory Component Router Engine
  const renderActiveModule = () => {
    switch (activeTab) {
      case 'Overview':
        return <DashboardSection />;
      case 'Live SOC Streams':
        return <LiveAnalytics />;
      case 'Voice Forensics Engine':
        return <ScamCallModule />;
      case 'Currency Verification':
        return <CurrencyModule />;
      case 'Fraud Triage Cell':
        return <FraudModule />;
      case 'AI Investigation Desk':
        return <RagModule />;
      case 'Incident Records':
        return <ReportsModule />;
      case 'Profile Configuration':
        return <ProfileSettingsModule />;
      case 'Infrastructure Command':
        return <AdminModule />;
      default:
        return <DashboardSection />;
    }
  };

  return (
    <div className="w-full min-h-screen flex bg-[#050816] text-white overflow-hidden relative">
      
      {/* Structural Left Navigation Dock */}
      <LeftSidebar />

      {/* Right Core Content Stage Node */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        
        {/* Sticky HUD Topbar System */}
        <TopNavbar />

        {/* Fluid Dynamic Stage Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto relative z-10 max-w-[1600px] w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="w-full h-full"
            >
              {renderActiveModule()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

    </div>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <DashboardUiProvider>
      <DashboardLayoutContent />
    </DashboardUiProvider>
  );
}
