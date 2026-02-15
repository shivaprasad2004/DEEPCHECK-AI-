import React, { useEffect, useState } from 'react';
import { User, Mail, Shield, Settings as SettingsIcon } from 'lucide-react';

const DashboardSettings = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        setUser(null);
      }
    }
  }, []);

  return (
    <div className="pt-24 pb-16 px-6">
      <div className="flex items-center gap-3 mb-6">
        <SettingsIcon className="w-5 h-5 text-white/60" />
        <h1 className="text-2xl font-bold tracking-tight">Profile & Settings</h1>
      </div>
      <p className="text-white/40 text-sm mb-8">
        View your account details and personalize your DeepCheck workspace.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">
            Profile
          </h2>
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center overflow-hidden border border-white/20">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                <User className="w-6 h-6 text-white/60" />
              )}
            </div>
            <div>
              <p className="text-sm font-bold">{user?.name || 'DeepCheck User'}</p>
              <p className="text-xs text-white/40">{user?.email || 'No email available'}</p>
            </div>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3 text-white/70">
              <Mail className="w-4 h-4 text-white/40" />
              <span>{user?.email || 'Connect your email to receive reports.'}</span>
            </div>
            <div className="flex items-center gap-3 text-white/70">
              <Shield className="w-4 h-4 text-white/40" />
              <span>Authentication via password or social login (Google / GitHub).</span>
            </div>
          </div>
        </div>

        <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-white/40 mb-4">
            Workspace
          </h2>
          <p className="text-white/60 text-sm mb-4">
            These preferences are visual only and stored locally in your browser.
          </p>
          <ul className="space-y-3 text-sm text-white/70">
            <li>• Dark theme optimized for forensic viewing.</li>
            <li>• Animated transitions for better context when switching views.</li>
            <li>• Privacy-first: we only store essential identifiers client-side.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardSettings;

