import { describe, it, expect } from 'vitest';
import { MAX_IMAGE_SIZE_BYTES } from '../constants/form';
import {
  isAllowedImageSize,
  isAllowedImageType,
  validateImageFile,
} from './imageValidation';

function createFile(name: string, type: string, size: number): File {
  return new File([new Uint8Array(size)], name, { type });
}

describe('imageValidation', () => {
  it('accepts png and jpeg mime types', () => {
    expect(isAllowedImageType(createFile('photo.png', 'image/png', 10))).toBe(
      true
    );
    expect(isAllowedImageType(createFile('photo.jpg', 'image/jpeg', 10))).toBe(
      true
    );
  });

  it('accepts png and jpeg extensions when mime type is missing', () => {
    expect(isAllowedImageType(createFile('photo.png', '', 10))).toBe(true);
    expect(isAllowedImageType(createFile('photo.jpeg', '', 10))).toBe(true);
  });

  it('rejects unsupported file types', () => {
    expect(isAllowedImageType(createFile('photo.gif', 'image/gif', 10))).toBe(
      false
    );
  });

  it('validates file size', () => {
    expect(isAllowedImageSize(createFile('photo.png', 'image/png', 1024))).toBe(
      true
    );
    expect(
      isAllowedImageSize(
        createFile('photo.png', 'image/png', MAX_IMAGE_SIZE_BYTES + 1)
      )
    ).toBe(false);
    expect(isAllowedImageSize(createFile('photo.png', 'image/png', 0))).toBe(
      false
    );
  });

  it('returns a helpful error for invalid files', () => {
    expect(
      validateImageFile(createFile('photo.gif', 'image/gif', 1024))
    ).toEqual({
      valid: false,
      error: 'Image must be a PNG or JPEG file',
    });
  });
});
