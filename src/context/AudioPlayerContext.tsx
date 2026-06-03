import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { tracks } from '../data/tracks';
import { getAdjacentTrack } from '../helpers/getAdjacentTrack';
import { useVolumeFade } from '../hooks/useVolumeFade';
import type { QueueSource, Track } from '../types/track';

interface AudioPlayerContextValue {
  currentTrack: Track | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  isLoading: boolean;
  error: string | null;
  isFullPlayerOpen: boolean;
  playlist: Track[];
  queueSource: QueueSource;
  defaultVolume: number;
  setPlaylist: (list: Track[], source: QueueSource) => void;
  playTrack: (track: Track) => void;
  togglePlayPause: () => void;
  seek: (time: number) => void;
  playNext: () => void;
  playPrev: () => void;
  setFullPlayerOpen: (open: boolean) => void;
  fadeOutAndStop: () => void;
  clearError: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

const DEFAULT_VOLUME = 1;

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadGenerationRef = useRef(0);
  const playlistRef = useRef<Track[]>(tracks);
  const queueSourceRef = useRef<QueueSource>('library');

  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFullPlayerOpen, setIsFullPlayerOpen] = useState(false);
  const [playlist, setPlaylistState] = useState<Track[]>(tracks);
  const [queueSource, setQueueSource] = useState<QueueSource>('library');

  const { fadeOut, clearFade } = useVolumeFade();

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = DEFAULT_VOLUME;
      audioRef.current.preload = 'metadata';
    }
    return audioRef.current;
  }, []);

  const loadAndPlay = useCallback(
    async (track: Track, generation: number) => {
      const audio = getAudio();
      clearFade();
      setIsLoading(true);
      setError(null);
      setCurrentTrack(track);
      audio.src = track.audioUrl;
      audio.load();

      try {
        await audio.play();
        if (loadGenerationRef.current === generation) {
          setIsPlaying(true);
          setIsLoading(false);
        }
      } catch {
        if (loadGenerationRef.current === generation) {
          setIsPlaying(false);
          setIsLoading(false);
          if (audio.error) {
            setError('Не удалось загрузить трек');
          }
        }
      }
    },
    [clearFade, getAudio],
  );

  const togglePlayPause = useCallback(() => {
    const audio = getAudio();
    if (!currentTrack) return;

    if (audio.paused) {
      void audio.play().then(() => setIsPlaying(true)).catch(() => {
        setError('Не удалось воспроизвести');
      });
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentTrack, getAudio]);

  const playTrack = useCallback(
    (track: Track) => {
      if (currentTrack?.id === track.id) {
        togglePlayPause();
        return;
      }
      const generation = ++loadGenerationRef.current;
      void loadAndPlay(track, generation);
    },
    [currentTrack?.id, loadAndPlay, togglePlayPause],
  );

  const seek = useCallback(
    (time: number) => {
      const audio = getAudio();
      if (!Number.isFinite(audio.duration)) return;
      audio.currentTime = Math.max(0, Math.min(time, audio.duration));
      setCurrentTime(audio.currentTime);
    },
    [getAudio],
  );

  const setPlaylist = useCallback((list: Track[], source: QueueSource) => {
    playlistRef.current = list;
    queueSourceRef.current = source;
    setPlaylistState(list);
    setQueueSource(source);
  }, []);

  const playNext = useCallback(() => {
    if (!currentTrack) return;
    const next = getAdjacentTrack(playlistRef.current, currentTrack.id, 'next');
    if (next) {
      const generation = ++loadGenerationRef.current;
      void loadAndPlay(next, generation);
    } else {
      const audio = getAudio();
      audio.pause();
      audio.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [currentTrack, getAudio, loadAndPlay]);

  const playPrev = useCallback(() => {
    if (!currentTrack) return;
    const audio = getAudio();
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    const prev = getAdjacentTrack(playlistRef.current, currentTrack.id, 'prev');
    if (prev) {
      const generation = ++loadGenerationRef.current;
      void loadAndPlay(prev, generation);
    } else {
      audio.currentTime = 0;
      setCurrentTime(0);
    }
  }, [currentTrack, getAudio, loadAndPlay]);

  const fadeOutAndStop = useCallback(() => {
    const audio = getAudio();
    fadeOut(audio, () => {
      setIsPlaying(false);
      setCurrentTime(0);
    }, DEFAULT_VOLUME);
  }, [fadeOut, getAudio]);

  const clearError = useCallback(() => setError(null), []);

  const setFullPlayerOpen = useCallback((open: boolean) => {
    setIsFullPlayerOpen(open);
  }, []);

  useEffect(() => {
    const audio = getAudio();

    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onLoadedMetadata = () => {
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onEnded = () => playNext();
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => {
      setIsLoading(false);
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onError = () => {
      const gen = loadGenerationRef.current;
      setIsLoading(false);
      setIsPlaying(false);
      setError('Не удалось загрузить трек');
      void gen;
    };
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('waiting', onWaiting);
    audio.addEventListener('canplay', onCanPlay);
    audio.addEventListener('error', onError);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('waiting', onWaiting);
      audio.removeEventListener('canplay', onCanPlay);
      audio.removeEventListener('error', onError);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.pause();
      audio.src = '';
    };
  }, [getAudio, playNext]);

  const value: AudioPlayerContextValue = {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    isLoading,
    error,
    isFullPlayerOpen,
    playlist,
    queueSource,
    defaultVolume: DEFAULT_VOLUME,
    setPlaylist,
    playTrack,
    togglePlayPause,
    seek,
    playNext,
    playPrev,
    setFullPlayerOpen,
    fadeOutAndStop,
    clearError,
  };

  return (
    <AudioPlayerContext.Provider value={value}>
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer(): AudioPlayerContextValue {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioPlayerProvider');
  }
  return ctx;
}
