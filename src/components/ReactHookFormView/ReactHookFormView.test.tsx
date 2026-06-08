import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReactHookFormView from './ReactHookFormView';
import { useFormSubmissionsStore } from '../../store/formSubmissionsStore';

vi.mock('../../utils/imageToBase64', () => ({
  fileToBase64: vi.fn(async () => 'data:image/png;base64,dGVzdA=='),
}));

function resetStore(): void {
  useFormSubmissionsStore.setState({
    submissions: [],
    highlightedId: null,
  });
}

function createImageFile(): File {
  return new File(['test'], 'photo.png', { type: 'image/png' });
}

async function fillValidForm(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText('Name'), 'John');
  await user.type(screen.getByLabelText('Age'), '30');
  await user.type(screen.getByLabelText('Email'), 'john@example.com');
  await user.click(screen.getByRole('radio', { name: 'male' }));
  await user.type(screen.getByLabelText('Password'), 'Aa1!pass');
  await user.type(screen.getByLabelText('Confirm password'), 'Aa1!pass');
  await user.type(screen.getByLabelText('Country'), 'Canada');
  await user.upload(
    screen.getByLabelText('Profile picture'),
    createImageFile()
  );
  await user.click(screen.getByLabelText('I accept the Terms and Conditions'));
}

describe('ReactHookFormView', () => {
  beforeEach(() => {
    resetStore();
  });

  it('renders all required fields with connected labels', () => {
    render(<ReactHookFormView onSuccess={vi.fn()} />);

    expect(screen.getByLabelText('Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Age')).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'male' })).toBeInTheDocument();
    expect(screen.getByLabelText('Password')).toBeInTheDocument();
    expect(screen.getByLabelText('Confirm password')).toBeInTheDocument();
    expect(screen.getByLabelText('Country')).toBeInTheDocument();
    expect(screen.getByLabelText('Profile picture')).toBeInTheDocument();
    expect(
      screen.getByLabelText('I accept the Terms and Conditions')
    ).toBeInTheDocument();
  });

  it('disables submit when the form is invalid', () => {
    render(<ReactHookFormView onSuccess={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('shows live validation errors while typing', async () => {
    const user = userEvent.setup();

    render(<ReactHookFormView onSuccess={vi.fn()} />);

    await user.type(screen.getByLabelText('Name'), 'john');

    expect(
      await screen.findByText('Name must start with an uppercase letter')
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });

  it('submits valid data to the store and calls onSuccess', async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();

    render(<ReactHookFormView onSuccess={onSuccess} />);

    await fillValidForm(user);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Submit' })).not.toBeDisabled();
    });

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledTimes(1);
    });

    expect(useFormSubmissionsStore.getState().submissions).toHaveLength(1);
    expect(useFormSubmissionsStore.getState().submissions[0]).toMatchObject({
      source: 'rhf',
      name: 'John',
      age: 30,
      email: 'john@example.com',
      gender: 'male',
      country: 'Canada',
      imageBase64: 'data:image/png;base64,dGVzdA==',
    });
  });

  it('resets the form after successful submit', async () => {
    const user = userEvent.setup();

    render(<ReactHookFormView onSuccess={vi.fn()} />);

    await fillValidForm(user);

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Submit' })).not.toBeDisabled();
    });

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByLabelText('Name')).toHaveValue('');
    });

    expect(screen.getByLabelText('Password')).toHaveValue('');
    expect(
      screen.getByLabelText('I accept the Terms and Conditions')
    ).not.toBeChecked();
    expect(screen.getByRole('button', { name: 'Submit' })).toBeDisabled();
  });
});
