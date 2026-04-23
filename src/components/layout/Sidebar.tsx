import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Layers, 
  Database, 
  Zap, 
  Play, 
  Box,
  Settings,
  ChevronRight,
  Code2
} from 'lucide-react';
import { cn } from '../../lib/utils';

const Sidebar = () => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Code2, label: 'API Builder', path: '/builder' },
    { icon: Layers, label: 'Schema Designer', path: '/schema' },
    { icon: Database, label: 'Database', path: '/database' },
    { icon: Play, label: 'Testing', path: '/testing' },
    { icon: Zap, label: 'Build & Generate', path: '/build' },
  ];

  return (
    <aside className="w-64 border-r border-outline-variant bg-surface-container-low flex flex-col h-screen h-[100dvh]">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-on-primary">
          <Box size={20} />
        </div>
        <span className="font-bold text-lg tracking-tight">API Architect</span>
      </div>

      <nav className="flex-1 px-3 py-2 space-y-1">
        <div className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-on-surface-variant/60">
          Core Operations
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-md transition-all group",
              isActive 
                ? "bg-primary text-on-primary shadow-sm" 
                : "text-on-surface-variant hover:bg-surface-container hover:text-on-surface"
            )}
          >
            <item.icon size={18} />
            <span className="text-sm font-medium">{item.label}</span>
            {item.path === '/' && (
              <ChevronRight size={14} className="ml-auto opacity-40 group-hover:opacity-100 transition-opacity" />
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-outline-variant">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 px-3 py-2 rounded-md text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-all"
        >
          <Settings size={18} />
          <span className="text-sm font-medium">Settings</span>
        </NavLink>
        <div className="mt-4 p-3 bg-surface-container-highest rounded-lg">
          <div className="text-[10px] uppercase font-bold text-on-surface-variant/60 mb-1">Current Workspace</div>
          <div className="text-xs font-semibold truncate text-on-surface">Alpha Engineering</div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
