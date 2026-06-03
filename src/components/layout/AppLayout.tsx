import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { useAudioPlayer } from '../../hooks/useAudioPlayer';
import { FullPlayer } from '../player/FullPlayer';
import { MiniPlayer } from '../player/MiniPlayer';
import { BottomNav } from './BottomNav';

export function AppLayout() {
  const { currentTrack, isFullPlayerOpen } = useAudioPlayer();
  const hasMiniPlayer = currentTrack !== null;

  useEffect(() => {
    if (!isFullPlayerOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFullPlayerOpen]);

  const layoutClassName = [
    'app-layout',
    hasMiniPlayer ? 'app-layout--with-player' : '',
    isFullPlayerOpen ? 'app-layout--player-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={layoutClassName}>
      <main className="app-layout__main" aria-hidden={isFullPlayerOpen}>
        <Outlet />
      </main>
      <MiniPlayer />
      <FullPlayer />
      <BottomNav />
    </div>
  );
}
