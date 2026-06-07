import './FieldError.css';

export interface FieldErrorProps {
  message?: string;
  id?: string;
}

function FieldError({ message, id }: FieldErrorProps) {
  return (
    <p
      id={id}
      className={`field-error${message ? ' field-error--visible' : ''}`}
      aria-live="polite"
      role={message ? 'alert' : undefined}
    >
      {message ?? '\u00A0'}
    </p>
  );
}

export default FieldError;
