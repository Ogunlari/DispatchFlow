import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("Unhandled UI error", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="card" style={{ margin: 24 }}>
          <div className="card-body">
            <h2 className="page-title">Something went wrong</h2>
            <p className="muted mt-1">The page encountered an unexpected error.</p>
            <button
              type="button"
              className="btn btn-primary btn-md mt-2"
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
