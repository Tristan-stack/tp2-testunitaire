export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

const SPECIAL_CHAR_REGEX = /[!@#$%^&*]/;

export class PasswordValidator {
  validate(password: string | undefined): ValidationResult {
    const errors: string[] = [];
    const value = password ?? '';

    if (value.length < 8) {
      errors.push('Le mot de passe doit contenir au moins 8 caracteres');
    }
    if (!/[A-Z]/.test(value)) {
      errors.push('Le mot de passe doit contenir au moins une lettre majuscule');
    }
    if (!/[a-z]/.test(value)) {
      errors.push('Le mot de passe doit contenir au moins une lettre minuscule');
    }
    if (!/\d/.test(value)) {
      errors.push('Le mot de passe doit contenir au moins un chiffre');
    }
    if (!SPECIAL_CHAR_REGEX.test(value)) {
      errors.push(
        'Le mot de passe doit contenir au moins un caractere special parmi !@#$%^&*',
      );
    }

    return { isValid: errors.length === 0, errors };
  }

  isValid(password: string): boolean {
    return this.validate(password).isValid;
  }
}
