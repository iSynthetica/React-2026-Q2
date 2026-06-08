import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UncontrolledForm from './UncontrolledForm';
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

describe('UncontrolledForm', () => {
  beforeEach(() => {
    resetStore();
  });

  it('renders all required fields with connected labels', () => {
    render(<UncontrolledForm onSuccess={vi.fn()} />);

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
    expect(screen.getByRole('button', { name: 'Submit' })).not.toBeDisabled();
  });

  it('shows validation errors on submit and keeps submit enabled', async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();

    render(<UncontrolledForm onSuccess={onSuccess} />);

    await user.click(screen.getByRole('button', { name: 'Submit' }));

    expect(await screen.findByText('Name is required')).toBeInTheDocument();
    expect(screen.getByText('Email is required')).toBeInTheDocument();
    expect(onSuccess).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: 'Submit' })).not.toBeDisabled();
  });

  it('submits valid data to the store and calls onSuccess', async () => {
    const user = userEvent.setup();
    const onSuccess = vi.fn();

    render(<UncontrolledForm onSuccess={onSuccess} />);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(onSuccess).toHaveBeenCalledTimes(1);
    });

    expect(useFormSubmissionsStore.getState().submissions).toHaveLength(1);
    expect(useFormSubmissionsStore.getState().submissions[0]).toMatchObject({
      source: 'uncontrolled',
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

    render(<UncontrolledForm onSuccess={vi.fn()} />);

    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(screen.getByLabelText('Name')).toHaveValue('');
    });

    expect(screen.getByLabelText('Password')).toHaveValue('');
    expect(
      screen.getByLabelText('I accept the Terms and Conditions')
    ).not.toBeChecked();
  });
});
