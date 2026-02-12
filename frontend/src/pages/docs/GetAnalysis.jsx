import React from 'react';
import { motion } from 'framer-motion';
import { Search, Copy, Database, Clock } from 'lucide-react';
import DocsLayout from '../docs/DocsLayout';

const GetAnalysis = () => {
  const responseSnippet = `{
  "id": "analysis_823hkjs",
  "status": "completed",
  "result": {
    "is_fake": true,
    "confidence": 0.984,
    "metadata": {
      "duration": 12.4,
      "format": "wav"
    }
  }
}`;

  return (
    <DocsLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <section>
          <div className="flex items-center gap-3 mb-4">
             <span className="px-3 py-1 bg-green-500 text-[10px] font-bold uppercase tracking-widest rounded-full">GET</span>
             <span className="text-zinc-500 font-mono text-sm">/v1/analysis/:id</span>
          </div>
          <h1 className="text-5xl font-bold mb-6">Retrieve Results</h1>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            Fetch the status and results of a previously submitted analysis job using its unique identifier.
          </p>

          <div className="rounded-2xl bg-zinc-900 border border-white/10 overflow-hidden mb-12">
            <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-zinc-500" />
                <span className="text-xs font-mono text-white/40">Response Example</span>
              </div>
              <button className="text-white/40 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
            </div>
            <pre className="p-6 overflow-x-auto">
              <code className="text-sm font-mono text-zinc-300">{responseSnippet}</code>
            </pre>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
            <Clock className="w-8 h-8 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold mb-4">Job Lifecycle</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Jobs typically move from <code>pending</code> to <code>processing</code> and finally to <code>completed</code> or <code>failed</code>. 
              Results are stored for 30 days before being automatically purged.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
            <Search className="w-8 h-8 text-purple-500 mb-4" />
            <h3 className="text-xl font-bold mb-4">Detailed Metrics</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              The result object contains a confidence score and specific forensic indicators identified by our ML core during analysis.
            </p>
          </div>
        </section>

        <section>
           <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop" 
                alt="Forensic Data Visualization" 
                className="w-full h-full object-cover opacity-50 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-12 left-12 right-12">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="h-[1px] flex-1 bg-white/20" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">Data Integrity Verified</span>
                    <div className="h-[1px] flex-1 bg-white/20" />
                 </div>
                 <h3 className="text-3xl font-bold text-center">Precise Forensic Reporting</h3>
              </div>
           </div>
        </section>
      </motion.div>
    </DocsLayout>
  );
};

export default GetAnalysis;
