import type { FilterCategory } from '../../types/track';
import { FILTER_LABELS } from '../../types/track';

const FILTER_OPTIONS: FilterCategory[] = ['all', 'songs', 'meditations', 'sounds'];

interface CategoryFilterProps {
  value: FilterCategory;
  onChange: (category: FilterCategory) => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div className="category-filter">
      <label className="category-filter__label" htmlFor="category-filter-select">
        Категория
      </label>
      <div className="category-filter__select-wrap">
        <select
          id="category-filter-select"
          className="category-filter__select"
          value={value}
          onChange={(e) => onChange(e.target.value as FilterCategory)}
        >
          {FILTER_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {FILTER_LABELS[option]}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
