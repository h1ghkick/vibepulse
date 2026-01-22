
import React from 'react';
import { UserMood } from '../types';

interface NavigationProps {
  onLogout: () => void;
  mood: UserMood | null;
}

const Navigation: React.FC<NavigationProps> = ({ onLogout, mood }) => {
  return (
    <nav className="w-full md:w-20 bg-slate-900/50 border-b md:border-b-0 md:border-r border-white/5 flex md:flex-col items-center py-4 md:py-8 justify-between px-4 md:px-0 z-20">
      <div className="flex md:flex-col items-center gap-8">
        <div 
          className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-lg transition-colors duration-1000"
          style={{ backgroundColor: mood?.colorTheme || '#4f46e5' }}
        >
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
        </div>

        <div className="hidden md:flex flex-col gap-6">
          <NavItem icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} active />
          <NavItem icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>} />
          <NavItem icon={<svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>} />
        </div>
      </div>

      <button 
        onClick={onLogout}
        className="p-3 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-2xl transition-all"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
      </button>
    </nav>
  );
};

const NavItem: React.FC<{ icon: React.ReactNode, active?: boolean }> = ({ icon, active }) => (
  <button className={`p-3 rounded-2xl transition-all ${active ? 'bg-indigo-500/10 text-indigo-400' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}>
    {icon}
  </button>
);

export default Navigation;
