import React, { useState } from 'react';
import { 
  Play, 
  Send, 
  Terminal, 
  Code, 
  Copy, 
  ChevronDown, 
  Clock, 
  Zap,
  Globe,
  Lock,
  ChevronRight
} from 'lucide-react';
import { cn } from '../lib/utils';

const Testing = () => {
  const [method, setMethod] = useState('GET');
  const [url, setUrl] = useState('http://localhost:3000/api/users');
  const [activeTab, setActiveTab] = useState('response');
  const [isSending, setIsSending] = useState(false);
  const [response, setResponse] = useState<any>(null);

  const handleSend = () => {
    setIsSending(true);
    // Simulate real request
    setTimeout(() => {
      setResponse({
        status: 200,
        time: '142ms',
        size: '1.2kb',
        body: [
          { id: 1, name: "John Doe", email: "john@example.com" },
          { id: 2, name: "Jane Smith", email: "jane@example.com" }
        ],
        headers: {
          "Content-Type": "application/json",
          "X-Powered-By": "API-Architect"
        }
      });
      setIsSending(false);
    }, 800);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <Play size={14} />
            Runtime Validation
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">API Tester</h1>
          <p className="text-on-surface-variant mt-1">Simulate requests and inspect live responses from your architecture.</p>
        </div>
      </header>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Request Panel */}
        <div className="flex-1 flex flex-col bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 bg-surface-container-low border-b border-outline-variant flex items-center gap-3">
            <div className="relative">
              <select 
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="appearance-none bg-surface-container-lowest border border-outline-variant rounded-lg px-4 py-2 pr-10 text-sm font-bold text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer"
              >
                <option>GET</option>
                <option>POST</option>
                <option>PUT</option>
                <option>DELETE</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-on-surface-variant" />
            </div>
            
            <div className="flex-1 relative group">
                <Globe size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/40 group-focus-within:text-primary transition-colors" />
                <input 
                  type="text" 
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-lg py-2 pl-10 pr-4 text-sm font-mono focus:outline-none focus:border-primary transition-all"
                />
            </div>

            <button 
              onClick={handleSend}
              disabled={isSending}
              className={cn(
                "flex items-center gap-2 px-6 py-2 rounded-lg font-bold text-sm transition-all shadow-lg",
                isSending ? "bg-primary/50 cursor-not-allowed" : "bg-primary text-on-primary hover:bg-primary/90 shadow-primary/20"
              )}
            >
              {isSending ? <Zap size={18} className="animate-pulse" /> : <Send size={18} />}
              SEND
            </button>
          </div>

          <div className="flex-1 flex flex-col overflow-hidden">
             <div className="flex border-b border-outline-variant px-4">
                {['Parameters', 'Headers', 'Body', 'Auth'].map(tab => (
                  <button 
                    key={tab}
                    className="px-4 py-3 text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-on-surface transition-colors relative"
                  >
                    {tab}
                    {tab === 'Parameters' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />}
                  </button>
                ))}
             </div>
             
             <div className="flex-1 p-6 bg-surface-container-lowest overflow-y-auto">
                <div className="space-y-4">
                   <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-on-surface-variant/60">Query Parameters</span>
                      <button className="text-primary text-xs font-semibold">+ Add Param</button>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <input placeholder="key" className="bg-surface-container border border-outline-variant px-3 py-2 rounded-lg text-sm font-mono" />
                      <input placeholder="value" className="bg-surface-container border border-outline-variant px-3 py-2 rounded-lg text-sm font-mono" />
                   </div>
                   <div className="flex items-center gap-2 text-[11px] text-on-surface-variant/60 italic">
                      <Lock size={12} /> OAuth 2.0 inheritance is active
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Response Panel */}
        <div className="w-[450px] shrink-0 flex flex-col bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
          <div className="p-4 bg-surface-container-low border-b border-outline-variant flex items-center justify-between">
            <h3 className="text-sm font-bold flex items-center gap-2">
              <Terminal size={16} className="text-secondary" />
              Response
            </h3>
            {response && (
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 uppercase tracking-tighter">
                  {response.status} OK
                </span>
                <div className="flex items-center gap-2 text-[10px] font-medium text-on-surface-variant/60">
                   <Clock size={12} /> {response.time}
                </div>
              </div>
            )}
          </div>

          <div className="flex-1 flex flex-col overflow-hidden">
             <div className="flex border-b border-outline-variant px-2 bg-surface-container-low/20">
                {['JSON', 'Headers', 'Visual'].map(tab => (
                  <button 
                    key={tab}
                    onClick={() => setActiveTab(tab.toLowerCase())}
                    className={cn(
                      "px-4 py-2 text-[10px] font-bold uppercase tracking-widest transition-colors",
                      activeTab === tab.toLowerCase() ? "text-primary border-b-2 border-primary" : "text-on-surface-variant"
                    )}
                  >
                    {tab}
                  </button>
                ))}
                <button className="ml-auto p-2 text-on-surface-variant hover:text-on-surface">
                   <Copy size={14} />
                </button>
             </div>

             <div className="flex-1 bg-surface-container-low/40 p-0 overflow-y-auto font-mono text-[13px]">
                {!response ? (
                  <div className="h-full flex items-center justify-center p-8 text-center">
                    <div>
                      <Globe size={40} className="mx-auto mb-4 text-on-surface-variant/20" />
                      <p className="text-on-surface-variant/60">Press SEND to see response payload</p>
                    </div>
                  </div>
                ) : (
                  <div className="p-4">
                    {activeTab === 'json' ? (
                      <pre className="text-blue-700 leading-relaxed">
                        {JSON.stringify(response.body, null, 2)}
                      </pre>
                    ) : activeTab === 'headers' ? (
                      <div className="space-y-2">
                         {Object.entries(response.headers).map(([key, val]) => (
                           <div key={key} className="flex gap-4">
                             <span className="text-on-surface-variant font-bold w-32 shrink-0">{key}:</span>
                             <span className="text-secondary">{val as string}</span>
                           </div>
                         ))}
                      </div>
                    ) : (
                      <div className="space-y-4">
                         <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100 flex items-center gap-3">
                            <Zap size={20} className="text-emerald-500" />
                            <div>
                               <div className="text-sm font-bold text-emerald-800">Payload Validated</div>
                               <div className="text-xs text-emerald-600">Structure matches UserProfile schema perfectly.</div>
                            </div>
                         </div>
                      </div>
                    )}
                  </div>
                )}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testing;
