export function hasUppercaseFirstLetter(value: string): boolean {
  const trimmed = value.trim();

  if (trimmed.length === 0) {
    return false;
  }

  const first = trimmed.charAt(0);

  return first === first.toUpperCase() && first !== first.toLowerCase();
}
