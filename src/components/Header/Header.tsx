import Search from '../Search/Search';
import { type SearchProps } from '../../types';
import './Header.css';

function Header({ initialTerm, onSearch }: SearchProps) {
  return (
    <header className="header">
      <h1 className="header__title">Star Trek characters (STAPI)</h1>
      <Search initialTerm={initialTerm} onSearch={onSearch} />
    </header>
  );
}

export default Header;
