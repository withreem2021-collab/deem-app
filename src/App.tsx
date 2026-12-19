import { Check } from 'lucide-react';
import { useState } from 'react';
import { DetailModal, ModalInfo } from './components/DetailModal';
import { ImpactView } from './components/ImpactView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { OverviewView } from './components/OverviewView';
import { PartnersView } from './components/PartnersView';
import { RescueBasketDrawer } from './components/RescueBasketDrawer';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { WafraView } from './components/WafraView';
import { WingView } from './components/WingView';
import { useDeemStore } from './hooks/useDeemStore';

export default function App() {
  const store = useDeemStore();
  const [sidebarCompact, setSidebarCompact] = useState(false);
  const [basketOpen, setBasketOpen] = useState(false);
  const [modalInfo, setModalInfo] = useState<ModalInfo | null>(null);

  const openHelp = () => {
    setModalInfo({
      title: 'دليل استخدام منظومة دِيم',
      eyebrow: 'نموذج تفاعلي',
      body: 'استخدم القائمة للتنقل بين غِراس للإنتاج الذكي، وَفرة لإنقاذ الفائض الغذائي، وتَدوير لإنتاج السماد العضوي. يمكنك إضافة منتجات لقائمة الإنقاذ وتأكيد الطلب، أو تسجيل دفعات سماد ومهام جديدة، أو إضافة شركاء جدد — وتُحفظ تغييراتك محليًا في متصفحك.',
      actionLabel: 'بدء الاستخدام',
      showReset: true,
    });
  };

  return (
    <div className="min-h-screen flex bg-[#f4f7f5] text-[#152d2b]">
      <Sidebar
        activePage={store.page}
        compact={sidebarCompact}
        onToggleCompact={() => setSidebarCompact((prev) => !prev)}
        onNavigate={(nextPage) => {
          store.setPage(nextPage);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenHelp={openHelp}
        basketCount={store.basketCount}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          activePage={store.page}
          notifications={store.notifications}
          unreadCount={store.unreadCount}
          basketCount={store.basketCount}
          onMarkAllRead={store.markAllNotificationsRead}
          onOpenBasket={() => setBasketOpen(true)}
          onOpenHelp={openHelp}
          onNavigate={store.setPage}
        />

        <main className="flex-1 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pb-12">
          {store.page === 'overview' && (
            <OverviewView
              activities={store.activities}
              cumulativeTons={store.cumulativeTons}
              rescuedOrdersCount={store.rescuedOrdersCount}
              onNavigate={store.setPage}
              onOpenModal={setModalInfo}
            />
          )}

          {store.page === 'grass' && (
            <WingView
              wingId="grass"
              tasks={store.tasks}
              tadweerTons={store.tadweerTons}
              onToggleTask={store.toggleTask}
              onAddTask={store.addTask}
              onLogCompost={store.logCompostBatch}
              onOpenModal={setModalInfo}
            />
          )}

          {store.page === 'wafra' && (
            <WafraView
              basketCount={store.basketCount}
              rescuedOrdersCount={store.rescuedOrdersCount}
              rescuedKgTotal={store.rescuedKgTotal}
              onAddToBasket={store.addToBasket}
              onOpenBasket={() => setBasketOpen(true)}
              onOpenModal={setModalInfo}
            />
          )}

          {store.page === 'recycle' && (
            <WingView
              wingId="recycle"
              tasks={store.tasks}
              tadweerTons={store.tadweerTons}
              onToggleTask={store.toggleTask}
              onAddTask={store.addTask}
              onLogCompost={store.logCompostBatch}
              onOpenModal={setModalInfo}
            />
          )}

          {store.page === 'partners' && (
            <PartnersView
              partners={store.partners}
              onAddPartner={store.addPartner}
              onOpenModal={setModalInfo}
            />
          )}

          {store.page === 'impact' && (
            <ImpactView
              cumulativeTons={store.cumulativeTons}
              activities={store.activities}
              onOpenModal={setModalInfo}
            />
          )}

          <footer className="mt-10 pt-5 border-t border-[#dfe7e3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#697d78]">
            <span>منظومة دِيم · واجهة تفاعلية ببيانات توضيحية</span>
            <span>تُحفظ التغييرات محليًا في المتصفح</span>
          </footer>
        </main>
      </div>

      <RescueBasketDrawer
        open={basketOpen}
        items={store.basket}
        onClose={() => setBasketOpen(false)}
        onUpdateQty={store.updateBasketQty}
        onRemove={store.removeFromBasket}
        onConfirm={store.confirmRescueOrder}
        onGoToMarket={() => store.setPage('wafra')}
      />

      <DetailModal
        info={modalInfo}
        onClose={() => setModalInfo(null)}
        onResetDemo={store.resetDemoData}
      />

      <OfflineIndicator />

      {store.toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-toast-in fixed bottom-20 lg:bottom-6 left-1/2 z-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#064e3b] text-white text-xs font-semibold shadow-[0_12px_30px_rgba(6,78,59,0.28)] whitespace-nowrap max-w-[calc(100vw-2rem)]"
        >
          <span className="w-5 h-5 rounded-md bg-[#13b8a6]/30 text-[#5eead4] grid place-items-center shrink-0">
            <Check size={13} />
          </span>
          <span className="truncate">{store.toast}</span>
        </div>
      )}
    </div>
  );
}
