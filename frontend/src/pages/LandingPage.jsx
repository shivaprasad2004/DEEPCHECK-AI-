import React from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { Shield, ArrowRight, Activity, Zap, Lock, Globe, Eye, Scan, Cpu, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const ThreeDCard = ({ img, title, subtitle }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="relative aspect-[3/4] h-full w-full rounded-3xl bg-white/5 border border-white/10 overflow-hidden group cursor-pointer"
    >
      <div
        style={{
          transform: "translateZ(75px)",
          transformStyle: "preserve-3d",
        }}
        className="absolute inset-4 grid place-content-center rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      >
        <Eye style={{ transform: "translateZ(50px)" }} className="mx-auto text-4xl mb-4 text-white" />
        <p style={{ transform: "translateZ(50px)" }} className="text-center text-xl font-bold px-4 leading-tight">{title}</p>
      </div>
      <img 
        src={img} 
        alt={title}
        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700 grayscale group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90" />
      <div className="absolute bottom-6 left-6 right-6 z-10">
        <p className="text-xs font-bold uppercase tracking-widest text-white/40 mb-1">{subtitle}</p>
        <p className="text-sm font-bold">{title}</p>
      </div>
    </motion.div>
  );
};

const LandingPage = () => {
  // Use global viewport scroll to avoid container position warnings
  const { scrollYProgress } = useScroll();

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  const detectionVisuals = [
    {
      url: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=1000&auto=format&fit=crop",
      title: "Facial Artifact Detection",
      subtitle: "Video Analysis"
    },
    {
      url: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop",
      title: "Spectral Audio Mapping",
      subtitle: "Voice Forensics"
    },
    {
      url: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?q=80&w=1000&auto=format&fit=crop",
      title: "Biometric Liveness Test",
      subtitle: "Identity Verification"
    },
    {
      url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop",
      title: "Neural Engine Scans",
      subtitle: "System Integrity"
    }
  ];

  const industryVisuals = [
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop", // Matrix/Code
    "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop", // Dashboard/Analysis
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop", // Digital Globe/Connectivity
    "https://images.unsplash.com/photo-1633167606207-d840b5070fc2?q=80&w=1000&auto=format&fit=crop"  // Face scan tech
  ];

  return (
    <div className="bg-black text-white relative">
      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-32 md:pt-48">
        <motion.div 
          style={{ y: backgroundY }}
          className="absolute inset-0 z-0"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-50" />
          <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 max-w-5xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-12 mt-4"> 
            <Shield className="w-4 h-4 text-white/60" />
            <span className="text-xs font-bold uppercase tracking-widest text-white/60">The Gold Standard in Deepfake Detection</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-8 leading-[0.85]">
            Expose the <br /> <span className="text-white/40">Synthetic.</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
            Advanced spectral analysis and neural forensic tools to identify deepfake audio and video in real-time.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-24">
            <Link to="/dashboard" className="w-full sm:w-auto bg-white text-black px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/90 transition-all flex items-center justify-center gap-2 group shadow-[0_0_30px_rgba(255,255,255,0.2)]">
              Launch Console <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link to="/technology" className="w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-lg border border-white/10 hover:bg-white/5 transition-all text-center">
              Our Methodology
            </Link>
          </div>
        </motion.div>

        {/* 3D Dynamic Image Grid */}
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 px-6 pb-32">
          {detectionVisuals.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="h-[450px]"
            >
              <ThreeDCard img={img.url} title={img.title} subtitle={img.subtitle} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Industry Ready Section */}
      <section className="py-40 bg-white/[0.02] border-y border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
              Enterprise-Grade <br /><span className="text-white/40">Forensic Tools.</span>
            </h2>
            <div className="grid sm:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <Cpu className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xl">Wav2Vec 2.0 Integration</h4>
                <p className="text-white/40 text-sm leading-relaxed">Our audio core leverages state-of-the-art self-supervised learning for deepfake voice detection.</p>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-xl">Spectral Anomaly</h4>
                <p className="text-white/40 text-sm leading-relaxed">Detecting microscopic inconsistencies in MFCC and spectral rolloff patterns.</p>
              </div>
            </div>
            <Link to="/research" className="inline-block border-b-2 border-white/20 pb-2 font-bold hover:border-white transition-all">
              Explore Research Papers
            </Link>
          </div>
          
          {/* Industry Visuals */}
          <div className="grid grid-cols-2 gap-4 h-[600px]">
            <div className="space-y-4 mt-12">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={industryVisuals[0]} 
                className="w-full h-[280px] object-cover rounded-3xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity" 
              />
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={industryVisuals[1]} 
                className="w-full h-[180px] object-cover rounded-3xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity" 
              />
            </div>
            <div className="space-y-4">
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={industryVisuals[2]} 
                className="w-full h-[220px] object-cover rounded-3xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity" 
              />
              <motion.img 
                whileHover={{ scale: 1.05 }}
                src={industryVisuals[3]} 
                className="w-full h-[320px] object-cover rounded-3xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter max-w-2xl">
              Unmasking <br /><span className="text-white/40">AI Deception.</span>
            </h2>
            <Link to="/docs" className="flex items-center gap-4 text-white/60 hover:text-white transition-colors group">
              <span className="font-bold">Developer API Docs</span>
              <Scan className="w-6 h-6 group-hover:rotate-90 transition-transform duration-500" />
            </Link>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Technology", desc: "HuBERT & ECAPA-TDNN core architecture", path: "/technology", icon: <Zap className="w-5 h-5" /> },
              { title: "Research", desc: "ASVspoof 2019 & WaveFake benchmarks", path: "/research", icon: <Activity className="w-5 h-5" /> },
              { title: "Enterprise", desc: "Custom detection for large datasets", path: "/pricing", icon: <Lock className="w-5 h-5" /> },
              { title: "Documentation", desc: "Integrate our FastAPI inference engine", path: "/docs", icon: <Globe className="w-5 h-5" /> }
            ].map((cat, i) => (
              <Link key={i} to={cat.path} className="p-8 rounded-3xl border border-white/10 bg-white/5 hover:border-white/30 transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-white/10 transition-all" />
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-6 group-hover:bg-white group-hover:text-black transition-all relative z-10">
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold mb-2 relative z-10">{cat.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed relative z-10">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Clockwise Navigation: Final CTA */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-500/5 blur-[120px] rounded-full -z-10 translate-y-1/2" />
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-20 rounded-[4rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-10 leading-[0.85]">
              Ready to verify <br /><span className="text-white/40">the truth?</span>
            </h2>
            <p className="text-xl text-white/60 mb-12 max-w-xl mx-auto">
              Join thousands of investigators using DEEPCHECK AI to restore integrity to digital media.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
              <Link to="/signup" className="w-full sm:w-auto px-12 py-6 rounded-2xl bg-white text-black font-black hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                Get Started Now <ArrowRight className="w-6 h-6" />
              </Link>
              <Link to="/technology" className="w-full sm:w-auto px-12 py-6 rounded-2xl border border-white/10 hover:bg-white/5 font-bold transition-all">
                Learn the Science
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-20 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Shield className="w-6 h-6 text-white" />
              <span className="text-xl font-bold tracking-tighter">DEEPCHECK AI</span>
            </Link>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Leading the fight against digital misinformation. Our mission is to restore trust in digital media through science.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">Product</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Analysis Console</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing Plans</Link></li>
              <li><Link to="/docs" className="hover:text-white transition-colors">API Reference</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-white/40 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/research" className="hover:text-white transition-colors">Research</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 text-white/20 text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2026 DeepCheck AI. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
