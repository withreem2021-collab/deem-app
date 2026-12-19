import { Component, ErrorInfo, ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
  errorStack: string;
  showDetails: boolean;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  public state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
    errorStack: '',
    showDetails: false,
  };

  public static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return {
      hasError: true,
      errorMessage: error?.message || 'حدث خطأ غير متوقع أثناء تشغيل التطبيق.',
      errorStack: error?.stack || '',
    };
  }

  public componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Deem ErrorBoundary caught an error:', error, info);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleResetCacheAndReload = async () => {
    try {
      if ('caches' in window) {
        const names = await caches.keys();
        await Promise.all(names.map((name) => caches.delete(name)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((reg) => reg.unregister()));
      }
    } catch {
      // Ignore cleanup errors and proceed with reload
    }
    window.location.reload();
  };

  public render(): ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        dir="rtl"
        className="min-h-screen bg-[#f4f7f5] text-[#152d2b] flex items-center justify-center p-5"
      >
        <section
          role="alert"
          className="w-full max-w-md rounded-3xl bg-white border border-[#dfe7e3] p-7 shadow-[0_18px_40px_rgba(6,78,59,0.1)] text-start space-y-4"
        >
          <p className="text-xs font-semibold text-[#d85747]">
            تعذّر عرض الصفحة
          </p>
          <h1 className="font-display text-2xl font-bold text-[#152d2b] leading-snug">
            حدث خطأ أثناء تشغيل تطبيق دِيم
          </h1>
          <p className="text-sm text-[#5d706c] leading-relaxed">
            {this.state.errorMessage}
          </p>

          <div className="pt-2 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={this.handleReload}
              className="h-10 px-4 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              إعادة تحميل الصفحة
            </button>
            <button
              type="button"
              onClick={this.handleResetCacheAndReload}
              className="h-10 px-4 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] hover:bg-[#edf3f0] text-[#152d2b] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              تحديث الذاكرة المؤقتة
            </button>
          </div>

          {this.state.errorStack && (
            <div className="pt-3 border-t border-[#edf2ef]">
              <button
                type="button"
                onClick={() =>
                  this.setState((prev) => ({ showDetails: !prev.showDetails }))
                }
                className="text-xs font-medium text-[#5d706c] hover:text-[#152d2b] underline"
              >
                {this.state.showDetails ? 'إخفاء التفاصيل التقنية' : 'عرض التفاصيل التقنية'}
              </button>
              {this.state.showDetails && (
                <pre className="mt-2 p-3 rounded-xl bg-[#f4f7f5] border border-[#dfe7e3] text-[11px] font-mono text-[#4c5f5b] overflow-x-auto max-h-48 text-left dir-ltr">
                  {this.state.errorStack}
                </pre>
              )}
            </div>
          )}
        </section>
      </div>
    );
  }
}
