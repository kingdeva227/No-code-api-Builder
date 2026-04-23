import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, 
  Search, 
  Trash2, 
  ChevronRight, 
  Edit3, 
  Globe, 
  Lock, 
  Zap, 
  Hash,
  ArrowRight
} from 'lucide-react';
import { Endpoint, HttpMethod } from '../types';
import { cn } from '../lib/utils';

const ApiBuilder = () => {
  const [endpoints, setEndpoints] = useState<Endpoint[]>([
    { id: '1', method: 'GET', path: '/users', description: 'List all application users with pagination support.', status: 'active' },
    { id: '2', method: 'POST', path: '/users', description: 'Register a new system user with standard role.', status: 'active' },
    { id: '3', method: 'GET', path: '/users/{id}', description: 'Fetch detailed profile for a specific user ID.', status: 'draft' },
    { id: '4', method: 'PUT', path: '/auth/login', description: 'Primary authentication endpoint for JWT issuance.', status: 'active' },
  ]);

  const [search, setSearch] = useState('');
  
  const filteredEndpoints = endpoints.filter(e => 
    e.path.toLowerCase().includes(search.toLowerCase()) || 
    e.description.toLowerCase().includes(search.toLowerCase())
  );

  const getMethodColor = (method: HttpMethod) => {
    switch (method) {
      case 'GET': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'POST': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'PUT': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'DELETE': return 'bg-rose-100 text-rose-700 border-rose-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <Globe size={14} />
            RESTful Infrastructure
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Endpoint Designer</h1>
          <p className="text-on-surface-variant mt-1">Define paths, methods, and auth constraints for your API surface.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-2 rounded-lg font-semibold hover:bg-secondary/20 transition-all">
            <Zap size={18} />
            Quick Import (Swagger)
          </button>
          <button className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <Plus size={18} />
            Add Route
          </button>
        </div>
      </header>

      <div className="flex gap-6">
        {/* Left Side: Sidebar / Navigation */}
        <div className="w-80 shrink-0 space-y-4">
          <div className="p-4 bg-surface-container-low border border-outline-variant rounded-xl space-y-4">
            <div className="relative group">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/50 group-focus-within:text-primary transition-colors" />
              <input 
                type="text" 
                placeholder="Filter routes..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary transition-all"
              />
            </div>

            <div className="space-y-1">
                {['All Categories', 'Authentication', 'User Management', 'Billing', 'Analytics'].map((cat, i) => (
                  <button 
                    key={cat} 
                    className={cn(
                      "w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                      i === 0 ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container"
                    )}
                  >
                    {cat}
                  </button>
                ))}
            </div>
          </div>

          <div className="p-4 bg-primary/5 border border-primary/10 rounded-xl">
             <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2">
                <Hash size={14} />
                Global Config
             </div>
             <p className="text-[11px] text-on-surface-variant mb-3">Settings applied to all endpoints in this group.</p>
             <div className="space-y-2">
                <div className="flex items-center justify-between p-2 bg-surface-container-lowest rounded-lg border border-outline-variant/30">
                   <div className="flex items-center gap-2 text-xs font-medium">
                      <Lock size={14} className="text-amber-500" />
                      Strict Auth
                   </div>
                   <div className="w-8 h-4 bg-primary rounded-full relative">
                      <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                   </div>
                </div>
                <div className="flex items-center justify-between p-2 bg-surface-container-lowest rounded-lg border border-outline-variant/30 opacity-60">
                   <div className="flex items-center gap-2 text-xs font-medium">
                      <Zap size={14} className="text-emerald-500" />
                      Rate Limiting
                   </div>
                   <div className="w-8 h-4 bg-outline-variant rounded-full relative">
                      <div className="absolute left-0.5 top-0.5 w-3 h-3 bg-white rounded-full shadow-sm" />
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Side: Main Content */}
        <div className="flex-1 space-y-4">
          {filteredEndpoints.map((endpoint) => (
            <motion.div 
              key={endpoint.id}
              layout
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden hover:border-primary/40 transition-all hover:shadow-md group"
            >
              <div className="p-4 flex items-center gap-4">
                <div className={cn(
                  "px-3 py-1.5 rounded-lg font-mono text-xs font-bold border shrink-0",
                  getMethodColor(endpoint.method)
                )}>
                  {endpoint.method}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base font-semibold text-on-surface truncate tracking-tight">{endpoint.path}</span>
                    {endpoint.status === 'draft' && (
                      <span className="px-2 py-0.5 rounded-full bg-surface-container text-[9px] font-bold uppercase text-on-surface-variant border border-outline-variant">Draft</span>
                    )}
                  </div>
                  <p className="text-xs text-on-surface-variant mt-0.5 truncate">{endpoint.description}</p>
                </div>

                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-2 text-on-surface-variant hover:bg-surface-container hover:text-primary rounded-lg transition-all">
                    <Edit3 size={18} />
                  </button>
                  <button className="p-2 text-on-surface-variant hover:bg-rose-50 hover:text-rose-600 rounded-lg transition-all">
                    <Trash2 size={18} />
                  </button>
                  <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-all">
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}

          {filteredEndpoints.length === 0 && (
            <div className="text-center py-20 bg-surface-container-low rounded-2xl border-2 border-dashed border-outline-variant">
              <div className="w-16 h-16 bg-surface-container rounded-full flex items-center justify-center mx-auto mb-4 text-on-surface-variant/40">
                <Globe size={32} />
              </div>
              <h3 className="text-lg font-bold text-on-surface">No routes found</h3>
              <p className="text-on-surface-variant text-sm mt-1 max-w-xs mx-auto">Try adjusting your search or create a new endpoint to get started.</p>
              <button className="mt-6 flex items-center gap-2 bg-primary text-on-primary px-6 py-2 rounded-lg font-semibold mx-auto hover:bg-primary/90">
                <Plus size={18} />
                Create First Endpoint
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ApiBuilder;
