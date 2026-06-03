import { formatTime } from '../../helpers/formatTime';

const TIMER_OPTIONS: { label: string; durationMs: number }[] = [
  { label: '10 сек', durationMs: 10_000 },
  { label: '5 мин', durationMs: 5 * 60 * 1000 },
  { label: '15 мин', durationMs: 15 * 60 * 1000 },
  { label: '30 мин', durationMs: 30 * 60 * 1000 },
  { label: '60 мин', durationMs: 60 * 60 * 1000 },
];

interface SleepTimerPanelProps {
  remainingMs: number | null;
  onStart: (durationMs: number) => void;
  onCancel: () => void;
}

export function SleepTimerPanel({ remainingMs, onStart, onCancel }: SleepTimerPanelProps) {
  const remainingSec = remainingMs !== null ? Math.ceil(remainingMs / 1000) : 0;

  return (
    <div className="sleep-timer">
      <p className="sleep-timer__label">Таймер сна</p>
      {remainingMs !== null ? (
        <div className="sleep-timer__active">
          <span>Осталось {formatTime(remainingSec)}</span>
          <button type="button" className="sleep-timer__cancel" onClick={onCancel}>
            Отменить
          </button>
        </div>
      ) : (
        <div className="sleep-timer__options">
          {TIMER_OPTIONS.map((option) => (
            <button
              key={option.label}
              type="button"
              className="sleep-timer__option"
              onClick={() => onStart(option.durationMs)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
