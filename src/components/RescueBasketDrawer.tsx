import { CheckCircle2, Minus, Plus, ShoppingBasket, Trash2, X } from 'lucide-react';
import { useEffect } from 'react';
import { formatNumber, MARKET_PRODUCTS } from '../data/deemData';
import { BasketEntry } from '../hooks/useDeemStore';

interface RescueBasketDrawerProps {
  open: boolean;
  items: BasketEntry[];
  onClose: () => void;
  onUpdateQty: (productId: number, delta: number) => void;
  onRemove: (productId: number) => void;
  onConfirm: () => void;
  onGoToMarket: () => void;
}

export function RescueBasketDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onConfirm,
  onGoToMarket,
}: RescueBasketDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const enriched = items
    .map((entry) => {
      const product = MARKET_PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) return null;
      return { entry, product };
    })
    .filter((row): row is { entry: BasketEntry; product: (typeof MARKET_PRODUCTS)[number] } => row !== null);

  const totalSar = enriched.reduce(
    (sum, row) => sum + row.product.price * row.entry.qty,
    0,
  );
  const totalSavings = enriched.reduce(
    (sum, row) =>
      sum + (row.product.originalPrice - row.product.price) * row.entry.qty,
    0,
  );
  const totalKg = enriched.reduce(
    (sum, row) => sum + row.product.kgPerUnit * row.entry.qty,
    0,
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0b231d]/45 backdrop-blur-[2px] flex justify-end"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="قائمة الإنقاذ"
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-md h-full bg-white border-s border-[#dfe7e3] shadow-[0_0_50px_rgba(6,78,59,0.18)] flex flex-col text-start"
      >
        <div className="px-6 py-5 border-b border-[#dfe7e3] flex items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#152d2b]">
              قائمة الإنقاذ
            </h2>
            <p className="text-xs text-[#5d706c]">
              العناصر المختارة من سوق وَفرة قبل تأكيد التحويل
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق قائمة الإنقاذ"
            className="w-9 h-9 rounded-lg border border-[#dfe7e3] hover:bg-[#f4f7f5] text-[#5d706c] grid place-items-center transition-colors"
          >
            <X size={17} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {enriched.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-2xl bg-[#f4f7f5] text-[#5d706c] grid place-items-center mb-4">
                <ShoppingBasket size={26} />
              </div>
              <h3 className="font-display text-base font-bold text-[#152d2b]">
                قائمة الإنقاذ فارغة الآن
              </h3>
              <p className="mt-1.5 text-sm text-[#5d706c] max-w-xs leading-relaxed">
                أضف صناديق الخضروات أو الوجبات الفندقية الفائضة من جناح وَفرة لحساب الأثر والتوفير.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToMarket();
                }}
                className="mt-5 px-4 py-2.5 rounded-lg bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                تصفح سوق وَفرة
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#edf2ef]">
              {enriched.map(({ entry, product }) => (
                <li key={product.id} className="py-4 first:pt-0 flex gap-3.5">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover shrink-0 border border-[#dfe7e3]"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#152d2b] leading-snug truncate">
                          {product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`إزالة ${product.name}`}
                          className="text-[#7e918d] hover:text-[#d85747] p-1 transition-colors shrink-0"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p className="text-xs text-[#5d706c] mt-0.5">
                        {product.source} · {product.kgPerUnit} كغ للوحدة
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-[#dfe7e3] rounded-lg overflow-hidden bg-[#f9fbfa]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="إنقاص الكمية"
                          className="w-8 h-7 grid place-items-center text-[#152d2b] hover:bg-[#eaf1ed] transition-colors"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums text-[#152d2b]">
                          {entry.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="زيادة الكمية"
                          className="w-8 h-7 grid place-items-center text-[#152d2b] hover:bg-[#eaf1ed] transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <div className="text-end">
                        <strong className="font-mono text-sm font-semibold text-[#152d2b] tabular-nums">
                          {formatNumber(product.price * entry.qty)} ر.س
                        </strong>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {enriched.length > 0 && (
          <div className="p-6 border-t border-[#dfe7e3] bg-[#f8fbf9] space-y-3">
            <div className="flex items-center justify-between text-xs text-[#5d706c]">
              <span>الوزن المقدّر إنقاذه</span>
              <span className="font-mono font-semibold text-[#064e3b] tabular-nums">
                {totalKg.toFixed(1)} كغ
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#5d706c]">
              <span>تقدير التوفير على السعر الأصلي</span>
              <span className="font-mono font-semibold text-[#0f9f8f] tabular-nums">
                {formatNumber(totalSavings)} ر.س
              </span>
            </div>
            <div className="pt-2.5 border-t border-[#dfe7e3] flex items-center justify-between">
              <span className="text-sm font-semibold text-[#152d2b]">الإجمالي</span>
              <strong className="font-mono text-xl font-semibold text-[#152d2b] tabular-nums">
                {formatNumber(totalSar)} ر.س
              </strong>
            </div>

            <button
              type="button"
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="mt-2 w-full h-11 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
            >
              <CheckCircle2 size={17} />
              تأكيد الإنقاذ وتسجيل الأثر
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
