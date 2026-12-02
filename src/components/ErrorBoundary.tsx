import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
  fallbackTitle?: string;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[400px] flex items-center justify-center p-6 bg-stone-950 text-stone-100">
          <div className="max-w-md w-full bg-stone-900 border border-amber-500/30 rounded-2xl p-8 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
            <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/30 rounded-xl flex items-center justify-center mx-auto mb-5">
              <AlertTriangle className="w-7 h-7 text-amber-400" />
            </div>
            <h3 className="text-xl font-black uppercase tracking-tight text-white mb-2">
              {this.props.fallbackTitle || 'Urzeit-Anomalie aufgetreten'}
            </h3>
            <p className="text-stone-400 text-xs sm:text-sm mb-6 leading-relaxed">
              Ein unerwarteter Render-Fehler hat diesen Bereich gestört. Die Simulation wurde zum Schutz des Stammes angehalten.
            </p>
            {this.state.error && (
              <div className="mb-6 p-3 rounded-lg bg-stone-950 border border-stone-800 text-left font-mono text-[11px] text-red-400 overflow-x-auto max-h-24">
                {this.state.error.message}
              </div>
            )}
            <button
              onClick={this.handleReload}
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-400 text-stone-950 font-black uppercase text-xs tracking-wider rounded-xl transition-all cursor-pointer shadow-lg shadow-amber-500/20"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Simulation neu laden</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
