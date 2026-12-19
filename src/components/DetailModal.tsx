import { Check, RotateCcw, X } from 'lucide-react';
import { useEffect, useRef } from 'react';

export interface ModalInfo {
  title: string;
  eyebrow?: string;
  body: string;
  meta?: string;
  actionLabel?: string;
  onAction?: () => void;
  showReset?: boolean;
}

interface DetailModalProps {
  info: ModalInfo | null;
  onClose: () => void;
  onResetDemo?: () => void;
}

export function DetailModal({ info, onClose, onResetDemo }: DetailModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!info) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [info, onClose]);

  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0b231d]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="deem-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-panel-fade w-full max-w-lg rounded-2xl bg-white border border-[#dfe7e3] shadow-[0_24px_60px_rgba(6,78,59,0.2)] p-6 sm:p-7 relative text-start"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className="absolute top-5 end-5 w-9 h-9 rounded-lg border border-[#dfe7e3] hover:bg-[#f4f7f5] text-[#5d706c] grid place-items-center transition-colors"
        >
          <X size={17} />
        </button>

        <p className="text-xs font-medium text-[#0f9f8f] pe-12">
          {info.eyebrow || 'تفاصيل المسار'}
          {info.meta ? ` · ${info.meta}` : ''}
        </p>

        <h2
          id="deem-modal-title"
          className="mt-2 font-display text-2xl font-bold text-[#152d2b] leading-snug pe-10"
        >
          {info.title}
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#4c5f5b]">{info.body}</p>

        <div className="mt-6 pt-5 border-t border-[#edf2ef] flex flex-wrap items-center justify-between gap-3">
          {info.showReset && onResetDemo ? (
            <button
              type="button"
              onClick={() => {
                onResetDemo();
                onClose();
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#dfe7e3] hover:bg-[#f4f7f5] text-xs font-medium text-[#5d706c] transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw size={14} />
              استعادة البيانات الافتراضية
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-[#dfe7e3] hover:bg-[#f4f7f5] text-xs font-semibold text-[#152d2b] transition-colors whitespace-nowrap shrink-0"
            >
              إغلاق
            </button>
            <button
              type="button"
              onClick={() => {
                if (info.onAction) {
                  info.onAction();
                }
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Check size={15} />
              {info.actionLabel || 'تم الفهم'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
