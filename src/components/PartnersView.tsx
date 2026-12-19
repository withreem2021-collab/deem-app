import { ArrowLeft, Plus, X } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import {
  formatNumber,
  PartnerItem,
  PartnerStatus,
  Tone,
} from '../data/deemData';
import { DeemIcon } from './DeemIcon';
import { ModalInfo } from './DetailModal';

interface PartnersViewProps {
  partners: PartnerItem[];
  onAddPartner: (input: {
    name: string;
    role: string;
    wing: string;
    city: string;
    status: PartnerStatus;
    score: number;
  }) => void;
  onOpenModal: (info: ModalInfo) => void;
}

const STATUS_FILTERS: Array<'الكل' | PartnerStatus> = [
  'الكل',
  'متصل',
  'متابعة',
  'تجهيز',
];

const TONE_MAP: Record<Tone, { icon: string; bar: string }> = {
  green: { icon: 'bg-[#e2f3ea] text-[#064e3b]', bar: 'bg-[#064e3b]' },
  gold: { icon: 'bg-[#fdf4e1] text-[#b47c14]', bar: 'bg-[#e6a82e]' },
  teal: { icon: 'bg-[#e2f5f2] text-[#0f766e]', bar: 'bg-[#13b8a6]' },
  coral: { icon: 'bg-[#fcebe8] text-[#b93f31]', bar: 'bg-[#eb6a5b]' },
};

export function PartnersView({
  partners,
  onAddPartner,
  onOpenModal,
}: PartnersViewProps) {
  const [filter, setFilter] = useState<'الكل' | PartnerStatus>('الكل');
  const [addOpen, setAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [role, setRole] = useState('ضيافة B2B');
  const [wing, setWing] = useState('وَفرة');
  const [city, setCity] = useState('الرياض');
  const [status, setStatus] = useState<PartnerStatus>('متصل');
  const [score, setScore] = useState('80');

  const filtered = useMemo(
    () =>
      filter === 'الكل'
        ? partners
        : partners.filter((p) => p.status === filter),
    [filter, partners],
  );

  const avgScore = useMemo(() => {
    if (partners.length === 0) return 0;
    return Math.round(
      partners.reduce((sum, p) => sum + p.score, 0) / partners.length,
    );
  }, [partners]);

  const totalImpact = useMemo(
    () =>
      Number(
        partners.reduce((sum, p) => sum + p.monthlyImpactTons, 0).toFixed(1),
      ),
    [partners],
  );

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return;
    onAddPartner({
      name,
      role,
      wing,
      city,
      status,
      score: Number(score) || 75,
    });
    setName('');
    setScore('80');
    setAddOpen(false);
  };

  return (
    <div className="space-y-8 animate-panel-fade">
      {/* Intro Header */}
      <section className="rounded-3xl bg-white border border-[#dfe7e3] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-xl">
          <p className="text-xs font-semibold text-[#0f766e]">منظومة الشركاء</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152d2b] leading-tight">
            كل شريك يغلق <span className="text-[#064e3b]">حلقة جديدة.</span>
          </h1>
          <p className="text-sm leading-7 text-[#536662]">
            مساحة موحدة لمتابعة الأدوار وجاهزية التكامل والأثر المشترك بين
            الفنادق والمزارع والجمعيات والمتاجر.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setAddOpen(true)}
          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
        >
          <Plus size={16} />
          إضافة شريك جديد
        </button>
      </section>

      {/* Summary Metrics */}
      <section className="grid sm:grid-cols-3 gap-5">
        <div className="rounded-2xl bg-white border border-[#dfe7e3] p-6 flex items-center gap-4">
          <span className="w-11 h-11 rounded-xl bg-[#e2f5f2] text-[#0f766e] grid place-items-center shrink-0">
            <DeemIcon name="users" size={20} />
          </span>
          <div>
            <strong className="block font-mono text-2xl font-semibold text-[#152d2b] tabular-nums">
              {partners.length}
            </strong>
            <span className="text-xs text-[#5d706c]">شريكًا مسجلًا</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#dfe7e3] p-6 flex items-center gap-4">
          <span className="w-11 h-11 rounded-xl bg-[#fdf4e1] text-[#b47c14] grid place-items-center shrink-0">
            <DeemIcon name="chart" size={20} />
          </span>
          <div>
            <strong className="block font-mono text-2xl font-semibold text-[#152d2b] tabular-nums">
              {avgScore}%
            </strong>
            <span className="text-xs text-[#5d706c]">متوسط جاهزية التكامل</span>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#dfe7e3] p-6 flex items-center gap-4">
          <span className="w-11 h-11 rounded-xl bg-[#fcebe8] text-[#b93f31] grid place-items-center shrink-0">
            <DeemIcon name="target" size={20} />
          </span>
          <div>
            <strong className="block font-mono text-2xl font-semibold text-[#152d2b] tabular-nums">
              {formatNumber(totalImpact, 1)} طن
            </strong>
            <span className="text-xs text-[#5d706c]">أثر مشترك شهريًا</span>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div
        role="tablist"
        aria-label="تصفية الشركاء حسب الحالة"
        className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#e7eeea]"
      >
        {STATUS_FILTERS.map((item) => {
          const active = filter === item;
          return (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(item)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-white text-[#064e3b] shadow-sm'
                  : 'text-[#4c5f5b] hover:text-[#152d2b]'
              }`}
            >
              {item}
            </button>
          );
        })}
      </div>

      {/* Partners Grid */}
      <section className="grid md:grid-cols-2 gap-5">
        {filtered.map((partner) => {
          const palette = TONE_MAP[partner.tone];
          return (
            <article
              key={partner.id}
              className="rounded-2xl bg-white border border-[#dfe7e3] p-6 flex flex-col justify-between transition-colors hover:border-[#b7ccc2]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`w-12 h-12 rounded-xl grid place-items-center shrink-0 ${palette.icon}`}
                    >
                      <DeemIcon name={partner.icon} size={22} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold text-[#152d2b] truncate">
                        {partner.name}
                      </h3>
                      <p className="text-xs text-[#5d706c] truncate">
                        {partner.role} · {partner.city} · {partner.wing}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-[#4c5f5b] shrink-0 whitespace-nowrap">
                    {partner.status}
                  </span>
                </div>

                <div className="mt-5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#5d706c]">جاهزية التكامل</span>
                    <strong className="font-mono font-semibold text-[#152d2b] tabular-nums">
                      {partner.score}%
                    </strong>
                  </div>
                  <div className="h-2 rounded-full bg-[#edf2ef] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${palette.bar}`}
                      style={{ width: `${partner.score}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#edf2ef] flex items-center justify-between text-xs">
                <span className="text-[#5d706c] font-mono tabular-nums">
                  الأثر الشهري: {partner.monthlyImpactTons} طن
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      title: partner.name,
                      eyebrow: `${partner.role} · ${partner.city}`,
                      meta: `${partner.status} · جاهزية ${partner.score}%`,
                      body: partner.summary,
                      actionLabel: 'إغلاق الملف',
                    })
                  }
                  className="inline-flex items-center gap-1 font-semibold text-[#064e3b] hover:underline whitespace-nowrap"
                >
                  فتح ملف الشريك
                  <ArrowLeft size={13} className="ltr:rotate-180 shrink-0" />
                </button>
              </div>
            </article>
          );
        })}
      </section>

      {/* Add Partner Modal */}
      {addOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0b231d]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setAddOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-partner-title"
            onClick={(event) => event.stopPropagation()}
            className="animate-panel-fade w-full max-w-md rounded-2xl bg-white border border-[#dfe7e3] shadow-[0_24px_60px_rgba(6,78,59,0.2)] p-6 sm:p-7 relative"
          >
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              aria-label="إغلاق النموذج"
              className="absolute top-5 end-5 w-9 h-9 rounded-lg border border-[#dfe7e3] hover:bg-[#f4f7f5] text-[#5d706c] grid place-items-center"
            >
              <X size={17} />
            </button>

            <h2
              id="add-partner-title"
              className="font-display text-xl font-bold text-[#152d2b]"
            >
              إضافة شريك جديد
            </h2>
            <p className="mt-1 text-xs text-[#5d706c]">
              يُحفظ الشريك مباشرة في مساحة العمل المحلية ويظهر ضمن سجل الأثر.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div>
                <label
                  htmlFor="partner-name"
                  className="block text-xs font-medium text-[#4c5f5b] mb-1"
                >
                  اسم الجهة أو الشريك
                </label>
                <input
                  id="partner-name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  placeholder="مثال: مخابز السنابل"
                  className="w-full h-10 px-3.5 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-sm text-[#152d2b]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="partner-role"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    الدور
                  </label>
                  <select
                    id="partner-role"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-xs text-[#152d2b]"
                  >
                    <option value="ضيافة B2B">ضيافة B2B</option>
                    <option value="تجزئة وفائض">تجزئة وفائض</option>
                    <option value="إنتاج حضري">إنتاج حضري</option>
                    <option value="تمكين الأسر">تمكين الأسر</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="partner-wing"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    الجناح
                  </label>
                  <select
                    id="partner-wing"
                    value={wing}
                    onChange={(event) => setWing(event.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-xs text-[#152d2b]"
                  >
                    <option value="غِراس">غِراس</option>
                    <option value="وَفرة">وَفرة</option>
                    <option value="تَدوير">تَدوير</option>
                    <option value="وَفرة / تَدوير">وَفرة / تَدوير</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="col-span-1">
                  <label
                    htmlFor="partner-city"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    المدينة
                  </label>
                  <input
                    id="partner-city"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-xs text-[#152d2b]"
                  />
                </div>
                <div className="col-span-1">
                  <label
                    htmlFor="partner-status"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    الحالة
                  </label>
                  <select
                    id="partner-status"
                    value={status}
                    onChange={(event) =>
                      setStatus(event.target.value as PartnerStatus)
                    }
                    className="w-full h-10 px-2.5 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-xs text-[#152d2b]"
                  >
                    <option value="متصل">متصل</option>
                    <option value="متابعة">متابعة</option>
                    <option value="تجهيز">تجهيز</option>
                  </select>
                </div>
                <div className="col-span-1">
                  <label
                    htmlFor="partner-score"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    الجاهزية %
                  </label>
                  <input
                    id="partner-score"
                    type="number"
                    min="10"
                    max="100"
                    value={score}
                    onChange={(event) => setScore(event.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] font-mono text-xs tabular-nums text-[#152d2b]"
                  />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setAddOpen(false)}
                  className="h-10 px-4 rounded-xl border border-[#dfe7e3] text-xs font-semibold text-[#152d2b]"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="h-10 px-5 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold"
                >
                  حفظ الشريك
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}
