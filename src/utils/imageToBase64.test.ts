import { afterEach, describe, it, expect, vi } from 'vitest';
import { fileToBase64 } from './imageToBase64';

class MockFileReader {
  result: string | ArrayBuffer | null = null;
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;

  readAsDataURL(): void {
    this.result = 'data:image/png;base64,dGVzdA==';
    this.onload?.();
  }
}

describe('fileToBase64', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('converts a file to a data url', async () => {
    vi.stubGlobal('FileReader', MockFileReader);

    const file = new File(['test'], 'photo.png', { type: 'image/png' });
    const result = await fileToBase64(file);

    expect(result).toBe('data:image/png;base64,dGVzdA==');
  });
});
