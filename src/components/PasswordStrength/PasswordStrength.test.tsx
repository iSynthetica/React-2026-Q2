import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PasswordStrength from './PasswordStrength';

describe('PasswordStrength', () => {
  it('shows all checklist items', () => {
    render(<PasswordStrength password="" />);

    expect(screen.getByText('1 number')).toBeInTheDocument();
    expect(screen.getByText('1 uppercase letter')).toBeInTheDocument();
    expect(screen.getByText('1 lowercase letter')).toBeInTheDocument();
    expect(screen.getByText('1 special character')).toBeInTheDocument();
  });

  it('marks satisfied rules for a strong password', () => {
    render(<PasswordStrength password="Aa1!" />);

    expect(screen.getByText('1 number').className).toContain(
      'password-strength__item--met'
    );
    expect(screen.getByText('1 uppercase letter').className).toContain(
      'password-strength__item--met'
    );
    expect(screen.getByText('1 lowercase letter').className).toContain(
      'password-strength__item--met'
    );
    expect(screen.getByText('1 special character').className).toContain(
      'password-strength__item--met'
    );
  });
});
