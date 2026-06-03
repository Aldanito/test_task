import { useAudioPlayer } from '../../context/AudioPlayerContext';
import { useFavoritesContext } from '../../context/FavoritesContext';
import { formatTime } from '../../helpers/formatTime';
import type { Track } from '../../types/track';
import { CATEGORY_LABELS } from '../../types/track';

interface TrackCardProps {
  track: Track;
  onPlay: (track: Track) => void;
}

export function TrackCard({ track, onPlay }: TrackCardProps) {
  const { currentTrack, isPlaying } = useAudioPlayer();
  const { isFavorite, toggleFavorite } = useFavoritesContext();
  const isActive = currentTrack?.id === track.id;
  const playing = isActive && isPlaying;

  return (
    <article className={`track-card ${isActive ? 'track-card--active' : ''}`}>
      <div className="track-card__info">
        <div className="track-card__header">
          <h3 className="track-card__title">{track.title}</h3>
          <span className="track-card__badge">{CATEGORY_LABELS[track.category]}</span>
        </div>
        <p className="track-card__description">{track.description}</p>
        <span className="track-card__duration">{formatTime(track.duration)}</span>
      </div>
      <div className="track-card__actions">
        <button
          type="button"
          className={`track-card__favorite ${isFavorite(track.id) ? 'track-card__favorite--on' : ''}`}
          aria-label={isFavorite(track.id) ? 'Убрать из избранного' : 'Добавить в избранное'}
          onClick={() => toggleFavorite(track.id)}
        >
          {isFavorite(track.id) ? '♥' : '♡'}
        </button>
        <button
          type="button"
          className="track-card__play"
          aria-label={playing ? 'Пауза' : 'Воспроизвести'}
          onClick={() => onPlay(track)}
        >
          {playing ? '❚❚' : '▶'}
        </button>
      </div>
    </article>
  );
}
