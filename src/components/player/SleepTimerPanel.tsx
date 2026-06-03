import { formatTime } from '../../helpers/formatTime';

const TIMER_OPTIONS = [5, 15, 30, 60];

interface SleepTimerPanelProps {
  remainingMs: number | null;
  onStart: (minutes: number) => void;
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
          {TIMER_OPTIONS.map((min) => (
            <button
              key={min}
              type="button"
              className="sleep-timer__option"
              onClick={() => onStart(min)}
            >
              {min} мин
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
