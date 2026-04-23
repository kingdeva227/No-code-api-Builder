import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Zap, 
  Settings, 
  Code2, 
  Download, 
  Terminal, 
  Cpu, 
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Binary
} from 'lucide-react';
import { cn } from '../lib/utils';

const BuildGenerate = () => {
  const [isBuilding, setIsBuilding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [buildLogs, setBuildLogs] = useState<string[]>([]);

  const runBuild = async () => {
    setIsBuilding(true);
    setProgress(0);
    setBuildLogs(["[SYSTEM] Initializing build environment...", "[CORE] Scanning architecture models..."]);

    const logs = [
      "[PARSER] Resolving Schema references...",
      "[GEN] Generating Express.js server boilerplate...",
      "[GEN] Injecting JWT authentication middleware...",
      "[TRANSPILLER] Converting models to TypeScript interfaces...",
      "[SYSTEM] Optimizing bundle size (esbuild)...",
      "[DOCKER] Packaging for container registry...",
      "[DONE] Build completed successfully."
    ];

    for (let i = 0; i < logs.length; i++) {
      await new Promise(r => setTimeout(r, 600));
      setBuildLogs(prev => [...prev, logs[i]]);
      setProgress(((i + 1) / logs.length) * 100);
    }
    setIsBuilding(false);
  };

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <Zap size={14} />
            Artifact Creation
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Build & Generate</h1>
          <p className="text-on-surface-variant mt-1">Transform your visual design into production-ready source code or containers.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Step 1: Config */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-2xl p-6 shadow-sm">
             <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                <Settings size={20} className="text-secondary" />
                Build Configuration
             </h3>

             <div className="space-y-4">
                <div>
                   <label className="text-[10px] uppercase font-bold text-on-surface-variant/60 block mb-1">Target Platform</label>
                   <select className="w-full bg-surface-container border border-outline-variant rounded-lg p-2 text-sm focus:outline-none focus:border-primary">
                      <option>Node.js (TypeScript)</option>
                      <option>Python (FastAPI)</option>
                      <option>Go (Fiber)</option>
                      <option>Java (Spring Boot)</option>
                   </select>
                </div>

                <div>
                   <label className="text-[10px] uppercase font-bold text-on-surface-variant/60 block mb-1">Authentication Layer</label>
                   <div className="space-y-2">
                      {['JWT (Manual)', 'Clerk SDK', 'Auth0', 'Firebase Auth'].map(opt => (
                        <div key={opt} className="flex items-center gap-3 p-3 bg-surface-container-low border border-outline-variant/30 rounded-xl cursor-not-allowed opacity-80">
                           <ShieldCheck size={16} className={opt.includes('JWT') ? "text-primary" : "text-on-surface-variant/40"} />
                           <span className="text-xs font-medium">{opt}</span>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-4">
                   <button 
                     onClick={runBuild}
                     disabled={isBuilding}
                     className={cn(
                       "w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg",
                       isBuilding ? "bg-outline-variant cursor-not-allowed" : "bg-primary text-on-primary hover:bg-primary/90 shadow-primary/20"
                     )}
                   >
                     {isBuilding ? <Cpu className="animate-spin" size={20} /> : <Zap size={20} />}
                     {isBuilding ? 'BUILDING...' : 'RUN BUILD'}
                   </button>
                </div>
             </div>
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
             <div className="flex items-center gap-2 text-primary font-bold text-sm mb-2">
                <Sparkles size={18} />
                AI Copilot Build
             </div>
             <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
                Let Gemini optimize your architecture. It will scan for security gaps, performance bottlenecks, and naming inconsistencies before generating code.
             </p>
             <button className="w-full py-2 bg-primary-container text-on-primary-container rounded-lg text-sm font-bold flex items-center justify-center gap-2 hover:bg-primary/20 transition-colors">
                <Sparkles size={16} /> ANALYZE WITH GEMINI
             </button>
          </div>
        </div>

        {/* Step 2: Output / Console */}
        <div className="lg:col-span-2 space-y-6">
           <div className="bg-inverse-surface text-inverse-on-surface rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[500px]">
              <div className="bg-black/20 p-4 flex items-center justify-between border-b border-white/5">
                 <div className="flex items-center gap-3">
                    <Terminal size={18} className="text-primary-container" />
                    <span className="text-sm font-mono font-bold tracking-tight">Deployment Console — arch-v1.0.4</span>
                 </div>
                 {isBuilding && (
                   <div className="flex items-center gap-3">
                      <div className="w-32 h-1.5 bg-white/10 rounded-full overflow-hidden">
                         <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progress}%` }} />
                      </div>
                      <span className="text-[10px] font-mono">{Math.round(progress)}%</span>
                   </div>
                 )}
              </div>

              <div className="flex-1 p-6 font-mono text-[13px] overflow-y-auto space-y-1 custom-scrollbar">
                 {buildLogs.length === 0 ? (
                   <div className="h-full flex items-center justify-center opacity-20 italic">
                      Waiting for input parameters...
                   </div>
                 ) : (
                   buildLogs.map((log, i) => (
                     <div key={i} className="flex gap-4">
                        <span className="text-white/20 select-none">{i + 1}</span>
                        <span className={cn(
                          log.includes('[DONE]') ? 'text-emerald-400 font-bold' : 
                          log.includes('[SYSTEM]') ? 'text-amber-400' : 
                          'text-slate-300'
                        )}>{log}</span>
                     </div>
                   ))
                 )}
              </div>
           </div>

           <div className="grid grid-cols-2 gap-4">
               <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center justify-between group cursor-pointer hover:border-primary transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <Code2 size={20} />
                     </div>
                     <div>
                        <div className="text-sm font-bold">Source Bundle</div>
                        <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-0.5">ZIP ARCHIVE (14.2MB)</div>
                     </div>
                  </div>
                  <Download size={20} className="text-on-surface-variant group-hover:text-primary" />
               </div>

               <div className="p-4 bg-surface-container-lowest border border-outline-variant rounded-xl flex items-center justify-between group cursor-pointer hover:border-primary transition-colors">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-surface-container rounded-lg flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                        <Binary size={20} />
                     </div>
                     <div>
                        <div className="text-sm font-bold">Artifact Registry</div>
                        <div className="text-[10px] text-on-surface-variant uppercase font-bold tracking-widest mt-0.5">DOCKER IMAGE</div>
                     </div>
                  </div>
                  <ChevronRight size={20} className="text-on-surface-variant group-hover:text-primary" />
               </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BuildGenerate;
