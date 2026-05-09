import { Component } from 'react';
import './Spinner.css';

class Spinner extends Component {
  render() {
    return (
      <div className="spinner-overlay" role="status" aria-label="Loading">
        <div className="spinner" />
      </div>
    );
  }
}

export default Spinner;
