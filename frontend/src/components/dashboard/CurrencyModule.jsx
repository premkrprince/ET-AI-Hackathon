import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, Upload, Camera, Download, AlertTriangle, ShieldCheck, Focus, Layers, FileText, Terminal } from 'lucide-react';
import { sampleCurrencyAnalysis } from '../../utils/currencyData';

export default function CurrencyModule() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);

  const startComputerVisionPipeline = () => {
    setIsScanning(true);
    setScanComplete(false);
    setTimeout(() => {
      setIsScanning(false);
      setScanComplete(true);
    }, 3000);
  };

  const handleDownloadReport = () => {
    alert("Compiling Forensic Payload Dossier // Generating PDF Report Hash...");
  };

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Top HUD State Panel */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-2">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <Focus className="w-4 h-4 text-[#14F195]" />
            YOLOv8 Vision Intelligence Array
          </h2>
          <p className="text-[11px] font-mono text-gray-500">Node Cluster: CV-MATRIX-MUMBAI // Focal Frame Array Enabled</p>
        </div>
        {scanComplete && (
          <button 
            onClick={handleDownloadReport}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#00F5FF]/10 hover:bg-[#00F5FF]/20 text-[#00F5FF] border border-[#00F5FF]/20 font-mono text-xs transition-all"
          >
            <Download className="w-3.5 h-3.5" /> DOWNLOAD FORENSIC DOSSIER
          </button>
        )}
      </div>

      {/* Main Analysis Architecture splits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side: YOLO Simulated Frame Grabber Viewport */}
        <div className="lg:col-span-7 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-5 flex flex-col">
          <h3 className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[#00F5FF]" /> Focal Plane Frame Buffer
          </h3>

          <div className="relative bg-black/60 aspect-video rounded-xl border border-white/5 overflow-hidden flex items-center justify-center group shadow-inner">
            
            {/* HUD Lens Accents */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-gray-600" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t-2 border-r-2 border-gray-600" />
            <div className="absolute bottom-4 left-4 w-4 h-4 border-b-2 border-l-2 border-gray-600" />
            <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-gray-600" />

            {scanComplete ? (
              <div className="absolute inset-0 p-6 flex items-center justify-center">
                {/* Mock Note Element Surface */}
                <div className="w-full h-3/4 bg-neutral-900 border border-neutral-800 rounded relative overflow-hidden flex items-center justify-center text-neutral-700 font-serif text-3xl select-none">
                  ?2000 SPECIMEN BANK NOTE
                  
                  {/* Map YOLO Bounding Box Intercept Layers */}
                  {sampleCurrencyAnalysis.boundingBoxes.map((box, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.2 }}
                      className={`absolute border-2 border-dashed ${box.color} bg-red-500/5 p-1 font-mono text-[8px] font-bold text-white flex flex-col justify-between`}
                      style={{ top: box.top, left: box.left, width: box.width, height: box.height }}
                    >
                      <span className="bg-black/80 px-1 rounded w-max">{box.label}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-4 text-center px-4">
                <div className="flex gap-3">
                  <button onClick={startComputerVisionPipeline} disabled={isScanning} className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono font-medium flex items-center gap-2 transition-all">
                    <Upload className="w-4 h-4 text-[#00F5FF]" /> Ingest File
                  </button>
                  <button onClick={startComputerVisionPipeline} disabled={isScanning} className="px-5 py-3 rounded-xl bg-[#14F195]/10 hover:bg-[#14F195]/20 border border-[#14F195]/20 text-xs font-mono font-medium text-[#14F195] flex items-center gap-2 transition-all">
                    <Camera className="w-4 h-4" /> Mount Live Cam
                  </button>
                </div>
              </div>
            )}

            {/* Neural Laser Scan Vector Line Overlay */}
            {isScanning && (
              <motion.div 
                initial={{ top: "0%" }}
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#14F195] to-transparent shadow-[0_0_12px_#14F195] z-20 pointer-events-none"
              />
            )}
          </div>
        </div>

        {/* Right Side: Verdict Profiler & Anomaly Audit Matrix */}
        <div className="lg:col-span-5 space-y-6">
          {scanComplete ? (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              
              {/* Verdict Decision Banner */}
              <div className="p-5 bg-[#0B1120]/40 backdrop-blur-xl border border-red-500/20 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-gray-500 block uppercase tracking-widest">Calculated Structural Verdict</span>
                  <span className="text-xl font-bold tracking-tight font-['Space_Grotesk'] text-red-400">SIGNATURE MATCH FALSIFIED</span>
                </div>
                <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl">
                  <AlertTriangle className="w-6 h-6 animate-pulse" />
                </div>
              </div>

              {/* Confidence Matrix readouts */}
              <div className="p-5 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl space-y-4">
                <h4 className="text-xs font-mono text-gray-400 uppercase tracking-wider flex items-center gap-2"><FileText className="w-3.5 h-3.5 text-[#00F5FF]" /> Deep Layer Telemetry</h4>
                
                <div>
                  <div className="flex justify-between font-mono text-xs mb-1">
                    <span className="text-gray-400">Micro-geometric Confidence</span>
                    <span className="text-red-400 font-bold">{sampleCurrencyAnalysis.confidenceScore}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-black/40 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500 shadow-[0_0_8px_#ef4444]" style={{ width: `${sampleCurrencyAnalysis.confidenceScore}%` }} />
                  </div>
                </div>

                {/* Real-time OCR Track log */}
                <div className="p-3 bg-black/40 border border-white/5 rounded-xl font-mono text-[11px] space-y-1">
                  <span className="text-gray-500 uppercase text-[9px] tracking-wider block">EXTRACTED SERIAL STRING BLOCK</span>
                  <div className="text-[#00F5FF] font-bold text-xs">{sampleCurrencyAnalysis.serialNumber}</div>
                  <div className="text-gray-400 text-[10px] leading-relaxed mt-1">{sampleCurrencyAnalysis.ocrDetails.extractedText}</div>
                </div>
              </div>

              {/* Anomaly Track Iterations */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest pl-1 block">Structural Deviation Vectors</span>
                {sampleCurrencyAnalysis.anomalies.map((anomaly) => (
                  <div key={anomaly.id} className="p-3 bg-black/20 border border-white/5 rounded-xl flex items-center justify-between font-mono text-xs">
                    <div>
                      <span className="text-white font-bold block">{anomaly.element}</span>
                      <span className="text-[10px] text-gray-400">{anomaly.issue}</span>
                    </div>
                    <span className="text-[9px] px-1.5 py-0.5 border border-red-500/30 text-red-400 bg-red-500/5 rounded uppercase">{anomaly.severity}</span>
                  </div>
                ))}
              </div>

            </motion.div>
          ) : (
            <div className="h-[390px] border border-white/5 bg-[#0B1120]/20 rounded-2xl backdrop-blur-md flex flex-col items-center justify-center text-center p-6 text-gray-500 font-mono text-xs">
              <Terminal className="w-8 h-8 text-gray-600 mb-2" />
              <span>Awaiting model execution parameters... <br /> Mount video input array or drop files to activate inference pipelines.</span>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
