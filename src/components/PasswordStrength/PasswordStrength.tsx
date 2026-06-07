import { getPasswordStrength } from '../../utils/passwordStrength';
import './PasswordStrength.css';

export interface PasswordStrengthProps {
  password: string;
}

const CHECKLIST = [
  { key: 'hasNumber', label: '1 number' },
  { key: 'hasUppercase', label: '1 uppercase letter' },
  { key: 'hasLowercase', label: '1 lowercase letter' },
  { key: 'hasSpecialCharacter', label: '1 special character' },
] as const;

function PasswordStrength({ password }: PasswordStrengthProps) {
  const checks = getPasswordStrength(password);

  return (
    <div className="password-strength" aria-live="polite">
      <p className="password-strength__title">Password strength</p>
      <ul className="password-strength__list">
        {CHECKLIST.map(({ key, label }) => {
          const met = checks[key];

          return (
            <li
              key={key}
              className={`password-strength__item${met ? ' password-strength__item--met' : ''}`}
            >
              {label}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default PasswordStrength;
