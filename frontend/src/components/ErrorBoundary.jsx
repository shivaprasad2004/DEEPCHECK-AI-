import React from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center bg-black text-white">
          <div className="p-6 rounded-3xl bg-red-500/10 border border-red-500/20 mb-8">
            <AlertCircle className="w-16 h-16 text-red-500" />
          </div>
          <h2 className="text-3xl font-black mb-4 tracking-tight">System Malfunction</h2>
          <p className="text-white/60 max-w-md mb-8 font-medium">
            An unexpected error occurred in the forensic pipeline. Our engineers have been notified.
          </p>
          <button
            onClick={() => window.location.reload()}
            className="flex items-center gap-3 px-8 py-4 bg-white text-black rounded-2xl font-black hover:bg-white/90 transition-all shadow-xl"
          >
            <RefreshCcw className="w-5 h-5" />
            Restart Interface
          </button>
          {import.meta.env.DEV && (
            <div className="mt-8 p-4 bg-white/5 border border-white/10 rounded-xl text-left max-w-2xl overflow-auto">
              <p className="text-red-400 font-mono text-xs">{this.state.error?.toString()}</p>
            </div>
          )}
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
