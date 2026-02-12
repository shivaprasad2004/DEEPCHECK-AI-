import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Network, Layers, BarChart, Database, Search } from 'lucide-react';

const Technology = () => {
  const models = [
    {
      title: "Wav2Vec 2.0",
      icon: <Layers className="w-8 h-8" />,
      desc: "Self-supervised learning of speech representations for robust fake detection across multiple languages."
    },
    {
      title: "HuBERT",
      icon: <Network className="w-8 h-8" />,
      desc: "Hidden-unit BERT for understanding complex acoustic patterns in high-fidelity synthetic speech."
    },
    {
      title: "ECAPA-TDNN",
      icon: <Cpu className="w-8 h-8" />,
      desc: "Enhanced 1D Res2Net architecture for precise speaker verification and deepfake artifact identification."
    }
  ];

  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mb-24"
        >
          <h1 className="text-6xl font-bold tracking-tighter mb-8 leading-[0.9]">The Science Behind <br /><span className="text-white/40">The Detection.</span></h1>
          <p className="text-xl text-white/60">We combine transformer-based speech models with advanced spectral analysis to create a multi-layered defense system against AI-generated media.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-12 mb-32">
          {models.map((m, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/[0.08] transition-all"
            >
              <div className="mb-6 text-white/60">{m.icon}</div>
              <h3 className="text-2xl font-bold mb-4">{m.title}</h3>
              <p className="text-white/40 leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Feature Grid */}
        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-lg bg-white/10"><BarChart className="w-5 h-5" /></div>
                <h4 className="text-xl font-bold">Spectral Analysis</h4>
              </div>
              <p className="text-white/40 leading-relaxed">Using Librosa and Torchaudio, we analyze MFCCs, spectral centroids, and flux to identify microscopic inconsistencies in synthetic waveforms that are invisible to the human ear.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-lg bg-white/10"><Search className="w-5 h-5" /></div>
                <h4 className="text-xl font-bold">Grad-CAM Visualization</h4>
              </div>
              <p className="text-white/40 leading-relaxed">Our system highlights exactly where the model found signs of manipulation using heatmap visualizations, providing transparent evidence for forensic investigators.</p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-2 rounded-lg bg-white/10"><Database className="w-5 h-5" /></div>
                <h4 className="text-xl font-bold">Training Datasets</h4>
              </div>
              <p className="text-white/40 leading-relaxed">Trained on ASVspoof 2019, WaveFake, and our proprietary datasets to ensure protection against the latest generative AI threats.</p>
            </motion.div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
              className="absolute inset-0 w-full h-full object-cover opacity-60"
              alt="Spectral Analysis"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8">
              <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-2">Neural Scan 07</p>
              <p className="text-lg font-bold">Acoustic Artifact Map</p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Technology;
