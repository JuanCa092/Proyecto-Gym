import { Component } from 'react';

export default class AdminErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <main className="gym-dashboard-main min-vh-100 d-flex align-items-center justify-content-center p-4">
          <div className="card p-4 text-center" style={{ maxWidth: '42rem' }}>
            <h1 className="h4 text-danger">No se pudo cargar el panel TIC / Admin</h1>
            <p className="text-secondary mb-3">{this.state.error.message || 'Error inesperado.'}</p>
            <button type="button" className="btn btn-brand" onClick={() => window.location.assign('/')}>
              Volver al inicio
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
