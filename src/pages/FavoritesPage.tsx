import { useEffect } from 'react';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { useFavoritesContext } from '../context/FavoritesContext';
import { TrackCard } from '../components/library/TrackCard';
import type { Track } from '../types/track';

export function FavoritesPage() {
  const { favoriteTracks } = useFavoritesContext();
  const { playTrack, setPlaylist, setFullPlayerOpen, currentTrack } = useAudioPlayer();

  useEffect(() => {
    setPlaylist(favoriteTracks, 'favorites');
  }, [favoriteTracks, setPlaylist]);

  const handlePlay = (track: Track) => {
    setPlaylist(favoriteTracks, 'favorites');
    playTrack(track);
    if (currentTrack?.id !== track.id) {
      setFullPlayerOpen(true);
    }
  };

  return (
    <div className="page favorites-page">
      <header className="page__header">
        <h1 className="page__title">Избранное</h1>
        <p className="page__subtitle">Ваши любимые треки в одном месте</p>
      </header>

      {favoriteTracks.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon" aria-hidden>
            ♡
          </span>
          <p className="empty-state__title">Пока пусто</p>
          <p className="empty-state__text">
            Добавьте треки сердечком в библиотеке — они появятся здесь
          </p>
        </div>
      ) : (
        <ul className="track-list">
          {favoriteTracks.map((track) => (
            <li key={track.id}>
              <TrackCard track={track} onPlay={handlePlay} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
