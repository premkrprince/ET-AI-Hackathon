import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, AlertTriangle, Send, Upload, FileText, Download, Terminal, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { sampleFraudAnalysis } from '../../utils/fraudData';

export default function FraudModule() {
  const [activeSource, setActiveSource] = useState('whatsapp'); // whatsapp, email, transaction
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTriaged, setIsTriaged] = useState(false);
  const [inputData, setInputData] = useState('');

  const executeTriagePipeline = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setIsTriaged(false);
    setTimeout(() => {
      setIsProcessing(false);
      setIsTriaged(true);
    }, 2500);
  };

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Top Banner Control Status HUD */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#7B2EFF]" />
            Multi-Agent Extortion Triage Terminal
          </h2>
          <p className="text-[11px] font-mono text-gray-500">Heuristic Engine Status: NLP_COERCION_LOCK_STABLE</p>
        </div>
        {isTriaged && (
          <button 
            onClick={() => alert("Packaging Cryptographic Forensic Evidence Chain...")}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#7B2EFF]/20 hover:bg-[#7B2EFF]/30 text-white border border-[#7B2EFF]/40 font-mono text-xs transition-all"
          >
            <Download className="w-3.5 h-3.5 text-[#00F5FF]" /> EXPORT TAMPER-PROOF RAPPORT
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side Panel: Direct Telemetry Source Ingestion */}
        <div className="lg:col-span-5 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 space-y-6">
          <div>
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3">Evidence Source Stream</h3>
            <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
              {['whatsapp', 'email', 'transaction'].map((source) => (
                <button
                  key={source}
                  onClick={() => { setActiveSource(source); setIsTriaged(false); }}
                  className={`py-2 rounded-lg border text-center transition-all capitalize font-semibold ${
                    activeSource === source ? 'border-[#7B2EFF] bg-[#7B2EFF]/10 text-white' : 'border-white/5 bg-black/20 text-gray-500 hover:border-white/10'
                  }`}
                >
                  {source}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={executeTriagePipeline} className="space-y-4">
            {activeSource === 'transaction' ? (
              <div className="space-y-3 font-mono text-xs">
                <div>
                  <label className="block text-gray-500 mb-1">BENEFICIARY ACCOUNT / VPA HASH</label>
                  <input type="text" placeholder="e.g., 9920104812@ibl" className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#7B2EFF]" required />
                </div>
                <div>
                  <label className="block text-gray-500 mb-1">ROUTED CAPITAL VOLUME (INR)</label>
                  <input type="number" placeholder="? Amount" className="w-full bg-black/40 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#7B2EFF]" required />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-[10px] font-mono text-gray-500 mb-2 uppercase tracking-wider">Dump Copied Chat Text / Mail Body</label>
                <textarea 
                  value={inputData}
                  onChange={(e) => setInputData(e.target.value)}
                  placeholder={activeSource === 'whatsapp' ? "[12:04] +91 XXXXX: You are under digital arrest by CBI. Do not clear camera focus..." : "Paste full threat header payload here..."}
                  className="w-full h-40 bg-black/40 border border-white/5 rounded-xl p-4 text-xs font-mono text-gray-300 focus:outline-none focus:border-[#7B2EFF] placeholder-gray-700 resize-none"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isProcessing}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7B2EFF] to-[#00F5FF] text-xs font-bold font-mono tracking-widest text-white shadow-[0_0_20px_rgba(123,46,255,0.2)] hover:scale-[1.01] transition-transform disabled:opacity-50"
            >
              {isProcessing ? "PROCESSING NLP PATTERNS..." : "EXECUTE HEURISTIC EVALUATION"}
            </button>
          </form>
        </div>

        {/* Right Side Panel: AI Coercion Audit Metrics & Actions */}
        <div className="lg:col-span-7 space-y-6">
          {isTriaged ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              
              {/* Threat Probability Meter Card */}
              <div className="p-5 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-4 text-center sm:text-left border-b sm:border-b-0 sm:border-r border-white/5 pb-3 sm:pb-0">
                  <span className="text-[10px] font-mono text-gray-500 block uppercase">Risk Probability</span>
                  <span className="text-3xl font-bold text-red-400 font-['Space_Grotesk'] tracking-tight">{sampleFraudAnalysis.fraudProbability}%</span>
                </div>
                <div className="sm:col-span-8">
                  <div className="flex justify-between font-mono text-[10px] text-gray-400 mb-1">
                    <span>COERCION INDEX DETECTED</span>
                    <span className="text-red-400 font-bold">{sampleFraudAnalysis.riskLevel}</span>
                  </div>
                  <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-[#7B2EFF] to-red-500 shadow-[0_0_10px_#ef4444]" style={{ width: `${sampleFraudAnalysis.fraudProbability}%` }} />
                  </div>
                </div>
              </div>

              {/* AI Explanation Box */}
              <div className="p-5 bg-black/30 border border-white/5 rounded-2xl space-y-2">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-[#00F5FF]" /> AI Forensic Synopsis
                </h4>
                <p className="text-xs text-gray-300 leading-relaxed font-sans">{sampleFraudAnalysis.aiExplanation}</p>
              </div>

              {/* Chronological Incident Timeline */}
              <div className="p-5 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl space-y-4">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-gray-400" /> Evidence Chain Event Timeline
                </h4>
                <div className="space-y-4 relative border-l border-white/10 pl-4 ml-2">
                  {sampleFraudAnalysis.timeline.map((event, idx) => (
                    <div key={idx} className="relative group">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-[#7B2EFF] group-hover:scale-125 transition-transform shadow-[0_0_8px_#7B2EFF]" />
                      <span className="text-[10px] font-mono text-gray-500 block">{event.time} SEC_TICK</span>
                      <span className="text-xs font-bold text-white block mb-0.5">{event.title}</span>
                      <p className="text-[11px] text-gray-400 font-sans leading-relaxed">{event.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tactical Recommendations Cards */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest pl-1 block">Recommended Security Directives</span>
                {sampleFraudAnalysis.recommendedActions.map((action, i) => (
                  <div key={i} className="p-3 bg-[#0B1120]/20 border border-white/5 rounded-xl flex items-start gap-3 text-xs">
                    <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border mt-0.5 shrink-0 ${
                      action.priority === 'IMMEDIATE' ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20'
                    }`}>{action.priority}</span>
                    <p className="text-gray-300 leading-relaxed">{action.directive}</p>
                  </div>
                ))}
              </div>

            </motion.div>
          ) : (
            <div className="h-[430px] border border-white/5 bg-[#0B1120]/20 rounded-2xl backdrop-blur-md flex flex-col items-center justify-center text-center p-6 text-gray-500 font-mono text-xs">
              <AlertTriangle className="w-8 h-8 text-gray-600 mb-2 animate-pulse" />
              <span>Awaiting telemetry ingestion package... <br /> Choose an evidence channel on the left and input parameters to initialize triage.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
