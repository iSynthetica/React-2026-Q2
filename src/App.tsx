import { Component } from 'react';
import { fetchPokemons } from './services/api';
import { type AppState, type Pokemon } from './types';
import Header from './components/Header/Header';
import Main from './components/Main/Main';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import ErrorTrigger from './components/ErrorTrigger/ErrorTrigger';
import './App.css';

const LS_KEY = 'searchTerm';

class App extends Component<object, AppState> {
  state: AppState = {
    items: [],
    loading: false,
    error: null,
    searchTerm: localStorage.getItem(LS_KEY) ?? '',
  };

  componentDidMount(): void {
    this.fetchData(this.state.searchTerm);
  }

  fetchData = async (term: string): Promise<void> => {
    this.setState({ loading: true, error: null });

    try {
      const items: Pokemon[] = await fetchPokemons(term);
      this.setState({ items, loading: false });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Something went wrong';
      this.setState({ error: message, loading: false, items: [] });
    }
  };

  handleSearch = (term: string): void => {
    localStorage.setItem(LS_KEY, term);
    this.setState({ searchTerm: term });
    this.fetchData(term);
  };

  render() {
    const { items, loading, error, searchTerm } = this.state;

    return (
      <div className="app">
        <ErrorBoundary>
          <Header initialTerm={searchTerm} onSearch={this.handleSearch} />
          <Main items={items} loading={loading} error={error} />
        </ErrorBoundary>
        <ErrorTrigger /> {/* 👈 поза ErrorBoundary — завжди видима */}
      </div>
    );
  }
}

export default App;
