import Link from 'next/link';
import { FileCheck, Sparkles, Activity } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-400 shadow-lg shadow-indigo-500/20">
            <FileCheck className="h-6 w-6 text-white" />
          </div>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              ResuMatch AI
            </span>
          </Link>
        </div>
        
        <div className="flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
            Dashboard
          </Link>
          <Link href="/about" className="text-sm font-medium text-slate-300 transition-colors hover:text-white">
            About
          </Link>
          
          <div className="flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
            <Activity className="h-3.5 w-3.5 animate-pulse" />
            <span>Groq Connected</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
