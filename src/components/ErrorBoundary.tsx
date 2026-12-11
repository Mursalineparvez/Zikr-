import React from 'react';
import { RefreshCw, ArrowLeft } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  resetKey?: string | number;
  fallbackTitle?: string;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  autoRetryCount: number;
  isAutoRecovering: boolean;
}

const MAX_SILENT_AUTO_RETRIES = 2;

function isChunkLoadError(message: string): boolean {
  const lower = (message || '').toLowerCase();
  return (
    lower.includes('chunkloaderror') ||
    lower.includes('loading chunk') ||
    lower.includes('dynamically imported module') ||
    lower.includes('importing a module script failed') ||
    lower.includes('failed to fetch') ||
    lower.includes('element type is invalid')
  );
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  private retryTimer: number | null = null;
  private onlineListenerBound = false;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      errorMessage: '',
      autoRetryCount: 0,
      isAutoRecovering: false,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    const msg = error?.message || '';
    console.warn('[Zikr+ ErrorBoundary] Caught UI error:', msg, info?.componentStack?.slice(0, 240));

    // If online & stale chunk hash after deploy, auto-reload cleanly once without prompting user
    if (
      isChunkLoadError(msg) &&
      typeof navigator !== 'undefined' &&
      navigator.onLine !== false
    ) {
      try {
        const lastTs = Number(sessionStorage.getItem('zikrmate_eb_reload_ts') || '0');
        if (Date.now() - lastTs > 20000) {
          sessionStorage.setItem('zikrmate_eb_reload_ts', String(Date.now()));
          window.location.reload();
          return;
        }
      } catch {}
    }

    // Silent automatic retry before showing fallback UI
    if (this.state.autoRetryCount < MAX_SILENT_AUTO_RETRIES) {
      this.setState({ isAutoRecovering: true });
      this.clearRetryTimer();
      const delay = this.state.autoRetryCount === 0 ? 350 : 1100;
      this.retryTimer = window.setTimeout(() => {
        this.setState((prev) => ({
          hasError: false,
          errorMessage: '',
          isAutoRecovering: false,
          autoRetryCount: prev.autoRetryCount + 1,
        }));
      }, delay);
    }

    // Auto-recover automatically the instant network connectivity returns
    this.bindOnlineRecovery();
  }

  componentDidUpdate(prevProps: ErrorBoundaryProps) {
    if (prevProps.resetKey !== this.props.resetKey) {
      this.clearRetryTimer();
      if (this.state.hasError || this.state.autoRetryCount > 0) {
        this.setState({
          hasError: false,
          errorMessage: '',
          autoRetryCount: 0,
          isAutoRecovering: false,
        });
      }
    }
  }

  componentWillUnmount() {
    this.clearRetryTimer();
    if (this.onlineListenerBound && typeof window !== 'undefined') {
      window.removeEventListener('online', this.handleOnlineRestore);
      this.onlineListenerBound = false;
    }
  }

  private clearRetryTimer() {
    if (this.retryTimer !== null && typeof window !== 'undefined') {
      window.clearTimeout(this.retryTimer);
      this.retryTimer = null;
    }
  }

  private handleOnlineRestore = () => {
    if (this.state.hasError) {
      this.setState({
        hasError: false,
        errorMessage: '',
        autoRetryCount: 0,
        isAutoRecovering: false,
      });
    }
  };

  private bindOnlineRecovery() {
    if (!this.onlineListenerBound && typeof window !== 'undefined') {
      window.addEventListener('online', this.handleOnlineRestore);
      this.onlineListenerBound = true;
    }
  }

  handleRetry = () => {
    this.clearRetryTimer();
    this.setState({
      hasError: false,
      errorMessage: '',
      autoRetryCount: 0,
      isAutoRecovering: false,
    });
    this.props.onReset?.();
  };

  render() {
    if (this.state.hasError) {
      if (this.state.isAutoRecovering) {
        return (
          <div className="flex flex-col items-center justify-center min-h-[260px] py-16 space-y-3">
            <div className="w-8 h-8 border-3 rounded-full animate-spin border-emerald-500/30 border-t-emerald-500" />
            <span className="text-xs font-bold text-emerald-700 dark:text-emerald-300 animate-pulse">
              পেজটি স্বয়ংক্রিয়ভাবে প্রস্তুত হচ্ছে...
            </span>
          </div>
        );
      }

      const isOffline = typeof navigator !== 'undefined' && navigator.onLine === false;

      return (
        <div className="w-full max-w-lg mx-auto my-10 p-6 rounded-2xl border border-emerald-500/25 bg-white dark:bg-[#082228] text-slate-900 dark:text-slate-100 shadow-lg text-center space-y-4">
          <div className="w-10 h-10 border-3 rounded-full animate-spin border-emerald-500/25 border-t-emerald-500 mx-auto" />
          <div className="space-y-1.5">
            <h3 className="text-base font-extrabold">
              {this.props.fallbackTitle ||
                (isOffline
                  ? 'সংযোগ পাওয়া মাত্রই এই অংশটি অটো-লোড হবে'
                  : 'এই অংশটি পুনরায় লোড করা হচ্ছে')}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-300 leading-relaxed">
              চিন্তার কিছু নেই — আপনার সকল জিকির, বুকমার্ক ও আমল সম্পূর্ণ সুরক্ষিত আছে। ডাটা চালু হলেই অটোমেটিক খুলে যাবে অথবা নিচের বাটনে ফিরে যেতে পারেন।
            </p>
          </div>
          <div className="flex items-center justify-center gap-2.5 pt-1">
            {typeof window !== 'undefined' && window.history.length > 1 && (
              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-4 py-2 rounded-xl border border-slate-200 dark:border-white/15 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer active:scale-95 transition"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>ফিরে যান</span>
              </button>
            )}
            <button
              type="button"
              onClick={this.handleRetry}
              className="px-4 py-2 rounded-xl bg-[#006747] hover:bg-[#00553b] text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer active:scale-95 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>আবার চেষ্টা করুন</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
