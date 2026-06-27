import { motion } from 'framer-motion';
import { Cpu, Activity, Database } from 'lucide-react';

export default function AiHealthMonitor() {
  const systemMetrics = [
    { label: "Neural Inference Engine Load", value: 42, color: "bg-[#00F5FF]", glow: "shadow-[0_0_10px_#00F5FF]" },
    { label: "Vector Search Memory Latency", value: 18, color: "bg-[#14F195]", glow: "shadow-[0_0_10px_#14F195]" },
    { label: "Speech Biometric Context Array", value: 76, color: "bg-[#7B2EFF]", glow: "shadow-[0_0_10px_#7B2EFF]" }
  ];

  return (
    <div className="bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 flex flex-col justify-between h-full font-['Inter']">
      <div>
        <div className="flex items-center gap-2 text-xs font-mono text-[#00F5FF] uppercase tracking-wider mb-4">
          <Activity className="w-4 h-4 animate-pulse" />
          AI Intelligence Core Telemetry
        </div>
        
        <div className="space-y-5">
          {systemMetrics.map((metric, i) => (
            <div key={i} className="space-y-2">
              <div className="flex justify-between items-center text-xs font-mono">
                <span className="text-gray-400">{metric.label}</span>
                <span className="text-white font-bold">{metric.value}%</span>
              </div>
              <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden border border-white/5 relative">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${metric.value}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${metric.color} ${metric.glow}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
        <div className="flex items-center gap-1.5">
          <Database className="w-3.5 h-3.5 text-gray-600" />
          <span>EMBEDDING CLUSTERS: 4,192,801 active</span>
        </div>
        <span className="text-[#14F195]">SYS_HEALTH // OPTIMAL</span>
      </div>
    </div>
  );
}
