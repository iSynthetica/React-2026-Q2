import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import SubmissionTile from './SubmissionTile';
import { type FormSubmission } from '../../types/form';

const submission: FormSubmission = {
  id: 'test-id',
  source: 'uncontrolled',
  submittedAt: Date.now(),
  name: 'John',
  age: 30,
  email: 'john@example.com',
  gender: 'male',
  acceptedTerms: true,
  country: 'Canada',
  imageBase64: 'data:image/png;base64,dGVzdA==',
};

describe('SubmissionTile', () => {
  it('renders submission data and image', () => {
    render(<SubmissionTile submission={submission} />);

    expect(screen.getByRole('img', { name: 'John profile' })).toHaveAttribute(
      'src',
      submission.imageBase64
    );
    expect(screen.getByRole('heading', { name: 'John' })).toBeInTheDocument();
    expect(screen.getByText('Uncontrolled')).toBeInTheDocument();
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('john@example.com')).toBeInTheDocument();
    expect(screen.getByText('male')).toBeInTheDocument();
    expect(screen.getByText('Canada')).toBeInTheDocument();
    expect(screen.getByText('Accepted')).toBeInTheDocument();
  });

  it('shows React Hook Form badge for rhf submissions', () => {
    render(<SubmissionTile submission={{ ...submission, source: 'rhf' }} />);

    expect(screen.getByText('React Hook Form')).toBeInTheDocument();
  });

  it('applies highlighted class when isHighlighted is true', () => {
    render(<SubmissionTile submission={submission} isHighlighted />);

    expect(screen.getByTestId('submission-tile')).toHaveClass(
      'submission-tile--highlighted'
    );
  });
});
