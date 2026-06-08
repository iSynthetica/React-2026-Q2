import { afterEach, beforeEach, describe, it, expect, vi } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import SubmissionTiles from './SubmissionTiles';
import { useFormSubmissionsStore } from '../../store/formSubmissionsStore';

function resetStore(): void {
  useFormSubmissionsStore.setState({
    submissions: [],
    highlightedId: null,
  });
}

describe('SubmissionTiles', () => {
  beforeEach(() => {
    resetStore();
    vi.spyOn(crypto, 'randomUUID').mockReturnValue(
      '00000000-0000-4000-8000-000000000001'
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  it('renders empty state when there are no submissions', () => {
    render(<SubmissionTiles />);

    expect(screen.getByText('No submissions yet.')).toBeInTheDocument();
  });

  it('renders tiles from the store', () => {
    useFormSubmissionsStore.getState().addSubmission({
      source: 'uncontrolled',
      name: 'John',
      age: 30,
      email: 'john@example.com',
      gender: 'male',
      acceptedTerms: true,
      country: 'Canada',
      imageBase64: 'data:image/png;base64,dGVzdA==',
    });

    render(<SubmissionTiles />);

    expect(screen.getByRole('heading', { name: 'John' })).toBeInTheDocument();
    expect(screen.getByText('Uncontrolled')).toBeInTheDocument();
  });

  it('clears highlight after 3 seconds', () => {
    useFormSubmissionsStore.getState().addSubmission({
      source: 'rhf',
      name: 'Alice',
      age: 25,
      email: 'alice@example.com',
      gender: 'female',
      acceptedTerms: true,
      country: 'Germany',
      imageBase64: 'data:image/png;base64,dGVzdA==',
    });
    vi.useFakeTimers();
    render(<SubmissionTiles />);
    expect(screen.getByTestId('submission-tile')).toHaveClass(
      'submission-tile--highlighted'
    );
    act(() => {
      vi.advanceTimersByTime(3000);
    });
    expect(screen.getByTestId('submission-tile')).not.toHaveClass(
      'submission-tile--highlighted'
    );
    expect(useFormSubmissionsStore.getState().highlightedId).toBeNull();
  });
});
