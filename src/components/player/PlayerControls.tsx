interface PlayerControlsProps {
  isPlaying: boolean;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export function PlayerControls({
  isPlaying,
  onToggle,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: PlayerControlsProps) {
  return (
    <div className="player-controls">
      <button
        type="button"
        className="player-controls__btn"
        aria-label="Предыдущий трек"
        onClick={onPrev}
        disabled={!hasPrev}
      >
        ⏮
      </button>
      <button
        type="button"
        className="player-controls__btn player-controls__btn--main"
        aria-label={isPlaying ? 'Пауза' : 'Воспроизведение'}
        onClick={onToggle}
      >
        {isPlaying ? '❚❚' : '▶'}
      </button>
      <button
        type="button"
        className="player-controls__btn"
        aria-label="Следующий трек"
        onClick={onNext}
        disabled={!hasNext}
      >
        ⏭
      </button>
    </div>
  );
}
