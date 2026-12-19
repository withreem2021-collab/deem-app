import { ArrowLeft, Plus, Search, ShoppingBasket, UtensilsCrossed } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  CHEF_INGREDIENTS,
  formatNumber,
  MARKET_PRODUCTS,
  PRODUCT_CATEGORIES,
  SMART_RECIPES,
} from '../data/deemData';
import { ModalInfo } from './DetailModal';

interface WafraViewProps {
  basketCount: number;
  rescuedOrdersCount: number;
  rescuedKgTotal: number;
  onAddToBasket: (productId: number) => void;
  onOpenBasket: () => void;
  onOpenModal: (info: ModalInfo) => void;
}

export function WafraView({
  basketCount,
  rescuedOrdersCount,
  rescuedKgTotal,
  onAddToBasket,
  onOpenBasket,
  onOpenModal,
}: WafraViewProps) {
  const [activeCategory, setActiveCategory] = useState<string>('الكل');
  const [query, setQuery] = useState('');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([
    'أرز متبقٍ',
    'خضروات موسمية',
  ]);

  const filteredProducts = useMemo(() => {
    const q = query.trim();
    return MARKET_PRODUCTS.filter((product) => {
      const catMatch =
        activeCategory === 'الكل' || product.category === activeCategory;
      const searchMatch =
        !q ||
        product.name.includes(q) ||
        product.source.includes(q) ||
        product.category.includes(q);
      return catMatch && searchMatch;
    });
  }, [activeCategory, query]);

  const matchedRecipe = useMemo(() => {
    if (selectedIngredients.length === 0) return SMART_RECIPES[0];
    let best = SMART_RECIPES[0];
    let bestScore = -1;
    for (const recipe of SMART_RECIPES) {
      const hits = recipe.ingredients.filter((ing) =>
        selectedIngredients.includes(ing),
      ).length;
      if (hits > bestScore) {
        best = recipe;
        bestScore = hits;
      }
    }
    return best;
  }, [selectedIngredients]);

  const toggleIngredient = (ingredient: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((item) => item !== ingredient)
        : [...prev, ingredient],
    );
  };

  const goalOrders = 3880;
  const goalPct = Math.min(100, Math.round((rescuedOrdersCount / goalOrders) * 100));

  return (
    <div className="space-y-8 animate-panel-fade">
      {/* Market Header */}
      <section className="grid lg:grid-cols-[1.25fr_0.85fr] gap-6 items-stretch">
        <div className="rounded-3xl bg-[#fdf4e1] border border-[#f0dfb8] p-6 sm:p-8 flex flex-col justify-center space-y-3.5">
          <p className="text-xs font-semibold text-[#9b6a0d]">جناح وَفرة</p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#152d2b] leading-tight">
            الفائض النظيف
            <br />
            <span className="text-[#9b6a0d]">يصل لمن يحتاجه.</span>
          </h1>
          <p className="text-sm sm:text-[15px] leading-7 text-[#5b4d32] max-w-lg">
            سوق تفاعلي يربط المطاعم والفنادق والمزارع الحضرية بالأسر والجمعيات
            قبل أن يتحول الفائض إلى هدر.
          </p>
        </div>

        <div className="rounded-3xl bg-white border border-[#dfe7e3] p-6 sm:p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 text-xs text-[#5d706c]">
            <span className="font-semibold text-[#152d2b]">حصاد الشهر</span>
            <span>4 أيام متبقية</span>
          </div>

          <div className="my-5">
            <strong className="font-mono text-4xl font-semibold text-[#152d2b] tabular-nums">
              {formatNumber(rescuedOrdersCount)}
            </strong>
            <span className="block mt-1 text-sm text-[#5d706c]">
              طلبًا ووحدة تم إنقاذها هذا الشهر ({formatNumber(rescuedKgTotal / 1000, 2)} طن)
            </span>
          </div>

          <div className="space-y-2">
            <div className="h-2 rounded-full bg-[#edf2ef] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#e6a82e] transition-all duration-300"
                style={{ width: `${goalPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-[#5d706c]">
              <span className="font-mono tabular-nums">{goalPct}% من الهدف الشهري</span>
              <span className="font-mono tabular-nums">
                {formatNumber(goalOrders)} طلب
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="تصنيف منتجات الفائض"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#e7eeea]"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#064e3b] shadow-sm'
                    : 'text-[#4c5f5b] hover:text-[#152d2b]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <div className="relative flex-1 sm:w-56">
            <Search
              size={15}
              className="absolute start-3 top-1/2 -translate-y-1/2 text-[#748883]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ابحث عن منتج أو شريك..."
              className="w-full h-10 ps-9 pe-3 rounded-xl border border-[#dfe7e3] bg-white text-xs text-[#152d2b] placeholder:text-[#7e918d]"
            />
          </div>

          <button
            type="button"
            onClick={onOpenBasket}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBasket size={15} />
            <span>قائمتي</span>
            <span className="font-mono text-[#f2b84b] tabular-nums">
              {basketCount}
            </span>
          </button>
        </div>
      </section>

      {/* Product Grid */}
      <section>
        {filteredProducts.length === 0 ? (
          <div className="rounded-2xl bg-white border border-[#dfe7e3] p-10 text-center">
            <p className="text-sm font-medium text-[#152d2b]">
              لا توجد منتجات مطابقة لبحثك حاليًا.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCategory('الكل');
              }}
              className="mt-3 text-xs font-semibold text-[#064e3b] hover:underline"
            >
              عرض جميع المنتجات
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const discountPct = Math.round(
                ((product.originalPrice - product.price) /
                  product.originalPrice) *
                  100,
              );
              return (
                <article
                  key={product.id}
                  className="rounded-2xl bg-white border border-[#dfe7e3] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#b7ccc2]"
                >
                  <div>
                    <div className="relative aspect-[4/3] bg-[#edf3f0] overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                      />
                    </div>

                    <div className="p-5">
                      <p className="text-xs text-[#5d706c] truncate">
                        {product.source} · {product.category}
                      </p>

                      <h3 className="mt-1.5 font-display text-base font-bold text-[#152d2b] leading-snug">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-xs text-[#6d827d]">
                        {product.qtyLabel} · {product.expiryLabel}
                      </p>

                      <div className="mt-4 flex items-baseline justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                          <strong className="font-mono text-xl font-semibold text-[#152d2b] tabular-nums">
                            {product.price}
                          </strong>
                          <span className="text-xs text-[#5d706c]">ر.س</span>
                          <span className="font-mono text-xs text-[#8ba09a] line-through tabular-nums">
                            {product.originalPrice}
                          </span>
                        </div>
                        <span className="font-mono text-xs font-semibold text-[#0f766e] tabular-nums">
                          وفر {discountPct}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onAddToBasket(product.id)}
                      className="flex-1 h-10 rounded-xl bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Plus size={15} />
                      إنقاذ الفائض
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          title: product.name,
                          eyebrow: `${product.source} · ${product.category}`,
                          meta: `${product.price} ر.س`,
                          body: `${product.description} (${product.expiryLabel} · الوزن التقديري للوحدة ${product.kgPerUnit} كغ).`,
                          actionLabel: 'إضافة إلى قائمة الإنقاذ',
                          onAction: () => onAddToBasket(product.id),
                        })
                      }
                      className="h-10 px-3 rounded-xl border border-[#dfe7e3] hover:bg-[#f4f7f5] text-xs font-medium text-[#152d2b] transition-colors whitespace-nowrap shrink-0"
                    >
                      تفاصيل
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Interactive Smart Fridge Chef */}
      <section className="grid xl:grid-cols-[1.35fr_0.75fr] gap-6">
        <article className="rounded-2xl bg-white border border-[#dfe7e3] p-6 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#0f766e]">
                طاهي الثلاجة الذكي
              </p>
              <h2 className="mt-1 font-display text-xl font-bold text-[#152d2b]">
                اختر المتوفر لديك لاقتراح وصفة بلا هدر
              </h2>
            </div>
            <UtensilsCrossed
              size={20}
              className="text-[#9b6a0d] shrink-0"
              aria-hidden="true"
            />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {CHEF_INGREDIENTS.map((ingredient) => {
              const active = selectedIngredients.includes(ingredient);
              return (
                <button
                  key={ingredient}
                  type="button"
                  onClick={() => toggleIngredient(ingredient)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#064e3b] border-[#064e3b] text-white'
                      : 'bg-[#f8fbf9] border-[#dfe7e3] text-[#4c5f5b] hover:border-[#b7ccc2]'
                  }`}
                >
                  {ingredient}
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-5 border-t border-[#edf2ef] grid md:grid-cols-[1.1fr_1fr] gap-5 items-center">
            <div>
              <p className="text-xs text-[#5d706c]">
                {matchedRecipe.duration} · {matchedRecipe.servings} ·{' '}
                {matchedRecipe.savingsEstimate}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#152d2b]">
                {matchedRecipe.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#536662]">
                {matchedRecipe.summary}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      title: matchedRecipe.title,
                      eyebrow: 'خطوات التحضير',
                      meta: `${matchedRecipe.duration} · ${matchedRecipe.servings}`,
                      body: matchedRecipe.steps
                        .map((step, i) => `${i + 1}. ${step}`)
                        .join(' — '),
                      actionLabel: 'أضف المكون المكمل للقائمة',
                      onAction: () =>
                        onAddToBasket(matchedRecipe.relatedProductId),
                    })
                  }
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#064e3b] hover:bg-[#0b3b31] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <span>طريقة التحضير</span>
                  <ArrowLeft size={14} className="ltr:rotate-180 shrink-0" />
                </button>
              </div>
            </div>

            <ol className="space-y-2 text-xs text-[#4c5f5b] bg-[#f8fbf9] rounded-xl p-4 border border-[#e6eeea]">
              {matchedRecipe.steps.slice(0, 3).map((step, index) => (
                <li key={step} className="leading-relaxed">
                  <span className="font-mono font-semibold text-[#064e3b] me-1.5">
                    0{index + 1}.
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </article>

        <article className="rounded-2xl bg-[#064e3b] text-white p-6 sm:p-7 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-[#9bd4be]">
              ما أنقذناه معًا
            </p>
            <strong className="mt-4 block font-mono text-4xl font-semibold tabular-nums">
              {formatNumber(rescuedKgTotal / 1000, 2)}{' '}
              <span className="text-lg font-sans font-medium text-[#c5e6d9]">
                طن
              </span>
            </strong>
            <p className="mt-2 text-sm leading-relaxed text-[#d3ece2]">
              من الطعام الصالح للاستهلاك لم يتحول إلى نفايات هذا الشهر بفضل
              تكامل المتاجر والفنادق والأسر.
            </p>
          </div>
          <p className="mt-6 pt-4 border-t border-white/15 text-xs text-[#b5ddce]">
            يشارك حاليًا أكثر من 28 شريكًا في تحديث قوائم الفائض اليومية.
          </p>
        </article>
      </section>
    </div>
  );
}
