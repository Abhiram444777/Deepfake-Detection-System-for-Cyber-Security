import React from 'react';
import { Shield, Lock } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-6 transition-all duration-300">
      <nav className="max-w-7xl mx-auto flex items-center justify-between glass px-6 py-3 rounded-xl">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-slate-800 rounded-lg">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-lg font-semibold tracking-tight text-white leading-none">
              Sentinel
            </h1>
            <span className="text-[10px] text-slate-500 font-medium">Deepfake Detection</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#" className="hover:text-white transition-colors">Technology</a>
          <a href="#" className="hover:text-white transition-colors">History</a>
          <a href="#" className="hover:text-white transition-colors">API</a>
          <button className="flex items-center gap-2 px-6 py-2 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all">
            <Lock className="w-4 h-4" />
            <span>Secure Login</span>
          </button>
        </div>
      </nav>
    </header>
  );
}
