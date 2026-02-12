import React from 'react';
import { motion } from 'framer-motion';

const TermsOfService = () => {
  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-3xl mx-auto pb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-12"
        >
          Terms of Service
        </motion.h1>

        <div className="space-y-12 text-zinc-400 leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using our deepfake detection services, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. Description of Service</h2>
            <p>
              Our platform provides advanced AI-driven analysis for identifying deepfake audio and video content. This service is intended for research, verification, and forensic purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. User Conduct</h2>
            <p>
              Users agree not to use the service for any illegal or unauthorized purpose. You must not upload content that violates any third-party rights, including privacy and intellectual property rights.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Intellectual Property</h2>
            <p>
              All technology, algorithms, and interface designs are the property of our platform. Users retain ownership of the content they upload for analysis.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Disclaimer of Warranties</h2>
            <p>
              While we strive for high accuracy, our analysis is provided "as is". We do not guarantee 100% accuracy in deepfake detection, as AI technologies are constantly evolving.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Limitation of Liability</h2>
            <p>
              We shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our services.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
