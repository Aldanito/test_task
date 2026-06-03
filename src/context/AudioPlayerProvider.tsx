import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { tracks } from '../data/tracks';
import { getAdjacentTrack } from '../helpers/getAdjacentTrack';
import { mergePlayingTrackIntoQueue } from '../helpers/mergePlayingTrackIntoQueue';
import { attachAudioGain } from '../helpers/attachAudioGain';
import { useVolumeFade } from '../hooks/useVolumeFade';
import type { Track } from '../types/track';
import { AudioPlayerContext, type AudioPlayerContextValue } from './audioPlayerContext';

const DEFAULT_VOLUME = 1;

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadGenerationRef = useRef(0);
  const playbackQueueRef = useRef<Track[]>(tracks);
  const playNextRef = useRef<() => void>(() => {});
  const currentTrackRef = useRef<Track | null>(null);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isFullPlayerOpen, setIsFullPlayerOpen] = useState(false);
  const [playbackQueue, setPlaybackQueueState] = useState<Track[]>(tracks);

  const { fadeOut, clearFade } = useVolumeFade();

  const syncPlaybackQueue = useCallback((list: Track[]) => {
    const queue = mergePlayingTrackIntoQueue(list, currentTrackRef.current);
    playbackQueueRef.current = queue;
    setPlaybackQueueState(queue);
  }, []);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.volume = DEFAULT_VOLUME;
      audioRef.current.preload = 'auto';
      audioRef.current.setAttribute('playsinline', 'true');
      audioRef.current.setAttribute('webkit-playsinline', 'true');
      attachAudioGain(audioRef.current);
    }
    return audioRef.current;
  }, []);

  const loadAndPlay = useCallback(
    (track: Track, generation: number) => {
      const audio = getAudio();
      clearFade(audio);
      setIsLoading(true);
      setError(null);
      setCurrentTrack(track);
      currentTrackRef.current = track;

      const cleanupListeners = () => {
        audio.removeEventListener('canplay', onCanPlay);
        audio.removeEventListener('error', onLoadError);
      };

      const onCanPlay = () => {
        cleanupListeners();
        if (loadGenerationRef.current !== generation) return;

        const graph = attachAudioGain(audio);
        void graph.context
          .resume()
          .then(() => audio.play())
          .then(() => {
            if (loadGenerationRef.current === generation) {
              setIsPlaying(true);
              setIsLoading(false);
            }
          })
          .catch(() => {
            if (loadGenerationRef.current === generation) {
              setIsPlaying(false);
              setIsLoading(false);
              setError('Не удалось воспроизвести. Нажмите play ещё раз.');
            }
          });
      };

      const onLoadError = () => {
        cleanupListeners();
        if (loadGenerationRef.current !== generation) return;
        setIsLoading(false);
        setIsPlaying(false);
        setError('Не удалось загрузить трек');
      };

      audio.addEventListener('canplay', onCanPlay);
      audio.addEventListener('error', onLoadError);
      audio.src = track.audioUrl;
      audio.load();
    },
    [clearFade, getAudio],
  );

  const togglePlayPause = useCallback(() => {
    const audio = getAudio();
    if (!currentTrack) return;

    if (audio.paused) {
      if (!audio.src || !audio.src.includes(currentTrack.audioUrl)) {
        const generation = ++loadGenerationRef.current;
        loadAndPlay(currentTrack, generation);
        return;
      }
      const graph = attachAudioGain(audio);
      void graph.context
        .resume()
        .then(() => audio.play())
        .then(() => setIsPlaying(true))
        .catch(() => setError('Не удалось воспроизвести'));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  }, [currentTrack, getAudio, loadAndPlay]);

  const playTrack = useCallback(
    (track: Track) => {
      if (currentTrack?.id === track.id) {
        togglePlayPause();
        return;
      }
      const generation = ++loadGenerationRef.current;
      loadAndPlay(track, generation);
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

  const setPlaylist = useCallback(
    (list: Track[]) => {
      syncPlaybackQueue(list);
    },
    [syncPlaybackQueue],
  );

  const playNext = useCallback(() => {
    if (!currentTrack) return;
    const next = getAdjacentTrack(playbackQueueRef.current, currentTrack.id, 'next');
    if (next) {
      const generation = ++loadGenerationRef.current;
      loadAndPlay(next, generation);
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
    const prev = getAdjacentTrack(playbackQueueRef.current, currentTrack.id, 'prev');
    if (prev) {
      const generation = ++loadGenerationRef.current;
      loadAndPlay(prev, generation);
    } else {
      audio.currentTime = 0;
      setCurrentTime(0);
    }
  }, [currentTrack, getAudio, loadAndPlay]);

  useEffect(() => {
    playNextRef.current = playNext;
  }, [playNext]);

  const playFromList = useCallback(
    (track: Track, list: Track[]) => {
      setPlaylist(list);
      const isNewTrack = currentTrack?.id !== track.id;
      playTrack(track);
      if (isNewTrack) {
        setIsFullPlayerOpen(true);
      }
    },
    [currentTrack?.id, playTrack, setPlaylist],
  );

  const fadeOutAndStop = useCallback(() => {
    const audio = getAudio();
    fadeOut(audio, () => {
      setIsPlaying(false);
      setCurrentTime(audio.currentTime);
    });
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
    const onEnded = () => playNextRef.current();
    const onWaiting = () => setIsLoading(true);
    const onCanPlay = () => {
      setIsLoading(false);
      if (Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
      }
    };
    const onError = () => {
      setIsLoading(false);
      setIsPlaying(false);
      setError('Не удалось загрузить трек');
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
    };
  }, [getAudio]);

  const value: AudioPlayerContextValue = {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    isLoading,
    error,
    isFullPlayerOpen,
    playbackQueue,
    setPlaylist,
    playFromList,
    togglePlayPause,
    seek,
    playNext,
    playPrev,
    setFullPlayerOpen,
    fadeOutAndStop,
    clearError,
  };

  return (
    <AudioPlayerContext.Provider value={value}>{children}</AudioPlayerContext.Provider>
  );
}
