import { motion } from 'framer-motion';
import { Terminal, Shield, Zap, ArrowUpRight, UserCheck, ShieldCheck } from 'lucide-react';
import { commandKpis, recentSecOpsActivity, quickCommandActions } from '../utils/commandCenterData';
import AiHealthMonitor from '../components/dashboard/AiHealthMonitor';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardSection() {
  const { user } = useAuth();

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12">
      
      {/* Welcome Command Hero Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#0B1120] to-[#050816] border border-white/10 relative overflow-hidden group shadow-[inset_0_0_30px_rgba(0,245,255,0.05)]"
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.01)_1px,transparent_1px)] bg-[size:20px_20px]" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 px-2.5 py-1 rounded bg-[#14F195]/10 border border-[#14F195]/30 text-[#14F195] text-[10px] font-mono uppercase tracking-wider w-fit mb-3 animate-pulse">
              <ShieldCheck className="w-3.5 h-3.5" /> Secure Clearance Granted // Tier-3 Session Active
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold font-['Space_Grotesk'] text-white tracking-tight">
              Welcome Back, Commander <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5FF] to-[#7B2EFF]">{user?.name || "Operator"}</span>
            </h1>
            <p className="text-xs sm:text-sm text-gray-400 mt-1 max-w-xl leading-relaxed">
              Platform status is operating normally. Core neural parsing pipelines are analyzing country-wide telemetric threat arrays in real time.
            </p>
          </div>
          <div className="text-left md:text-right font-mono text-xs text-gray-500 border-l md:border-l-0 md:border-r border-white/10 pl-4 md:pl-0 md:pr-4 py-1 flex-shrink-0">
            <div>GATEWAY: NODE_MUMBAI_IN</div>
            <div>UPTIME: 99.998%</div>
            <div>CLEARANCE ID: SEC-99X-ALPHA</div>
          </div>
        </div>
      </motion.div>

      {/* KPI Stats Dynamic Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {commandKpis.map((kpi, idx) => {
          const KpiIcon = kpi.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              whileHover={{ scale: 1.02, y: -2 }}
              className="p-5 rounded-2xl bg-[#0B1120]/40 backdrop-blur-md border border-white/10 relative overflow-hidden group cursor-default"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ background: `radial-gradient(circle at 80% 20%, ${kpi.glowColor}, transparent 60%)` }} />
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-mono font-medium text-gray-500 tracking-wider uppercase">{kpi.label}</span>
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-white/20 transition-colors" style={{ color: kpi.color }}>
                  <KpiIcon className="w-4 h-4" />
                </div>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white tracking-tight font-['Space_Grotesk']">{kpi.value}</span>
                <span className="text-[10px] font-mono font-bold text-[#14F195] bg-[#14F195]/10 px-1.5 py-0.5 rounded">{kpi.change}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Structural Matrix Dashboard Grid splits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left/Center Block: Live Activity Telemetry Matrix Stream */}
        <div className="lg:col-span-8 bg-[#0B1120]/40 backdrop-blur-md border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col h-full min-h-[400px]">
          <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-gray-300 uppercase tracking-wider">
              <Terminal className="w-4 h-4 text-[#7B2EFF]" />
              Live Autonomous SecOps Event Log Feed
            </div>
            <div className="w-2 h-2 rounded-full bg-[#14F195] animate-ping" />
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[320px] pr-2 custom-scrollbar flex-1">
            {recentSecOpsActivity.map((log) => (
              <div key={log.id} className="p-3 bg-black/30 border border-white/5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-black/50 transition-colors">
                <div className="flex items-start sm:items-center gap-3">
                  <span className="text-[10px] font-mono text-gray-500 shrink-0 mt-0.5 sm:mt-0">{log.timestamp}</span>
                  <span className="text-[9px] font-mono text-[#00F5FF] bg-[#00F5FF]/5 border border-[#00F5FF]/20 px-1.5 py-0.5 rounded shrink-0 hidden sm:inline-block">{log.source}</span>
                  <p className="text-xs text-gray-300 leading-normal font-sans font-medium">{log.event}</p>
                </div>
                <span className={`text-[9px] font-mono px-2 py-0.5 rounded border self-start sm:self-auto ${
                  log.status === 'BLOCKED' ? 'text-red-400 bg-red-500/10 border-red-500/20' :
                  log.status === 'RESOLVED' ? 'text-[#14F195] bg-[#14F195]/10 border-[#14F195]/20' : 'text-gray-400 bg-white/5 border-white/10'
                }`}>{log.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Block: AI Core Monitor Column */}
        <div className="lg:col-span-4 h-full">
          <AiHealthMonitor />
        </div>

      </div>

      {/* Bottom Block: Operations Grid Quick Command Deck */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest pl-1">Tactical Workflow Dispatch Deck</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickCommandActions.map((action, i) => (
            <div 
              key={i} 
              className="p-4 bg-gradient-to-br from-[#0B1120]/40 to-[#050816]/60 border border-white/5 hover:border-[#00F5FF]/30 rounded-xl flex items-center justify-between group cursor-pointer transition-all duration-300 hover:y-[-2px]"
            >
              <div>
                <h4 className="text-xs font-bold text-white mb-0.5 group-hover:text-[#00F5FF] transition-colors">{action.title}</h4>
                <p className="text-[10px] text-gray-500">{action.desc}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono text-gray-600 border border-white/5 px-1.5 py-0.5 rounded bg-black/40 hidden sm:inline-block">{action.shortcut}</span>
                <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-[#00F5FF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
