import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-24"
        >
          <h1 className="text-6xl font-bold tracking-tighter mb-8 leading-[0.9]">Fighting for <br /><span className="text-white/40">Digital Integrity.</span></h1>
          <p className="text-xl text-white/60">Founded in 2024, DeepCheck AI is dedicated to building the tools needed to navigate an era of synthetic media.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-24 mb-32">
          <div>
            <h3 className="text-2xl font-bold mb-6">Our Mission</h3>
            <p className="text-white/40 text-lg leading-relaxed mb-8">
              In a world where seeing is no longer believing, our mission is to provide an objective, 
              AI-driven layer of verification for all digital media. We believe that access to the truth 
              is a fundamental right in the digital age.
            </p>
            <p className="text-white/40 text-lg leading-relaxed">
              We work with journalists, security firms, and individual creators to ensure that the 
              content they consume and share is authentic.
            </p>
          </div>
          <div className="p-12 rounded-3xl bg-white/5 border border-white/10">
            <h3 className="text-2xl font-bold mb-8 text-center">Global Impact</h3>
            <div className="grid grid-cols-2 gap-12 text-center">
              <div>
                <p className="text-4xl font-bold mb-2">50M+</p>
                <p className="text-white/40 text-sm">Media Scans</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">99.4%</p>
                <p className="text-white/40 text-sm">Accuracy</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">200+</p>
                <p className="text-white/40 text-sm">Enterprise Partners</p>
              </div>
              <div>
                <p className="text-4xl font-bold mb-2">12</p>
                <p className="text-white/40 text-sm">Patented Models</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
