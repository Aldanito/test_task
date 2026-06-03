interface ShuffleButtonProps {
  isActive: boolean;
  onClick: () => void;
}

export function ShuffleButton({ isActive, onClick }: ShuffleButtonProps) {
  return (
    <button
      type="button"
      className={`player-action-btn player-action-btn--shuffle ${isActive ? 'player-action-btn--active' : ''}`}
      aria-label={isActive ? 'Выключить случайный порядок' : 'Случайный порядок'}
      aria-pressed={isActive}
      onClick={onClick}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
        <path
          fill="currentColor"
          d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"
        />
      </svg>
    </button>
  );
}
