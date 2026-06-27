import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, Server, Users, Activity, Terminal, RefreshCw, Cpu, Database, Radio, HardDrive, CheckCircle2, AlertTriangle } from 'lucide-react';
import { systemNodesHealth, operatorDirectory } from '../../utils/adminMetricsData';

export default function AdminModule() {
  const [adminView, setAdminView] = useState('telemetry'); // telemetry, directory
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleMetricPoll = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 1200);
  };

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Top Controls Status HUD Bar */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <Server className="w-4 h-4 text-[#14F195]" />
            National Infrastructure Command Console
          </h2>
          <p className="text-[11px] font-mono text-gray-500">System Kernel Thread Layer // Master Cluster Dispatcher</p>
        </div>

        <div className="flex items-center gap-3 font-mono text-xs">
          <div className="flex rounded-lg border border-white/5 bg-black/20 p-1">
            <button 
              onClick={() => setAdminView('telemetry')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${adminView === 'telemetry' ? 'bg-[#14F195]/10 text-[#14F195]' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Hardware Clusters
            </button>
            <button 
              onClick={() => setAdminView('directory')}
              className={`px-3 py-1.5 rounded-md font-semibold transition-all ${adminView === 'directory' ? 'bg-[#14F195]/10 text-[#14F195]' : 'text-gray-500 hover:text-gray-300'}`}
            >
              Operator Roster
            </button>
          </div>

          <button 
            onClick={handleMetricPoll}
            disabled={isRefreshing}
            className="p-2.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-all disabled:opacity-30"
            title="Poll Dynamic Clusters Metrics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-[#14F195]' : ''}`} />
          </button>
        </div>
      </div>

      {/* Main Structural Matrix Enclosure Grid */}
      <div className="w-full">
        {adminView === 'telemetry' ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {systemNodesHealth.map((node, i) => {
              const isDegraded = node.status === 'DEGRADED';
              return (
                <div key={i} className="p-5 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col justify-between relative group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/[0.01] to-transparent pointer-events-none rounded-bl-3xl" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${isDegraded ? 'bg-amber-500/10 border-amber-500/20 text-amber-400' : 'bg-[#14F195]/10 border-[#14F195]/20 text-[#14F195]'}`}>
                        {isDegraded ? <AlertTriangle className="w-4 h-4" /> : <Cpu className="w-4 h-4" />}
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-white tracking-wide">{node.name}</h3>
                        <span className="text-[9px] font-mono text-gray-500 uppercase">Latency Ping: {node.delay}</span>
                      </div>
                    </div>

                    <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border font-bold ${isDegraded ? 'text-amber-400 bg-amber-500/10 border-amber-500/20 animate-pulse' : 'text-[#14F195] bg-[#14F195]/10 border-[#14F195]/20'}`}>
                      {node.status}
                    </span>
                  </div>

                  {/* Resource Percentage Loading Bar Tracks */}
                  <div className="space-y-3 font-mono text-[11px]">
                    <div className="flex justify-between text-gray-400">
                      <span>Compute Inference Capacity Load</span>
                      <span className={`font-bold ${isDegraded ? 'text-amber-400' : 'text-gray-200'}`}>{node.load}</span>
                    </div>
                    <div className="w-full h-1.5 bg-black/40 border border-white/5 rounded-full overflow-hidden">
                      <div className={`h-full rounded-full transition-all duration-500 ${isDegraded ? 'bg-amber-500' : 'bg-[#14F195]'}`} style={{ width: node.load }} />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 pt-1">
                      <span>CLUSTER_UPTIME: {node.uptime}</span>
                      <span>SECURE_ENCLAVE_ONLINE</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        ) : (
          /* User Directory / Operator Management Registry Table Grid layout */
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full font-mono text-xs text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-black/20 text-gray-500 font-bold uppercase tracking-wider">
                    <th className="p-4">Operator Clearance ID</th>
                    <th className="p-4">Specialist Operator</th>
                    <th className="p-4">Allocated Rank Task</th>
                    <th className="p-4">Command Post Deployment</th>
                    <th className="p-4 text-right">Status Flag</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-gray-300">
                  {operatorDirectory.map((op) => {
                    const isStandby = op.status.endsWith('STANDBY');
                    return (
                      <tr key={op.id} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 text-[#00F5FF] font-bold">{op.id}</td>
                        <td className="p-4 text-white font-sans font-semibold">{op.name}</td>
                        <td className="p-4 text-gray-400 font-sans">{op.role}</td>
                        <td className="p-4 text-gray-400">{op.sector}</td>
                        <td className="p-4 text-right">
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${isStandby ? 'text-gray-500 bg-white/5 border-white/10' : 'text-[#14F195] bg-[#14F195]/10 border-[#14F195]/20'}`}>
                            {op.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </div>

      {/* Unified Terminal Log Base Board Area */}
      <div className="p-4 bg-[#0B1120]/20 border border-white/5 rounded-2xl font-mono text-[10px] text-gray-500 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-gray-600" />
          <span>ADMIN_PIPELINE // GLOBAL_SYNC_STABLE // CLUSTER_COUNT: 4 ONLINE</span>
        </div>
        <span>MONITORING REFRESH INTERVAL: PERSISTENT 1000MS POOLING</span>
      </div>

    </div>
  );
}
