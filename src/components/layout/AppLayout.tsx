import { Outlet } from 'react-router-dom';
import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { FullPlayer } from '../player/FullPlayer';
import { MiniPlayer } from '../player/MiniPlayer';
import { BottomNav } from './BottomNav';

export function AppLayout() {
  const { currentTrack } = useAudioPlayer();
  const hasMiniPlayer = currentTrack !== null;

  return (
    <div className={`app-layout ${hasMiniPlayer ? 'app-layout--with-player' : ''}`}>
      <main className="app-layout__main">
        <Outlet />
      </main>
      <MiniPlayer />
      <FullPlayer />
      <BottomNav />
    </div>
  );
}
