import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import NotFoundPage from './NotFoundPage';

function renderNotFound() {
  return render(
    <MemoryRouter>
      <NotFoundPage />
    </MemoryRouter>
  );
}

describe('NotFoundPage', () => {
  it('renders 404 code and not-found message', () => {
    renderNotFound();

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'Page not found' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'The page you are looking for does not exist or has been moved.'
      )
    ).toBeInTheDocument();
  });

  it('provides a link back to the main application', () => {
    renderNotFound();

    const homeLink = screen.getByRole('link', { name: 'Back to home' });

    expect(homeLink).toHaveAttribute('href', '/?page=1');
  });
});
