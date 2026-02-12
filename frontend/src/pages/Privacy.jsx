import React from 'react';
import { motion } from 'framer-motion';

const Privacy = () => {
  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-12"
        >
          Privacy Policy
        </motion.h1>
        <div className="space-y-8 text-white/60 leading-relaxed">
          <section>
            <h2 className="text-xl font-bold text-white mb-4">1. Data Collection</h2>
            <p>We collect media files uploaded for analysis solely to provide deepfake detection services. These files are processed in real-time and are not stored permanently unless explicitly requested by the user for model refinement.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4">2. Usage of Information</h2>
            <p>The metadata associated with analysis is used to improve our detection algorithms and provide users with detailed forensic reports.</p>
          </section>
          <section>
            <h2 className="text-xl font-bold text-white mb-4">3. Data Security</h2>
            <p>We implement industry-standard encryption and security protocols to ensure your data is protected during transit and processing.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
