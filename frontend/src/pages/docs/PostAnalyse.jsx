import React from 'react';
import { motion } from 'framer-motion';
import { Play, Copy, Server, CheckCircle2 } from 'lucide-react';
import DocsLayout from '../docs/DocsLayout';

const PostAnalyse = () => {
  const codeSnippet = `curl -X POST https://api.deepcheck.ai/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/audio.wav",
    "webhook_url": "https://yourdomain.com/webhook"
  }'`;

  return (
    <DocsLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <section>
          <div className="flex items-center gap-3 mb-4">
             <span className="px-3 py-1 bg-blue-500 text-[10px] font-bold uppercase tracking-widest rounded-full">POST</span>
             <span className="text-zinc-500 font-mono text-sm">/v1/analyze</span>
          </div>
          <h1 className="text-5xl font-bold mb-6">Analyze Media</h1>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            Submit a URL for asynchronous deepfake analysis. Supports audio (WAV, MP3) and video (MP4, MOV) formats.
          </p>

          <div className="rounded-2xl bg-zinc-900 border border-white/10 overflow-hidden mb-12">
            <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <Server className="w-4 h-4 text-zinc-500" />
                <span className="text-xs font-mono text-white/40">Request Example</span>
              </div>
              <button className="text-white/40 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
            </div>
            <pre className="p-6 overflow-x-auto">
              <code className="text-sm font-mono text-zinc-300">{codeSnippet}</code>
            </pre>
          </div>
        </section>

        <section className="space-y-8">
          <h2 className="text-2xl font-bold">Request Body</h2>
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <code className="text-blue-400 font-bold">url</code>
                <span className="text-[10px] font-bold text-zinc-500 uppercase">Required · String</span>
              </div>
              <p className="text-zinc-400 text-sm">The public URL of the media file to be analyzed. Must be accessible by our servers.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <code className="text-blue-400 font-bold">webhook_url</code>
                <span className="text-[10px] font-bold text-zinc-500 uppercase">Optional · String</span>
              </div>
              <p className="text-zinc-400 text-sm">The URL where we will send a POST request once analysis is complete.</p>
            </div>
          </div>
        </section>

        <section>
           <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop" 
                alt="AI Neural Processing" 
                className="w-full h-full object-cover opacity-40 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                 <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 flex items-center justify-center mb-6">
                    <Play className="w-8 h-8 text-white fill-white" />
                 </div>
                 <h3 className="text-2xl font-bold mb-2">Instant Processing</h3>
                 <p className="text-zinc-400 max-w-sm">Our distributed GPU cluster ensures your media is analyzed within seconds of submission.</p>
              </div>
           </div>
        </section>
      </motion.div>
    </DocsLayout>
  );
};

export default PostAnalyse;
