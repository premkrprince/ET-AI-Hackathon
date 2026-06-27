import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

export default function ToastContainer({ toasts }) {
  return (
    <div className="fixed bottom-6 right-6 z-[200] space-y-3 w-full max-w-sm pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isError = toast.type === 'error';
          const isSuccess = toast.type === 'success';
          
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              className="pointer-events-auto w-full p-4 bg-[#0B1120]/90 backdrop-blur-md border border-white/10 rounded-xl shadow-[0_0_25px_rgba(0,0,0,0.5)] flex items-start gap-3"
            >
              <div className={`mt-0.5 ${isError ? 'text-red-400' : isSuccess ? 'text-[#14F195]' : 'text-[#00F5FF]'}`}>
                {isError ? <AlertCircle className="w-5 h-5" /> : isSuccess ? <CheckCircle2 className="w-5 h-5" /> : <Info className="w-5 h-5" />}
              </div>
              <p className="text-xs font-mono text-gray-300 flex-1 leading-normal">{toast.message}</p>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
