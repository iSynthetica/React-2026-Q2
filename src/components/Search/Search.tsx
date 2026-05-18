import { useState } from 'react';
import { type SearchProps } from '../../types';
import './Search.css';

function Search({ initialTerm, onSearch }: SearchProps) {
  const [inputValue, setInputValue] = useState(initialTerm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setInputValue(e.target.value);
  };

  const handleSearch = (): void => {
    const trimmed = inputValue.trim();
    setInputValue(trimmed);
    const prev = initialTerm.trim();
    if (trimmed === prev) return;
    onSearch(trimmed);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="search">
      <input
        className="search__input"
        type="text"
        placeholder="Search by character name…"
        aria-label="Search by character name"
        value={inputValue}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
      />

      <button className="search__btn" onClick={handleSearch}>
        Search
      </button>
    </div>
  );
}
export default Search;
