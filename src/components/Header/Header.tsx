import { NavLink } from 'react-router-dom';
import Search from '../Search/Search';
import { type SearchProps } from '../../types';
import './Header.css';

interface HeaderProps extends SearchProps {
  onRefresh?: () => void;
}

function navLinkClassName(isActive: boolean): string {
  return isActive
    ? 'header__nav-link header__nav-link--active'
    : 'header__nav-link';
}

function Header({ initialTerm, onSearch, onRefresh }: HeaderProps) {
  return (
    <header className="header">
      <div className="header__top">
        <h1 className="header__title">Star Trek characters (STAPI)</h1>
        <nav className="header__nav" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => navLinkClassName(isActive)}
          >
            Home
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => navLinkClassName(isActive)}
          >
            About
          </NavLink>
        </nav>
      </div>
      <Search initialTerm={initialTerm} onSearch={onSearch} />
      {onRefresh && (
        <div className="header__actions">
          <button
            type="button"
            className="header__refresh"
            onClick={onRefresh}
            aria-label="Refresh data"
          >
            Refresh
          </button>
        </div>
      )}
    </header>
  );
}

export default Header;
