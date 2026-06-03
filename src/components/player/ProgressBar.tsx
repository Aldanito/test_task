import { useRef } from 'react';
import { formatTime } from '../../helpers/formatTime';

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  disabled?: boolean;
}

export function ProgressBar({ currentTime, duration, onSeek, disabled }: ProgressBarProps) {
  const barRef = useRef<HTMLDivElement>(null);
  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSeek = (clientX: number) => {
    if (disabled || !barRef.current || !Number.isFinite(duration) || duration <= 0) return;
    const rect = barRef.current.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    onSeek(ratio * duration);
  };

  const onPointerDown = (e: React.PointerEvent) => {
    handleSeek(e.clientX);
    const onMove = (ev: PointerEvent) => handleSeek(ev.clientX);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className="progress-bar">
      <div
        ref={barRef}
        className={`progress-bar__track ${disabled ? 'progress-bar__track--disabled' : ''}`}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={duration}
        aria-valuenow={currentTime}
        aria-label="Прогресс воспроизведения"
        onPointerDown={disabled ? undefined : onPointerDown}
      >
        <div className="progress-bar__fill" style={{ width: `${progress}%` }} />
        <div className="progress-bar__thumb" style={{ left: `${progress}%` }} />
      </div>
      <div className="progress-bar__times">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}
