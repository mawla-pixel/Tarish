import { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BookingServiceType, SERVICE_ITEMS, ServiceCategory } from '../data/tarishData';
import { buildWhatsAppLink, filterServicesByCategory } from '../utils/booking';
import { SafeImage } from './SafeImage';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceType: BookingServiceType) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'جميع الخدمات' },
  { id: 'carlift', label: 'توصيل ركاب' },
  { id: 'delivery', label: 'توصيل طلبات' },
];

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ServiceCategory>('all');
  const visibleServices = filterServicesByCategory(SERVICE_ITEMS, activeFilter);

  return (
    <section id="services" className="border-b border-line bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              خدمات التوصيل المتكاملة
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-secondary">
              سواء كنت تحتاج نقلاً يومياً منتظماً للعمل والجامعة أو توصيلاً سريعاً لطلبات متجرك ومستنداتك، نغطي كافة الإمارات السبع بخطط مرنة.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصفية الخدمات"
            className="inline-flex max-w-full flex-wrap items-center gap-1 self-start rounded-lg bg-surface-muted p-1 md:shrink-0 md:flex-nowrap md:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-3 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark sm:px-4 sm:text-sm ${
                    isSelected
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

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-line bg-canvas transition-colors duration-150 hover:border-ink/30"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-surface-muted">
                <SafeImage
                  src={service.imageSrc}
                  alt={service.imageAlt}
                  fallbackLabel={service.title}
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <span className="font-display text-sm font-bold text-brand-gold-dark tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {service.category === 'carlift' ? 'توصيل ركاب' : 'توصيل طلبات'} · {service.availability}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold leading-snug text-ink">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-7 text-ink-secondary sm:text-base">
                    {service.summary}
                  </p>
                  <p className="mt-4 text-xs font-medium text-ink-muted">
                    {service.details}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => onSelectServiceForBooking(service.category)}
                    className="inline-flex min-h-10 items-center gap-1.5 text-sm font-bold text-ink transition-colors hover:text-brand-gold-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
                  >
                    <span>اطلب الخدمة الآن</span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppLink(service.whatsappPrompt)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-semibold text-whatsapp transition-colors hover:bg-whatsapp/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>استفسر واتساب</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
