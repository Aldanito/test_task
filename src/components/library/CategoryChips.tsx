import type { FilterCategory } from '../../types/track';
import { FILTER_LABELS } from '../../types/track';

const FILTERS: FilterCategory[] = ['all', 'songs', 'meditations', 'sounds'];

interface CategoryChipsProps {
  active: FilterCategory;
  onChange: (category: FilterCategory) => void;
}

export function CategoryChips({ active, onChange }: CategoryChipsProps) {
  return (
    <div className="category-chips" role="tablist" aria-label="Фильтр по категориям">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          type="button"
          role="tab"
          aria-selected={active === filter}
          className={`category-chips__chip ${active === filter ? 'category-chips__chip--active' : ''}`}
          onClick={() => onChange(filter)}
        >
          {FILTER_LABELS[filter]}
        </button>
      ))}
    </div>
  );
}
