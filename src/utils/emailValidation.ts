export function isValidEmail(email: string): boolean {
  const parts = email.split('@');

  if (parts.length !== 2) {
    return false;
  }

  const [localPart, domain] = parts;

  if (localPart.length === 0) {
    return false;
  }

  const dotIndex = domain.indexOf('.');

  if (dotIndex <= 0) {
    return false;
  }

  if (dotIndex === domain.length - 1) {
    return false;
  }

  return true;
}
