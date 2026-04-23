import React, { useState } from 'react';
import {
  Settings as SettingsIcon,
  Shield,
  Cpu,
  Globe,
  Bell,
  User,
  Lock,
  Save,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: Globe },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'architecture', label: 'Architecture', icon: Cpu },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <SettingsIcon size={14} />
            System Configuration
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Global Settings</h1>
          <p className="text-on-surface-variant mt-1">Manage environment variables, security protocols, and system behavior.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-on-primary px-6 py-2.5 rounded-xl font-bold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <Save size={20} />
          Save Preferences
        </button>
      </header>

      <div className="flex gap-8">
        {/* Navigation */}
        <div className="w-64 shrink-0 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all",
                activeTab === tab.id
                  ? "bg-primary/10 text-primary"
                  : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
              )}
            >
              <tab.icon size={18} />
              {tab.label}
              {activeTab === tab.id && <ChevronRight size={16} className="ml-auto" />}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-2xl p-8 shadow-sm">
          {activeTab === 'general' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-6">General Preferences</h3>
                <div className="space-y-6 max-w-2xl">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Workspace Name</label>
                    <input
                      type="text"
                      defaultValue="Alpha Engineering"
                      className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Default Base URL</label>
                    <input
                      type="text"
                      defaultValue="https://api.alpha-eng.com/v1"
                      className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all font-mono"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-2xl border border-outline-variant/30">
                    <div>
                      <div className="font-bold text-sm">Telemetry & Reporting</div>
                      <div className="text-xs text-on-surface-variant mt-0.5">Anonymous usage data helps us improve the platform.</div>
                    </div>
                    <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                      <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Lock size={20} className="text-amber-500" />
                  Security Constraints
                </h3>
                <div className="space-y-6 max-w-2xl">
                  <div className="p-4 bg-surface-container-low rounded-2xl border border-outline-variant/30 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-sm">Enforce HTTPS Everywhere</div>
                      <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="font-bold text-sm">CORS Policy (Strict)</div>
                      <div className="w-10 h-5 bg-primary rounded-full relative cursor-pointer">
                        <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Allowed Domains (Whitelist)</label>
                    <textarea
                      defaultValue="*.alpha-eng.com&#10;localhost:3000&#10;api-explorer.io"
                      rows={4}
                      className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all font-mono"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-8">
               <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Cpu size={20} className="text-secondary" />
                  Code Generation Engine
                </h3>
                <div className="space-y-6 max-w-2xl">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl border-2 border-primary bg-primary/5">
                      <div className="font-bold text-sm mb-1">TypeScript (Strict)</div>
                      <div className="text-[10px] text-primary uppercase font-bold tracking-widest">Recommended</div>
                    </div>
                    <div className="p-4 rounded-2xl border border-outline-variant hover:border-primary/50 transition-colors cursor-pointer">
                      <div className="font-bold text-sm mb-1">ES6 JavaScript</div>
                      <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest">Minimalist</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Middleware Pattern</label>
                    <select className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all">
                      <option>Express.js Standard</option>
                      <option>Fastify Hooks</option>
                      <option>NestJS Interceptors</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
             <div className="h-full flex flex-col items-center justify-center py-20 text-center">
                <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mb-4">
                   <Bell size={32} className="text-on-surface-variant/40" />
                </div>
                <h4 className="font-bold text-lg">Notification Center</h4>
                <p className="text-on-surface-variant text-sm mt-1 max-w-xs">Webhooks and email alerts for build failures or deployment success.</p>
                <button className="mt-6 text-primary font-bold text-sm hover:underline">Configure Webhooks</button>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
