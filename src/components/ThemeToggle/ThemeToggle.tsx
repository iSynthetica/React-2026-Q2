import { useTheme } from '../../context/useTheme';
import './ThemeToggle.css';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="theme-toggle" role="group" aria-label="Theme selection">
      <button
        type="button"
        className={`theme-toggle__button ${
          theme === 'light' ? 'theme-toggle__button--active' : ''
        }`}
        aria-pressed={theme === 'light'}
        onClick={() => setTheme('light')}
      >
        Light
      </button>
      <button
        type="button"
        className={`theme-toggle__button ${
          theme === 'dark' ? 'theme-toggle__button--active' : ''
        }`}
        aria-pressed={theme === 'dark'}
        onClick={() => setTheme('dark')}
      >
        Dark
      </button>
    </div>
  );
}

export default ThemeToggle;
