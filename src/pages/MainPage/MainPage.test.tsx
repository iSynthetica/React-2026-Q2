import { beforeEach, describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MainPage from './MainPage';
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

describe('MainPage', () => {
  beforeEach(() => {
    resetStore();
  });

  it('renders open buttons and empty submissions state', () => {
    render(<MainPage />);

    expect(
      screen.getByRole('button', { name: 'Open Uncontrolled Form' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Open React Hook Form' })
    ).toBeInTheDocument();
    expect(screen.getByText('No submissions yet.')).toBeInTheDocument();
  });

  it('opens the uncontrolled form modal', async () => {
    const user = userEvent.setup();

    render(<MainPage />);

    await user.click(
      screen.getByRole('button', { name: 'Open Uncontrolled Form' })
    );

    expect(
      screen.getByRole('heading', { name: 'Uncontrolled Form' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('opens the React Hook Form modal', async () => {
    const user = userEvent.setup();

    render(<MainPage />);

    await user.click(
      screen.getByRole('button', { name: 'Open React Hook Form' })
    );

    expect(
      screen.getByRole('heading', { name: 'React Hook Form' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Name')).toBeInTheDocument();
  });

  it('closes the modal when the close button is clicked', async () => {
    const user = userEvent.setup();

    render(<MainPage />);

    await user.click(
      screen.getByRole('button', { name: 'Open Uncontrolled Form' })
    );
    await user.click(screen.getByRole('button', { name: 'Close modal' }));

    expect(
      document.body.querySelector('[role="dialog"]')
    ).not.toBeInTheDocument();
  });

  it('submits the uncontrolled form, closes the modal, and shows a tile', async () => {
    const user = userEvent.setup();

    render(<MainPage />);

    await user.click(
      screen.getByRole('button', { name: 'Open Uncontrolled Form' })
    );
    await fillValidForm(user);
    await user.click(screen.getByRole('button', { name: 'Submit' }));

    await waitFor(() => {
      expect(
        document.body.querySelector('[role="dialog"]')
      ).not.toBeInTheDocument();
    });

    expect(screen.getByRole('heading', { name: 'John' })).toBeInTheDocument();
    expect(screen.getByText('Uncontrolled')).toBeInTheDocument();
    expect(useFormSubmissionsStore.getState().submissions).toHaveLength(1);
  });
});
