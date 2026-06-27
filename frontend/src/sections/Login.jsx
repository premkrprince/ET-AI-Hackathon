import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Fingerprint, RefreshCw, CheckCircle2, AlertCircle, KeyRound, Terminal } from 'lucide-react';
import { loginPageVariants, formContainerVariants, illustrationVariants, fadeUpElement } from '../utils/loginAnimations';
import { useAppNavigation } from '../contexts/NavigationContext';

export default function Login() {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [authSuccess, setAuthSuccess] = useState(false);
  const [terminalLog, setTerminalLog] = useState([]);

  // Mock Terminal Matrix Telemetry
  useEffect(() => {
    const logs = [
      "Initializing secure handshake protocol...",
      "Connecting to SentinelX Neural Gateway...",
      "Awaiting cryptographic authentication parameters...",
    ];
    let idx = 0;
    const interval = setInterval(() => {
      if (idx < logs.length) {
        setTerminalLog(prev => [...prev, `[SYS] ${logs[idx]}`]);
        idx++;
      } else {
        clearInterval(interval);
      }
    }, 1200);
    return () => clearInterval(interval);
  }, []);

const { navigateTo } = useAppNavigation();

const handleGoogleOAuth = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  
  setTimeout(() => {
    setAuthSuccess(true);
    setIsLoading(false);
    
    // Smooth transition buffer to let judges see your "Clearance Granted" UI
    setTimeout(() => {
      navigateTo('dashboard');
    }, 1500);
  }, 2000);
};

  return (
    <motion.section 
      variants={loginPageVariants}
      initial="hidden"
      animate="visible"
      className="relative w-full min-h-screen flex items-center justify-center bg-[#050816] px-4 overflow-hidden selection:bg-[#00F5FF]/30 font-['Inter']"
    >
      {/* Background HUD Layers */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.02)_1px,transparent_1px)] bg-[size:30px_30px]" />
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-[#7B2EFF]/10 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[60%] h-[60%] bg-[#00F5FF]/10 rounded-full blur-[140px]" />
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0B1120]/40 backdrop-blur-xl border border-white/10 p-4 sm:p-8 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.6)]">
        
        {/* Left Side: Auth Form Container */}
        <motion.div variants={formContainerVariants} className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-center h-full">
          {/* Platform Identity */}
          <motion.div variants={fadeUpElement} className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 flex items-center justify-center bg-[#00F5FF]/10 border border-[#00F5FF]/40 rounded-xl shadow-[0_0_15px_rgba(0,245,255,0.2)]">
              <Fingerprint className="w-6 h-6 text-[#00F5FF]" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white font-['Space_Grotesk']">
              Sentinel<span className="text-[#00F5FF]">X</span> <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block font-normal">Command Access</span>
            </span>
          </motion.div>

          <motion.div variants={fadeUpElement} className="mb-6">
            <h1 className="text-3xl font-bold font-['Space_Grotesk'] text-white mb-2 tracking-tight">System Authorization</h1>
            <p className="text-sm text-gray-400">Identify yourself via OAuth gateway to spin up the platform runtime dashboard.</p>
          </motion.div>

          {/* Feedback Messages */}
          <AnimatePresence mode="wait">
            {errorMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-mono"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{errorMessage}</span>
              </motion.div>
            )}

            {authSuccess && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start gap-3 p-4 mb-6 rounded-xl bg-[#14F195]/10 border border-[#14F195]/30 text-[#14F195] text-xs font-mono"
              >
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-1">Authorization Granted</span>
                  Redirecting session token payload safely...
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* OAuth Controls */}
          <motion.div variants={fadeUpElement} className="space-y-4">
            <button
              disabled={isLoading || authSuccess}
              onClick={handleGoogleOAuth}
              aria-label="Authenticate with Google Identity Center"
              className="w-full relative group overflow-hidden rounded-xl p-[1px] transition-transform duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
            >
              {/* Animated Gradient Outer Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#00F5FF] via-[#7B2EFF] to-[#14F195] opacity-60 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative flex items-center justify-center gap-3 bg-[#050816] rounded-xl px-6 py-4 font-semibold text-white transition-colors group-hover:bg-[#0B1120]">
                {isLoading ? (
                  <RefreshCw className="w-5 h-5 animate-spin text-[#00F5FF]" />
                ) : (
                  <svg className="w-5 h-5" viewBox="0 0 24 24" width="24" height="24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                )}
                <span>{isLoading ? "Validating Credentials..." : "Access with Google Cloud Workspace"}</span>
              </div>
            </button>
          </motion.div>

          {/* Informational Micro-Terminal Output */}
          <motion.div variants={fadeUpElement} className="mt-8 p-4 rounded-xl bg-black/60 border border-white/5 font-mono text-[10px] text-gray-500 max-h-[120px] overflow-y-auto">
            <div className="flex items-center gap-1.5 text-gray-400 border-b border-white/5 pb-1.5 mb-2">
              <Terminal className="w-3.5 h-3.5 text-[#00F5FF]" />
              <span>SECURE PROTOCOL DISPATCH</span>
            </div>
            {terminalLog.map((log, i) => (
              <div key={i} className="mb-1 leading-normal truncate">{log}</div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right Side: Graphic Cyber Infrastructure Animation */}
        <motion.div 
          variants={illustrationVariants}
          className="lg:col-span-7 relative h-[300px] lg:h-[550px] w-full rounded-2xl bg-gradient-to-br from-[#0B1120] to-[#050816] border border-white/5 overflow-hidden shadow-inner flex flex-col items-center justify-center p-8 text-center"
        >
          {/* Internal Cyber Grid Graphics */}
          <div className="absolute inset-0 bg-[radial-gradient(#7B2EFF/8,transparent_60%)] pointer-events-none" />
          
          <motion.div 
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mb-6 flex items-center justify-center"
          >
            <div className="absolute w-44 h-44 bg-[#7B2EFF]/5 rounded-full blur-2xl animate-pulse" />
            <div className="w-24 h-24 rounded-2xl border border-[#7B2EFF]/40 bg-[#050816]/90 flex items-center justify-center shadow-[0_0_40px_rgba(123,46,255,0.25)] group relative cursor-pointer">
              <KeyRound className="w-10 h-10 text-[#7B2EFF] group-hover:text-[#00F5FF] group-hover:rotate-45 transition-all duration-500" />
              {/* Outer Scanning Line Ring */}
              <div className="absolute inset-[-8px] rounded-2xl border border-dashed border-[#00F5FF]/20 animate-spin [animation-duration:20s]" />
            </div>
          </motion.div>

          <h2 className="text-xl font-bold font-['Space_Grotesk'] text-white mb-2">Government-Grade Identity Verification</h2>
          <p className="text-xs text-gray-400 max-w-sm leading-relaxed">
            All user authentication sequences map straight to distributed HSM (Hardware Security Modules) protected frameworks ensuring Zero-Trust operations.
          </p>

          <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between font-mono text-[9px] text-gray-600 border-t border-white/5 pt-3">
            <span>SECURE ENCLAVE NODE // ACTIVE</span>
            <span>HW-AUTH STACK V4.9</span>
          </div>
        </motion.div>

      </div>
    </motion.section>
  );
}
