import { useAuth } from '../contexts/AuthContext';
import { motion } from 'framer-motion';
import { ShieldX, Loader2 } from 'lucide-react';
import Login from '../sections/Login';

export default function RouteGuard({ children }) {
  const { isAuthenticated, isInitializing } = useAuth();

  // Loading Triage State Screen
  if (isInitializing) {
    return (
      <div className="w-full h-screen bg-[#050816] flex flex-col items-center justify-center font-mono">
        <Loader2 className="w-8 h-8 text-[#00F5FF] animate-spin mb-4" />
        <span className="text-xs text-gray-500 tracking-widest uppercase">Verifying Security Handshake Payload...</span>
      </div>
    );
  }

  // Fallback to Login screen if route clearance fails
  if (!isAuthenticated) {
    return <Login />;
  }

  // Render dashboard layout children if authorized successfully
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {children}
    </motion.div>
  );
}
