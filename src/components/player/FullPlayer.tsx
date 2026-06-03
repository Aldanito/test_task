import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useFavoritesContext } from '../../context/FavoritesContext';
import { useSleepTimer } from '../../hooks/useSleepTimer';
import { getQueueAdjacentTrack } from '../../helpers/getQueueAdjacentTrack';
import { CATEGORY_LABELS } from '../../types/track';
import { NowPlayingArt } from './NowPlayingArt';
import { PlayerControls } from './PlayerControls';
import { ShuffleButton } from './ShuffleButton';
import { ProgressBar } from './ProgressBar';
import { SleepTimerPanel } from './SleepTimerPanel';

export function FullPlayer() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    isLoading,
    error,
    isFullPlayerOpen,
    playbackQueue,
    isShuffle,
    togglePlayPause,
    toggleShuffle,
    seek,
    playNext,
    playPrev,
    setFullPlayerOpen,
    fadeOutAndStop,
    clearError,
  } = useAudioPlayer();

  const { isFavorite, toggleFavorite } = useFavoritesContext();

  const { remainingMs, startTimer, clearTimer } = useSleepTimer(() => {
    fadeOutAndStop();
  });

  if (!isFullPlayerOpen || !currentTrack) return null;

  const hasPrev =
    getQueueAdjacentTrack(playbackQueue, currentTrack.id, 'prev') !== null ||
    currentTime > 3;
  const hasNext =
    getQueueAdjacentTrack(playbackQueue, currentTrack.id, 'next') !== null;

  return (
    <div className="full-player-overlay" role="dialog" aria-modal="true" aria-label="Плеер">
      <button
        type="button"
        className="full-player-overlay__backdrop"
        aria-label="Свернуть плеер"
        onClick={() => setFullPlayerOpen(false)}
      />
      <div className="full-player">
        <button
          type="button"
          className="full-player__close"
          aria-label="Свернуть"
          onClick={() => setFullPlayerOpen(false)}
        >
          ⌄
        </button>

        <div className="full-player__art">
          <NowPlayingArt
            category={currentTrack.category}
            isPlaying={isPlaying && !isLoading}
          />
        </div>

        <div className="full-player__meta">
          <span className="full-player__badge">{CATEGORY_LABELS[currentTrack.category]}</span>
          <h2 className="full-player__title">{currentTrack.title}</h2>
          <p className="full-player__description">{currentTrack.description}</p>
        </div>

        {error && (
          <div className="full-player__error" role="alert">
            <p>{error}</p>
            <div className="full-player__error-actions">
              <button type="button" onClick={clearError}>
                Закрыть
              </button>
              <button type="button" onClick={playNext}>
                Следующий
              </button>
            </div>
          </div>
        )}

        <ProgressBar
          currentTime={currentTime}
          duration={duration}
          onSeek={seek}
          disabled={!Number.isFinite(duration) || duration <= 0}
        />

        <div className="full-player__controls-row">
          <button
            type="button"
            className={`player-action-btn ${isFavorite(currentTrack.id) ? 'player-action-btn--active' : ''}`}
            aria-label={isFavorite(currentTrack.id) ? 'Убрать из избранного' : 'В избранное'}
            onClick={() => toggleFavorite(currentTrack.id)}
          >
            {isFavorite(currentTrack.id) ? '♥' : '♡'}
          </button>
          <PlayerControls
            isPlaying={isPlaying}
            onToggle={togglePlayPause}
            onPrev={playPrev}
            onNext={playNext}
            hasPrev={hasPrev}
            hasNext={hasNext}
          />
          <ShuffleButton isActive={isShuffle} onClick={toggleShuffle} />
        </div>

        <SleepTimerPanel
          remainingMs={remainingMs}
          onStart={startTimer}
          onCancel={clearTimer}
        />

        {isLoading && <p className="full-player__loading">Загрузка…</p>}
      </div>
    </div>
  );
}
