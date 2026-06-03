import { createContext } from 'react';
import type { Track } from '../types/track';

export interface AudioPlayerContextValue {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isLoading: boolean;
  error: string | null;
  isFullPlayerOpen: boolean;
  playbackQueue: Track[];
  setPlaylist: (list: Track[]) => void;
  playFromList: (track: Track, list: Track[]) => void;
  togglePlayPause: () => void;
  seek: (time: number) => void;
  playNext: () => void;
  playPrev: () => void;
  setFullPlayerOpen: (open: boolean) => void;
  fadeOutAndStop: () => void;
  clearError: () => void;
}

export const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);
