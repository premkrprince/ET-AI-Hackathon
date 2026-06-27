import { Search, Bell, ShieldAlert, Cpu, Menu, LogOut } from 'lucide-react';
import { useDashboardUi } from '../../contexts/DashboardUiContext';
import { useAuth } from '../../contexts/AuthContext';
import { motion } from 'framer-motion';

export default function TopNavbar() {
  const { toggleSidebar, activeTab, toggleTheme, theme } = useDashboardUi();
  const { logout, user } = useAuth();

  return (
    <header className="h-20 w-full border-b border-white/10 bg-[#0B1120]/60 backdrop-blur-xl px-6 flex items-center justify-between sticky top-0 z-40 font-['Inter']">
      
      {/* Left Segment: Mobile Controller & Navigation Trails */}
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleSidebar}
          aria-label="Toggle Command System Sidebar Dock"
          className="p-2 text-gray-400 hover:text-[#00F5FF] lg:hidden transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-mono tracking-wider">
          <span className="text-gray-500">SECURE_NODE</span>
          <span className="text-gray-600">//</span>
          <span className="text-gray-400">COMMAND</span>
          <span className="text-gray-600">//</span>
          <span className="text-[#00F5FF] font-semibold uppercase">{activeTab}</span>
        </div>
      </div>

      {/* Center Segment: Grid Search Input Array */}
      <div className="hidden md:flex items-center w-80 relative">
        <Search className="absolute left-3 w-4 h-4 text-gray-500" />
        <input 
          type="text" 
          placeholder="Query node intelligence hash..." 
          className="w-full bg-black/40 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs font-mono text-gray-300 placeholder-gray-600 focus:outline-none focus:border-[#00F5FF]/50 focus:bg-[#050816]/60 transition-all"
        />
      </div>

      {/* Right Segment: Telemetry Alerts, Config Toggles & Identity Matrix */}
      <div className="flex items-center gap-4">
        
        {/* Theme Engine Toggle */}
        <button 
          onClick={toggleTheme}
          className="p-2 text-xs font-mono rounded-lg border border-white/5 bg-white/[0.02] text-gray-400 hover:text-[#14F195] transition-colors"
        >
          {theme === 'CyberDark' ? 'SYS_DARK' : 'SYS_NEON'}
        </button>

        {/* Live System Alerts Feed */}
        <button className="p-2 relative text-gray-400 hover:text-[#7B2EFF] transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
        </button>

        {/* User Badge Allocation Area */}
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right hidden sm:block">
            <span className="text-xs font-bold text-white block truncate max-w-[120px]">{user?.name || "SecOps Specialist"}</span>
            <span className="text-[10px] font-mono text-gray-500 block uppercase tracking-widest">{user?.role || "Operator"}</span>
          </div>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00F5FF] to-[#7B2EFF] p-[1px] relative group cursor-pointer">
            <div className="w-full h-full bg-[#050816] rounded-xl flex items-center justify-center text-xs font-bold font-mono text-white">
              S1
            </div>
            {/* Quick Logout Menu Dropdown */}
            <div 
              onClick={logout}
              className="absolute top-12 right-0 hidden group-hover:flex items-center gap-2 p-2 bg-[#0B1120] border border-red-500/20 text-red-400 text-xs font-mono rounded-xl hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>LOGOUT</span>
            </div>
          </div>
        </div>

      </div>
    </header>
  );
}
