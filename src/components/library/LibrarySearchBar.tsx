interface LibrarySearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function LibrarySearchBar({ value, onChange }: LibrarySearchBarProps) {
  return (
    <div className="library-search">
      <label className="library-search__label" htmlFor="library-search-input">
        Поиск
      </label>
      <div className="library-search__field">
        <span className="library-search__icon" aria-hidden>
          ⌕
        </span>
        <input
          id="library-search-input"
          type="search"
          className="library-search__input"
          placeholder="Поиск по названию…"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
          enterKeyHint="search"
        />
        {value.length > 0 && (
          <button
            type="button"
            className="library-search__clear"
            aria-label="Очистить поиск"
            onClick={() => onChange('')}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
