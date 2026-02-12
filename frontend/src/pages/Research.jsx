import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Globe, Award } from 'lucide-react';

const Research = () => {
  const papers = [
    {
      title: "Cross-Modal Contrastive Learning for Audio-Visual Deepfake Detection",
      date: "Jan 2026",
      authors: "DeepCheck Research Lab",
      image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "An Analysis of Artifacts in Wav2Vec 2.0 Latent Spaces",
      date: "Nov 2025",
      authors: "Dr. Elena Vance et al.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop"
    },
    {
      title: "Real-time Detection of Generative Adversarial Voice Clones",
      date: "Sept 2025",
      authors: "AI Safety Initiative",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?q=80&w=1000&auto=format&fit=crop"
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
          <h1 className="text-6xl font-bold tracking-tighter mb-8 leading-[0.9]">Scientific <br /><span className="text-white/40">Foundations.</span></h1>
          <p className="text-xl text-white/60">Our models are built on years of peer-reviewed research and rigorous benchmarks in digital forensics and speech synthesis.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {papers.map((p, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="group rounded-3xl overflow-hidden border border-white/10 bg-white/5"
            >
              <div className="aspect-video relative overflow-hidden">
                <img src={p.image} alt={p.title} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-2 text-white/40 text-xs mb-4">
                  <FileText className="w-3 h-3" />
                  <span>{p.date}</span>
                  <span>•</span>
                  <span>{p.authors}</span>
                </div>
                <h3 className="text-xl font-bold mb-6 leading-tight group-hover:text-white transition-colors">{p.title}</h3>
                <button className="text-sm font-bold flex items-center gap-2 hover:gap-3 transition-all text-white/60 hover:text-white">
                  Read Paper <BookOpen className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square rounded-[3rem] bg-white/5 border border-white/10 overflow-hidden"
          >
            <img 
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" 
              alt="Neural Network Visualization" 
              className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000" 
            />
          </motion.div>
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-8"
            >
              <Award className="w-8 h-8 text-white/60" />
              <h2 className="text-4xl font-bold tracking-tight">Detection Benchmarks</h2>
            </motion.div>
            <p className="text-lg text-white/40 leading-relaxed mb-12">
              DeepCheck consistently outperforms industry standards in both intra-dataset and cross-dataset evaluations. 
              Our methodology ensures that we detect even previously unseen deepfake generations.
            </p>
            <div className="space-y-8">
              {[
                { label: "ASVspoof 2019", score: "99.2%" },
                { label: "WaveFake", score: "98.7%" },
                { label: "DFDC Challenge", score: "97.5%" }
              ].map((b, i) => (
                <div key={i}>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span>{b.label}</span>
                    <span>{b.score}</span>
                  </div>
                  <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: b.score }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Research;
