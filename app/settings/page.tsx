'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Settings {
  baseUrl: string;
  containerNames: { [key: string]: string };
  hiddenContainers: string[];
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<Settings>({
    baseUrl: '192.168.178.2',
    containerNames: {},
    hiddenContainers: [],
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Load settings from localStorage
    const stored = localStorage.getItem('portalSettings');
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  }, []);

  const handleSave = () => {
    localStorage.setItem('portalSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/design2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mb-4 px-4 py-2 glass rounded-xl text-white font-medium flex items-center gap-2"
            >
              <ArrowLeft size={18} />
              Back to Portal
            </motion.button>
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Settings</h1>
          <p className="text-slate-300">Configure your portal preferences</p>
        </div>

        {/* Settings Card */}
        <div className="glass rounded-2xl p-8 border border-white/20">
          {/* Base URL */}
          <div className="mb-8">
            <label className="block text-white font-semibold mb-2">
              Base URL
            </label>
            <p className="text-slate-400 text-sm mb-3">
              Set the base URL for container links. Use your domain or IP address.
            </p>
            <input
              type="text"
              value={settings.baseUrl}
              onChange={(e) => setSettings({ ...settings, baseUrl: e.target.value })}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-teal-500 transition-colors"
              placeholder="192.168.178.2 or portal.sebe.page"
            />
            <p className="text-slate-500 text-xs mt-2">
              Examples: <code className="text-teal-400">192.168.178.2</code> or{' '}
              <code className="text-teal-400">https://portal.sebe.page</code>
            </p>
          </div>

          {/* Info */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-xl p-4 mb-6">
            <h3 className="text-blue-400 font-semibold mb-2 flex items-center gap-2">
              ℹ️ How it works
            </h3>
            <p className="text-slate-300 text-sm">
              Container links will use this base URL with their exposed ports. For example, if a
              container exposes port 8080, the link will be{' '}
              <code className="text-teal-400">{settings.baseUrl}:8080</code>
            </p>
          </div>

          {/* Save Button */}
          <motion.button
            onClick={handleSave}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`w-full py-3 px-6 rounded-xl font-semibold flex items-center justify-center gap-2 ${
              saved
                ? 'bg-green-600 text-white'
                : 'bg-gradient-to-r from-teal-600 to-cyan-600 text-white'
            }`}
          >
            <Save size={18} />
            {saved ? 'Settings Saved!' : 'Save Settings'}
          </motion.button>
        </div>

        {/* Additional Info */}
        <div className="mt-6 glass rounded-xl p-6 border border-white/20">
          <h3 className="text-white font-semibold mb-3">
            Managing Containers
          </h3>
          <div className="space-y-2 text-sm text-slate-300">
            <p>• <strong>Friendly Names:</strong> Edit container names directly in the table by clicking the name</p>
            <p>• <strong>Hide Containers:</strong> Use the eye icon to hide containers you do not need to access</p>
            <p>• <strong>Filter:</strong> Use the search box to quickly find containers</p>
          </div>
        </div>
      </div>
    </div>
  );
}
