import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowUpRight, 
  Activity, 
  Package, 
  Globe, 
  MoreVertical, 
  Plus,
  RefreshCcw,
  CheckCircle2,
  AlertCircle,
  Clock
} from 'lucide-react';
import { Project, Stats } from '../types';
import { cn } from '../lib/utils';

const Dashboard = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectsRes, statsRes] = await Promise.all([
          fetch('/api/projects'),
          fetch('/api/stats')
        ]);
        const projectsData = await projectsRes.json();
        const statsData = await statsRes.json();
        setProjects(projectsData);
        setStats(statsData);
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const getStatusIcon = (status: Project['status']) => {
    switch (status) {
      case 'HEALTHY': return <CheckCircle2 className="text-emerald-500" size={16} />;
      case 'BUILDING': return <RefreshCcw className="text-amber-500 animate-spin" size={16} />;
      case 'DEGRADED': return <AlertCircle className="text-rose-500" size={16} />;
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <RefreshCcw className="animate-spin text-primary" size={32} />
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Architecture Overview</h1>
          <p className="text-on-surface-variant mt-1">Manage your distributed systems and API ecosystem from a single pane of glass.</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
          <Plus size={20} />
          Create New Project
        </button>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'APIs Infrastructure', value: stats?.apisCreated, icon: Globe, color: 'text-primary' },
          { label: 'Builds Generated', value: stats?.buildsGenerated, icon: Package, color: 'text-secondary' },
          { label: 'System Throughput', value: stats?.activeEndpoints, icon: Activity, color: 'text-emerald-600' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 rounded-2xl bg-surface-container-lowest border border-outline-variant shadow-sm flex items-center justify-between group hover:border-primary/30 transition-colors"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/60">{stat.label}</p>
              <div className="text-3xl font-bold text-on-surface mt-1">{stat.value?.toLocaleString()}</div>
            </div>
            <div className={cn("p-4 rounded-xl bg-surface-container transition-transform group-hover:scale-110", stat.color)}>
              <stat.icon size={24} />
            </div>
          </motion.div>
        ))}
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            Recent Deployments
            <span className="w-6 h-6 rounded-full bg-surface-container-high text-[10px] flex items-center justify-center font-bold">{projects.length}</span>
          </h2>
          <button className="text-primary text-sm font-semibold hover:underline flex items-center gap-1">
            View All Projects <ArrowUpRight size={14} />
          </button>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 xl:grid-cols-2 gap-4"
        >
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              variants={item}
              className="p-5 rounded-xl bg-surface-container-lowest border border-outline-variant hover:border-primary/50 transition-all group flex gap-4 cursor-pointer"
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                project.status === 'HEALTHY' ? 'bg-emerald-50 text-emerald-600' : 
                project.status === 'BUILDING' ? 'bg-amber-50 text-amber-600' : 
                'bg-rose-50 text-rose-600'
              )}>
                <Activity size={24} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-lg text-on-surface truncate pr-4">{project.name}</h3>
                  <button className="p-1 text-on-surface-variant hover:bg-surface-container rounded transition-colors">
                    <MoreVertical size={16} />
                  </button>
                </div>
                
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container text-[11px] font-bold text-on-surface-variant">
                    {getStatusIcon(project.status)}
                    <span className="uppercase tracking-wide">{project.status}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-on-surface-variant">
                    <Clock size={14} />
                    <span>{project.updated}</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs pt-4 border-t border-outline-variant/30">
                  <div className="flex items-center gap-2">
                    <span className="text-on-surface-variant">Release:</span>
                    <span className="font-mono font-medium text-primary">{project.version}</span>
                  </div>
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="w-6 h-6 rounded-full border-2 border-surface-container-lowest bg-surface-container flex items-center justify-center text-[10px] font-bold overflow-hidden">
                         <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${project.id}${i}`} alt="user" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default Dashboard;
