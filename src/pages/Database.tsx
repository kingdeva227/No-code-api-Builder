import React, { useState } from 'react';
import {
  Database as DatabaseIcon,
  Server,
  Shield,
  Activity,
  RefreshCcw,
  Plus,
  CheckCircle2,
  HardDrive,
  Network
} from 'lucide-react';
import { cn } from '../lib/utils';

const Database = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => {
      setIsConnecting(false);
      setIsConnected(true);
    }, 1500);
  };

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <DatabaseIcon size={14} />
            Data Infrastructure
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Database Connectivity</h1>
          <p className="text-on-surface-variant mt-1">Configure and monitor your persistent storage layer.</p>
        </div>
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 disabled:opacity-50"
        >
          {isConnecting ? <RefreshCcw size={20} className="animate-spin" /> : <Network size={20} />}
          {isConnecting ? 'Testing Connection...' : 'Test Connection'}
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <section className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <Server size={20} className="text-primary" />
              Connection Settings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Host Address</label>
                <input
                  type="text"
                  defaultValue="db.cluster-c92j.mongodb.net"
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Port</label>
                <input
                  type="number"
                  defaultValue="27017"
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Database Name</label>
                <input
                  type="text"
                  defaultValue="api_architect_prod"
                  className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all font-mono"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">SSL Certificate</label>
                <select className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all">
                  <option>Required (Strict)</option>
                  <option>Optional</option>
                  <option>Disabled</option>
                </select>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-outline-variant/30">
              <h4 className="text-xs font-bold uppercase text-on-surface-variant/60 mb-4 flex items-center gap-2">
                <Shield size={14} />
                Authentication
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Username</label>
                  <input
                    type="text"
                    defaultValue="admin_service"
                    className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase text-on-surface-variant/60 ml-1">Password</label>
                  <input
                    type="password"
                    defaultValue="••••••••••••••••"
                    className="w-full bg-surface-container border border-outline-variant rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition-all"
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-on-surface-variant/60">Connection Status</div>
                <div className="text-lg font-bold text-on-surface">Stable & Encrypted</div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                <HardDrive size={24} />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-on-surface-variant/60">Storage Usage</div>
                <div className="text-lg font-bold text-on-surface">14.2 GB / 50 GB</div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm">
            <h3 className="text-lg font-bold flex items-center gap-2 mb-6">
              <Activity size={20} className="text-secondary" />
              Live Telemetry
            </h3>

            <div className="space-y-6">
              {[
                { label: 'Active Queries', value: '12', trend: 'down' },
                { label: 'Read Latency', value: '4ms', trend: 'stable' },
                { label: 'Write Latency', value: '18ms', trend: 'up' },
                { label: 'Connections', value: '142/500', trend: 'stable' },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <span className="text-sm font-medium text-on-surface-variant">{stat.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold">{stat.value}</span>
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      stat.trend === 'up' ? 'bg-rose-500' : stat.trend === 'down' ? 'bg-emerald-500' : 'bg-amber-500'
                    )} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button className="w-full py-2.5 rounded-xl border border-outline-variant text-sm font-bold hover:bg-surface-container transition-colors flex items-center justify-center gap-2">
                <Plus size={16} /> Add Read Replica
              </button>
            </div>
          </section>

          <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
            <h4 className="text-primary font-bold text-sm mb-2 flex items-center gap-2">
              <Shield size={16} />
              Backup Policy
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Automated snapshots are taken every 6 hours and retained for 30 days in the primary region.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Database;
