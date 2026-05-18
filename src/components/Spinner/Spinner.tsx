import './Spinner.css';

function Spinner() {
  return (
    <div className="spinner-overlay" role="status" aria-label="Loading">
      <div className="spinner" />
    </div>
  );
}

export default Spinner;
