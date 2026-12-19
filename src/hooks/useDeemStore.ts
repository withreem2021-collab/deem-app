import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityItem,
  INITIAL_ACTIVITIES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTNERS,
  INITIAL_TASKS,
  MARKET_PRODUCTS,
  NotificationItem,
  PageId,
  PartnerItem,
  PartnerStatus,
  TaskItem,
  WingId,
} from '../data/deemData';

export interface BasketEntry {
  productId: number;
  qty: number;
}

export interface PersistedState {
  tasks: TaskItem[];
  basket: BasketEntry[];
  partners: PartnerItem[];
  activities: ActivityItem[];
  notifications: NotificationItem[];
  rescuedOrdersCount: number;
  rescuedKgTotal: number;
  compostKgTotal: number;
}

const STORAGE_KEY = 'deem_circular_workspace_v1';

const DEFAULT_STATE: PersistedState = {
  tasks: INITIAL_TASKS,
  basket: [{ productId: 2, qty: 2 }, { productId: 4, qty: 1 }],
  partners: INITIAL_PARTNERS,
  activities: INITIAL_ACTIVITIES,
  notifications: INITIAL_NOTIFICATIONS,
  rescuedOrdersCount: 2640,
  rescuedKgTotal: 1800,
  compostKgTotal: 0,
};

function loadInitialState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : DEFAULT_STATE.tasks,
      basket: Array.isArray(parsed.basket) ? parsed.basket : DEFAULT_STATE.basket,
      partners: Array.isArray(parsed.partners)
        ? parsed.partners
        : DEFAULT_STATE.partners,
      activities: Array.isArray(parsed.activities)
        ? parsed.activities
        : DEFAULT_STATE.activities,
      notifications: Array.isArray(parsed.notifications)
        ? parsed.notifications
        : DEFAULT_STATE.notifications,
      rescuedOrdersCount:
        typeof parsed.rescuedOrdersCount === 'number'
          ? parsed.rescuedOrdersCount
          : DEFAULT_STATE.rescuedOrdersCount,
      rescuedKgTotal:
        typeof parsed.rescuedKgTotal === 'number'
          ? parsed.rescuedKgTotal
          : DEFAULT_STATE.rescuedKgTotal,
      compostKgTotal:
        typeof parsed.compostKgTotal === 'number'
          ? parsed.compostKgTotal
          : DEFAULT_STATE.compostKgTotal,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useDeemStore() {
  const [page, setPage] = useState<PageId>('overview');
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [toast, setToast] = useState<string>('');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [state]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast('');
    }, 2800);
  }, []);

  const pushActivityAndNotify = useCallback(
    (entry: Omit<ActivityItem, 'id' | 'meta'>, notifyTitle?: string) => {
      const id = `act-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const activity: ActivityItem = {
        ...entry,
        id,
        meta: 'الآن · تحديث مباشر',
      };
      setState((prev) => ({
        ...prev,
        activities: [activity, ...prev.activities].slice(0, 24),
        notifications: notifyTitle
          ? [
              {
                id: `n-${Date.now()}`,
                title: notifyTitle,
                meta: 'الآن',
                read: false,
              },
              ...prev.notifications,
            ].slice(0, 12)
          : prev.notifications,
      }));
    },
    [],
  );

  const toggleTask = useCallback(
    (taskId: string) => {
      let toggledTitle = '';
      let nowDone = false;
      setState((prev) => ({
        ...prev,
        tasks: prev.tasks.map((task) => {
          if (task.id !== taskId) return task;
          toggledTitle = task.title;
          nowDone = !task.done;
          return { ...task, done: nowDone };
        }),
      }));
      if (toggledTitle) {
        showToast(
          nowDone
            ? 'تم إغلاق المهمة بنجاح وحفظها في السجل'
            : 'أُعيدت المهمة إلى قائمة المتابعة',
        );
      }
    },
    [showToast],
  );

  const addTask = useCallback(
    (wing: WingId, title: string) => {
      const clean = title.trim();
      if (!clean) return;
      const newTask: TaskItem = {
        id: `t-${Date.now()}`,
        wing,
        title: clean,
        schedule: 'مضافة اليوم',
        done: false,
      };
      setState((prev) => ({
        ...prev,
        tasks: [newTask, ...prev.tasks],
      }));
      showToast('أُضيفت المهمة إلى خطة التشغيل اليومي');
    },
    [showToast],
  );

  const addToBasket = useCallback(
    (productId: number) => {
      const product = MARKET_PRODUCTS.find((p) => p.id === productId);
      if (!product) return;
      setState((prev) => {
        const existing = prev.basket.find((item) => item.productId === productId);
        if (existing) {
          if (existing.qty >= product.stock) return prev;
          return {
            ...prev,
            basket: prev.basket.map((item) =>
              item.productId === productId
                ? { ...item, qty: item.qty + 1 }
                : item,
            ),
          };
        }
        return {
          ...prev,
          basket: [...prev.basket, { productId, qty: 1 }],
        };
      });
      showToast(`أُضيف «${product.name}» إلى قائمة الإنقاذ`);
    },
    [showToast],
  );

  const updateBasketQty = useCallback((productId: number, delta: number) => {
    const product = MARKET_PRODUCTS.find((p) => p.id === productId);
    setState((prev) => ({
      ...prev,
      basket: prev.basket
        .map((item) => {
          if (item.productId !== productId) return item;
          const maxQty = product?.stock ?? 99;
          const next = Math.min(maxQty, item.qty + delta);
          return next <= 0 ? null : { ...item, qty: next };
        })
        .filter((item): item is BasketEntry => item !== null),
    }));
  }, []);

  const removeFromBasket = useCallback((productId: number) => {
    setState((prev) => ({
      ...prev,
      basket: prev.basket.filter((item) => item.productId !== productId),
    }));
  }, []);

  const confirmRescueOrder = useCallback(() => {
    const items = state.basket;
    if (items.length === 0) return;
    let totalUnits = 0;
    let totalKg = 0;
    let totalSar = 0;
    for (const entry of items) {
      const product = MARKET_PRODUCTS.find((p) => p.id === entry.productId);
      if (!product) continue;
      totalUnits += entry.qty;
      totalKg += product.kgPerUnit * entry.qty;
      totalSar += product.price * entry.qty;
    }

    setState((prev) => ({
      ...prev,
      basket: [],
      rescuedOrdersCount: prev.rescuedOrdersCount + totalUnits,
      rescuedKgTotal: Number((prev.rescuedKgTotal + totalKg).toFixed(1)),
    }));

    pushActivityAndNotify(
      {
        wing: 'wafra',
        icon: 'basket',
        tone: 'gold',
        title: `تأكيد إنقاذ ${totalUnits} منتجات عبر وَفرة (${totalSar} ر.س)`,
        value: `+${totalKg.toFixed(1)} كغ`,
      },
      `تم تسجيل طلب إنقاذ جديد بوزن ${totalKg.toFixed(1)} كغ`,
    );
    showToast(`تم تأكيد الإنقاذ وتحديث سجل الأثر (+${totalKg.toFixed(1)} كغ)`);
  }, [pushActivityAndNotify, showToast, state.basket]);

  const logCompostBatch = useCallback(
    (sourceName: string, weightKg: number) => {
      if (!Number.isFinite(weightKg) || weightKg <= 0) return;
      const cleanSource = sourceName.trim() || 'مخلفات عضوية مجمعة';
      setState((prev) => ({
        ...prev,
        compostKgTotal: Number((prev.compostKgTotal + weightKg).toFixed(1)),
      }));
      pushActivityAndNotify(
        {
          wing: 'recycle',
          icon: 'recycle',
          tone: 'coral',
          title: `تسجيل دفعة سماد عضوي (${cleanSource})`,
          value: `+${weightKg} كغ`,
        },
        `تم تسجيل ${weightKg} كغ سماد عضوي في جناح تَدوير`,
      );
      showToast(`تمت إضافة ${weightKg} كغ إلى رصيد تَدوير وسجل الأثر`);
    },
    [pushActivityAndNotify, showToast],
  );

  const addPartner = useCallback(
    (input: {
      name: string;
      role: string;
      wing: string;
      city: string;
      status: PartnerStatus;
      score: number;
    }) => {
      const cleanName = input.name.trim();
      if (!cleanName) return;
      const toneMap: Record<PartnerStatus, PartnerItem['tone']> = {
        متصل: 'green',
        متابعة: 'teal',
        تجهيز: 'coral',
      };
      const partner: PartnerItem = {
        id: `p-${Date.now()}`,
        name: cleanName,
        role: input.role.trim() || 'شريك تشغيلي',
        wing: input.wing,
        city: input.city.trim() || 'الرياض',
        status: input.status,
        score: Math.max(10, Math.min(100, input.score)),
        icon: 'building',
        tone: toneMap[input.status],
        monthlyImpactTons: 0.4,
        summary: `شريك منضم ضمن مسار ${input.wing} بحالة تكامل «${input.status}» في مدينة ${input.city.trim() || 'الرياض'}.`,
      };
      setState((prev) => ({
        ...prev,
        partners: [partner, ...prev.partners],
      }));
      pushActivityAndNotify(
        {
          wing: 'partners',
          icon: 'users',
          tone: 'green',
          title: `انضمام شريك جديد: ${cleanName}`,
          value: `${partner.score}%`,
        },
        `تم تسجيل الشريك الجديد «${cleanName}»`,
      );
      showToast(`تمت إضافة «${cleanName}» إلى منظومة الشركاء`);
    },
    [pushActivityAndNotify, showToast],
  );

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('تمت قراءة جميع التنبيهات');
  }, [showToast]);

  const resetDemoData = useCallback(() => {
    setState(DEFAULT_STATE);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    showToast('تمت استعادة البيانات التوضيحية الافتراضية');
  }, [showToast]);

  const basketCount = useMemo(
    () => state.basket.reduce((sum, item) => sum + item.qty, 0),
    [state.basket],
  );

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications],
  );

  const cumulativeTons = useMemo(() => {
    const addedRescuedTons = (state.rescuedKgTotal - 1800) / 1000;
    const addedCompostTons = state.compostKgTotal / 1000;
    return Number((12.8 + addedRescuedTons + addedCompostTons).toFixed(2));
  }, [state.compostKgTotal, state.rescuedKgTotal]);

  const tadweerTons = useMemo(
    () => Number((18.4 + state.compostKgTotal / 1000).toFixed(2)),
    [state.compostKgTotal],
  );

  return {
    page,
    setPage,
    tasks: state.tasks,
    basket: state.basket,
    basketCount,
    partners: state.partners,
    activities: state.activities,
    notifications: state.notifications,
    unreadCount,
    rescuedOrdersCount: state.rescuedOrdersCount,
    rescuedKgTotal: state.rescuedKgTotal,
    compostKgTotal: state.compostKgTotal,
    cumulativeTons,
    tadweerTons,
    toast,
    showToast,
    toggleTask,
    addTask,
    addToBasket,
    updateBasketQty,
    removeFromBasket,
    confirmRescueOrder,
    logCompostBatch,
    addPartner,
    markAllNotificationsRead,
    resetDemoData,
  };
}
