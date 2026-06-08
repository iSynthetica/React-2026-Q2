export interface PasswordStrengthChecks {
  hasNumber: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasSpecialCharacter: boolean;
}

function isLetter(char: string): boolean {
  return char.toLowerCase() !== char.toUpperCase();
}

function hasNumber(value: string): boolean {
  for (const char of value) {
    if (char >= '0' && char <= '9') {
      return true;
    }
  }

  return false;
}

function hasUppercase(value: string): boolean {
  for (const char of value) {
    if (isLetter(char) && char === char.toUpperCase()) {
      return true;
    }
  }

  return false;
}

function hasLowercase(value: string): boolean {
  for (const char of value) {
    if (isLetter(char) && char === char.toLowerCase()) {
      return true;
    }
  }

  return false;
}

function hasSpecialCharacter(value: string): boolean {
  for (const char of value) {
    if (!isLetter(char) && !(char >= '0' && char <= '9')) {
      return true;
    }
  }

  return false;
}

export function getPasswordStrength(value: string): PasswordStrengthChecks {
  return {
    hasNumber: hasNumber(value),
    hasUppercase: hasUppercase(value),
    hasLowercase: hasLowercase(value),
    hasSpecialCharacter: hasSpecialCharacter(value),
  };
}
