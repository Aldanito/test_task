export type TrackCategory = 'songs' | 'meditations' | 'sounds';

export type FilterCategory = 'all' | TrackCategory;

export type QueueSource = 'library' | 'favorites';

export interface Track {
  id: string;
  title: string;
  description: string;
  category: TrackCategory;
  duration: number;
  audioUrl: string;
}

export const CATEGORY_LABELS: Record<TrackCategory, string> = {
  songs: 'Песни',
  meditations: 'Медитации',
  sounds: 'Звуки',
};

export const FILTER_LABELS: Record<FilterCategory, string> = {
  all: 'Всё',
  songs: 'Песни',
  meditations: 'Медитации',
  sounds: 'Звуки',
};
