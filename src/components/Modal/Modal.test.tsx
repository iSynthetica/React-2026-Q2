import { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Modal from './Modal';

function ModalHarness({
  initialOpen = false,
  onClose = vi.fn(),
}: {
  initialOpen?: boolean;
  onClose?: () => void;
}) {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const handleClose = (): void => {
    onClose();
    setIsOpen(false);
  };

  return (
    <>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open modal
      </button>
      <Modal isOpen={isOpen} onClose={handleClose} title="Test modal">
        <label htmlFor="name-input">Name</label>
        <input id="name-input" name="name" />
        <button type="button">Submit</button>
      </Modal>
    </>
  );
}

describe('Modal', () => {
  it('does not render when closed', () => {
    render(
      <Modal isOpen={false} onClose={vi.fn()} title="Closed modal">
        <p>Hidden content</p>
      </Modal>
    );

    expect(
      document.body.querySelector('[role="dialog"]')
    ).not.toBeInTheDocument();
  });

  it('renders through a portal when open', () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Open modal">
        <p>Modal content</p>
      </Modal>
    );

    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('Modal content')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Open modal' })
    ).toBeInTheDocument();
  });

  it('closes when Escape is pressed', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal isOpen onClose={onClose} title="Escape modal">
        <p>Content</p>
      </Modal>
    );

    await user.keyboard('{Escape}');

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('closes when clicking the backdrop', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal isOpen onClose={onClose} title="Backdrop modal">
        <p>Content</p>
      </Modal>
    );

    const backdrop = document.body.querySelector('.modal__backdrop');
    expect(backdrop).not.toBeNull();

    if (backdrop) {
      await user.click(backdrop);
    }

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('does not close when clicking inside the dialog', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal isOpen onClose={onClose} title="Inside modal">
        <p>Inside content</p>
      </Modal>
    );

    await user.click(screen.getByText('Inside content'));

    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes when clicking the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();

    render(
      <Modal isOpen onClose={onClose} title="Close button modal">
        <p>Content</p>
      </Modal>
    );

    await user.click(screen.getByRole('button', { name: 'Close modal' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('returns focus to the trigger after closing', async () => {
    const user = userEvent.setup();

    render(<ModalHarness />);

    const trigger = screen.getByRole('button', { name: 'Open modal' });
    await user.click(trigger);

    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Close modal' }));

    expect(
      document.body.querySelector('[role="dialog"]')
    ).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('exposes dialog accessibility attributes', () => {
    render(
      <Modal isOpen onClose={vi.fn()} title="Accessible modal">
        <p>Content</p>
      </Modal>
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-modal', 'true');
    expect(dialog).toHaveAttribute('aria-labelledby');
  });
});
