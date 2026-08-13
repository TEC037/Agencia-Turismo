import React, { Component, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('[Boyacá in The World] Error no capturado:', error, errorInfo);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F0E5] flex items-center justify-center p-6 font-sans">
          <div className="max-w-md w-full text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#174B3F]/10 flex items-center justify-center mx-auto text-[#174B3F] text-3xl font-serif">
              !
            </div>
            <h1 className="font-serif text-2xl font-bold text-[#174B3F]">
              Algo salió mal
            </h1>
            <p className="text-sm text-[#3e4944]">
              Ocurrió un error inesperado en la página. Recarga la página o vuelve a intentarlo.
            </p>
            <button
              onClick={this.handleReload}
              className="bg-[#006951] hover:bg-[#174B3F] text-white px-6 py-2.5 rounded-full font-bold text-sm transition-colors shadow cursor-pointer"
            >
              Recargar página
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
