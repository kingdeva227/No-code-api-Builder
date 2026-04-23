import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Database, 
  Plus, 
  Trash2, 
  Type, 
  ToggleLeft, 
  Braces, 
  ChevronRight, 
  Save,
  Grid2x2,
  ListFilter
} from 'lucide-react';
import { SchemaField } from '../types';
import { cn } from '../lib/utils';

const SchemaDesigner = () => {
  const [schemas, setSchemas] = useState<{name: string, fields: SchemaField[]}[]>([
    {
      name: 'UserProfile',
      fields: [
        { id: 'f_1', name: 'id', type: 'String', required: true },
        { id: 'f_2', name: 'email', type: 'String', required: true },
        { id: 'f_3', name: 'fullName', type: 'String', required: false },
        { id: 'f_4', name: 'preferences', type: 'Object', required: false },
      ]
    },
    {
      name: 'Transaction',
      fields: [
        { id: 'f_5', name: 'tx_id', type: 'String', required: true },
        { id: 'f_6', name: 'amount', type: 'Number', required: true },
        { id: 'f_7', name: 'success', type: 'Boolean', required: true },
      ]
    }
  ]);

  const [activeSchema, setActiveSchema] = useState(0);

  const getFieldIcon = (type: SchemaField['type']) => {
    switch (type) {
      case 'String': return <Type size={14} className="text-blue-500" />;
      case 'Number': return <span className="text-[10px] font-bold text-emerald-500 font-mono">123</span>;
      case 'Boolean': return <ToggleLeft size={14} className="text-amber-500" />;
      case 'Object': return <Braces size={14} className="text-purple-500" />;
      case 'Array': return <ListFilter size={14} className="text-rose-500" />;
    }
  };

  return (
    <div className="space-y-6">
      <header className="flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 text-primary text-xs font-bold uppercase tracking-wider mb-1">
            <Database size={14} />
            Data Modeling
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-on-surface">Schema Architect</h1>
          <p className="text-on-surface-variant mt-1">Design complex data models with type-safe fields and relationships.</p>
        </div>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 bg-surface-container-highest text-on-surface px-4 py-2 rounded-lg font-semibold hover:bg-outline-variant transition-all border border-outline-variant">
            <Save size={18} />
            Save Changes
          </button>
          <button className="flex items-center gap-2 bg-primary text-on-primary px-4 py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-lg shadow-primary/20">
            <Plus size={18} />
            New Model
          </button>
        </div>
      </header>

      <div className="flex h-[calc(100vh-220px)] gap-6">
        {/* Schema List */}
        <div className="w-80 shrink-0 flex flex-col h-full bg-surface-container-low border border-outline-variant rounded-2xl overflow-hidden">
          <div className="p-4 border-b border-outline-variant bg-surface-container-low/50">
            <h3 className="text-xs font-bold uppercase text-on-surface-variant/60 tracking-widest">Active Models</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {schemas.map((schema, i) => (
              <button
                key={schema.name}
                onClick={() => setActiveSchema(i)}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-xl transition-all group",
                  activeSchema === i 
                    ? "bg-primary text-on-primary shadow-sm" 
                    : "text-on-surface-variant hover:bg-surface-container"
                )}
              >
                <div className="flex items-center gap-3">
                  <Grid2x2 size={18} className={activeSchema === i ? "text-on-primary" : "text-primary"} />
                  <span className="font-bold">{schema.name}</span>
                </div>
                <ChevronRight size={16} className={cn("opacity-40 transition-transform", activeSchema === i && "rotate-90 opacity-100")} />
              </button>
            ))}
          </div>
        </div>

        {/* Schema Editor */}
        <div className="flex-1 flex flex-col bg-surface-container-lowest border border-outline-variant rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-outline-variant flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">{schemas[activeSchema].name}</h2>
              <p className="text-xs text-on-surface-variant mt-1 font-mono">Entity identifier: {schemas[activeSchema].name.toLowerCase()}</p>
            </div>
            <button className="flex items-center gap-2 text-sm font-semibold text-primary hover:bg-primary/5 px-3 py-1.5 rounded-lg transition-all">
              <Plus size={16} /> Add Field
            </button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low/30 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">
                  <th className="px-6 py-3 font-bold border-b border-outline-variant/30">Field Name</th>
                  <th className="px-6 py-3 font-bold border-b border-outline-variant/30">Type</th>
                  <th className="px-6 py-3 font-bold border-b border-outline-variant/30 text-center">Required</th>
                  <th className="px-6 py-3 font-bold border-b border-outline-variant/30">Validation</th>
                  <th className="px-6 py-3 font-bold border-b border-outline-variant/30 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/30">
                {schemas[activeSchema].fields.map((field) => (
                  <motion.tr 
                    key={field.id}
                    layout
                    className="group hover:bg-surface-container-low/20 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="font-mono text-sm font-semibold text-on-surface">{field.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-xs font-medium bg-surface-container px-2 py-1 rounded border border-outline-variant/50 w-fit">
                        {getFieldIcon(field.type)}
                        {field.type}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center">
                        <div className={cn(
                          "w-4 h-4 rounded-full border-2 flex items-center justify-center",
                          field.required ? "border-primary bg-primary text-on-primary" : "border-outline-variant"
                        )}>
                          {field.required && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-[11px] text-on-surface-variant italic">No constraints</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-on-surface-variant hover:text-rose-500 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SchemaDesigner;
