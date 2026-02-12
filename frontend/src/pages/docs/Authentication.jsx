import React from 'react';
import { motion } from 'framer-motion';
import { Key, Lock, ShieldAlert, Copy } from 'lucide-react';
import DocsLayout from './DocsLayout';

const Authentication = () => {
  const codeSnippet = `Authorization: Bearer YOUR_API_KEY`;

  return (
    <DocsLayout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-12"
      >
        <section>
          <h1 className="text-5xl font-bold mb-6">Authentication</h1>
          <p className="text-xl text-zinc-400 leading-relaxed mb-8">
            The DeepCheck API uses API keys to authenticate requests. You can view and manage your API keys in the DeepCheck Dashboard.
          </p>

          <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/10 mb-12">
            <div className="flex items-center gap-6 mb-8">
               <div className="w-16 h-16 rounded-full bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Key className="w-8 h-8 text-blue-500" />
               </div>
               <div>
                  <h3 className="text-xl font-bold">API Keys</h3>
                  <p className="text-zinc-400">Your API keys carry many privileges, so be sure to keep them secure!</p>
               </div>
            </div>
            
            <p className="text-zinc-400 mb-6">
              Authentication to the API is performed via HTTP Bearer Auth. Provide your API key as a Bearer token in the Authorization header of your requests.
            </p>

            <div className="rounded-xl bg-black border border-white/10 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
                <span className="text-xs font-mono text-white/40">HTTP Header</span>
                <button className="text-white/40 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
              </div>
              <pre className="p-4 overflow-x-auto">
                <code className="text-sm font-mono text-blue-400">{codeSnippet}</code>
              </pre>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Lock className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-bold mb-4">Secure Storage</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Never share your API keys in client-side code, GitHub repositories, or public forums. 
              Always use environment variables to store sensitive credentials.
            </p>
          </div>
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 relative overflow-hidden group">
             <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldAlert className="w-24 h-24" />
            </div>
            <h3 className="text-xl font-bold mb-4">Key Rotation</h3>
            <p className="text-zinc-400 text-sm leading-relaxed">
              We recommend rotating your API keys every 90 days. If you suspect a key has been compromised, 
              revoke it immediately from the dashboard.
            </p>
          </div>
        </section>

        <section>
          <div className="relative h-64 rounded-3xl overflow-hidden border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=1000&auto=format&fit=crop" 
              alt="Cyber Security Authentication" 
              className="w-full h-full object-cover grayscale opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
            <div className="absolute inset-0 flex items-center px-12">
               <div className="max-w-sm">
                  <h4 className="text-2xl font-bold mb-2">Enterprise Auth</h4>
                  <p className="text-zinc-400 text-sm">Need SSO or custom OAuth flows? Contact our enterprise sales team.</p>
               </div>
            </div>
          </div>
        </section>
      </motion.div>
    </DocsLayout>
  );
};

export default Authentication;
