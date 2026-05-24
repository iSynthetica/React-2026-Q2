import { describe, it, expect, vi, afterEach } from 'vitest';
import { downloadTextAsFile } from './download';

describe('downloadTextAsFile', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('creates a blob URL, clicks a temporary anchor, and revokes the URL', () => {
    const createObjectURL = vi
      .spyOn(URL, 'createObjectURL')
      .mockReturnValue('blob:mock-url');
    const revokeObjectURL = vi
      .spyOn(URL, 'revokeObjectURL')
      .mockImplementation(() => {});
    const click = vi
      .spyOn(HTMLAnchorElement.prototype, 'click')
      .mockImplementation(() => {});

    downloadTextAsFile('name,uid\nSpock,1', '1_items.csv');

    expect(createObjectURL).toHaveBeenCalledTimes(1);
    expect(createObjectURL.mock.calls[0][0]).toBeInstanceOf(Blob);

    expect(click).toHaveBeenCalledTimes(1);
    expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-url');
  });

  it('assigns the expected filename to the temporary anchor', () => {
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-url');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
    vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(() => {});

    const anchor = document.createElement('a');
    const createElementSpy = vi
      .spyOn(document, 'createElement')
      .mockReturnValue(anchor);

    downloadTextAsFile('csv-content', '3_items.csv');

    expect(createElementSpy).toHaveBeenCalledWith('a');
    expect(anchor.download).toBe('3_items.csv');
    expect(anchor.href).toBe('blob:mock-url');
  });
});
