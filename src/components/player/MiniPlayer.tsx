import { useAudioPlayer } from '../../context/AudioPlayerContext';

export function MiniPlayer() {
  const { currentTrack, isPlaying, togglePlayPause, setFullPlayerOpen } = useAudioPlayer();

  if (!currentTrack) return null;

  return (
    <div
      className="mini-player"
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
  );
}
