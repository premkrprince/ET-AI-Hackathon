import { motion, AnimatePresence } from 'framer-motion';
import { DashboardUiProvider, useDashboardUi } from '../contexts/DashboardUiContext';
import LeftSidebar from '../components/dashboard/LeftSidebar';
import TopNavbar from '../components/dashboard/TopNavbar';

function DashboardLayoutContent({ children }) {
  const { activeTab } = useDashboardUi();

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
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="w-full h-full"
            >
              {children}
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
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </DashboardUiProvider>
  );
}
