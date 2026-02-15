import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="space-y-8"
      >
        <div className="relative">
          <motion.div
            animate={{ 
              rotate: [0, 10, -10, 10, 0],
              scale: [1, 1.1, 1, 1.1, 1]
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-9xl font-black text-white/5 absolute inset-0 flex items-center justify-center select-none"
          >
            404
          </motion.div>
          <div className="p-8 rounded-full bg-red-500/10 border border-red-500/20 relative z-10">
            <AlertTriangle className="w-20 h-20 text-red-500" />
          </div>
        </div>

        <div className="space-y-4 relative z-10">
          <h1 className="text-4xl font-black tracking-tighter">Evidence Not Found</h1>
          <p className="text-white/60 max-w-md mx-auto text-lg">
            The forensic record you are looking for does not exist or has been classified.
          </p>
        </div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          className="px-8 py-4 bg-white text-black rounded-2xl font-black flex items-center gap-3 mx-auto transition-all hover:bg-white/90 shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        >
          <Home className="w-5 h-5" />
          Return to HQ
        </motion.button>
      </motion.div>
    </div>
  );
};

export default NotFound;
