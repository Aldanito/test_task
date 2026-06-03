import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { formatTime } from '../../helpers/formatTime';

export function MiniPlayer() {
  const {
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    togglePlayPause,
    setFullPlayerOpen,
  } = useAudioPlayer();

  if (!currentTrack) return null;

  const progress =
    Number.isFinite(duration) && duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="mini-player">
      <div
        className="mini-player__progress-track"
        role="progressbar"
        aria-valuenow={currentTime}
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-label="Прогресс воспроизведения"
      >
        <div className="mini-player__progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <div
        className="mini-player__body"
        role="button"
        tabIndex={0}
        onClick={() => setFullPlayerOpen(true)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setFullPlayerOpen(true);
          }
        }}
        aria-label="Открыть плеер"
      >
        <div className="mini-player__info">
          <span className="mini-player__title">{currentTrack.title}</span>
          <span className="mini-player__time">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>
        <button
          type="button"
          className="mini-player__toggle"
          aria-label={isPlaying ? 'Пауза' : 'Воспроизведение'}
          onClick={(e) => {
            e.stopPropagation();
            togglePlayPause();
          }}
        >
          {isPlaying ? '❚❚' : '▶'}
        </button>
      </div>
    </div>
  );
}
