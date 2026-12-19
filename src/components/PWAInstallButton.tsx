import { Download, Share, X } from 'lucide-react';
import { useState } from 'react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
  variant?: 'sidebar' | 'topbar';
}

export function PWAInstallButton({
  compact = false,
  variant = 'sidebar',
}: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled || (!isInstallable && !isIOS)) {
    return null;
  }

  const handleClick = () => {
    if (isInstallable) {
      void install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const buttonClasses =
    variant === 'topbar'
      ? 'inline-flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-lg border border-[#dfe7e3] bg-white hover:bg-[#edf3f0] text-[#064e3b] text-xs font-semibold transition-colors whitespace-nowrap shrink-0'
      : `flex items-center ${
          compact ? 'justify-center px-0' : 'px-3.5'
        } gap-2.5 h-10 rounded-xl text-xs font-semibold bg-white/12 hover:bg-white/18 text-white transition-colors whitespace-nowrap shrink-0 w-full`;

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        title={compact ? 'تثبيت التطبيق' : undefined}
        aria-label="تثبيت تطبيق دِيم"
        className={buttonClasses}
      >
        <Download size={15} aria-hidden="true" />
        {!compact && (
          <span className={variant === 'topbar' ? 'hidden sm:inline' : ''}>
            تثبيت التطبيق
          </span>
        )}
      </button>

      {showIOSGuide && (
        <div
          className="fixed inset-0 z-50 bg-[#0b231d]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setShowIOSGuide(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={(event) => event.stopPropagation()}
            className="animate-panel-fade w-full max-w-sm rounded-2xl bg-white border border-[#dfe7e3] shadow-[0_24px_60px_rgba(6,78,59,0.2)] p-6 text-start relative"
          >
            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              aria-label="إغلاق"
              className="absolute top-4 end-4 w-8 h-8 rounded-lg border border-[#dfe7e3] hover:bg-[#f4f7f5] text-[#5d706c] grid place-items-center"
            >
              <X size={16} />
            </button>

            <h3
              id="ios-install-title"
              className="font-display text-lg font-bold text-[#152d2b] pe-8"
            >
              تثبيت «دِيم» على iPhone أو iPad
            </h3>
            <ol className="mt-3 space-y-2.5 text-sm text-[#4c5f5b] leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="font-mono font-semibold text-[#064e3b] shrink-0">
                  1.
                </span>
                <span>
                  اضغط على زر المشاركة{' '}
                  <Share
                    size={14}
                    className="inline-block align-middle mx-0.5 text-[#064e3b]"
                    aria-hidden="true"
                  />{' '}
                  في شريط متصفح Safari.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="font-mono font-semibold text-[#064e3b] shrink-0">
                  2.
                </span>
                <span>
                  مرّر للأسفل واختر{' '}
                  <strong className="text-[#152d2b]">
                    إضافة إلى الشاشة الرئيسية
                  </strong>
                  .
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSGuide(false)}
              className="mt-5 w-full h-10 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors"
            >
              تم الفهم
            </button>
          </section>
        </div>
      )}
    </>
  );
}
