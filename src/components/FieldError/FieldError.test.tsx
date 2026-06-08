import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import FieldError from './FieldError';

describe('FieldError', () => {
  it('reserves space when there is no message', () => {
    const { container } = render(<FieldError />);

    expect(container.querySelector('.field-error')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('renders a visible error message', () => {
    render(<FieldError message="Name is required" id="name-error" />);

    const error = screen.getByRole('alert');
    expect(error).toHaveTextContent('Name is required');
    expect(error).toHaveAttribute('id', 'name-error');
    expect(error).toHaveClass('field-error--visible');
  });
});
