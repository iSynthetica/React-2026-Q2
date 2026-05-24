import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../context/ThemeProvider';
import AppTopBar from './AppTopBar';

function renderAppTopBar() {
  return render(
    <ThemeProvider>
      <AppTopBar />
    </ThemeProvider>
  );
}

describe('AppTopBar', () => {
  beforeEach(() => {
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = '';
  });

  it('renders the theme toggle inside the top bar', () => {
    const { container } = renderAppTopBar();

    expect(container.querySelector('.app-top-bar')).toBeInTheDocument();
    expect(
      screen.getByRole('group', { name: 'Theme selection' })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Light' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Dark' })).toBeInTheDocument();
  });
});
