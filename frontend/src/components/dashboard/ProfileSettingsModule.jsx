import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Shield, Clock, Languages, Sliders, Check, Terminal, Cpu, RefreshCw, Smartphone, KeyRound } from 'lucide-react';
import { mockLoginHistory, structuralLanguages } from '../../utils/profileSettingsData';
import { useAuth } from '../../contexts/AuthContext';

export default function ProfileSettingsModule() {
  const { user } = useAuth();
  const [activePane, setActivePane] = useState('identity'); // identity, security, history
  const [isUpdating, setIsUpdating] = useState(false);
  const [settingsState, setSettingsState] = useState({
    username: user?.name || "Abhay Agrahari",
    lang: 'en',
    mfaHardware: true,
    autoRotateKeys: false
  });

  const triggerProfileSave = (e) => {
    e.preventDefault();
    setIsUpdating(true);
    setTimeout(() => {
      setIsUpdating(false);
      alert("System Configuration Synchronized // Session Metadata Refreshed.");
    }, 1500);
  };

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Top Banner Control HUD */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <Sliders className="w-4 h-4 text-[#00F5FF]" />
            Operator Access Preference Panel
          </h2>
          <p className="text-[11px] font-mono text-gray-500">Identity Context Reference: {user?.id || "USR_99X"} // AUTH_VERIFIED</p>
        </div>
        <span className="text-[10px] font-mono px-2 py-1 bg-[#14F195]/10 border border-[#14F195]/20 text-[#14F195] rounded uppercase">Hardware Enclave Secure</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Hand Column Side Controls Switcher */}
        <div className="lg:col-span-3 space-y-2 font-mono text-xs">
          {[
            { id: 'identity', label: 'Identity Mapping', icon: User },
            { id: 'security', label: 'Security Protocols', icon: Shield },
            { id: 'history', label: 'Session Telemetry Logs', icon: Clock }
          ].map((pane) => {
            const PaneIcon = pane.icon;
            return (
              <button
                key={pane.id}
                onClick={() => setActivePane(pane.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all text-left border ${
                  activePane === pane.id ? 'border-[#00F5FF] bg-[#00F5FF]/10 text-white shadow-[0_0_15px_rgba(0,245,255,0.1)]' : 'border-white/5 bg-black/20 text-gray-400 hover:text-white hover:border-white/10'
                }`}
              >
                <PaneIcon className="w-4 h-4 shrink-0" />
                <span>{pane.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Hand Column Primary Configuration Pane views */}
        <div className="lg:col-span-9 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 min-h-[400px] flex flex-col justify-between">
          
          <div className="flex-1">
            {activePane === 'identity' && (
              <form onSubmit={triggerProfileSave} className="space-y-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5 border-b border-white/5 pb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#00F5FF] to-[#7B2EFF] p-[1px] shadow-[0_0_20px_rgba(0,245,255,0.15)] shrink-0">
                    <div className="w-full h-full bg-[#050816] rounded-2xl flex items-center justify-center font-mono font-bold text-lg text-[#00F5FF]">AA</div>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      {settingsState.username}
                      <span className="text-[9px] font-mono font-normal px-1.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400">GOOGLE_OAUTH_LINK</span>
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">Linked Workspace Profile Managed via Cloud Gateway Enclave Security Policies.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <label className="block text-gray-500 mb-2 uppercase tracking-wider">Operator Call-Sign Signature</label>
                    <input 
                      type="text" 
                      value={settingsState.username}
                      onChange={(e) => setSettingsState({...settingsState, username: e.target.value})}
                      className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F5FF]" required 
                    />
                  </div>
                  <div>
                    <label className="block text-gray-500 mb-2 uppercase tracking-wider">Subsystem Language Triage</label>
                    <select 
                      value={settingsState.lang}
                      onChange={(e) => setSettingsState({...settingsState, lang: e.target.value})}
                      className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#00F5FF]"
                    >
                      {structuralLanguages.map((lang) => (
                        <option key={lang.code} value={lang.code} className="bg-[#0B1120] text-white">{lang.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <button type="submit" disabled={isUpdating} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#00F5FF] to-[#7B2EFF] text-xs font-bold font-mono tracking-wider text-white shadow-[0_0_15px_rgba(0,245,255,0.2)] hover:scale-105 transition-transform disabled:opacity-50">
                  {isUpdating ? "SYNCING DATA MATRIX..." : "COMMIT VARIANCE AMENDMENTS"}
                </button>
              </form>
            )}

            {activePane === 'security' && (
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-white mb-1">Zero-Trust Operational Safeguards</h3>
                  <p className="text-xs text-gray-400 mb-4">Enforce localized network validation layer vectors below.</p>
                </div>

                <div className="p-4 bg-black/20 border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#14F195]/10 border border-[#14F195]/20 rounded-xl text-[#14F195] shrink-0"><Smartphone className="w-5 h-5" /></div>
                    <div>
                      <span className="text-xs font-bold text-white block">Forced YubiKey / WebAuthn Hardware Keys</span>
                      <span className="text-[10px] font-mono text-gray-500 block mt-0.5">Requires tactile physical validation prompts for sensitive API mutations.</span>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settingsState.mfaHardware}
                    onChange={(e) => setSettingsState({...settingsState, mfaHardware: e.target.checked})}
                    className="w-4 h-4 accent-[#14F195] shrink-0 cursor-pointer" 
                  />
                </div>

                <div className="p-4 bg-black/20 border border-white/5 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-[#7B2EFF]/10 border border-[#7B2EFF]/20 rounded-xl text-[#7B2EFF] shrink-0"><KeyRound className="w-5 h-5" /></div>
                    <div>
                      <span className="text-xs font-bold text-white block">Automated Rolling Session Verification</span>
                      <span className="text-[10px] font-mono text-gray-500 block mt-0.5">Rotates private application token layers silently every 45 clock minutes.</span>
                    </div>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={settingsState.autoRotateKeys}
                    onChange={(e) => setSettingsState({...settingsState, autoRotateKeys: e.target.checked})}
                    className="w-4 h-4 accent-[#7B2EFF] shrink-0 cursor-pointer" 
                  />
                </div>
              </div>
            )}

            {activePane === 'history' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div>
                    <h3 className="text-sm font-bold text-white">Handshake Session Telemetry Logs</h3>
                    <p className="text-[11px] font-mono text-gray-500">Persistent historical verification tracking records.</p>
                  </div>
                  <button onClick={() => alert("Polling hardware session metrics...")} className="p-1.5 rounded bg-white/5 border border-white/5 text-gray-400 hover:text-white transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
                </div>

                <div className="space-y-2 font-mono text-[11px]">
                  {mockLoginHistory.map((log) => {
                    const isFailed = log.status.startsWith('FLAGGED');
                    return (
                      <div key={log.id} className="p-3 bg-black/30 border border-white/5 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-white font-bold">{log.ip}</span>
                            <span className="text-[9px] text-gray-500">// {log.node}</span>
                          </div>
                          <div className="text-gray-400 text-[10px]">{log.platform}</div>
                        </div>
                        <div className="text-left sm:text-right shrink-0">
                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${isFailed ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-[#14F195] bg-[#14F195]/10 border-[#14F195]/20'}`}>{log.status}</span>
                          <span className="text-[9px] text-gray-600 block mt-1">{log.timestamp}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Persistent Control Dock Footer */}
          <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
            <div className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-gray-600" />
              <span>METADATA_SYNC_STABLE // HASH_CHECK_PASSED</span>
            </div>
            <span>v4.2.0-STABLE</span>
          </div>

        </div>

      </div>

    </div>
  );
}
