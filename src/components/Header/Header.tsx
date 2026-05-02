import { Component } from 'react';
import Search from '../Search/Search';
import { type SearchProps } from '../../types';
import './Header.css';

class Header extends Component<SearchProps> {
  render() {
    return (
      <header className="header">
        <h1 className="header__title">Star Trek characters (STAPI)</h1>
        <Search
          initialTerm={this.props.initialTerm}
          onSearch={this.props.onSearch}
        />
      </header>
    );
  }
}

export default Header;
