import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, Play, Pause, ShieldAlert, AudioWaveform, User, Brain, HelpCircle, Terminal, CheckCircle } from 'lucide-react';
import { sampleScamAnalysis } from '../../utils/scamCallData';

export default function ScamCallModule() {
  const [isUploading, setIsUploading] = useState(false);
  const [analysisActive, setAnalysisActive] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  const triggerMockAnalysis = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setAnalysisActive(true);
    }, 2500);
  };

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Module Title HUD Banner */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md rounded-xl border border-white/5 flex items-center justify-between">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <AudioWaveform className="w-4 h-4 text-[#00F5FF]" />
            Speech AI Forensics Terminal
          </h2>
          <p className="text-[11px] font-mono text-gray-500 uppercase">Subsystem Allocation // Whisper-v4-Inference Stack</p>
        </div>
        <span className="text-[10px] font-mono px-2 py-1 bg-red-500/10 border border-red-500/20 text-red-400 rounded">THREAT_VOICE_LOCK_ACTIVE</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Hand: Telemetry Upload Center & Risk Score Matrix */}
        <div className="lg:col-span-4 space-y-6">
          {/* Audio Ingestion Card */}
          <div className="p-6 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl text-center">
            <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4 text-left">Intercept Ingestion</h3>
            
            <div className="border border-dashed border-white/10 hover:border-[#00F5FF]/40 bg-black/20 p-8 rounded-xl transition-all cursor-pointer group flex flex-col items-center justify-center" onClick={triggerMockAnalysis}>
              {isUploading ? (
                <div className="w-10 h-10 border-2 border-dashed border-[#00F5FF] border-t-transparent rounded-full animate-spin mb-4" />
              ) : (
                <Upload className="w-8 h-8 text-gray-500 group-hover:text-[#00F5FF] mb-3 transition-colors" />
              )}
              <span className="text-xs font-semibold text-gray-300 block mb-1">
                {isUploading ? "Streaming to Core Matrix..." : "Drop intercept payload here"}
              </span>
              <span className="text-[10px] font-mono text-gray-600">Supports WAV / MP3 / FLAC intercept logs</span>
            </div>
          </div>

          {/* Real-time Threat Gauge Readouts */}
          {analysisActive && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="p-6 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl space-y-5">
              <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-1.5"><Brain className="w-3.5 h-3.5 text-[#7B2EFF]" /> AI Verdict Profiler</h3>
              
              <div className="space-y-4">
                {/* Risk Score */}
                <div>
                  <div className="flex justify-between items-baseline text-xs font-mono mb-1.5">
                    <span className="text-gray-400">Threat Calculus Risk Vector</span>
                    <span className="text-red-400 font-bold">{sampleScamAnalysis.riskScore}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 shadow-[0_0_10px_#ef4444]" style={{ width: `${sampleScamAnalysis.riskScore}%` }} />
                  </div>
                </div>

                {/* Accuracy Confidence */}
                <div>
                  <div className="flex justify-between items-baseline text-xs font-mono mb-1.5">
                    <span className="text-gray-400">Whisper Translation Confidence</span>
                    <span className="text-[#14F195] font-bold">{sampleScamAnalysis.confidenceScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-[#14F195]" style={{ width: `${sampleScamAnalysis.confidenceScore}%` }} />
                  </div>
                </div>
              </div>

              {/* Status HUD Block */}
              <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-[10px]">
                <div>
                  <span className="text-gray-500 block uppercase">SEVERITY LEVEL</span>
                  <span className="text-red-400 font-bold tracking-wider">{sampleScamAnalysis.threatLevel}</span>
                </div>
                <div className="text-right">
                  <span className="text-gray-500 block uppercase">EMOTION INDEX</span>
                  <span className="text-white font-medium">{sampleScamAnalysis.emotionProfile.dominant}</span>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Right Hand: Audio Waveform Tracking Center & Neural Transcription Flow */}
        <div className="lg:col-span-8 space-y-6">
          {analysisActive ? (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl space-y-6">
              
              {/* Audio Waveform Control Matrix */}
              <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => setIsPlaying(!isPlaying)} className="w-10 h-10 rounded-lg bg-[#00F5FF]/10 hover:bg-[#00F5FF]/20 text-[#00F5FF] flex items-center justify-center border border-[#00F5FF]/20 transition-all">
                    {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current pl-0.5" />}
                  </button>
                  <div>
                    <span className="text-xs font-mono font-bold block text-white truncate max-w-[200px]">{sampleScamAnalysis.fileName}</span>
                    <span className="text-[10px] font-mono text-gray-500">{sampleScamAnalysis.fileSize} // Biometric Tracking Array Active</span>
                  </div>
                </div>

                {/* Simulated Moving Waveform Grid */}
                <div className="flex-1 flex items-center gap-0.5 h-8 px-4 opacity-70">
                  {Array.from({ length: 32 }).map((_, i) => (
                    <motion.div 
                      key={i} 
                      className="w-1 bg-[#00F5FF] rounded-full flex-1"
                      animate={{ height: isPlaying ? [8, Math.random() * 32, 8] : 12 }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.02 }}
                    />
                  ))}
                </div>
              </div>

              {/* Forensic Dynamic Transcription Feed */}
              <div>
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#00F5FF]" /> Tokenized Dialogue Stream</h4>
                <div className="space-y-3 max-h-[260px] overflow-y-auto pr-2 custom-scrollbar">
                  {sampleScamAnalysis.transcript.map((line, idx) => {
                    const isSuspect = line.speaker === 'Suspect';
                    return (
                      <div key={idx} className={`p-3 rounded-xl border flex gap-3 ${
                        isSuspect ? 'bg-red-950/10 border-red-500/20' : 'bg-white/[0.02] border-white/5'
                      }`}>
                        <div className={`p-2 h-fit rounded-lg border text-[10px] font-mono uppercase tracking-wider shrink-0 ${
                          isSuspect ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-white/5 border-white/10 text-gray-400'
                        }`}>
                          {line.speaker}
                        </div>
                        <div>
                          <p className="text-xs text-gray-300 font-medium leading-relaxed">{line.text}</p>
                          <span className="text-[9px] font-mono text-gray-600 block mt-1">TIMESTAMP: {line.time}s</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

            </motion.div>
          ) : (
            <div className="h-[415px] border border-white/5 bg-[#0B1120]/20 rounded-2xl backdrop-blur-md flex flex-col items-center justify-center text-center p-6 text-gray-500 font-mono text-xs">
              <HelpCircle className="w-8 h-8 text-gray-600 mb-2 animate-bounce" />
              <span>Awaiting data stream packet ingestion... <br /> Click an ingestion source on the left to initialize tracking matrices.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
