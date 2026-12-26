import { ArrowLeft, Instagram, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_INFO, KEY_HIGHLIGHTS } from '../data/tarishData';
import { buildWhatsAppLink } from '../utils/booking';
import { BrandMark } from './BrandMark';

interface HeroProps {
  onQuickBookCarlift: () => void;
}

export function Hero({ onQuickBookCarlift }: HeroProps) {
  return (
    <section id="top" className="border-b border-line bg-canvas">
      <div className="mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-14">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-medium text-ink-muted">
              {COMPANY_INFO.nameAr} · {COMPANY_INFO.nameEn} · دولة الإمارات العربية المتحدة
            </p>

            <h1
              className="font-display font-extrabold leading-[1.18] tracking-tight text-ink"
              style={{
                fontSize: 'clamp(2.25rem, 4.3vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              كارليفت وتوصيل سريع في جميع إمارات الدولة
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-ink-secondary sm:text-lg">
              نقل يومي وشهري للموظفين والطلبة والمشاوير الخاصة، وخدمة توصيل فوري للطلبات والطرود والمستندات من الباب للباب بين أبوظبي ودبي والشارقة وعجمان وأم القيوين ورأس الخيمة والفجيرة.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppLink('السلام عليكم الطارش إكسبرس، أرغب بحجز خدمة كارليفت أو توصيل.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-whatsapp px-6 py-3 text-base font-bold text-surface transition-colors duration-150 hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>احجز عبر واتساب</span>
                <span dir="ltr" className="tabular-nums font-semibold opacity-95">
                  {COMPANY_INFO.whatsappDisplay}
                </span>
              </a>

              <button
                type="button"
                onClick={onQuickBookCarlift}
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-ink/20 bg-surface px-5 py-3 text-sm font-bold text-ink transition-colors duration-150 hover:border-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
              >
                <span>إرسال طلب حجز</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-5 text-sm text-ink-secondary">
              <a
                href={COMPANY_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-ink hover:underline hover:underline-offset-4"
              >
                <MapPin className="h-4 w-4 text-brand-gold-dark" aria-hidden="true" />
                <span>موقع الشركة على الخريطة</span>
              </a>
              <span aria-hidden="true" className="text-line">
                /
              </span>
              <a
                href={COMPANY_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-ink hover:underline hover:underline-offset-4"
              >
                <Instagram className="h-4 w-4 text-ink" aria-hidden="true" />
                <span dir="ltr">{COMPANY_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-ink p-6 text-surface sm:p-8">
              <div
                aria-hidden="true"
                className="at-stripe-band pointer-events-none absolute -left-8 top-0 h-full w-28 text-brand-gold/18"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border-[18px] border-brand-gold/10"
              />

              <div className="relative z-10 flex items-center justify-center rounded-xl bg-surface px-4 py-3 sm:px-6 sm:py-4">
                <BrandMark variant="hero" />
              </div>

              <div className="relative z-10 mt-6">
                <div className="mb-3 flex items-center justify-between text-xs font-medium text-neutral-300">
                  <span>شبكة خطوط الإمارات السبع</span>
                  <span dir="ltr" className="tabular-nums text-brand-gold-bright">
                    UAE 7 Emirates
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 120"
                  role="img"
                  aria-label="رسم توضيحي لمسار الربط بين جميع إمارات دولة الإمارات السبع"
                  className="h-auto w-full"
                >
                  <path
                    d="M28 92 C85 88, 130 62, 178 52 C222 43, 258 30, 300 26 C318 24, 330 48, 334 70"
                    fill="none"
                    stroke="#D8C61C"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M28 92 C90 96, 150 76, 178 52"
                    fill="none"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1.5"
                    strokeDasharray="4 5"
                  />
                  {[
                    { x: 28, y: 92, label: 'أبوظبي', dy: -12 },
                    { x: 146, y: 60, label: 'دبي', dy: -12 },
                    { x: 194, y: 49, label: 'الشارقة', dy: 20 },
                    { x: 230, y: 41, label: 'عجمان', dy: -12 },
                    { x: 266, y: 31, label: 'أم القيوين', dy: 20 },
                    { x: 302, y: 26, label: 'رأس الخيمة', dy: -12 },
                    { x: 334, y: 70, label: 'الفجيرة', dy: 20 },
                  ].map((node) => (
                    <g key={node.label}>
                      <circle cx={node.x} cy={node.y} r="6" fill="#121210" stroke="#E6D62E" strokeWidth="2.5" />
                      <text
                        x={node.x}
                        y={node.y + node.dy}
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="10.5"
                        fontFamily="Tajawal, sans-serif"
                        fontWeight="500"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 divide-y divide-line rounded-xl border border-line bg-surface sm:grid-cols-4 sm:divide-x sm:divide-x-reverse sm:divide-y-0">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="px-5 py-5">
              <p className="text-xs font-medium text-ink-muted">{item.label}</p>
              <p
                dir={item.value === COMPANY_INFO.whatsappDisplay ? 'ltr' : undefined}
                className="mt-1.5 font-display text-base font-bold text-ink tabular-nums sm:text-lg"
                style={item.value === COMPANY_INFO.whatsappDisplay ? { textAlign: 'right' } : undefined}
              >
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
