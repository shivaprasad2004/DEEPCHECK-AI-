import React from 'react';
import { motion } from 'framer-motion';
import { Timer, Zap, AlertTriangle, BarChart3 } from 'lucide-react';
import DocsLayout from './DocsLayout';

const RateLimits = () => {
  return (
    <DocsLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <section>
          <h1 className="text-5xl font-bold mb-6">Rate Limits</h1>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            DeepCheck imposes rate limits to ensure stability and fair usage of our detection infrastructure.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <Zap className="w-8 h-8 text-yellow-500 mx-auto mb-4" />
              <div className="text-3xl font-bold mb-1">100</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">Requests / Min</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <Timer className="w-8 h-8 text-blue-500 mx-auto mb-4" />
              <div className="text-3xl font-bold mb-1">5,000</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">Requests / Day</div>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-center">
              <BarChart3 className="w-8 h-8 text-purple-500 mx-auto mb-4" />
              <div className="text-3xl font-bold mb-1">10GB</div>
              <div className="text-xs uppercase tracking-widest text-zinc-500">Data / Month</div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Handling Rate Limits</h2>
          <p className="text-zinc-400 leading-relaxed">
            When you exceed a rate limit, the API will return a <code>429 Too Many Requests</code> response. 
            The response will include a <code>Retry-After</code> header indicating how many seconds to wait 
            before making another request.
          </p>
          
          <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20 flex gap-4">
             <AlertTriangle className="w-6 h-6 text-red-500 shrink-0" />
             <div>
                <h4 className="font-bold text-red-500 mb-1">Best Practice</h4>
                <p className="text-sm text-zinc-400">Implement exponential backoff in your integration to handle rate limit responses gracefully.</p>
             </div>
          </div>
        </section>

        <section>
          <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
              alt="Data Traffic Analysis" 
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
            <div className="absolute bottom-6 left-8 right-8 flex justify-between items-end">
               <div>
                  <h4 className="text-xl font-bold">Traffic Monitoring</h4>
                  <p className="text-zinc-500 text-sm">Monitor your usage in real-time on the dashboard.</p>
               </div>
               <button className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200 transition-colors">
                  View Dashboard
               </button>
            </div>
          </div>
        </section>
      </motion.div>
    </DocsLayout>
  );
};

export default RateLimits;
