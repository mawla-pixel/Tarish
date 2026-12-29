import { useState } from 'react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/tarishData';
import { buildWhatsAppLink } from '../utils/booking';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#services', label: 'الخدمات' },
  { href: '#gallery', label: 'المعرض' },
  { href: '#emirates', label: 'الإمارات' },
  { href: '#booking', label: 'احجز الآن' },
  { href: '#contact', label: 'تواصل معنا' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          aria-label="الطارش إكسبرس — الصفحة الرئيسية"
          className="inline-flex shrink-0 items-center whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold-dark"
        >
          <BrandMark variant="header" className="rounded" />
        </a>

        <nav aria-label="التنقل الرئيسي" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink hover:underline hover:underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-gold-dark"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={buildWhatsAppLink('السلام عليكم، أرغب بالاستفسار عن خدمات التوصيل اليومي وتوصيل الطلبات.')}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-surface transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark sm:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-brand-gold-bright" aria-hidden="true" />
            <span>واتساب</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="قائمة الجوال"
          className="border-t border-line bg-surface px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-line">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-base font-medium text-ink transition-colors hover:text-brand-gold-dark"
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={COMPANY_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-surface"
          >
            <MessageCircle className="h-4 w-4 text-brand-gold-bright" aria-hidden="true" />
            <span>واتساب مباشر</span>
            <span dir="ltr" className="tabular-nums text-brand-gold-bright">
              {COMPANY_INFO.whatsappDisplay}
            </span>
          </a>
        </nav>
      )}
    </header>
  );
}
