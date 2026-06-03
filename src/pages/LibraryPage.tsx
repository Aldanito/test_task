import { useEffect, useMemo, useState } from 'react';
import { tracks } from '../data/tracks';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { CategoryFilter } from '../components/library/CategoryFilter';
import { LibrarySearchBar } from '../components/library/LibrarySearchBar';
import { TrackCard } from '../components/library/TrackCard';
import { filterTracksBySearch } from '../helpers/filterTracksBySearch';
import { getTracksByCategory } from '../helpers/getTracksByCategory';
import type { FilterCategory, Track } from '../types/track';

export function LibraryPage() {
  const [category, setCategory] = useState<FilterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { playTrack, setPlaylist, setFullPlayerOpen, currentTrack } = useAudioPlayer();

  const filteredTracks = useMemo(() => {
    const byCategory = getTracksByCategory(tracks, category);
    return filterTracksBySearch(byCategory, searchQuery);
  }, [category, searchQuery]);

  useEffect(() => {
    setPlaylist(filteredTracks, 'library');
  }, [filteredTracks, setPlaylist]);

  const handlePlay = (track: Track) => {
    setPlaylist(filteredTracks, 'library');
    playTrack(track);
    if (currentTrack?.id !== track.id) {
      setFullPlayerOpen(true);
    }
  };

  const hasActiveFilters = category !== 'all' || searchQuery.trim().length > 0;

  return (
    <div className="page library-page">
      <header className="page__header">
        <h1 className="page__title">Библиотека</h1>
        <p className="page__subtitle">Медитации, аффирмации и звуки для заботы о себе</p>
      </header>

      <div className="library-toolbar">
        <LibrarySearchBar value={searchQuery} onChange={setSearchQuery} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {filteredTracks.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state__icon" aria-hidden>
            ⌕
          </span>
          <p className="empty-state__title">Ничего не найдено</p>
          <p className="empty-state__text">
            {hasActiveFilters
              ? 'Попробуйте другой запрос или сбросьте фильтр категории'
              : 'В библиотеке пока нет треков'}
          </p>
        </div>
      ) : (
        <ul className="track-list">
          {filteredTracks.map((track) => (
            <li key={track.id}>
              <TrackCard track={track} onPlay={handlePlay} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
