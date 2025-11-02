// components/ErrorBoundary.js
import React from 'react';

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error) {
    // Update state agar render berikutnya menampilkan UI fallback
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    // Log error untuk debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error: error,
      errorInfo: errorInfo,
    });
  }

  render() {
    if (this.state.hasError) {
      // --- UI Fallback dengan Tailwind CSS ---
      return (
        <div
          className='fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4'
          aria-modal='true'
          role='dialog'
        >
          {/* Kartu Modal Utama: Padding (p-8) DIHAPUS dari sini */}
          <div className='w-full max-w-2xl overflow-hidden rounded-2xl bg-slate-800 shadow-2xl ring-1 ring-white/10'>
            {/* Dibuat div baru untuk membungkus KONTEN dengan padding p-8 */}
            <header className='flex flex-col items-center border-b border-slate-700 pb-4 pt-8 px-8'>
              <div className='mx-auto flex size-20 shrink-0 items-center justify-center rounded-full bg-red-500/10'>
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.5'
                  aria-hidden='true'
                  className='size-12 text-red-400'
                >
                  <path
                    d='M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  />
                </svg>
              </div>

              <div className='mt-4 text-center'>
                <h1 className='text-2xl font-bold text-red-500'>
                  Application Error
                </h1>
                <p className='mt-2 text-slate-200'>
                  An unexpected error occurred. Please try again or reload the
                  page.
                </p>
              </div>
            </header>
            <div className='p-8'>
              <div className='text-left'>
                <div>
                  <h3 className='mb-4 font-semibold text-slate-300'>
                    Error Details:
                  </h3>
                  <pre className='mb-4 whitespace-pre-wrap break-words rounded-md bg-slate-700/50 p-3 text-xs text-red-300'>
                    {this.state.error && this.state.error.toString()}
                  </pre>
                </div>
                <div>
                  <h3 className='font-semibold text-slate-300'>
                    Component Stack:
                  </h3>
                  <pre className='whitespace-pre-wrap break-words text-xs text-slate-400'>
                    {this.state.errorInfo
                      ? this.state.errorInfo.componentStack
                      : 'No stack trace available.'}
                  </pre>
                </div>
              </div>
            </div>

            {/* Footer sekarang berada di luar div berpadding, sehingga bisa full-width */}
            <footer className='flex gap-3 border-t border-slate-700 bg-slate-900/50 p-6'>
              <button
                onClick={() => window.location.reload()}
                className='rounded-lg bg-green-500 px-5 py-2.5 text-white transition-colors hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-slate-900'
              >
                Reload Page
              </button>
            </footer>
          </div>
        </div>
      );
    }

    // Jika tidak ada error, render children seperti biasa
    return this.props.children;
  }
}

export default ErrorBoundary;
