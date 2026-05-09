import { Component } from 'react';
import { fetchCharacters } from './services/api';
import { type AppState, type CharacterListItem } from './types';
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import ErrorTrigger from './components/ErrorTrigger/ErrorTrigger';
import './App.css';

const LS_KEY = 'searchTerm';
const LOADING_SIMULATION_MS = 250;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

class App extends Component<object, AppState> {
  state: AppState = {
    items: [],
    loading: false,
    error: null,
    searchTerm: (localStorage.getItem(LS_KEY) ?? '').trim(),
  };

  componentDidMount(): void {
    this.fetchData(this.state.searchTerm);
  }

  fetchData = async (term: string): Promise<void> => {
    this.setState({ loading: true, error: null });

    try {
      await delay(LOADING_SIMULATION_MS);
      const items: CharacterListItem[] = await fetchCharacters(term);
      this.setState({ items, loading: false });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      this.setState({ error: message, loading: false, items: [] });
    }
  };

  handleSearch = (term: string): void => {
    const trimmed = term.trim();
    localStorage.setItem(LS_KEY, trimmed);
    this.setState({ searchTerm: trimmed });
    this.fetchData(trimmed);
  };

  render() {
    const { items, loading, error, searchTerm } = this.state;

    return (
      <div className="app">
        <ErrorBoundary>
          <Header initialTerm={searchTerm} onSearch={this.handleSearch} />
          <Main items={items} loading={loading} error={error} />
          <ErrorTrigger />
        </ErrorBoundary>
      </div>
    );
  }
}

export default App;
