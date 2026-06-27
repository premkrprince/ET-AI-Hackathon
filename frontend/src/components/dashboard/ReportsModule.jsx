import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Search, Filter, Download, Share2, Terminal, ChevronRight, AlertTriangle, ShieldCheck, Clock, X } from 'lucide-react';
import { forensicRegistry } from '../../utils/reportsData';

export default function ReportsModule() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRisk, setSelectedRisk] = useState('ALL');
  const [activeCase, setActiveCase] = useState(null);

  // Filter Logic over Cryptographic Case Array
  const filteredCases = forensicRegistry.filter(c => {
    const matchesSearch = c.caseId.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          c.targetType.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRisk = selectedRisk === 'ALL' || c.riskLevel === selectedRisk;
    return matchesSearch && matchesRisk;
  });

  const handleDownloadPDF = (caseId) => {
    alert(`Compiling Tamper-Proof Cryptographic Rapport // Generating SHA-256 Checksum for ${caseId}...`);
  };

  const handleShareHash = (caseId) => {
    alert(`Generating Secure Node Token Access Link for ${caseId} shared to inter-agency communication nodes.`);
  };

  return (
    <div className="space-y-6 w-full font-['Inter'] relative z-10 pb-12 text-white">
      
      {/* Top Banner Control HUD */}
      <div className="p-4 bg-[#0B1120]/40 backdrop-blur-md rounded-xl border border-white/5 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-base font-bold font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#00F5FF]" />
            National Case Registry & Forensic Vault
          </h2>
          <p className="text-[11px] font-mono text-gray-500">Secure Database Node // Chain-of-Custody Verified</p>
        </div>
        <span className="text-[10px] font-mono px-2 py-1 bg-[#7B2EFF]/10 border border-[#7B2EFF]/30 text-[#00F5FF] rounded uppercase">Audit Log Stream Stable</span>
      </div>

      {/* Advanced Filter and Search Dock */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 p-4 bg-black/20 border border-white/5 rounded-xl font-mono text-xs">
        <div className="sm:col-span-8 relative flex items-center">
          <Search className="absolute left-3 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Search by unique Case ID hash or classification profile..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-gray-300 placeholder-gray-600 focus:outline-none focus:border-[#00F5FF]/50"
          />
        </div>
        <div className="sm:col-span-4 relative flex items-center">
          <Filter className="absolute left-3 w-4 h-4 text-gray-500" />
          <select
            value={selectedRisk}
            onChange={(e) => setSelectedRisk(e.target.value)}
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-gray-400 focus:outline-none focus:border-[#00F5FF]/50 cursor-pointer appearance-none"
          >
            <option value="ALL" className="bg-[#0B1120] text-white">All Threat Profiles</option>
            <option value="CRITICAL" className="bg-[#0B1120] text-red-400">Critical Priority</option>
            <option value="HIGH" className="bg-[#0B1120] text-amber-400">High Severity</option>
            <option value="MEDIUM" className="bg-[#0B1120] text-blue-400">Medium Nominal</option>
          </select>
        </div>
      </div>

      {/* Split Grid: Registry Listing & Deep Inspection Matrix Panels */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side Table Stream Component */}
        <div className="lg:col-span-7 space-y-3">
          <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest pl-1 block">Indexed Records Pipeline ({filteredCases.length})</span>
          
          {filteredCases.map((record) => {
            const isCritical = record.riskLevel === 'CRITICAL';
            return (
              <div 
                key={record.caseId}
                onClick={() => setActiveCase(record)}
                className={`p-4 rounded-xl border bg-[#0B1120]/40 backdrop-blur-md transition-all cursor-pointer flex items-center justify-between gap-4 group ${
                  activeCase?.caseId === record.caseId ? 'border-[#00F5FF] bg-[#00F5FF]/5' : 'border-white/5 hover:border-white/10'
                }`}
              >
                <div className="space-y-1 truncate">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-white group-hover:text-[#00F5FF] transition-colors">{record.caseId}</span>
                    <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded border ${isCritical ? 'text-red-400 bg-red-500/10 border-red-500/20' : 'text-amber-400 bg-amber-500/10 border-amber-500/20'}`}>{record.riskLevel}</span>
                  </div>
                  <span className="text-[11px] font-sans font-medium text-gray-300 block truncate">{record.targetType}</span>
                  <span className="text-[9px] font-mono text-gray-500 block">{record.timestamp}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-500 group-hover:translate-x-0.5 transition-transform" />
              </div>
            );
          })}
        </div>

        {/* Right Side Inspection Dossier Center */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {activeCase ? (
              <motion.div 
                key={activeCase.caseId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="p-6 bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 rounded-2xl space-y-6"
              >
                <div className="flex justify-between items-start border-b border-white/5 pb-4">
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block uppercase">Selected Forensic Dossier</span>
                    <h3 className="text-sm font-mono font-bold text-[#00F5FF]">{activeCase.caseId}</h3>
                  </div>
                  <button onClick={() => setActiveCase(null)} className="p-1 text-gray-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
                </div>

                {/* Score Calculus Tracking Card */}
                <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-center justify-between font-mono">
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase">Inference Threat Score</span>
                    <span className="text-lg font-bold text-white font-['Space_Grotesk']">{activeCase.riskScore}/100</span>
                  </div>
                  <div className={`p-2.5 rounded-lg border ${activeCase.riskLevel === 'CRITICAL' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 'bg-amber-500/10 border-amber-500/30 text-amber-400'}`}>
                    {activeCase.riskLevel === 'CRITICAL' ? <AlertTriangle className="w-5 h-5 animate-pulse" /> : <ShieldCheck className="w-5 h-5" />}
                  </div>
                </div>

                {/* Technical Paragraph Block */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">Neural Summary Context</span>
                  <p className="text-xs text-gray-300 font-sans leading-relaxed">{activeCase.summary}</p>
                </div>

                {/* Infrastructure Source Metas */}
                <div className="grid grid-cols-2 gap-3 p-3 bg-black/20 border border-white/5 rounded-xl font-mono text-[10px]">
                  <div>
                    <span className="text-gray-500 block uppercase">INGESTION SOURCE</span>
                    <span className="text-gray-300 font-semibold">{activeCase.sourceNode}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block uppercase">CITIZEN PAYLOAD ID</span>
                    <span className="text-gray-300 font-semibold">{activeCase.citizenId}</span>
                  </div>
                </div>

                {/* Export Command Row Tools */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/5">
                  <button 
                    onClick={() => handleDownloadPDF(activeCase.caseId)}
                    className="py-2.5 rounded-xl bg-[#00F5FF]/10 hover:bg-[#00F5FF]/20 border border-[#00F5FF]/20 font-mono text-xs font-semibold text-[#00F5FF] flex items-center justify-center gap-2 transition-all"
                  >
                    <Download className="w-3.5 h-3.5" /> DOWNLOAD PDF
                  </button>
                  <button 
                    onClick={() => handleShareHash(activeCase.caseId)}
                    className="py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 font-mono text-xs font-semibold text-gray-300 flex items-center justify-center gap-2 transition-all"
                  >
                    <Share2 className="w-3.5 h-3.5" /> SHARE INTRALINK
                  </button>
                </div>

              </motion.div>
            ) : (
              <div className="h-[360px] border border-dashed border-white/5 bg-[#0B1120]/10 rounded-2xl backdrop-blur-md flex flex-col items-center justify-center text-center p-6 text-gray-500 font-mono text-xs">
                <Clock className="w-8 h-8 text-gray-600 mb-2" />
                <span>Awaiting focus pipeline selection... <br /> Choose any indexed record hash from the left matrix to review comprehensive forensic logs.</span>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Terminal Footer Status Bar */}
      <div className="p-4 bg-[#0B1120]/20 border border-white/5 rounded-2xl font-mono text-[10px] text-gray-500 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-gray-600" />
          <span>VAULT_INDEX // PERSISTENT_REPLICA_SECURE</span>
        </div>
        <span>LAST SYNC TICK: 2026-06-27 15:56:25</span>
      </div>

    </div>
  );
}
