
export interface UserMood {
  emotion: string;
  confidence: number;
  explanation: string;
  suggestedGenres: string[];
  colorTheme: string;
}

export interface TrackInfo {
  id: string;
  name: string;
  artist: string;
  albumArt: string;
  isPlaying: boolean;
  progressMs: number;
  durationMs: number;
}

export interface SpotifyAuth {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
}
