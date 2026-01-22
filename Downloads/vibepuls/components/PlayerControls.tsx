
import React, { useState, useEffect } from 'react';
import { TrackInfo } from '../types';

interface PlayerControlsProps {
  accessToken: string;
  onTrackChange: (track: TrackInfo | null) => void;
  moodColor?: string;
}

const PlayerControls: React.FC<PlayerControlsProps> = ({ accessToken, onTrackChange, moodColor = '#6366f1' }) => {
  const [player, setPlayer] = useState<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<any>(null);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://sdk.scdn.co/spotify-player.js";
    script.async = true;
    document.body.appendChild(script);

    (window as any).onSpotifyWebPlaybackSDKReady = () => {
      const p = new (window as any).Spotify.Player({
        name: 'VibePulse AI Player',
        getOAuthToken: (cb: any) => cb(accessToken),
        volume: 0.5
      });

      setPlayer(p);

      p.addListener('ready', ({ device_id }: { device_id: string }) => {
        setIsReady(true);
      });

      p.addListener('player_state_changed', (state: any) => {
        if (!state) return;
        setCurrentTrack(state.track_window.current_track);
        setIsPaused(state.paused);
        
        onTrackChange({
          id: state.track_window.current_track.id,
          name: state.track_window.current_track.name,
          artist: state.track_window.current_track.artists[0].name,
          albumArt: state.track_window.current_track.album.images[0].url,
          isPlaying: !state.paused,
          progressMs: state.position,
          durationMs: state.duration
        });
      });

      p.connect();
    };

    return () => {
      if (player) player.disconnect();
    };
  }, [accessToken]);

  const togglePlay = () => player?.togglePlay();
  const nextTrack = () => player?.nextTrack();
  const prevTrack = () => player?.previousTrack();

  return (
    <div className="bg-white/10 backdrop-blur-2xl px-10 py-6 rounded-[3rem] border border-white/20 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] flex items-center justify-between gap-8 group">
      {/* Visual Indicator of Track Progress (Subtle) */}
      <div className="absolute bottom-0 left-10 right-10 h-0.5 bg-white/5 overflow-hidden rounded-full">
        <div 
          className="h-full transition-all duration-1000 ease-linear"
          style={{ 
            backgroundColor: moodColor, 
            width: currentTrack ? '40%' : '0%', // Mockup: Logic for real progress could be added
            boxShadow: `0 0 10px ${moodColor}`
          }}
        />
      </div>

      <div className="flex items-center gap-10">
        <button onClick={prevTrack} className="text-white/40 hover:text-white transition-colors">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6 6h2v12H6zm3.5 6L19 18V6z"/></svg>
        </button>
        
        <button 
          onClick={togglePlay} 
          disabled={!isReady}
          className="w-20 h-20 rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-90 shadow-2xl relative overflow-hidden"
        >
          <div 
            className="absolute inset-0 opacity-80 group-hover:opacity-100 transition-opacity"
            style={{ backgroundColor: moodColor }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent" />
          
          {isPaused ? (
            <svg className="w-10 h-10 text-white ml-2 relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          ) : (
            <svg className="w-10 h-10 text-white relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
          )}
        </button>

        <button onClick={nextTrack} className="text-white/40 hover:text-white transition-colors">
          <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/></svg>
        </button>
      </div>

      <div className="hidden md:flex flex-col items-end">
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/30 mb-1">Speaker Volume</span>
        <div className="w-32 h-1 bg-white/5 rounded-full overflow-hidden">
          <div className="w-1/2 h-full bg-white/20" />
        </div>
      </div>
    </div>
  );
};

export default PlayerControls;
