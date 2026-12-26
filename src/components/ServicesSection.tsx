import { useState } from 'react';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { BookingServiceType, SERVICE_ITEMS, ServiceCategory } from '../data/tarishData';
import { buildWhatsAppLink, filterServicesByCategory } from '../utils/booking';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceType: BookingServiceType) => void;
}

const FILTER_TABS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'جميع الخدمات' },
  { id: 'carlift', label: 'كارليفت يومي' },
  { id: 'delivery', label: 'توصيل سريع' },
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
              خدمات الكارليفت والتوصيل
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-ink-secondary">
              سواء كنت تحتاج نقلاً يومياً منتظماً للعمل والجامعة أو توصيلاً سريعاً لطلبات متجرك ومستنداتك، نغطي كافة الإمارات السبع بخطط مرنة.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="تصفية الخدمات"
            className="inline-flex shrink-0 items-center gap-1 self-start rounded-lg bg-surface-muted p-1 md:self-auto"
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
                  className={`min-h-10 shrink-0 whitespace-nowrap rounded-md px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark ${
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

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {visibleServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-xl border border-line bg-canvas p-6 transition-colors duration-150 hover:border-ink/30 sm:p-7"
            >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <span className="font-display text-sm font-bold text-brand-gold-dark tabular-nums">
                      {service.number}
                    </span>
                    <span className="text-xs font-medium text-ink-muted">
                      {service.category === 'carlift' ? 'كارليفت' : 'توصيل سريع'} · {service.availability}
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
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
