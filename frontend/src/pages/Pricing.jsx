import React from 'react';
import { motion } from 'framer-motion';
import { Check, Zap, Building, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const plans = [
    {
      name: "Starter",
      price: "₹0",
      desc: "For individuals and researchers",
      icon: <Zap className="w-6 h-6" />,
      features: ["50 analysis / month", "Standard models", "Web dashboard access", "Community support"]
    },
    {
      name: "Pro",
      price: "₹4,000",
      desc: "For content creators and small teams",
      icon: <Crown className="w-6 h-6" />,
      features: ["Unlimited analysis", "Priority model access", "API access (1,000 req/mo)", "Email support"],
      popular: true
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For large organizations and security firms",
      icon: <Building className="w-6 h-6" />,
      features: ["On-premise deployment", "Custom model training", "Unlimited API access", "24/7 dedicated support"]
    }
  ];

  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto text-center mb-24">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-[0.9]"
        >
          Simple <span className="text-white/40">Pricing.</span>
        </motion.h1>
        <p className="text-xl text-white/60 max-w-2xl mx-auto">Choose the plan that fits your detection needs. All plans include our core spectral analysis engine.</p>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 mb-32">
        {plans.map((p, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`p-10 rounded-[3rem] border ${p.popular ? 'border-white bg-white/10' : 'border-white/10 bg-white/5'} relative flex flex-col`}
          >
            {p.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                Most Popular
              </div>
            )}
            <div className="mb-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mb-6">{p.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
              <p className="text-white/40 text-sm mb-6">{p.desc}</p>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold">{p.price}</span>
                {p.price !== "Custom" && <span className="text-white/40 text-sm">/mo</span>}
              </div>
            </div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {p.features.map((f, j) => (
                <li key={j} className="flex items-center gap-3 text-sm text-white/60">
                  <Check className="w-4 h-4 text-green-500" />
                  {f}
                </li>
              ))}
            </ul>

            <Link 
              to={p.name === "Enterprise" ? "/contact" : "/dashboard"}
              className={`w-full py-4 rounded-2xl font-bold text-center transition-all ${p.popular ? 'bg-white text-black hover:bg-white/90' : 'bg-white/10 text-white hover:bg-white/20'}`}
            >
              Get Started
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto rounded-[3rem] border border-white/10 bg-white/5 overflow-hidden flex flex-col md:flex-row items-center mb-32">
        <div className="flex-1 p-16">
          <h2 className="text-3xl font-bold mb-6">Need API access?</h2>
          <p className="text-white/40 mb-10 leading-relaxed">
            Integrate DeepCheck detection directly into your workflow. Our high-performance API handles 
            thousands of requests per second with minimal latency.
          </p>
          <Link to="/docs" className="text-white font-bold flex items-center gap-2 group">
            Read API Documentation <Check className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        <div className="w-full md:w-1/3 aspect-square bg-white/10 flex items-center justify-center">
          <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop" alt="Server" className="w-full h-full object-cover opacity-40 grayscale" />
        </div>
      </div>
    </div>
  );
};

export default Pricing;
