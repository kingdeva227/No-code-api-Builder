import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';
import Dashboard from './pages/Dashboard';
import ApiBuilder from './pages/ApiBuilder';
import SchemaDesigner from './pages/SchemaDesigner';
import Testing from './pages/Testing';
import BuildGenerate from './pages/BuildGenerate';

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Topbar />
          <main className="flex-1 overflow-y-auto bg-surface-dim/20">
            <div className="max-w-7xl mx-auto p-8">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/builder" element={<ApiBuilder />} />
                <Route path="/schema" element={<SchemaDesigner />} />
                <Route path="/database" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">Database Connectivity</h2><p className="mt-2 text-on-surface-variant">Database configuration service is starting...</p></div>} />
                <Route path="/testing" element={<Testing />} />
                <Route path="/build" element={<BuildGenerate />} />
                <Route path="/settings" element={<div className="p-8 text-center"><h2 className="text-2xl font-bold">System Settings</h2><p className="mt-2 text-on-surface-variant">Architecture preferences and global flags.</p></div>} />
              </Routes>
            </div>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
