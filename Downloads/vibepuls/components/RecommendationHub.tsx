
import React from 'react';
import { UserMood } from '../types';

interface RecommendationHubProps {
  mood: UserMood | null;
}

const RecommendationHub: React.FC<RecommendationHubProps> = ({ mood }) => {
  const recommendations = [
    { title: "Neon Nights", artist: "VibePulse Curated", type: "Playlist" },
    { title: "Mindful Beats", artist: "Zenith", type: "Album" },
    { title: "Pulse Wave", artist: "Electric Soul", type: "Track" }
  ];

  return (
    <div className="glass p-6 rounded-3xl flex-1 overflow-hidden flex flex-col">
      <h3 className="text-lg font-semibold mb-4 flex items-center justify-between">
        Recommendations
        <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-2 py-0.5 rounded-full">AI Powered</span>
      </h3>
      <div className="space-y-4">
        {recommendations.map((rec, i) => (
          <div key={i} className="flex items-center gap-3 p-2 hover:bg-white/5 rounded-2xl cursor-pointer transition-all group">
            <div 
              className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center group-hover:scale-105 transition-transform"
              style={{ borderLeft: `3px solid ${mood?.colorTheme || '#1e293b'}` }}
            >
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{rec.title}</p>
              <p className="text-xs text-slate-500">{rec.artist} • {rec.type}</p>
            </div>
            <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition-all">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        ))}
      </div>
      
      <div className="mt-6 pt-6 border-t border-white/5">
        <p className="text-[10px] text-slate-500 uppercase tracking-widest text-center">
          Powered by Gemini 3 Pro
        </p>
      </div>
    </div>
  );
};

export default RecommendationHub;