import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Shield, Cpu, Code, BookOpen } from 'lucide-react';
import DocsLayout from './DocsLayout';

const Introduction = () => {
  return (
    <DocsLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <section>
          <h1 className="text-5xl font-bold mb-6">Introduction</h1>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            Welcome to the DeepCheck API. Our platform provides high-performance, AI-driven deepfake detection for audio and video content.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Shield className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="text-lg font-bold mb-2">Secure Analysis</h3>
              <p className="text-zinc-400 text-sm">Enterprise-grade security for all your media verification needs.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Cpu className="w-8 h-8 text-purple-500 mb-4" />
              <h3 className="text-lg font-bold mb-2">ML Core</h3>
              <p className="text-zinc-400 text-sm">Powered by state-of-the-art models like Wav2Vec 2.0 and HuBERT.</p>
            </div>
          </div>

          <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 mb-12">
            <img 
              src="https://images.unsplash.com/photo-1639322537228-f710d846310a?q=80&w=1000&auto=format&fit=crop" 
              alt="Deepfake Detection Visualization" 
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-medium uppercase tracking-wider">System Operational</span>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">What is DeepCheck?</h2>
          <p className="text-zinc-400 leading-relaxed">
            DeepCheck is a comprehensive forensic suite designed to combat the rising threat of synthetic media. 
            By leveraging spectral analysis and deep neural networks, we identify subtle anomalies in audio 
            and video that are invisible to the human eye and ear.
          </p>
          <div className="bg-zinc-900/50 rounded-2xl p-6 border border-white/5">
             <div className="flex items-start gap-4">
                <BookOpen className="w-6 h-6 text-zinc-500 shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold mb-1">Getting Started</h4>
                  <p className="text-sm text-zinc-500">Ready to integrate? Jump straight to our Authentication guide or explore the Endpoints.</p>
                </div>
             </div>
          </div>
        </section>

        <section className="space-y-8 pt-8 border-t border-white/5">
          <h2 className="text-3xl font-bold">Training & Architecture</h2>
          
          <div className="space-y-6">
            <div className="p-8 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-blue-500" />
                </div>
                Model Architecture
              </h3>
              <p className="text-zinc-400 mb-6">
                Our core detection pipeline uses an ensemble of Self-Supervised Learning (SSL) models. SSL allows us to capture complex acoustic patterns without needing millions of labeled deepfake examples.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-4">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                  <div>
                    <span className="font-bold text-white">Wav2Vec 2.0:</span>
                    <span className="text-zinc-400 ml-2">Learns latent representations of raw audio. Excellent at spotting artifacts in the temporal domain.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                  <div>
                    <span className="font-bold text-white">HuBERT:</span>
                    <span className="text-zinc-400 ml-2">Uses a masked prediction task to learn acoustic units, providing superior performance on semantic inconsistencies.</span>
                  </div>
                </li>
                <li className="flex gap-4">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                  <div>
                    <span className="font-bold text-white">ECAPA-TDNN:</span>
                    <span className="text-zinc-400 ml-2">A high-performance speaker embedding model used here for forensic voice verification and identity matching.</span>
                  </div>
                </li>
              </ul>
            </div>

            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-green-500" />
                Training Procedure
              </h3>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-sm font-bold text-white/40 uppercase mb-3">Dataset</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Trained on ASVspoof 2019/2021, WaveFake, and our proprietary DeepCheck-Internal dataset containing over 500,000 authentic and synthetic samples generated using SOTA TTS and VC engines (ElevenLabs, Coqui, etc.).
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white/40 uppercase mb-3">Optimization</h4>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Models are fine-tuned using Focal Loss to handle class imbalance, with AdamW optimizer and a cosine learning rate scheduler. Data augmentation includes RIR convolution and additive noise.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </motion.div>
    </DocsLayout>
  );
};

export default Introduction;
