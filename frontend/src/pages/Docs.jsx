import React from 'react';
import { motion } from 'framer-motion';
import { Code, Terminal, Cpu, ShieldCheck, Copy } from 'lucide-react';

const Docs = () => {
  const codeSnippet = `
curl -X POST https://api.deepcheck.ai/v1/analyze \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/audio.wav",
    "webhook_url": "https://yourdomain.com/webhook"
  }'`;

  const responseSnippet = `
{
  "id": "analysis_823hkjs",
  "status": "completed",
  "result": {
    "is_fake": true,
    "confidence": 0.984,
    "features": {
      "mfcc_anomaly": 0.82,
      "spectral_flux_deviation": 0.65
    }
  }
}`;

  return (
    <div className="bg-black text-white pt-32 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-24">
        {/* Sidebar */}
        <div className="w-full lg:w-64 space-y-8 lg:sticky lg:top-32 h-fit">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Getting Started</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="hover:text-white transition-colors cursor-pointer font-bold text-white">Introduction</li>
              <li className="hover:text-white transition-colors cursor-pointer">Authentication</li>
              <li className="hover:text-white transition-colors cursor-pointer">Rate Limits</li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">Endpoints</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li className="hover:text-white transition-colors cursor-pointer">POST /analyze</li>
              <li className="hover:text-white transition-colors cursor-pointer">GET /analysis/:id</li>
              <li className="hover:text-white transition-colors cursor-pointer">POST /webhook/verify</li>
            </ul>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h1 className="text-6xl font-bold tracking-tighter mb-8 leading-[0.9]">API <span className="text-white/40">Documentation.</span></h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Integrate world-class deepfake detection into your applications. Our REST API provides 
              asynchronous analysis with high precision and detailed spectral metrics.
            </p>
          </motion.div>

          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <Terminal className="w-8 h-8 text-white/40" />
              Quick Start
            </h2>
            <p className="text-white/40 mb-8 leading-relaxed">
              To get started, obtain an API key from your dashboard and send a POST request to the analyze endpoint. 
              We recommend using webhooks for production environments to receive results asynchronously.
            </p>
            
            <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden mb-12">
              <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/10">
                <span className="text-xs font-mono text-white/40">POST /v1/analyze</span>
                <button className="text-white/40 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
              </div>
              <pre className="p-6 overflow-x-auto">
                <code className="text-sm font-mono text-white/80">{codeSnippet}</code>
              </pre>
            </div>
          </section>

          <section className="mb-20">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-4">
              <Code className="w-8 h-8 text-white/40" />
              Response Structure
            </h2>
            <p className="text-white/40 mb-8 leading-relaxed">
              The response includes a confidence score between 0 and 1, where values closer to 1 indicate 
              a higher probability of synthetic manipulation.
            </p>
            
            <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
              <div className="flex items-center justify-between px-6 py-3 bg-white/5 border-b border-white/10">
                <span className="text-xs font-mono text-white/40">JSON Response</span>
                <button className="text-white/40 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
              </div>
              <pre className="p-6 overflow-x-auto">
                <code className="text-sm font-mono text-white/80">{responseSnippet}</code>
              </pre>
            </div>
          </section>

          <div className="grid md:grid-cols-2 gap-8 mb-32">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 group hover:border-white/20 transition-all">
              <Cpu className="w-8 h-8 text-white/40 mb-6" />
              <h4 className="text-xl font-bold mb-4">SDKs</h4>
              <p className="text-white/40 text-sm mb-6">Official libraries for Python, Node.js, and Go.</p>
              <button className="text-sm font-bold border-b border-white/20 pb-1 hover:border-white transition-all">View on GitHub</button>
            </div>
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 group hover:border-white/20 transition-all">
              <ShieldCheck className="w-8 h-8 text-white/40 mb-6" />
              <h4 className="text-xl font-bold mb-4">Compliance</h4>
              <p className="text-white/40 text-sm mb-6">Details on data retention and privacy standards.</p>
              <button className="text-sm font-bold border-b border-white/20 pb-1 hover:border-white transition-all">Security Portal</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;
