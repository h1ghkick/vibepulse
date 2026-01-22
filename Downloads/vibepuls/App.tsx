
import React, { useState, useEffect } from 'react';
import { UserMood, TrackInfo, SpotifyAuth } from './types';
import Navigation from './components/Navigation';
import Visualizer from './components/Visualizer';
import MoodAnalyzer from './components/MoodAnalyzer';
import PlayerControls from './components/PlayerControls';
import RecommendationHub from './components/RecommendationHub';
import LoginView from './components/LoginView';

const App: React.FC = () => {
  const [auth, setAuth] = useState<SpotifyAuth | null>(null);
  const [mood, setMood] = useState<UserMood | null>(null);
  const [currentTrack, setCurrentTrack] = useState<TrackInfo | null>(null);
  const [isAnalyzerActive, setIsAnalyzerActive] = useState(false);

  useEffect(() => {
    const hash = window.location.hash
      .substring(1)
      .split('&')
      .reduce((initial: any, item) => {
        if (item) {
          const parts = item.split('=');
          initial[parts[0]] = decodeURIComponent(parts[1]);
        }
        return initial;
      }, {});

    if (hash.access_token) {
      setAuth({ accessToken: hash.access_token });
      window.location.hash = "";
    }
  }, []);

  const handleMoodUpdate = (newMood: UserMood) => {
    setMood(newMood);
  };

  const handleLogout = () => {
    setAuth(null);
    setMood(null);
    setCurrentTrack(null);
  };

  if (!auth) {
    return <LoginView />;
  }

  const activeThemeColor = mood?.colorTheme || '#4f46e5';

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 flex flex-col md:flex-row overflow-hidden selection:bg-indigo-500/30">
      {/* Immersive Mood Background Aura */}
      <div 
        className="fixed inset-0 pointer-events-none transition-all duration-[3000ms] ease-in-out opacity-40 blur-[120px] z-0"
        style={{ 
          background: `radial-gradient(circle at 50% 50%, ${activeThemeColor} 0%, transparent 70%), 
                      radial-gradient(circle at 10% 10%, ${activeThemeColor} 0%, transparent 40%),
                      radial-gradient(circle at 90% 90%, ${activeThemeColor} 0%, transparent 40%)` 
        }}
      />

      <Navigation onLogout={handleLogout} mood={mood} />

      <main className="flex-1 relative flex flex-col items-center justify-start p-4 md:p-8 space-y-6 overflow-y-auto z-10 custom-scrollbar">
        <div className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 items-start">
          
          {/* Main Stage Area */}
          <div className="flex-1 w-full flex flex-col space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <header className="flex items-center justify-between bg-white/5 backdrop-blur-md px-8 py-5 rounded-[2rem] border border-white/10">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div 
                    className="absolute inset-0 blur-lg opacity-50 rounded-full transition-colors duration-1000"
                    style={{ backgroundColor: activeThemeColor }}
                  />
                  <h1 className="relative text-3xl font-black tracking-tighter">VibePulse</h1>
                </div>
                <div className="h-4 w-px bg-white/10 mx-2" />
                <p className="text-slate-400 text-sm font-medium italic truncate max-w-[200px] md:max-w-md">
                  {mood?.explanation || 'Ready to analyze your vibe...'}
                </p>
              </div>
              
              <button 
                onClick={() => setIsAnalyzerActive(!isAnalyzerActive)}
                className="group relative flex items-center gap-3 px-5 py-2.5 rounded-xl font-bold transition-all overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/5 group-hover:bg-white/10 transition-colors" />
                <div className="w-2 h-2 rounded-full relative">
                   <div className={`absolute inset-0 rounded-full ${isAnalyzerActive ? 'bg-red-500 animate-ping' : 'bg-indigo-500 animate-pulse'}`} />
                   <div className={`relative w-2 h-2 rounded-full ${isAnalyzerActive ? 'bg-red-500' : 'bg-indigo-500'}`} />
                </div>
                <span className="relative text-xs uppercase tracking-widest">
                  {isAnalyzerActive ? 'Live Syncing' : 'Start AI Sync'}
                </span>
              </button>
            </header>

            {/* Visualizer & Camera Hub */}
            <div className="relative w-full aspect-[16/9] md:aspect-[21/9] rounded-[3rem] overflow-hidden group shadow-2xl border border-white/10">
              <Visualizer isPlaying={currentTrack?.isPlaying ?? false} mood={mood} />
              
              {/* Floating Camera Monitor */}
              <div className={`absolute top-6 right-6 transition-all duration-700 ${isAnalyzerActive ? 'scale-100 opacity-100' : 'scale-75 opacity-0 pointer-events-none'}`}>
                <MoodAnalyzer onMoodDetected={handleMoodUpdate} isActive={isAnalyzerActive} themeColor={activeThemeColor} />
              </div>

              {/* Floating Track Info Overlay */}
              <div className="absolute bottom-8 left-8 flex items-center gap-6 p-4 pr-8 bg-black/40 backdrop-blur-xl rounded-3xl border border-white/10 animate-in slide-in-from-left-8 duration-700">
                 {currentTrack?.albumArt && (
                   <div className="relative">
                     <div className="absolute inset-0 blur-xl opacity-40 animate-pulse" style={{ backgroundColor: activeThemeColor }} />
                     <img src={currentTrack.albumArt} className="w-16 h-16 rounded-2xl relative z-10 shadow-2xl animate-spin-slow" alt="" />
                   </div>
                 )}
                 <div>
                   <h2 className="text-xl font-bold tracking-tight text-white">{currentTrack?.name || 'Waiting for Track'}</h2>
                   <p className="text-sm font-medium text-white/50">{currentTrack?.artist || 'Open Spotify to begin'}</p>
                 </div>
              </div>
            </div>

            {/* Floating Player Controls */}
            <div className="w-full flex justify-center mt-[-40px] relative z-20">
              <div className="w-full max-w-2xl transform transition-transform hover:scale-[1.02]">
                <PlayerControls 
                  accessToken={auth.accessToken} 
                  onTrackChange={setCurrentTrack} 
                  moodColor={activeThemeColor}
                />
              </div>
            </div>
          </div>

          {/* Statistics Sidebar */}
          <div className="w-full lg:w-[380px] space-y-6 animate-in fade-in slide-in-from-right-4 duration-1000 delay-200">
            <div className="glass p-8 rounded-[2.5rem] border border-white/5 relative overflow-hidden">
               {/* Inner glow shadow based on mood */}
               <div 
                 className="absolute inset-0 pointer-events-none transition-all duration-1000 opacity-5"
                 style={{ boxShadow: `inset 0 0 80px ${activeThemeColor}` }} 
               />
               
               <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-slate-500 mb-8 border-b border-white/5 pb-4">
                 Emotional Spectrum
               </h3>
              
              {mood ? (
                <div className="space-y-8">
                  <div>
                    <div className="flex items-baseline justify-between mb-2">
                      <span className="text-5xl capitalize font-black tracking-tighter">
                        {mood.emotion}
                      </span>
                      <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                        {(mood.confidence * 100).toFixed(0)}% Match
                      </span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className="h-full transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(255,255,255,0.3)]" 
                        style={{ width: `${mood.confidence * 100}%`, backgroundColor: activeThemeColor }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {mood.suggestedGenres.map(g => (
                      <div key={g} className="px-4 py-3 rounded-2xl bg-white/5 border border-white/5 text-[10px] font-black uppercase tracking-widest text-center hover:bg-white/10 transition-colors">
                        {g}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="py-20 flex flex-col items-center justify-center text-slate-600 space-y-6">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-2 border-slate-800 border-dashed rounded-full animate-spin-slow" />
                    <div className="absolute inset-3 border-2 border-slate-700 border-dashed rounded-full animate-spin" style={{ animationDirection: 'reverse' }} />
                  </div>
                  <p className="text-[10px] uppercase tracking-[0.2em] font-bold">Scanning for Aura...</p>
                </div>
              )}
            </div>

            <RecommendationHub mood={mood} />
          </div>
        </div>
      </main>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 5px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 10px; }
        .animate-spin-slow { animation: spin 12s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default App;
