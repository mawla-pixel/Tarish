import { useCallback, useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import {
  MEDIA_GALLERY_ITEMS,
  MediaGalleryItem,
  ServiceCategory,
} from '../data/tarishData';
import { SafeImage } from './SafeImage';

const GALLERY_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'جميع الصور' },
  { id: 'carlift', label: 'أسطول التوصيل' },
  { id: 'delivery', label: 'توصيل الطلبات' },
];

const REEL_INTERVAL_MS = 6500;

export function MediaShowcase() {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [galleryFilter, setGalleryFilter] = useState<ServiceCategory>('all');
  const [lightboxItemId, setLightboxItemId] = useState<string | null>(null);

  const totalSlides = MEDIA_GALLERY_ITEMS.length;
  const activeSlide = MEDIA_GALLERY_ITEMS[activeSlideIndex];

  const filteredItems =
    galleryFilter === 'all'
      ? MEDIA_GALLERY_ITEMS
      : MEDIA_GALLERY_ITEMS.filter((item) => item.category === galleryFilter);

  const lightboxIndex = lightboxItemId
    ? MEDIA_GALLERY_ITEMS.findIndex((item) => item.id === lightboxItemId)
    : -1;
  const lightboxItem: MediaGalleryItem | null =
    lightboxIndex >= 0 ? MEDIA_GALLERY_ITEMS[lightboxIndex] : null;

  const goToNextSlide = useCallback(() => {
    setActiveSlideIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrevSlide = useCallback(() => {
    setActiveSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  useEffect(() => {
    if (!isPlaying || lightboxItem) {
      return;
    }
    const timer = window.setInterval(goToNextSlide, REEL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, lightboxItem, goToNextSlide]);

  useEffect(() => {
    if (!lightboxItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItemId(null);
      } else if (event.key === 'ArrowLeft') {
        const nextIndex = (lightboxIndex + 1) % totalSlides;
        setLightboxItemId(MEDIA_GALLERY_ITEMS[nextIndex].id);
      } else if (event.key === 'ArrowRight') {
        const prevIndex = (lightboxIndex - 1 + totalSlides) % totalSlides;
        setLightboxItemId(MEDIA_GALLERY_ITEMS[prevIndex].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, lightboxIndex, totalSlides]);

  return (
    <section id="gallery" className="border-b border-line bg-canvas py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              معرض الأسطول والخدمات
            </h2>
            <p className="mt-3 text-base leading-7 text-ink-secondary">
              جولة مصورة وعرض متحرك لمركبات التوصيل اليومي وخدمات توصيل الطلبات والمستندات عبر طرق الإمارات السريعة.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-pressed={isPlaying}
            className="inline-flex min-h-10 shrink-0 items-center gap-2 self-start whitespace-nowrap rounded-lg border border-ink/20 bg-surface px-4 py-2 text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark md:self-auto"
          >
            {isPlaying ? (
              <>
                <Pause className="h-4 w-4 text-ink" aria-hidden="true" />
                <span>إيقاف العرض</span>
              </>
            ) : (
              <>
                <Play className="h-4 w-4 text-brand-gold-dark" aria-hidden="true" />
                <span>تشغيل العرض</span>
              </>
            )}
          </button>
        </div>

        {/* Animated Cinematic Showcase Reel */}
        <div className="relative mt-8 overflow-hidden rounded-2xl bg-ink text-surface">
          <div className="relative aspect-[16/9] max-h-[500px] w-full overflow-hidden">
            <SafeImage
              key={`${activeSlide.id}-${activeSlideIndex}`}
              src={activeSlide.src}
              alt={activeSlide.alt}
              loading="eager"
              className={`h-full w-full object-cover object-center ${
                isPlaying ? 'reel-ken-burns' : ''
              }`}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent"
            />

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-8">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-brand-gold-bright">
                  {activeSlide.category === 'carlift' ? 'توصيل ركاب' : 'توصيل طلبات'} ·{' '}
                  {activeSlide.locationLabel} ·{' '}
                  <span dir="ltr" className="tabular-nums">
                    {activeSlideIndex + 1}/{totalSlides}
                  </span>
                </p>
                <h3 className="mt-1.5 font-display text-2xl font-extrabold text-surface sm:text-3xl">
                  {activeSlide.title}
                </h3>
                <p className="mt-2 hidden text-sm leading-6 text-neutral-200 sm:block">
                  {activeSlide.caption}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={goToPrevSlide}
                  aria-label="الشريحة السابقة"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-ink/60 text-surface backdrop-blur-sm transition-colors hover:border-brand-gold hover:bg-ink"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goToNextSlide}
                  aria-label="الشريحة التالية"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-ink/60 text-surface backdrop-blur-sm transition-colors hover:border-brand-gold hover:bg-ink"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxItemId(activeSlide.id)}
                  aria-label="تكبير الصورة الحالية"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/25 bg-ink/60 text-surface backdrop-blur-sm transition-colors hover:border-brand-gold hover:bg-ink"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="اختيار شريحة العرض"
            className="grid grid-cols-3 divide-x divide-x-reverse divide-white/10 border-t border-white/10 bg-neutral-950 sm:grid-cols-6"
          >
            {MEDIA_GALLERY_ITEMS.map((item, idx) => {
              const isCurrent = idx === activeSlideIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => {
                    setActiveSlideIndex(idx);
                    setIsPlaying(false);
                  }}
                  className={`flex flex-col items-start px-3 py-3 text-right transition-colors ${
                    isCurrent
                      ? 'bg-neutral-900 text-brand-gold-bright'
                      : 'text-neutral-300 hover:bg-neutral-900/60 hover:text-surface'
                  }`}
                >
                  <span dir="ltr" className="text-[11px] font-bold tabular-nums opacity-80">
                    0{idx + 1}
                  </span>
                  <span className="mt-0.5 line-clamp-1 text-xs font-semibold">
                    {item.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filterable Photo Gallery Grid */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <h3 className="font-display text-xl font-bold text-ink">
            لقطات مختارة من رحلاتنا اليومية
          </h3>
          <div
            role="tablist"
            aria-label="تصفية معرض الصور"
            className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-lg bg-surface-muted p-1 sm:shrink-0 sm:flex-nowrap"
          >
            {GALLERY_FILTERS.map((tab) => {
              const selected = galleryFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setGalleryFilter(tab.id)}
                  className={`min-h-9 shrink-0 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                    selected
                      ? 'bg-ink text-surface shadow-sm'
                      : 'text-ink-secondary hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItemId(item.id)}
              aria-label={`عرض صورة: ${item.title}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface text-right transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface-muted">
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 left-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink/70 text-surface opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs font-medium text-ink-muted">
                  {item.category === 'carlift' ? 'توصيل ركاب' : 'توصيل طلبات'} · {item.locationLabel}
                </p>
                <p className="mt-1 font-display text-base font-bold text-ink">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItemId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-ink text-surface shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxItemId(null)}
              aria-label="إغلاق المعاينة"
              className="absolute left-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-ink/80 text-surface transition-colors hover:bg-neutral-800"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <SafeImage
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                loading="eager"
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-brand-gold-bright">
                  {lightboxItem.category === 'carlift' ? 'توصيل ركاب' : 'توصيل طلبات'} ·{' '}
                  {lightboxItem.locationLabel}
                </p>
                <h3 className="mt-1 font-display text-xl font-bold">{lightboxItem.title}</h3>
                <p className="mt-1 text-sm text-neutral-300">{lightboxItem.caption}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const prev = (lightboxIndex - 1 + totalSlides) % totalSlides;
                    setLightboxItemId(MEDIA_GALLERY_ITEMS[prev].id);
                  }}
                  aria-label="الصورة السابقة"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-surface hover:bg-white/10"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const next = (lightboxIndex + 1) % totalSlides;
                    setLightboxItemId(MEDIA_GALLERY_ITEMS[next].id);
                  }}
                  aria-label="الصورة التالية"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 text-surface hover:bg-white/10"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
