import { useEffect, useMemo, useState } from 'react';
import { tracks } from '../data/tracks';
import { useAudioPlayer } from '../context/AudioPlayerContext';
import { CategoryChips } from '../components/library/CategoryChips';
import { TrackCard } from '../components/library/TrackCard';
import { getTracksByCategory } from '../helpers/getTracksByCategory';
import type { FilterCategory, Track } from '../types/track';

export function LibraryPage() {
  const [filter, setFilter] = useState<FilterCategory>('all');
  const { playTrack, setPlaylist, setFullPlayerOpen, currentTrack } = useAudioPlayer();

  const filteredTracks = useMemo(
    () => getTracksByCategory(tracks, filter),
    [filter],
  );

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

  return (
    <div className="page library-page">
      <header className="page__header">
        <h1 className="page__title">Библиотека</h1>
        <p className="page__subtitle">Медитации, аффирмации и звуки для заботы о себе</p>
      </header>
      <CategoryChips active={filter} onChange={setFilter} />
      <ul className="track-list">
        {filteredTracks.map((track) => (
          <li key={track.id}>
            <TrackCard track={track} onPlay={handlePlay} />
          </li>
        ))}
      </ul>
    </div>
  );
}
