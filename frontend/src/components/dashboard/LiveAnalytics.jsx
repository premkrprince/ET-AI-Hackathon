import { motion } from 'framer-motion';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  LineChart, Line
} from 'recharts';
import { Activity, ShieldAlert, BarChart3, TrendingUp, Compass, Globe } from 'lucide-react';
import { threatTrendsData, threatDistributionData, modelConfidenceData, nationalHeatmapSummary } from '../../utils/analyticsData';

export default function LiveAnalytics() {
  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Top Controls HUD Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-[#0B1120]/40 backdrop-blur-md p-4 rounded-xl border border-white/5">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#00F5FF] animate-pulse" />
            Live National Incident Matrix
          </h2>
          <p className="text-[11px] font-mono text-gray-500 uppercase tracking-wider">Telemetry stream connection state: ENCLAVE_ESTABLISHED</p>
        </div>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2 py-1 rounded bg-[#00F5FF]/10 text-[#00F5FF] border border-[#00F5FF]/20">REALTIME_FEED</span>
          <span className="px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/5">ARCHIVE_V4.2</span>
        </div>
      </div>

      {/* Main Grid Splits: High Density Analytics Framework */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Row 1, Block 1: Multi-Vector Area Analytics (8 Cols) */}
        <div className="lg:col-span-8 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 relative overflow-hidden h-[360px] flex flex-col">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <TrendingUp className="w-3.5 h-3.5 text-[#00F5FF]" />
            Multi-Vector Attack Stream Velocity
          </h3>
          <div className="flex-1 w-full text-xs font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={threatTrendsData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="scamGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00F5FF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#00F5FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="fraudGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7B2EFF" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#7B2EFF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="timestamp" stroke="rgba(255,255,255,0.3)" tickSize={4} />
                <YAxis stroke="rgba(255,255,255,0.3)" />
                <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: 'rgba(255,255,255,0.1)', color: '#fff' }} />
                <Area type="monotone" dataKey="scamCalls" stroke="#00F5FF" fillOpacity={1} fill="url(#scamGlow)" strokeWidth={2} />
                <Area type="monotone" dataKey="fraudTrans" stroke="#7B2EFF" fillOpacity={1} fill="url(#fraudGlow)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 1, Block 2: Threat Vector Donut Share Chart (4 Cols) */}
        <div className="lg:col-span-4 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 h-[360px] flex flex-col">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-[#7B2EFF]" />
            Vector Category Share Matrix
          </h3>
          <div className="flex-1 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="90%">
              <PieChart>
                <Pie
                  data={threatDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {threatDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: 'rgba(255,255,255,0.1)' }} />
                <Legend layout="horizontal" align="center" verticalAlign="bottom" wrapperStyle={{ fontSize: '10px', fontFamily: 'monospace', paddingTop: '10px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 2, Block 1: AI Model Confidence Radar Evaluation (5 Cols) */}
        <div className="lg:col-span-5 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 h-[380px] flex flex-col">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#14F195]" />
            Model Accuracy Confidence Radar
          </h3>
          <div className="flex-1 w-full text-[10px] font-mono">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" radius="70%" data={modelConfidenceData}>
                <PolarGrid stroke="rgba(255,255,255,0.05)" />
                <PolarAngleAxis dataKey="subject" stroke="rgba(255,255,255,0.4)" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255,255,255,0.1)" />
                <Radar name="Active Weights" dataKey="A" stroke="#14F195" fill="#14F195" fillOpacity={0.15} />
                <Radar name="Baseline Target" dataKey="B" stroke="#7B2EFF" fill="#7B2EFF" fillOpacity={0.05} />
                <Tooltip contentStyle={{ backgroundColor: '#0B1120', borderColor: 'rgba(255,255,255,0.1)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Row 2, Block 2: Regional Cluster Processing Load (7 Cols) */}
        <div className="lg:col-span-7 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 h-[380px] flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#00F5FF]" />
              Regional Cloud-Cluster Processing Loads
            </h3>
            
            <div className="space-y-3 font-mono">
              {nationalHeatmapSummary.map((zone, idx) => (
                <div key={idx} className="p-3.5 bg-black/30 border border-white/5 rounded-xl flex items-center justify-between hover:bg-black/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: zone.status === 'CRITICAL' ? '#FF3366' : '#14F195' }} />
                    <span className="text-xs text-white font-medium">{zone.region}</span>
                  </div>
                  <div className="flex items-center gap-6 text-[11px]">
                    <span className="text-gray-500">LOAD: <strong className="text-gray-300">{zone.load}</strong></span>
                    <span className="text-right font-bold w-16" style={{ color: zone.status === 'CRITICAL' ? '#FF3366' : '#00F5FF' }}>{zone.incidents}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-between items-center text-[10px] font-mono text-gray-500">
            <span>AGGREGATION_WINDOW // 60s INTERVALS</span>
            <span>TOTAL SECURE ENDPOINTS: 142.9K active</span>
          </div>
        </div>

      </div>

    </div>
  );
}
