import { Component } from 'react';
import './ErrorTrigger.css';

interface State {
  shouldThrow: boolean;
}

class ErrorTrigger extends Component<object, State> {
  state: State = {
    shouldThrow: false,
  };

  handleClick = (): void => {
    this.setState({ shouldThrow: true });
  };

  render() {
    if (this.state.shouldThrow) {
      throw new Error('Test error triggered by user');
    }

    return (
      <div className="error-trigger">
        <button className="error-trigger__btn" onClick={this.handleClick}>
          Trigger Error
        </button>
      </div>
    );
  }
}

export default ErrorTrigger;
