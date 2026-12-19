import { Bell, CheckCheck, ChevronLeft, HelpCircle, ShoppingBasket } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { ASSETS, NAV_ITEMS, NotificationItem, PageId } from '../data/deemData';
import { LanguageSwitcher } from './LanguageSwitcher';
import { PWAInstallButton } from './PWAInstallButton';

interface TopBarProps {
  activePage: PageId;
  notifications: NotificationItem[];
  unreadCount: number;
  basketCount: number;
  onMarkAllRead: () => void;
  onOpenBasket: () => void;
  onOpenHelp: () => void;
  onNavigate: (page: PageId) => void;
}

export function TopBar({
  activePage,
  notifications,
  unreadCount,
  basketCount,
  onMarkAllRead,
  onOpenBasket,
  onOpenHelp,
  onNavigate,
}: TopBarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const currentTitle =
    NAV_ITEMS.find((item) => item.id === activePage)?.label ?? 'نظرة عامة';

  useEffect(() => {
    if (!notifOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node)
      ) {
        setNotifOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNotifOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [notifOpen]);

  return (
    <header className="sticky top-0 z-10 min-h-16 pt-[env(safe-area-inset-top)] bg-[#f4f7f5]/90 backdrop-blur-md border-b border-[#dfe7e3] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
      {/* Contextual Breadcrumb / Mobile Brand */}
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={() => onNavigate('overview')}
          className="lg:hidden flex items-center gap-2 shrink-0 whitespace-nowrap"
          aria-label="العودة إلى دِيم"
        >
          <span className="w-8 h-8 rounded-lg bg-white border border-[#dfe7e3] grid place-items-center overflow-hidden shrink-0">
            <img
              src={ASSETS.brandEmblem}
              alt="دِيم"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain scale-[1.45]"
            />
          </span>
          <span className="font-display font-extrabold text-base text-[#064e3b]">
            دِيم
          </span>
        </button>

        <span className="hidden lg:inline text-sm text-[#5d706c] whitespace-nowrap shrink-0">
          منظومة دِيم
        </span>
        <ChevronLeft
          size={15}
          className="text-[#8ba09a] shrink-0 ltr:rotate-180 transition-transform"
          aria-hidden="true"
        />
        <span className="text-sm font-semibold text-[#152d2b] truncate whitespace-nowrap">
          {currentTitle}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <span className="hidden xl:inline text-xs text-[#5d706c] whitespace-nowrap shrink-0">
          السبت، 19 ديسمبر 2026
        </span>

        {/* Global Multi-Language Switcher */}
        <LanguageSwitcher />

        {/* Mobile PWA Install Button */}
        <div className="lg:hidden shrink-0">
          <PWAInstallButton variant="topbar" />
        </div>

        {/* Help on mobile */}
        <button
          type="button"
          onClick={onOpenHelp}
          aria-label="دليل الاستخدام"
          className="lg:hidden w-9 h-9 rounded-lg border border-[#dfe7e3] bg-white hover:bg-[#edf3f0] text-[#152d2b] grid place-items-center transition-colors shrink-0"
        >
          <HelpCircle size={17} />
        </button>

        {/* Notifications Popover */}
        <div className="relative" ref={popoverRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            aria-label="التنبيهات"
            aria-expanded={notifOpen}
            className="relative w-9 h-9 rounded-lg border border-[#dfe7e3] bg-white hover:bg-[#edf3f0] text-[#152d2b] grid place-items-center transition-colors shrink-0"
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -end-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#d85747] text-white font-mono text-[10px] font-semibold grid place-items-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          {notifOpen && (
            <div
              role="dialog"
              aria-label="قائمة التنبيهات"
              className="absolute end-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-[#dfe7e3] shadow-[0_18px_40px_rgba(6,78,59,0.12)] overflow-hidden z-40 text-start"
            >
              <div className="px-4 py-3 border-b border-[#dfe7e3] flex items-center justify-between gap-2">
                <strong className="text-sm font-semibold text-[#152d2b]">
                  آخر التنبيهات
                </strong>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllRead}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#064e3b] hover:underline whitespace-nowrap shrink-0"
                  >
                    <CheckCheck size={14} />
                    قراءة الكل
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-[#edf2ef]">
                {notifications.map((note) => (
                  <div
                    key={note.id}
                    className={`px-4 py-3 text-start ${
                      note.read ? 'bg-white' : 'bg-[#f4faf7]'
                    }`}
                  >
                    <p
                      className={`text-xs leading-relaxed ${
                        note.read
                          ? 'text-[#5d706c]'
                          : 'text-[#152d2b] font-medium'
                      }`}
                    >
                      {note.title}
                    </p>
                    <span className="block mt-1 text-[11px] text-[#748883]">
                      {note.meta}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Rescue Basket Trigger */}
        <button
          type="button"
          onClick={onOpenBasket}
          className="inline-flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <ShoppingBasket size={15} />
          <span className="hidden sm:inline">قائمة الإنقاذ</span>
          <span className="font-mono tabular-nums text-[#f2b84b]">
            {basketCount}
          </span>
        </button>
      </div>
    </header>
  );
}
