import { useState } from 'react';
import './ErrorTrigger.css';

function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error triggered by user');
  }

  return (
    <div className="error-trigger">
      <button
        type="button"
        className="error-trigger__btn"
        onClick={() => setShouldThrow(true)}
      >
        Trigger Error
      </button>
    </div>
  );
}

export default ErrorTrigger;
