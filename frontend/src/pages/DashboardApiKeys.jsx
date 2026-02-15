import React from 'react';
import { Key, Copy, AlertCircle, Lock } from 'lucide-react';

const DashboardApiKeys = () => {
  const fakeKey = 'dc_live_****************************';

  const handleCopy = () => {
    navigator.clipboard.writeText(fakeKey).catch(() => {});
  };

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="flex items-center gap-3 mb-6">
        <Key className="w-5 h-5 text-white/60" />
        <h1 className="text-2xl font-bold tracking-tight">API Keys</h1>
      </div>
      <p className="text-white/40 text-sm mb-8">
        Use API keys to authenticate with the DeepCheck HTTP API from your backend services.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">
            Primary Key
          </h2>
          <div className="flex items-center justify-between gap-4 mb-3">
            <code className="text-xs font-mono text-white/80 break-all">
              {fakeKey}
            </code>
            <button
              onClick={handleCopy}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
              title="Copy to clipboard"
            >
              <Copy className="w-4 h-4 text-white/70" />
            </button>
          </div>
          <p className="text-xs text-white/40">
            Example format for a production key. In a real deployment, you would generate and manage keys here.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-white/60" />
            <h2 className="text-sm font-bold uppercase tracking-widest text-white/40">
              Security Notes
            </h2>
          </div>
          <ul className="text-sm text-white/70 space-y-2">
            <li>• Never embed API keys in client-side JavaScript or mobile apps.</li>
            <li>• Store keys in environment variables or your secret manager.</li>
            <li>• Rotate keys regularly and revoke any that may be compromised.</li>
          </ul>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-red-500/5 border border-red-500/20 flex gap-3 items-start">
        <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
        <p className="text-xs text-red-200/90 leading-relaxed">
          This dashboard is running in a development environment. Do not use real production API keys here.
          Configure your real keys via environment variables on your deployed backend.
        </p>
      </div>
    </div>
  );
};

export default DashboardApiKeys;

