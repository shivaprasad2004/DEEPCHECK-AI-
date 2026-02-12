import React from 'react';
import { motion } from 'framer-motion';
import { Webhook, ShieldCheck, Copy, Terminal } from 'lucide-react';
import DocsLayout from '../docs/DocsLayout';

const WebhookVerify = () => {
  const codeSnippet = `const crypto = require('crypto');
const secret = 'YOUR_WEBHOOK_SECRET';
const signature = req.headers['x-deepcheck-signature'];

const expectedSignature = crypto
  .createHmac('sha256', secret)
  .update(JSON.stringify(req.body))
  .digest('hex');`;

  return (
    <DocsLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <section>
          <div className="flex items-center gap-3 mb-4">
             <span className="px-3 py-1 bg-purple-500 text-[10px] font-bold uppercase tracking-widest rounded-full">POST</span>
             <span className="text-zinc-500 font-mono text-sm">/webhook/verify</span>
          </div>
          <h1 className="text-5xl font-bold mb-6">Webhook Verification</h1>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            Secure your integration by verifying that incoming webhook requests are genuinely from DeepCheck.
          </p>

          <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/10 mb-12">
            <div className="flex items-center gap-6 mb-8">
               <div className="w-16 h-16 rounded-full bg-purple-500/10 flex items-center justify-center border border-purple-500/20">
                  <ShieldCheck className="w-8 h-8 text-purple-500" />
               </div>
               <div>
                  <h3 className="text-xl font-bold">HMAC Signatures</h3>
                  <p className="text-zinc-400">We sign every webhook payload with an HMAC SHA-256 signature.</p>
               </div>
            </div>
            
            <p className="text-zinc-400 mb-6">
              Use your webhook secret (found in the dashboard) to compute the expected signature and compare it with the <code>x-deepcheck-signature</code> header.
            </p>

            <div className="rounded-xl bg-black border border-white/10 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                <span className="text-xs font-mono text-white/40">Node.js Example</span>
                <button className="text-white/40 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
              </div>
              <pre className="p-4 overflow-x-auto">
                <code className="text-sm font-mono text-purple-400">{codeSnippet}</code>
              </pre>
            </div>
          </div>
        </section>

        <section className="space-y-8">
           <h2 className="text-2xl font-bold">Event Structure</h2>
           <p className="text-zinc-400 leading-relaxed">
             Webhooks are sent as POST requests with a JSON body. The payload includes the original analysis ID and the final result.
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                 <Webhook className="w-6 h-6 text-zinc-500 mb-4" />
                 <h4 className="font-bold mb-2">Real-time Notifications</h4>
                 <p className="text-sm text-zinc-400 leading-relaxed">Avoid polling our API. Get notified the exact millisecond analysis completes.</p>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                 <Terminal className="w-6 h-6 text-zinc-500 mb-4" />
                 <h4 className="font-bold mb-2">Retry Policy</h4>
                 <p className="text-sm text-zinc-400 leading-relaxed">If your server is down, we retry with exponential backoff for up to 24 hours.</p>
              </div>
           </div>
        </section>

        <section>
           <div className="relative aspect-[21/9] rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1000&auto=format&fit=crop" 
                alt="Secure Server Network" 
                className="w-full h-full object-cover opacity-30 grayscale"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black to-transparent" />
              <div className="absolute inset-0 flex items-center px-12">
                 <div className="max-w-md">
                    <h3 className="text-2xl font-bold mb-2">Scalable Infrastructure</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">Our webhook delivery system is built on highly available message queues to ensure 99.99% delivery success.</p>
                 </div>
              </div>
           </div>
        </section>
      </motion.div>
    </DocsLayout>
  );
};

export default WebhookVerify;
