import { ExternalLink, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO } from '../data/tarishData';
import { buildWhatsAppLink } from '../utils/booking';
import { BrandMark } from './BrandMark';

export function ContactFooter() {
  const year = new Date().getFullYear();

  return (
    <>
      <section id="contact" className="bg-canvas py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              تواصل مع {COMPANY_INFO.nameAr}
            </h2>
            <p className="mt-3 text-base leading-7 text-ink-secondary">
              متواجدون للرد على جميع استفسارات وحجوزات التوصيل عبر واتساب، كما يمكنك زيارة موقعنا أو متابعة حسابنا على إنستغرام.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <a
              href={buildWhatsAppLink('السلام عليكم الطارش إكسبرس، أرغب بالتواصل معكم.')}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-line bg-ink p-6 text-surface transition-colors hover:border-brand-gold"
            >
              <div>
                <MessageCircle className="h-6 w-6 text-brand-gold-bright" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold">واتساب ومكالمات</h3>
                <p dir="ltr" className="mt-2 text-right font-display text-2xl font-extrabold text-brand-gold-bright tabular-nums">
                  {COMPANY_INFO.whatsappDisplay}
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-200 group-hover:text-brand-gold-bright">
                <span>افتح المحادثة عبر واتساب</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 text-ink transition-colors hover:border-ink/40"
            >
              <div>
                <MapPin className="h-6 w-6 text-brand-gold-dark" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold">موقع الشركة</h3>
                <p className="mt-2 text-sm leading-7 text-ink-secondary">
                  عرض موقع {COMPANY_INFO.nameAr} مباشرة على خرائط جوجل للوصول السريع.
                </p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-brand-gold-dark">
                <span>فتح خرائط جوجل</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>

            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 text-ink transition-colors hover:border-ink/40"
            >
              <div>
                <Instagram className="h-6 w-6 text-ink" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-bold">إنستغرام</h3>
                <p dir="ltr" className="mt-2 text-right font-display text-lg font-bold text-ink">
                  {COMPANY_INFO.instagramHandle}
                </p>
                <p className="mt-1 text-sm text-ink-secondary">تابع آخر العروض وخطوط التغطية اليومية.</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-ink group-hover:text-brand-gold-dark">
                <span>زيارة الحساب</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-line bg-surface pb-20 pt-10 sm:pb-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="flex flex-col items-start gap-3">
            <BrandMark variant="footer" />
            <p className="text-sm text-ink-muted">
              خدمات توصيل الركاب والطلبات في جميع إمارات دولة الإمارات العربية المتحدة.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-ink-secondary">
            <a href="#services" className="hover:text-ink">
              الخدمات
            </a>
            <a href="#gallery" className="hover:text-ink">
              المعرض
            </a>
            <a href="#emirates" className="hover:text-ink">
              الإمارات
            </a>
            <a href="#booking" className="hover:text-ink">
              احجز الآن
            </a>
            <a
              href={`tel:${COMPANY_INFO.whatsappInternational}`}
              className="inline-flex items-center gap-1.5 hover:text-ink"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span dir="ltr" className="tabular-nums">
                {COMPANY_INFO.whatsappDisplay}
              </span>
            </a>
            <a
              href={COMPANY_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              الخريطة
            </a>
            <a
              href={COMPANY_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink"
            >
              إنستغرام
            </a>
          </div>
        </div>

        <div className="mx-auto mt-8 max-w-6xl border-t border-line px-4 pt-6 text-xs text-ink-muted sm:px-6 lg:px-8">
          © {year} {COMPANY_INFO.nameAr} ({COMPANY_INFO.nameEn}). جميع الحقوق محفوظة.
        </div>
      </footer>
    </>
  );
}
