import { useEffect, useRef, useState } from 'react';
import { FILTER_LABELS, type FilterCategory } from '../../types/track';

const FILTER_OPTIONS: FilterCategory[] = ['all', 'songs', 'meditations', 'sounds'];

interface CategoryFilterProps {
  value: FilterCategory;
  onChange: (category: FilterCategory) => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [open]);

  const selectOption = (option: FilterCategory) => {
    onChange(option);
    setOpen(false);
  };

  return (
    <div className="category-filter" ref={rootRef}>
      <button
        type="button"
        className={`category-filter__trigger ${open ? 'category-filter__trigger--open' : ''}`}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Категория: ${FILTER_LABELS[value]}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="category-filter__trigger-text">{FILTER_LABELS[value]}</span>
        <span className="category-filter__chevron" aria-hidden />
      </button>

      {open && (
        <ul className="category-filter__menu" role="listbox" aria-label="Категория">
          {FILTER_OPTIONS.map((option) => (
            <li key={option} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={value === option}
                className={`category-filter__option ${value === option ? 'category-filter__option--active' : ''}`}
                onClick={() => selectOption(option)}
              >
                {FILTER_LABELS[option]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
