import type { TrackCategory } from '../../types/track';

const ART_GRADIENTS: Record<TrackCategory, string> = {
  songs: 'linear-gradient(145deg, #e8d5d2 0%, #c9a9a6 55%, #b0857b 100%)',
  meditations: 'linear-gradient(145deg, #e5ebe8 0%, #b8cfc4 55%, #8fad9e 100%)',
  sounds: 'linear-gradient(145deg, #dfe8f0 0%, #a8c4d9 55%, #7a9eb8 100%)',
};

const ART_ICONS: Record<TrackCategory, string> = {
  songs: '♪',
  meditations: '◎',
  sounds: '❋',
};

interface NowPlayingArtProps {
  category: TrackCategory;
  isPlaying: boolean;
}

export function NowPlayingArt({ category, isPlaying }: NowPlayingArtProps) {
  return (
    <div
      className={`now-playing-art ${isPlaying ? 'now-playing-art--playing' : ''}`}
      style={{ background: ART_GRADIENTS[category] }}
      aria-hidden
    >
      <span className="now-playing-art__icon">{ART_ICONS[category]}</span>
      <span className="now-playing-art__ring" />
    </div>
  );
}
