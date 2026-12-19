import { ArrowLeft } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ActivityItem,
  formatNumber,
  IMPACT_SERIES,
  SDG_ITEMS,
  Tone,
} from '../data/deemData';
import { DeemIcon } from './DeemIcon';
import { ModalInfo } from './DetailModal';

interface ImpactViewProps {
  cumulativeTons: number;
  activities: ActivityItem[];
  onOpenModal: (info: ModalInfo) => void;
}

const TONE_MAP: Record<Tone, string> = {
  teal: 'bg-[#e2f5f2] text-[#0f766e]',
  gold: 'bg-[#fdf4e1] text-[#b47c14]',
  coral: 'bg-[#fcebe8] text-[#b93f31]',
  green: 'bg-[#e2f3ea] text-[#064e3b]',
};

type PeriodFilter = 'ALL' | 'Q1' | 'Q2';

export function ImpactView({
  cumulativeTons,
  activities,
  onOpenModal,
}: ImpactViewProps) {
  const [period, setPeriod] = useState<PeriodFilter>('ALL');
  const [selectedMonth, setSelectedMonth] = useState<string>('يونيو');

  const chartData = useMemo(() => {
    if (period === 'ALL') return IMPACT_SERIES;
    return IMPACT_SERIES.filter((point) => point.quarter === period);
  }, [period]);

  const activePoint =
    chartData.find((p) => p.label === selectedMonth) ??
    chartData[chartData.length - 1];

  return (
    <div className="space-y-8 animate-panel-fade">
      {/* Impact Hero */}
      <section className="grid lg:grid-cols-[1.25fr_0.85fr] gap-6 items-stretch">
        <div className="rounded-3xl bg-white border border-[#dfe7e3] p-6 sm:p-8 flex flex-col justify-center space-y-3">
          <p className="text-xs font-semibold text-[#0f766e]">سجل الأثر</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152d2b] leading-tight">
            النتيجة ليست رقمًا فقط،
            <br />
            <span className="text-[#064e3b]">إنها حلقة مكتملة.</span>
          </h1>
          <p className="text-sm sm:text-[15px] leading-7 text-[#536662] max-w-xl">
            مؤشرات دِيم تربط الكفاءة التشغيلية بالأثر البيئي والاجتماعي في
            قراءة واحدة تتحدث مع كل عملية إنقاذ أو تدوير.
          </p>
        </div>

        <div className="rounded-3xl bg-[#064e3b] text-white p-6 sm:p-8 flex flex-col justify-between">
          <span className="text-xs font-medium text-[#9bd4be]">
            الأثر التراكمي المسجل
          </span>
          <div className="my-4">
            <strong className="font-mono text-5xl font-semibold tabular-nums">
              {formatNumber(cumulativeTons, 2)}
            </strong>
            <span className="ms-2 text-lg text-[#c7e7da]">طن</span>
          </div>
          <p className="text-xs text-[#b5ddce] font-mono tabular-nums">
            +18.6% عن الشهر السابق · يشمل الإضافات المحلية
          </p>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {[
          { v: '90%', t: 'خفض استهلاك المياه', c: 'teal' as Tone, i: 'water' as const },
          { v: '48%', t: 'خفض الفقد الغذائي', c: 'gold' as Tone, i: 'recycle' as const },
          { v: '326', t: 'أسرة مستفيدة', c: 'coral' as Tone, i: 'users' as const },
          { v: '03', t: 'أهداف SDGs رئيسية', c: 'green' as Tone, i: 'target' as const },
        ].map((stat) => (
          <article
            key={stat.t}
            className="rounded-2xl bg-white border border-[#dfe7e3] p-5 flex flex-col gap-3"
          >
            <span
              className={`w-10 h-10 rounded-xl grid place-items-center ${TONE_MAP[stat.c]}`}
            >
              <DeemIcon name={stat.i} size={18} />
            </span>
            <div>
              <strong className="block font-mono text-2xl sm:text-3xl font-semibold text-[#152d2b] tabular-nums">
                {stat.v}
              </strong>
              <span className="text-xs text-[#5d706c]">{stat.t}</span>
            </div>
          </article>
        ))}
      </section>

      {/* Chart + SDGs */}
      <section className="grid xl:grid-cols-[1.25fr_0.85fr] gap-6 items-stretch">
        <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5d706c]">
                  نمو الأثر الشهري
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                  الطعام الذي عاد إلى الحلقة
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="الفترة الزمنية"
                className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#e7eeea]"
              >
                {[
                  { id: 'ALL' as PeriodFilter, label: '6 أشهر' },
                  { id: 'Q1' as PeriodFilter, label: 'الربع الأول' },
                  { id: 'Q2' as PeriodFilter, label: 'الربع الثاني' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={period === tab.id}
                    onClick={() => setPeriod(tab.id)}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                      period === tab.id
                        ? 'bg-white text-[#064e3b] shadow-sm'
                        : 'text-[#4c5f5b] hover:text-[#152d2b]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Bar Chart */}
            <div className="mt-8 grid grid-cols-[auto_1fr] gap-4 items-end">
              <div className="h-52 flex flex-col justify-between text-[11px] font-mono text-[#748883] tabular-nums pb-6">
                <span>100%</span>
                <span>75%</span>
                <span>50%</span>
                <span>25%</span>
                <span>0%</span>
              </div>

              <div className="relative h-52 flex flex-col justify-end">
                {/* Horizontal grid hairlines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 bottom-6 flex flex-col justify-between pointer-events-none"
                >
                  {[0, 1, 2, 3, 4].map((line) => (
                    <span
                      key={line}
                      className="block w-full border-t border-dashed border-[#e2eae6]"
                    />
                  ))}
                </div>

                <div className="relative z-10 h-full flex items-end justify-around gap-2 sm:gap-4 pt-2">
                  {chartData.map((point) => {
                    const isSelected = activePoint?.label === point.label;
                    return (
                      <button
                        key={point.label}
                        type="button"
                        onClick={() => setSelectedMonth(point.label)}
                        className="flex-1 h-full flex flex-col items-center justify-end group"
                        aria-label={`${point.label}: ${point.value}%`}
                      >
                        <span
                          className={`mb-1.5 font-mono text-xs font-semibold tabular-nums transition-colors ${
                            isSelected
                              ? 'text-[#064e3b]'
                              : 'text-[#6d827d] group-hover:text-[#152d2b]'
                          }`}
                        >
                          {point.value}%
                        </span>
                        <div className="w-full max-w-[48px] flex-1 flex items-end pb-1">
                          <div
                            className={`w-full rounded-t-xl transition-all duration-300 ${
                              isSelected
                                ? 'bg-[#064e3b]'
                                : 'bg-[#8bc6b5] group-hover:bg-[#13b8a6]'
                            }`}
                            style={{ height: `${point.value}%` }}
                          />
                        </div>
                        <span
                          className={`mt-1.5 text-xs whitespace-nowrap ${
                            isSelected
                              ? 'font-semibold text-[#152d2b]'
                              : 'text-[#5d706c]'
                          }`}
                        >
                          {point.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {activePoint && (
            <div className="mt-6 pt-4 border-t border-[#edf2ef] flex flex-wrap items-center justify-between gap-2 text-xs text-[#4c5f5b]">
              <span>
                <strong className="text-[#152d2b]">{activePoint.label} 2026:</strong>{' '}
                {activePoint.highlight}
              </span>
              <span className="font-mono font-semibold text-[#064e3b] tabular-nums">
                {activePoint.tons} طن مستعاد
              </span>
            </div>
          )}
        </article>

        {/* SDGs */}
        <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold text-[#5d706c]">
                  أهداف التنمية المستدامة
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                  مساهمة دِيم
                </h2>
              </div>
              <span className="font-mono text-xs text-[#5d706c] tabular-nums">
                3 / 17
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {SDG_ITEMS.map((sdg) => (
                <button
                  key={sdg.number}
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      title: `SDG ${sdg.number} · ${sdg.title}`,
                      eyebrow: sdg.category,
                      body: sdg.detail,
                      actionLabel: 'إغلاق',
                    })
                  }
                  className="w-full p-4 rounded-2xl border border-[#e6eeea] hover:border-[#b7ccc2] bg-[#fafcfb] flex items-center gap-3.5 text-start transition-colors"
                >
                  <span
                    className="w-11 h-11 rounded-xl font-mono text-sm font-semibold grid place-items-center shrink-0 tabular-nums"
                    style={{ backgroundColor: sdg.bgSoft, color: sdg.accent }}
                  >
                    {sdg.number}
                  </span>
                  <span className="flex-1 min-w-0">
                    <strong className="block text-sm font-semibold text-[#152d2b] truncate">
                      {sdg.title}
                    </strong>
                    <span className="block text-xs text-[#5d706c] truncate mt-0.5">
                      {sdg.short}
                    </span>
                  </span>
                  <ArrowLeft size={15} className="text-[#7e918d] shrink-0 ltr:rotate-180" />
                </button>
              ))}
            </div>
          </div>

          <p className="mt-5 pt-4 border-t border-[#edf2ef] text-xs text-[#5d706c]">
            انقر على أي هدف لعرض تفاصيل ارتباطه بالعمليات اليومية.
          </p>
        </article>
      </section>

      {/* Full Activity Ledger */}
      <section className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#5d706c]">السجل الكامل</p>
            <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
              حركة الأثر الأخيرة
            </h2>
          </div>
          <span className="font-mono text-xs text-[#5d706c] tabular-nums">
            {activities.length} عملية مسجلة
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-start border-collapse min-w-[540px]">
            <thead>
              <tr className="border-b border-[#dfe7e3] text-xs text-[#5d706c]">
                <th className="py-3 font-medium">النشاط</th>
                <th className="py-3 font-medium">التوقيت والمسار</th>
                <th className="py-3 font-medium text-end">الأثر</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edf2ef]">
              {activities.map((act) => (
                <tr key={act.id} className="hover:bg-[#f8fbf9] transition-colors">
                  <td className="py-3.5 pe-4">
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 ${TONE_MAP[act.tone]}`}
                      >
                        <DeemIcon name={act.icon} size={15} />
                      </span>
                      <span className="text-sm font-medium text-[#152d2b]">
                        {act.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-3.5 pe-4 text-xs text-[#5d706c]">
                    {act.meta}
                  </td>
                  <td className="py-3.5 text-end font-mono text-xs font-semibold text-[#064e3b] tabular-nums whitespace-nowrap">
                    {act.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
