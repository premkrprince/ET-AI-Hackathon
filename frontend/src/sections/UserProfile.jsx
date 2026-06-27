import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, ShieldCheck, Cpu, Bell, KeyRound, Check, Activity, Terminal, Layers } from 'lucide-react';
import { securityActivityLogs, systemNodes } from '../utils/profileData';

export default function UserProfile({ onCompleteOnboarding }) {
  const [profileStep, setProfileStep] = useState(1);
  const [formData, setFormData] = useState({
    agencyName: 'MNNIT Digital Analytics Cell',
    operatorTier: 'Tier-3 Command Specialist',
    preferredNode: 'node-in',
    telemetryAlerts: true,
    mfaActive: true
  });
  
  const [isSaving, setIsSaving] = useState(false);

  const handleNextStep = () => {
    if (profileStep < 3) {
      setProfileStep(prev => prev + 1);
    } else {
      setIsSaving(true);
      setTimeout(() => {
        setIsSaving(false);
        if (onCompleteOnboarding) onCompleteOnboarding();
      }, 2000);
    }
  };

  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-[#050816] px-4 py-12 overflow-hidden font-['Inter']">
      {/* Background HUD Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="absolute top-[30%] left-[20%] w-[400px] h-[400px] bg-[#7B2EFF]/10 rounded-full blur-[120px] animate-pulse" />
      </div>

      {/* Main Glass Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-4xl bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-[0_0_50px_rgba(0,0,0,0.5)] grid grid-cols-1 lg:grid-cols-12 gap-8"
      >
        {/* Left Column: Flow Progress Tracks */}
        <div className="lg:col-span-4 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10 pb-6 lg:pb-0 lg:pr-8">
          <div>
            <div className="flex items-center gap-2 text-[#00F5FF] font-mono text-xs uppercase tracking-[0.2em] mb-4">
              <Cpu className="w-4 h-4 animate-spin-slow" />
              Initialization // Panel
            </div>
            <h1 className="text-2xl font-bold font-['Space_Grotesk'] text-white mb-6 tracking-tight">Profile Clearance</h1>
            
            {/* Steps Visual Indicator */}
            <div className="space-y-6">
              {[
                { step: 1, title: "Identity Configuration", icon: User },
                { step: 2, title: "Telemetry Preferences", icon: Bell },
                { step: 3, title: "Security Matrix", icon: KeyRound }
              ].map((s) => {
                const StepIcon = s.icon;
                const isActive = profileStep === s.step;
                const isCompleted = profileStep > s.step;
                return (
                  <div key={s.step} className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 ${
                      isActive ? 'bg-[#00F5FF]/10 border-[#00F5FF] text-[#00F5FF] shadow-[0_0_15px_rgba(0,245,255,0.3)]' :
                      isCompleted ? 'bg-[#14F195]/10 border-[#14F195] text-[#14F195]' : 'bg-white/5 border-white/10 text-gray-500'
                    }`}>
                      {isCompleted ? <Check className="w-4 h-4" /> : <StepIcon className="w-4 h-4" />}
                    </div>
                    <div>
                      <span className={`text-xs font-mono block ${isActive ? 'text-[#00F5FF]' : 'text-gray-500'}`}>STAGE 0{s.step}</span>
                      <span className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-gray-400'}`}>{s.title}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Infrastructure Metrics at Bottom Left */}
          <div className="mt-8 pt-6 border-t border-white/5 font-mono text-[10px] text-gray-500 hidden lg:block">
            <div className="flex items-center gap-1.5 text-gray-400 mb-2">
              <Terminal className="w-3.5 h-3.5 text-[#7B2EFF]" />
              <span>LOGGED AUDIT TELEMETRY</span>
            </div>
            {securityActivityLogs.map((log, idx) => (
              <div key={idx} className="mb-1 flex justify-between">
                <span>{log.event}</span>
                <span className={log.status === 'SUCCESS' || log.status === 'SECURE' ? 'text-[#14F195]' : 'text-[#00F5FF]'}>[{log.status}]</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Dynamic Form Views */}
        <div className="lg:col-span-8 flex flex-col justify-between min-h-[380px]">
          <AnimatePresence mode="wait">
            {profileStep === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Identity & Allocation</h2>
                  <p className="text-xs text-gray-400">Complete deployment parameters allocation vectors assigned to this account asset.</p>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Agency / Command Station Name</label>
                    <input 
                      type="text" 
                      value={formData.agencyName}
                      onChange={(e) => setFormData({...formData, agencyName: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F5FF] transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Operational Analyst Tier Level</label>
                    <select 
                      value={formData.operatorTier}
                      onChange={(e) => setFormData({...formData, operatorTier: e.target.value})}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#00F5FF] transition-colors"
                    >
                      <option>Tier-1 Incident Dispatcher</option>
                      <option>Tier-2 Regional Analytics Lead</option>
                      <option>Tier-3 Command Specialist</option>
                    </select>
                  </div>
                </div>
              </motion.div>
            )}

            {profileStep === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Telemetry Preferences</h2>
                  <p className="text-xs text-gray-400">Establish processing regions and stream filtering rules.</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">Cluster Node Allocation Bridge</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {systemNodes.map((node) => (
                        <div 
                          key={node.id}
                          onClick={() => setFormData({...formData, preferredNode: node.id})}
                          className={`p-4 rounded-xl border cursor-pointer bg-black/20 transition-all ${
                            formData.preferredNode === node.id ? 'border-[#00F5FF] bg-[#00F5FF]/5' : 'border-white/5 hover:border-white/10'
                          }`}
                        >
                          <span className="text-xs font-bold text-white block mb-1">{node.name}</span>
                          <span className="text-[10px] font-mono text-[#14F195] block">{node.ping} Delay</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-black/20 border border-white/5 rounded-xl">
                    <div>
                      <span className="text-sm font-semibold text-white block">Real-time Critical Interceptions</span>
                      <span className="text-xs text-gray-400">Push immediate alert arrays straight to local browser sockets.</span>
                    </div>
                    <input 
                      type="checkbox"
                      checked={formData.telemetryAlerts}
                      onChange={(e) => setFormData({...formData, telemetryAlerts: e.target.checked})}
                      className="w-4 h-4 accent-[#00F5FF]"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {profileStep === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-lg font-bold text-white mb-1">Security Matrix Rules</h2>
                  <p className="text-xs text-gray-400">Enforce zero-trust constraints over active administrative dashboard pipelines.</p>
                </div>

                <div className="p-4 bg-black/30 border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#14F195]/10 rounded-lg flex items-center justify-center border border-[#14F195]/20 text-[#14F195]">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-white block">Multi-Factor Authenticated Handshakes</span>
                      <span className="text-xs text-gray-400">Hardware token validation forced on metric mutation routes.</span>
                    </div>
                  </div>
                  <input 
                    type="checkbox"
                    checked={formData.mfaActive}
                    onChange={(e) => setFormData({...formData, mfaActive: e.target.checked})}
                    className="w-4 h-4 accent-[#14F195]"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Footer Navigation */}
          <div className="mt-8 pt-4 border-t border-white/5 flex justify-between items-center">
            <button 
              disabled={profileStep === 1 || isSaving}
              onClick={() => setProfileStep(prev => prev - 1)}
              className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white disabled:opacity-30 transition-colors"
            >
              Back
            </button>
            
            <button
              disabled={isSaving}
              onClick={handleNextStep}
              className="px-6 py-2.5 rounded-lg font-bold text-sm bg-gradient-to-r from-[#00F5FF] to-[#7B2EFF] text-white shadow-[0_0_15px_rgba(0,245,255,0.3)] hover:scale-105 active:scale-95 transition-all"
            >
              {isSaving ? "Allocating Workspace..." : profileStep === 3 ? "Finalize Sync" : "Continue"}
            </button>
          </div>
        </div>

      </motion.div>
    </div>
  );
}
