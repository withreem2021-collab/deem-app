import { ArrowLeft, Check, Clock, Plus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  ASSETS,
  formatNumber,
  TaskItem,
  WingId,
  WINGS_DATA,
} from '../data/deemData';
import { DeemIcon } from './DeemIcon';
import { ModalInfo } from './DetailModal';
import { RadialRing } from './RadialRing';

interface WingViewProps {
  wingId: WingId;
  tasks: TaskItem[];
  tadweerTons: number;
  onToggleTask: (taskId: string) => void;
  onAddTask: (wing: WingId, title: string) => void;
  onLogCompost: (source: string, weightKg: number) => void;
  onOpenModal: (info: ModalInfo) => void;
}

export function WingView({
  wingId,
  tasks,
  tadweerTons,
  onToggleTask,
  onAddTask,
  onLogCompost,
  onOpenModal,
}: WingViewProps) {
  const wing = WINGS_DATA[wingId];
  const wingTasks = tasks.filter((t) => t.wing === wingId);
  const completedCount = wingTasks.filter((t) => t.done).length;

  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [compostSource, setCompostSource] = useState('فنادق الواحة');
  const [compostKg, setCompostKg] = useState('25');

  const isTeal = wing.tone === 'teal';
  const heroSurface = isTeal
    ? 'bg-[#e8f6f2] border-[#cde7df]'
    : 'bg-[#fcedea] border-[#efd0ca]';
  const accentText = isTeal ? 'text-[#0f766e]' : 'text-[#b93f31]';
  const iconSurface = isTeal
    ? 'bg-[#e2f5f2] text-[#0f766e]'
    : 'bg-[#fcebe8] text-[#b93f31]';
  const ringColor = isTeal ? '#0f9f8f' : '#d85747';

  const displayMetric =
    wingId === 'recycle'
      ? formatNumber(tadweerTons, 2)
      : formatNumber(wing.baseMetric);

  const handleTaskSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask(wingId, newTaskTitle);
    setNewTaskTitle('');
  };

  const handleCompostSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericWeight = Number(compostKg);
    if (!Number.isFinite(numericWeight) || numericWeight <= 0) return;
    onLogCompost(compostSource, numericWeight);
    setCompostKg('20');
  };

  return (
    <div className="space-y-8 animate-panel-fade">
      {/* Wing Hero */}
      <section
        className={`rounded-3xl border ${heroSurface} p-6 sm:p-8 lg:p-10 grid lg:grid-cols-[1.3fr_auto] gap-8 items-center`}
      >
        <div className="space-y-4">
          <p className={`text-xs font-semibold ${accentText}`}>
            {wing.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152d2b] leading-tight">
            {wing.title}
          </h1>
          <p className="text-sm sm:text-[15px] leading-7 text-[#415753] max-w-2xl">
            {wing.description}
          </p>
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  title: `الجولة التعريفية · ${wing.eyebrow}`,
                  eyebrow: wing.title,
                  body: wing.description,
                  meta: `${displayMetric} ${wing.metricUnit}`,
                  actionLabel: 'فهمت',
                })
              }
              className="h-10 px-5 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              فتح الجولة التعريفية
            </button>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  title: `تقرير أداء ${wing.eyebrow}`,
                  eyebrow: 'ملخص الأداء',
                  meta: `${wing.progress}% مكتمل`,
                  body: `يضم الجناح حاليًا ${displayMetric} ${wing.metricLabel} بنسبة إنجاز ${wing.progress}% من مستهدف الربع الحالي. تُحفظ جميع تحديثات المهام ودفعات السماد محليًا في متصفحك.`,
                  actionLabel: 'إغلاق التقرير',
                })
              }
              className="h-10 px-5 rounded-xl bg-white/85 hover:bg-white border border-black/10 text-[#152d2b] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              تقرير الجناح
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col items-center gap-4 lg:min-w-[180px]">
          <RadialRing value={wing.progress} color={ringColor} size={136} />
          <div className="text-center sm:text-start lg:text-center">
            <strong className="block font-mono text-2xl font-semibold text-[#152d2b] tabular-nums">
              {displayMetric}{' '}
              <span className="text-sm font-sans font-medium text-[#4e6460]">
                {wing.metricUnit}
              </span>
            </strong>
            <span className="text-xs text-[#4e6460]">{wing.metricLabel}</span>
          </div>
        </div>
      </section>

      {/* Featured Visual Strip for Ghiras */}
      {wingId === 'grass' && (
        <section className="rounded-2xl overflow-hidden border border-[#dfe7e3] bg-white grid md:grid-cols-[1.3fr_1fr] items-stretch">
          <div className="relative min-h-[220px] bg-[#e2f5f2]">
            <img
              src={ASSETS.rooftopFarm}
              alt="مزرعة سطحية حضرية للزراعة المائية تابعة لجناح غِراس"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-7 flex flex-col justify-center gap-3">
            <p className="text-xs font-semibold text-[#0f766e]">
              موقع ميداني · نموذج السطح الغربي
            </p>
            <h2 className="font-display text-xl font-bold text-[#152d2b]">
              أبراج مائية عمودية في قلب المدينة
            </h2>
            <p className="text-sm leading-relaxed text-[#536662]">
              يُنتج النموذج الميداني الأعشاب والورقيات الطازجة طوال العام بكمية
              مياه تقل بنسبة 90% عن الري التقليدي، وتُحوّل كل قطفة مباشرة إلى
              الشركاء وسوق وَفرة.
            </p>
          </div>
        </section>
      )}

      {/* Wing Tracks */}
      <section className="space-y-4">
        <div>
          <p className="text-xs font-semibold text-[#5d706c]">وحدات الجناح</p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[#152d2b]">
            المسارات التي تصنع الفرق
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {wing.tracks.map((track) => (
            <article
              key={track.id}
              onClick={() =>
                onOpenModal({
                  title: track.title,
                  eyebrow: wing.eyebrow,
                  meta: `${track.status} · ${track.metric}`,
                  body: track.details,
                  actionLabel: 'تم الاطلاع',
                })
              }
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  onOpenModal({
                    title: track.title,
                    eyebrow: wing.eyebrow,
                    meta: `${track.status} · ${track.metric}`,
                    body: track.details,
                    actionLabel: 'تم الاطلاع',
                  });
                }
              }}
              className="rounded-2xl bg-white border border-[#dfe7e3] hover:border-[#b7ccc2] p-6 flex flex-col justify-between transition-colors cursor-pointer text-start"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`w-10 h-10 rounded-xl grid place-items-center shrink-0 ${iconSurface}`}
                  >
                    <DeemIcon name={track.icon} size={19} />
                  </span>
                  <span className="text-xs text-[#5d706c]">{track.status}</span>
                </div>

                <h3 className="mt-4 font-display text-base font-bold text-[#152d2b]">
                  {track.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#536662]">
                  {track.text}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#edf2ef] flex items-center justify-between text-xs">
                <span className="font-mono text-[#5d706c] tabular-nums">
                  {track.metric}
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#064e3b]">
                  التفاصيل
                  <ArrowLeft size={13} className="ltr:rotate-180 shrink-0" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Tasks + Insight / Compost Logger */}
      <section className="grid xl:grid-cols-[1.2fr_0.9fr] gap-6 items-start">
        {/* Daily Operational Tasks */}
        <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#5d706c]">
                التشغيل اليومي
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                مهام تحتاج انتباهك
              </h2>
            </div>
            <span className="font-mono text-sm font-semibold text-[#064e3b] tabular-nums">
              {completedCount}/{wingTasks.length}
            </span>
          </div>

          <form onSubmit={handleTaskSubmit} className="mt-5 flex gap-2.5">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(event) => setNewTaskTitle(event.target.value)}
              placeholder="أضف مهمة تشغيلية جديدة..."
              className="flex-1 h-10 px-3.5 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-sm text-[#152d2b] placeholder:text-[#7e918d] focus:bg-white transition-colors"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Plus size={15} />
              إضافة
            </button>
          </form>

          <div className="mt-4 divide-y divide-[#edf2ef]">
            {wingTasks.map((task) => (
              <button
                key={task.id}
                type="button"
                onClick={() => onToggleTask(task.id)}
                className="w-full py-3.5 flex items-center gap-3 text-start group hover:bg-[#f8fbf9] px-2 -mx-2 rounded-xl transition-colors"
              >
                <span
                  className={`w-8 h-8 rounded-lg grid place-items-center shrink-0 border transition-colors ${
                    task.done
                      ? 'bg-[#064e3b] border-[#064e3b] text-white'
                      : 'bg-white border-[#cfdcd6] text-[#6d827d] group-hover:border-[#064e3b]'
                  }`}
                >
                  {task.done ? <Check size={15} /> : <Clock size={15} />}
                </span>
                <span className="flex-1 min-w-0">
                  <strong
                    className={`block text-sm font-medium ${
                      task.done
                        ? 'line-through text-[#748883]'
                        : 'text-[#152d2b]'
                    }`}
                  >
                    {task.title}
                  </strong>
                  <span className="text-xs text-[#6d827d]">
                    {task.schedule}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </article>

        {/* Right Side: Tadweer Quick Compost Batch Logger OR Ghiras Insight */}
        <div className="space-y-6">
          {wingId === 'recycle' && (
            <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7">
              <p className="text-xs font-semibold text-[#b93f31]">
                إغلاق الحلقة عمليًا
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                تسجيل دفعة سماد عضوي
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5d706c]">
                تُضاف الدفعة مباشرة إلى رصيد تَدوير التراكمي وسجل الأثر العام.
              </p>

              <form onSubmit={handleCompostSubmit} className="mt-4 space-y-3">
                <div>
                  <label
                    htmlFor="compost-source"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    المصدر
                  </label>
                  <select
                    id="compost-source"
                    value={compostSource}
                    onChange={(event) => setCompostSource(event.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] text-sm text-[#152d2b]"
                  >
                    <option value="فنادق الواحة">فنادق الواحة</option>
                    <option value="مخلفات تقليم غِراس">مخلفات تقليم غِراس</option>
                    <option value="سلسلة خير ماركت">سلسلة خير ماركت</option>
                    <option value="مبادرة الأسر الشريكة">
                      مبادرة الأسر الشريكة
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="compost-kg"
                    className="block text-xs font-medium text-[#4c5f5b] mb-1"
                  >
                    الوزن بالكيلوغرام
                  </label>
                  <input
                    id="compost-kg"
                    type="number"
                    min="1"
                    max="2000"
                    step="1"
                    value={compostKg}
                    onChange={(event) => setCompostKg(event.target.value)}
                    className="w-full h-10 px-3.5 rounded-xl border border-[#dfe7e3] bg-[#f8fbf9] font-mono text-sm tabular-nums text-[#152d2b]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-10 rounded-xl bg-[#d85747] hover:bg-[#c04738] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  تسجيل الدفعة في الأثر
                </button>
              </form>
            </article>
          )}

          <article className="rounded-2xl bg-[#064e3b] text-white p-6 sm:p-7 space-y-4">
            <p className="text-xs font-medium text-[#9bd4be]">فرصة تحسين</p>
            <h3 className="font-display text-xl font-bold leading-snug">
              {wing.insightTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[#cce8dc]">
              {wing.insightBody}
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  title: `توصية ${wing.eyebrow}`,
                  eyebrow: 'اقتراح قابل للتنفيذ',
                  body: wing.insightDetail,
                  actionLabel: 'إضافة للمتابعة',
                  onAction: () =>
                    onAddTask(
                      wingId,
                      wingId === 'grass'
                        ? 'معايرة وحدات غِراس 04 و 08 و 11'
                        : 'تحويل دفعة 18 كغ إلى وحدة التخمير',
                    ),
                })
              }
              className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-white hover:bg-[#f2faf6] text-[#064e3b] text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <span>{wing.insightActionText}</span>
              <ArrowLeft size={14} className="ltr:rotate-180 shrink-0" />
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}
