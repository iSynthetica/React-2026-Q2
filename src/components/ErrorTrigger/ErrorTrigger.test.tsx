import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ErrorBoundary from '../ErrorBoundary/ErrorBoundary';
import ErrorTrigger from './ErrorTrigger';

describe('ErrorTrigger', () => {
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
  });

  it('renders trigger button before click', () => {
    render(<ErrorTrigger />);

    expect(
      screen.getByRole('button', { name: 'Trigger Error' })
    ).toBeInTheDocument();
  });

  it('throws after click and is caught by ErrorBoundary fallback', async () => {
    const user = userEvent.setup();

    render(
      <ErrorBoundary>
        <ErrorTrigger />
      </ErrorBoundary>
    );

    await user.click(screen.getByRole('button', { name: 'Trigger Error' }));

    expect(screen.getByText('Something went wrong')).toBeInTheDocument();
    expect(
      screen.getByText('Test error triggered by user')
    ).toBeInTheDocument();
    expect(consoleErrorSpy).toHaveBeenCalled();
  });
});
