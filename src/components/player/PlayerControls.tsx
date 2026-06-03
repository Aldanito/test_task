interface PlayerControlsProps {
  isPlaying: boolean;
  onToggle: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

function SkipPreviousIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <path
        fill="currentColor"
        d="M6 6h2v12H6V6zm3.5 6 8.5 6V6l-8.5 6z"
      />
    </svg>
  );
}

function SkipNextIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
      <path
        fill="currentColor"
        d="M16 6h2v12h-2V6zm-8.5 6 8.5-6v12l-8.5-6z"
      />
    </svg>
  );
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
        className="player-action-btn"
        aria-label="Предыдущий трек"
        onClick={onPrev}
        disabled={!hasPrev}
      >
        <SkipPreviousIcon />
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
        className="player-action-btn"
        aria-label="Следующий трек"
        onClick={onNext}
        disabled={!hasNext}
      >
        <SkipNextIcon />
      </button>
    </div>
  );
}
