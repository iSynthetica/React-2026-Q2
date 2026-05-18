import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AboutPage from './AboutPage';

const RS_SCHOOL_REACT_URL =
  'https://github.com/rolling-scopes-school/tasks/tree/master/react';

function renderAbout() {
  return render(
    <MemoryRouter>
      <AboutPage />
    </MemoryRouter>
  );
}

describe('AboutPage', () => {
  it('renders page title and author information', () => {
    renderAbout();

    expect(
      screen.getByRole('heading', { level: 1, name: 'About' })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Author' })).toBeInTheDocument();
    expect(screen.getByText('iSynthetica')).toBeInTheDocument();
    expect(screen.getByText(/RS School React course/i)).toBeInTheDocument();
  });

  it('links to the RS School React course', () => {
    renderAbout();

    const courseLink = screen.getByRole('link', {
      name: 'RS School — React course',
    });

    expect(courseLink).toHaveAttribute('href', RS_SCHOOL_REACT_URL);
    expect(courseLink).toHaveAttribute('target', '_blank');
    expect(courseLink).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('links back to home with page query param', () => {
    renderAbout();

    const homeLink = screen.getByRole('link', { name: 'Back to home' });

    expect(homeLink).toHaveAttribute('href', '/?page=1');
  });

  it('describes the application and links to STAPI', () => {
    renderAbout();

    expect(
      screen.getByRole('heading', { name: 'Application' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Star Trek Characters is a single-page app/i)
    ).toBeInTheDocument();

    const stapiLink = screen.getByRole('link', { name: 'STAPI' });
    expect(stapiLink).toHaveAttribute('href', 'https://stapi.co');
  });
});
