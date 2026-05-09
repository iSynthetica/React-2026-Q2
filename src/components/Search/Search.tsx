import { Component } from 'react';
import { type SearchProps, type SearchState } from '../../types';
import './Search.css';

class Search extends Component<SearchProps, SearchState> {
  state: SearchState = {
    inputValue: this.props.initialTerm,
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    this.setState({ inputValue: e.target.value });
  };

  handleSearch = (): void => {
    const trimmed = this.state.inputValue.trim();
    this.setState({ inputValue: trimmed });
    const prev = this.props.initialTerm.trim();
    if (trimmed === prev) return;
    this.props.onSearch(trimmed);
  };

  handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>): void => {
    if (e.key === 'Enter') {
      this.handleSearch();
    }
  };

  render() {
    return (
      <div className="search">
        <input
          className="search__input"
          type="text"
          placeholder="Search by character name…"
          aria-label="Search by character name"
          value={this.state.inputValue}
          onChange={this.handleChange}
          onKeyDown={this.handleKeyDown}
        />
        <button className="search__btn" onClick={this.handleSearch}>
          Search
        </button>
      </div>
    );
  }
}

export default Search;
