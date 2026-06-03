interface LibrarySearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function LibrarySearchBar({ value, onChange }: LibrarySearchBarProps) {
  return (
    <div className="library-search">
      <label className="visually-hidden" htmlFor="library-search-input">
        Поиск по названию
      </label>
      <div className="library-search__field">
        <span className="library-search__icon" aria-hidden>
          ⌕
        </span>
        <input
          id="library-search-input"
          type="search"
          className="library-search__input"
          placeholder="Поиск…"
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
