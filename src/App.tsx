import React from 'react';
import useStore from './store/useStore';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './components/layout/Dashboard';
import FileUploader from './components/data/FileUploader';

export default function App() {
  const view = useStore((s) => s.view);

  return (
    <div className="h-screen flex flex-col bg-surface overflow-hidden">
      <Header />
      {view === 'upload' ? (
        <FileUploader />
      ) : (
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <Dashboard />
        </div>
      )}
    </div>
  );
}
