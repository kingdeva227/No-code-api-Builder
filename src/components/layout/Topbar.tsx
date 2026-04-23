import React from 'react';
import { Search, Bell, User, Cloud, Terminal } from 'lucide-react';

const Topbar = () => {
  return (
    <header className="h-16 border-b border-outline-variant bg-surface-container-lowest px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        <div className="relative w-full group">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search endpoints, schemas, or projects..." 
            className="w-full bg-surface-container-low border border-outline-variant rounded-full py-1.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded border border-outline-variant bg-surface-container text-[10px] font-mono text-on-surface-variant/60 pointer-events-none">
            ⌘K
          </kbd>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-surface-container-high text-on-surface-variant text-xs font-medium border border-outline-variant">
          <Cloud size={14} className="text-secondary" />
          <span>Cloud Ready</span>
        </div>
        
        <div className="w-[1px] h-6 bg-outline-variant mx-2" />

        <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-error rounded-full" />
        </button>
        
        <button className="p-2 text-on-surface-variant hover:bg-surface-container rounded-lg transition-colors">
          <Terminal size={20} />
        </button>

        <button className="flex items-center gap-2 pl-2 pr-1 py-1 hover:bg-surface-container rounded-full transition-colors border border-transparent hover:border-outline-variant ml-2">
          <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs uppercase">
            JD
          </div>
          <User size={16} className="text-on-surface-variant" />
        </button>
      </div>
    </header>
  );
};

export default Topbar;
