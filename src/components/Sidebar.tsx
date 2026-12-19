import { HelpCircle, PanelRightClose, PanelRightOpen, Recycle } from 'lucide-react';
import { ASSETS, NAV_ITEMS, PageId } from '../data/deemData';
import { DeemIcon } from './DeemIcon';
import { PWAInstallButton } from './PWAInstallButton';

interface SidebarProps {
  activePage: PageId;
  compact: boolean;
  onToggleCompact: () => void;
  onNavigate: (page: PageId) => void;
  onOpenHelp: () => void;
  basketCount: number;
}

export function Sidebar({
  activePage,
  compact,
  onToggleCompact,
  onNavigate,
  onOpenHelp,
  basketCount,
}: SidebarProps) {
  return (
    <>
      {/* Desktop Sticky Emerald Sidebar */}
      <aside
        className={`hidden lg:flex flex-col sticky top-0 h-screen shrink-0 bg-[#064e3b] text-[#edf8f3] border-e border-[#0b3b31] transition-[width] duration-200 z-20 ${
          compact ? 'w-[84px] px-3' : 'w-[252px] px-4'
        } py-6`}
      >
        {/* Brand Row */}
        <div
          className={`flex items-center ${
            compact ? 'justify-center flex-col gap-3' : 'justify-between px-1.5'
          } pb-6`}
        >
          <button
            type="button"
            onClick={() => onNavigate('overview')}
            className="flex items-center gap-3 text-start whitespace-nowrap shrink-0 group"
            aria-label="العودة إلى نظرة عامة"
          >
            <span className="w-10 h-10 rounded-xl bg-white border border-white/20 shadow-sm grid place-items-center overflow-hidden shrink-0">
              <img
                src={ASSETS.brandEmblem}
                alt="شعار دِيم"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain scale-[1.45]"
              />
            </span>
            {!compact && (
              <span className="flex flex-col leading-tight">
                <strong className="font-display text-xl font-extrabold tracking-tight text-white">
                  دِيم
                </strong>
                <span className="text-[11px] text-[#9bd4be]">
                  الاقتصاد الدائري المغلق
                </span>
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onToggleCompact}
            aria-label={compact ? 'توسيع القائمة الجانبية' : 'تصغير القائمة الجانبية'}
            aria-expanded={!compact}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/15 text-[#c8e7da] grid place-items-center transition-colors shrink-0"
          >
            {compact ? <PanelRightOpen size={16} /> : <PanelRightClose size={16} />}
          </button>
        </div>

        {/* Navigation */}
        <nav aria-label="التنقل الرئيسي" className="flex-1 flex flex-col gap-1 mt-2">
          {!compact && (
            <p className="px-3 mb-2 text-[11px] font-semibold text-[#8fc0ae]">
              مساحة العمل
            </p>
          )}
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                title={compact ? item.label : undefined}
                className={`flex items-center ${
                  compact ? 'justify-center px-0' : 'px-3.5'
                } gap-3 h-11 rounded-xl text-sm font-medium transition-all duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-[#f4f7f5] text-[#064e3b] font-semibold'
                    : 'text-[#c2e1d5] hover:bg-white/10 hover:text-white'
                }`}
              >
                <DeemIcon
                  name={item.icon}
                  size={19}
                  className={isActive ? 'text-[#064e3b]' : 'text-[#92c8b4]'}
                />
                {!compact && <span className="truncate">{item.label}</span>}
                {!compact && item.id === 'wafra' && basketCount > 0 && (
                  <span className="ms-auto font-mono text-xs font-semibold tabular-nums text-[#064e3b] bg-[#f2b84b] px-2 py-0.5 rounded-md">
                    {basketCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Footer Block */}
        <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-2.5">
          {!compact && (
            <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/8">
              <div className="w-8 h-8 rounded-lg bg-[#13b8a6]/20 text-[#5eead4] grid place-items-center shrink-0">
                <Recycle size={17} aria-hidden="true" />
              </div>
              <div className="flex flex-col leading-tight min-w-0">
                <strong className="text-xs font-semibold text-white truncate">
                  الحلقة المغلقة متصلة
                </strong>
                <span className="text-[11px] text-[#9bd4be] truncate">
                  حفظ تلقائي محلي
                </span>
              </div>
            </div>
          )}

          <PWAInstallButton compact={compact} variant="sidebar" />

          <button
            type="button"
            onClick={onOpenHelp}
            title={compact ? 'دليل الاستخدام' : undefined}
            className={`flex items-center ${
              compact ? 'justify-center px-0' : 'px-3.5'
            } gap-2.5 h-10 rounded-xl text-xs font-medium text-[#c2e1d5] hover:bg-white/10 hover:text-white transition-colors whitespace-nowrap shrink-0`}
          >
            <HelpCircle size={17} aria-hidden="true" />
            {!compact && <span>دليل الاستخدام</span>}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation (compact <= 64px + safe-area) */}
      <nav
        aria-label="التنقل السريع للجوال"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 min-h-16 pb-[env(safe-area-inset-bottom)] bg-white/95 backdrop-blur-md border-t border-[#dfe7e3] grid grid-cols-6 px-1"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition-colors min-h-[44px] whitespace-nowrap ${
                isActive ? 'text-[#064e3b] font-semibold' : 'text-[#5d706c]'
              }`}
            >
              <DeemIcon name={item.icon} size={18} />
              <span className="truncate max-w-full px-0.5">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
