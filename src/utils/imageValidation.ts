import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_IMAGE_SIZE_BYTES,
} from '../constants/form';

export function isAllowedImageType(file: File): boolean {
  if (
    ALLOWED_IMAGE_MIME_TYPES.includes(
      file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
    )
  ) {
    return true;
  }

  const lowerName = file.name.toLowerCase();

  return (
    lowerName.endsWith('.png') ||
    lowerName.endsWith('.jpg') ||
    lowerName.endsWith('.jpeg')
  );
}

export function isAllowedImageSize(file: File): boolean {
  return file.size > 0 && file.size <= MAX_IMAGE_SIZE_BYTES;
}

export interface ImageValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: File): ImageValidationResult {
  if (!(file instanceof File) || file.size === 0) {
    return { valid: false, error: 'Image is required' };
  }

  if (!isAllowedImageType(file)) {
    return { valid: false, error: 'Image must be a PNG or JPEG file' };
  }

  if (file.size > MAX_IMAGE_SIZE_BYTES) {
    return { valid: false, error: 'Image must be 5 MB or smaller' };
  }

  return { valid: true };
}
