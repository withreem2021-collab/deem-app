import { ArrowLeft, Info } from 'lucide-react';
import {
  ActivityItem,
  ASSETS,
  formatNumber,
  OVERVIEW_KPIS,
  PageId,
  Tone,
} from '../data/deemData';
import { DeemIcon } from './DeemIcon';
import { ModalInfo } from './DetailModal';

interface OverviewViewProps {
  activities: ActivityItem[];
  cumulativeTons: number;
  rescuedOrdersCount: number;
  onNavigate: (page: PageId) => void;
  onOpenModal: (info: ModalInfo) => void;
}

const TONE_CLASSES: Record<Tone, { iconBg: string; bar: string }> = {
  teal: { iconBg: 'bg-[#e2f5f2] text-[#0f766e]', bar: 'bg-[#13b8a6]' },
  gold: { iconBg: 'bg-[#fdf4e1] text-[#b47c14]', bar: 'bg-[#f2b84b]' },
  coral: { iconBg: 'bg-[#fcebe8] text-[#c24132]', bar: 'bg-[#eb6a5b]' },
  green: { iconBg: 'bg-[#e2f3ea] text-[#064e3b]', bar: 'bg-[#064e3b]' },
};

export function OverviewView({
  activities,
  cumulativeTons,
  rescuedOrdersCount,
  onNavigate,
  onOpenModal,
}: OverviewViewProps) {
  return (
    <div className="space-y-8 animate-panel-fade">
      {/* Hero Split */}
      <section className="rounded-3xl bg-white border border-[#dfe7e3] p-6 sm:p-8 lg:p-10 grid lg:grid-cols-[1.25fr_0.95fr] gap-8 items-center">
        <div className="space-y-5">
          <p className="text-xs font-semibold text-[#0f766e]">
            صباح الأثر الطيب · الأثر التراكمي{' '}
            <span className="font-mono tabular-nums">
              {formatNumber(cumulativeTons, 2)} طن
            </span>
          </p>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold leading-[1.22] text-[#152d2b]">
            أهلًا بك في <span className="text-[#064e3b]">دِيم</span>،
            <br />
            الحلقة تعمل بكفاءة اليوم.
          </h1>

          <p className="text-sm sm:text-[15px] leading-7 text-[#536662] max-w-xl">
            من الإنتاج الذكي إلى الاستهلاك الرشيد والتدوير المستدام — نظرة واحدة
            تكفي لمعرفة أين يتحول الفائض الغذائي إلى قيمة بيئية واجتماعية.
          </p>

          <div className="pt-1 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('impact')}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>استكشف سجل الأثر</span>
              <ArrowLeft size={16} className="ltr:rotate-180 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('wafra')}
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] hover:bg-[#edf3f0] text-[#152d2b] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <span>سوق وَفرة</span>
              <span className="font-mono text-xs text-[#5d706c] tabular-nums">
                {formatNumber(rescuedOrdersCount)}
              </span>
            </button>
          </div>
        </div>

        {/* Interactive Circular Loop Visual */}
        <div className="relative mx-auto w-full max-w-[330px] aspect-square flex items-center justify-center">
          {/* Outer faint dashed orbit */}
          <div
            aria-hidden="true"
            className="animate-loop-spin absolute inset-4 rounded-full border border-dashed border-[#bdd2c9]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-11 rounded-full border border-[#e3ece7] bg-[#f4f7f5]/60"
          />

          {/* Center Core */}
          <div className="relative z-10 w-32 h-32 rounded-full bg-white text-[#064e3b] flex flex-col items-center justify-center shadow-[0_14px_34px_rgba(6,78,59,0.16)] border-2 border-[#064e3b]/15 p-3">
            <div className="w-16 h-16 overflow-hidden grid place-items-center">
              <img
                src={ASSETS.brandEmblem}
                alt="شعار حلقة دِيم"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain scale-[1.5]"
              />
            </div>
            <span className="font-display text-xs font-extrabold mt-0.5 leading-none text-[#064e3b]">
              حلقة دِيم
            </span>
          </div>

          {/* Clickable Orbit Nodes */}
          <button
            type="button"
            onClick={() => onNavigate('grass')}
            className="absolute top-1 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#dfe7e3] hover:border-[#13b8a6] text-[#0f766e] text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <DeemIcon name="leaf" size={14} />
            غِراس
          </button>

          <button
            type="button"
            onClick={() => onNavigate('wafra')}
            className="absolute bottom-7 right-0 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#dfe7e3] hover:border-[#f2b84b] text-[#9b6a0d] text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <DeemIcon name="basket" size={14} />
            وَفرة
          </button>

          <button
            type="button"
            onClick={() => onNavigate('recycle')}
            className="absolute bottom-7 left-0 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-[#dfe7e3] hover:border-[#eb6a5b] text-[#b93f31] text-xs font-semibold shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <DeemIcon name="recycle" size={14} />
            تَدوير
          </button>
        </div>
      </section>

      {/* KPI Section */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#5d706c]">ملخص اليوم</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#152d2b]">
              أثر قابل للقياس
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('impact')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064e3b] hover:underline whitespace-nowrap shrink-0"
          >
            عرض كل المؤشرات
            <ArrowLeft size={14} className="ltr:rotate-180 shrink-0" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {OVERVIEW_KPIS.map((kpi) => {
            const palette = TONE_CLASSES[kpi.tone];
            return (
              <article
                key={kpi.id}
                className="rounded-2xl bg-white border border-[#dfe7e3] p-6 flex flex-col justify-between transition-colors hover:border-[#c3d5cd]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${palette.iconBg}`}
                    >
                      <DeemIcon name={kpi.icon} size={19} />
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          title: kpi.label,
                          eyebrow: 'مؤشر أثر',
                          meta: kpi.target,
                          body: kpi.explanation,
                          actionLabel: 'فتح الجناح المرتبط',
                          onAction: () => onNavigate(kpi.wing),
                        })
                      }
                      aria-label={`تفاصيل مؤشر ${kpi.label}`}
                      className="w-8 h-8 rounded-lg hover:bg-[#f4f7f5] text-[#6d827d] grid place-items-center transition-colors"
                    >
                      <Info size={16} />
                    </button>
                  </div>

                  <strong className="mt-5 block font-mono text-3xl font-semibold text-[#152d2b] tabular-nums tracking-tight">
                    {kpi.value}
                  </strong>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#152d2b]">
                    {kpi.label}
                  </h3>
                  <p className="mt-1 text-xs text-[#5d706c]">{kpi.detail}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#edf2ef] space-y-2">
                  <div className="h-1.5 w-full rounded-full bg-[#edf2ef] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${palette.bar}`}
                      style={{ width: `${kpi.progress}%` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#5d706c]">
                    <span>{kpi.target}</span>
                    <span className="font-mono font-semibold text-[#064e3b] tabular-nums">
                      {kpi.trend}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Operating Loop & Activity Feed */}
      <section className="grid xl:grid-cols-[1.2fr_0.9fr] gap-6">
        <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5d706c]">
                  دورة التشغيل
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                  الأجنحة الثلاثة تعمل معًا
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onOpenModal({
                    title: 'كيف تعمل الحلقة المغلقة في دِيم؟',
                    eyebrow: 'النموذج التشغيلي',
                    body: 'تلتقط دِيم البيانات من الإنتاج الحضري في غِراس، ثم توجه الفائض الصالح للاستهلاك عبر وَفرة. المخرجات غير المباعة تعالجها وحدة تَدوير لتحويلها إلى سماد عضوي يعود مباشرة لتغذية وحدات غِراس من جديد.',
                    actionLabel: 'استعراض جناح غِراس',
                    onAction: () => onNavigate('grass'),
                  })
                }
                className="text-xs font-semibold text-[#064e3b] hover:underline whitespace-nowrap shrink-0"
              >
                كيف تعمل؟
              </button>
            </div>

            <div className="mt-7 grid sm:grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('grass')}
                className="p-4 rounded-2xl bg-[#f2fbf8] hover:bg-[#e5f6f1] text-start transition-colors border border-[#d6ede6]"
              >
                <span className="text-[11px] font-mono text-[#0f766e] tabular-nums">
                  01
                </span>
                <div className="mt-2 flex items-center gap-2 text-[#064e3b]">
                  <DeemIcon name="leaf" size={18} />
                  <strong className="font-display text-base font-bold">
                    غِراس
                  </strong>
                </div>
                <p className="mt-1 text-xs text-[#4f6762]">
                  إنتاج حضري ذكي وموفر للمياه
                </p>
              </button>

              <ArrowLeft
                size={18}
                className="hidden sm:block text-[#8ba09a] mx-auto ltr:rotate-180"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => onNavigate('wafra')}
                className="p-4 rounded-2xl bg-[#fef8ec] hover:bg-[#fcf0d6] text-start transition-colors border border-[#f2e2bc]"
              >
                <span className="text-[11px] font-mono text-[#9b6a0d] tabular-nums">
                  02
                </span>
                <div className="mt-2 flex items-center gap-2 text-[#7c5409]">
                  <DeemIcon name="basket" size={18} />
                  <strong className="font-display text-base font-bold">
                    وَفرة
                  </strong>
                </div>
                <p className="mt-1 text-xs text-[#6e5e3d]">
                  إنقاذ الفائض النظيف وتوجيهه
                </p>
              </button>

              <ArrowLeft
                size={18}
                className="hidden sm:block text-[#8ba09a] mx-auto ltr:rotate-180"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => onNavigate('recycle')}
                className="p-4 rounded-2xl bg-[#fdf2f0] hover:bg-[#fae4e0] text-start transition-colors border border-[#f1d1cc]"
              >
                <span className="text-[11px] font-mono text-[#b93f31] tabular-nums">
                  03
                </span>
                <div className="mt-2 flex items-center gap-2 text-[#8f2d22]">
                  <DeemIcon name="recycle" size={18} />
                  <strong className="font-display text-base font-bold">
                    تَدوير
                  </strong>
                </div>
                <p className="mt-1 text-xs text-[#724e49]">
                  سماد عضوي يعيد تغذية غِراس
                </p>
              </button>
            </div>
          </div>

          <p className="mt-6 pt-4 border-t border-[#edf2ef] text-xs sm:text-sm text-[#4c5f5b] leading-relaxed">
            <strong className="text-[#152d2b]">الحلقة المغلقة:</strong> كل فائض
            تتم معالجته في تَدوير يتحول إلى قيمة جديدة تغذي المحاصيل القادمة في
            جناح غِراس دون هدر.
          </p>
        </article>

        {/* Recent Activity */}
        <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#5d706c]">
                  آخر النشاطات
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                  مساحة المتابعة
                </h2>
              </div>
              <span className="text-xs text-[#5d706c] font-mono tabular-nums">
                {activities.length} سجل
              </span>
            </div>

            <div className="mt-5 divide-y divide-[#edf2ef]">
              {activities.slice(0, 4).map((act) => {
                const palette = TONE_CLASSES[act.tone];
                return (
                  <div
                    key={act.id}
                    className="py-3.5 first:pt-0 last:pb-0 flex items-center gap-3.5"
                  >
                    <span
                      className={`w-9 h-9 rounded-xl grid place-items-center shrink-0 ${palette.iconBg}`}
                    >
                      <DeemIcon name={act.icon} size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#152d2b] truncate">
                        {act.title}
                      </p>
                      <span className="block text-xs text-[#697d78]">
                        {act.meta}
                      </span>
                    </div>
                    <strong className="font-mono text-xs font-semibold text-[#064e3b] tabular-nums whitespace-nowrap shrink-0">
                      {act.value}
                    </strong>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('impact')}
            className="mt-6 pt-4 border-t border-[#edf2ef] inline-flex items-center justify-between text-xs font-semibold text-[#064e3b] hover:underline"
          >
            <span>فتح سجل الأثر الكامل</span>
            <ArrowLeft size={15} className="ltr:rotate-180 shrink-0" />
          </button>
        </article>
      </section>
    </div>
  );
}
