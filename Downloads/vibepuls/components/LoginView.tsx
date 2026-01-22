
import React from 'react';

const LoginView: React.FC = () => {
  const CLIENT_ID = (import.meta as any).env?.VITE_SPOTIFY_CLIENT_ID || "BITTE_CLIENT_ID_EINTRAGEN";
  
  const REDIRECT_URI = window.location.origin + window.location.pathname;
  const SCOPES = [
    "streaming",
    "user-read-email",
    "user-read-private",
    "user-read-playback-state",
    "user-modify-playback-state"
  ].join(" ");

  const AUTH_URL = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=token&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(SCOPES)}`;

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-center space-y-8 relative overflow-hidden font-sans">
      {/* Animierter Hintergrund-Aura */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[150px] animate-pulse delay-1000" />
      
      <div className="z-10 max-w-2xl w-full glass p-12 rounded-[3rem] border border-white/10 shadow-2xl space-y-8 transition-all hover:border-white/20">
        <div className="relative group">
          <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
          <div className="w-24 h-24 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl mx-auto flex items-center justify-center shadow-2xl relative rotate-3 group-hover:rotate-6 transition-transform">
            <svg className="w-14 h-14 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl font-black tracking-tighter bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
            VibePulse <span className="text-indigo-500">AI</span>
          </h1>
          <p className="text-slate-400 text-xl font-light max-w-md mx-auto leading-relaxed">
            Dein intelligenter Homeserver-Begleiter, der deine Musik an deine Emotionen anpasst.
          </p>
        </div>

        <div className="pt-4">
          {CLIENT_ID === "BITTE_CLIENT_ID_EINTRAGEN" ? (
            <div className="p-6 bg-red-500/10 border border-red-500/30 rounded-3xl text-red-200 text-sm animate-bounce">
              <p className="font-bold text-lg mb-1">Konfiguration fehlt!</p>
              <p className="opacity-80">Setze die <b>VITE_SPOTIFY_CLIENT_ID</b> in deiner .env Datei.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-4">
              <a 
                href={AUTH_URL}
                className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white text-black font-bold rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(255,255,255,0.1)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-[#1DB954] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10 flex items-center gap-3 group-hover:text-white transition-colors">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.508 17.302c-.223.367-.703.484-1.07.261-2.915-1.782-6.586-2.185-10.912-1.196-.42.096-.837-.168-.933-.588-.096-.42.168-.837.588-.933 4.743-1.083 8.805-.623 12.066 1.37.367.223.484.703.261 1.07zm1.47-3.26c-.28.456-.878.602-1.334.322-3.337-2.05-8.423-2.643-12.37-1.446-.51.155-1.05-.138-1.206-.648-.155-.51.138-1.05.648-1.206 4.516-1.37 10.12-.708 13.94 1.637.456.28.602.878.322 1.334zm.135-3.41c-4.004-2.378-10.608-2.6-14.437-1.437-.615.187-1.264-.17-1.45-.785-.187-.615.17-1.264.785-1.45 4.398-1.334 11.684-1.066 16.3 1.674.552.327.738 1.036.41 1.588-.328.552-1.037.738-1.588.41z"/></svg>
                  Spotify verbinden
                </span>
              </a>
              <p className="text-slate-500 text-xs tracking-widest uppercase">Safe & Encrypted Session</p>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-12 flex gap-6 text-slate-600 font-medium">
        <span className="flex items-center gap-2 border-b border-transparent hover:border-slate-800 pb-1 transition-all cursor-default">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          Docker Optimized
        </span>
        <span className="flex items-center gap-2 border-b border-transparent hover:border-slate-800 pb-1 transition-all cursor-default">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
          Gemini 3 Flash
        </span>
      </div>
    </div>
  );
};

export default LoginView;
