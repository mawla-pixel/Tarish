import { useState } from 'react';
import { ArrowLeft, MapPin, MessageCircle } from 'lucide-react';
import { UAE_EMIRATES } from '../data/tarishData';
import { buildWhatsAppLink } from '../utils/booking';

interface EmiratesCoverageProps {
  onBookFromEmirate: (emirateId: string) => void;
}

const ROUTE_LINKS = [
  ['abudhabi', 'dubai'],
  ['dubai', 'sharjah'],
  ['sharjah', 'ajman'],
  ['ajman', 'uaq'],
  ['uaq', 'rak'],
  ['rak', 'fujairah'],
  ['sharjah', 'fujairah'],
] as const;

export function EmiratesCoverage({ onBookFromEmirate }: EmiratesCoverageProps) {
  const [selectedId, setSelectedId] = useState<string>('dubai');
  const activeEmirate = UAE_EMIRATES.find((item) => item.id === selectedId) ?? UAE_EMIRATES[0];

  const coordsMap = new Map(UAE_EMIRATES.map((e) => [e.id, { x: e.mapX, y: e.mapY }]));

  return (
    <section id="emirates" className="border-b border-line bg-canvas py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            تغطية شاملة لجميع الإمارات السبع
          </h2>
          <p className="mt-3 text-base leading-7 text-ink-secondary">
            اختر الإمارة للاطلاع على خطوط التوصيل اليومي المتوفرة، ونطاق توصيل الطلبات، وأبرز مناطق الاستلام والتسليم.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="اختر إمارة"
          className="mt-8 flex flex-wrap gap-2"
        >
          {UAE_EMIRATES.map((emirate) => {
            const isActive = emirate.id === activeEmirate.id;
            return (
              <button
                key={emirate.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(emirate.id)}
                className={`min-h-10 shrink-0 whitespace-nowrap rounded-lg border px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark ${
                  isActive
                    ? 'border-ink bg-ink text-surface'
                    : 'border-line bg-surface text-ink-secondary hover:border-ink/40 hover:text-ink'
                }`}
              >
                {emirate.nameAr}
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-ink p-5 text-surface sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-xs text-neutral-300">
              <span>خريطة خطوط الربط في الإمارات العربية المتحدة</span>
              <span className="text-brand-gold-bright">انقر على أي إمارة</span>
            </div>

            <div className="relative overflow-hidden rounded-xl bg-neutral-900/90 p-2 sm:p-4">
              <svg
                viewBox="0 0 680 390"
                role="img"
                aria-label="خريطة تفاعلية لإمارات دولة الإمارات السبع"
                className="h-auto w-full"
              >
                <path
                  d="M44 265 L96 248 L145 278 L215 268 L280 250 L360 225 L418 205 L468 172 L512 126 L562 66 L608 58 L628 110 L620 185 L622 238 L576 266 L530 294 L468 332 L385 352 L252 360 L124 344 L66 312 Z"
                  fill="#1E1E1B"
                  stroke="#3B3B35"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />

                <path
                  d="M120 340 L215 292 L352 252 L455 208 L545 142 L608 188"
                  fill="none"
                  stroke="rgba(216,198,28,0.14)"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                />

                {ROUTE_LINKS.map(([fromId, toId]) => {
                  const a = coordsMap.get(fromId);
                  const b = coordsMap.get(toId);
                  if (!a || !b) return null;
                  const touchesActive = fromId === activeEmirate.id || toId === activeEmirate.id;
                  return (
                    <line
                      key={`${fromId}-${toId}`}
                      x1={a.x}
                      y1={a.y}
                      x2={b.x}
                      y2={b.y}
                      stroke={touchesActive ? '#E6D62E' : 'rgba(255,255,255,0.22)'}
                      strokeWidth={touchesActive ? 3 : 1.5}
                      strokeLinecap="round"
                    />
                  );
                })}

                {UAE_EMIRATES.map((emirate) => {
                  const isActive = emirate.id === activeEmirate.id;
                  const labelOffset =
                    emirate.id === 'sharjah'
                      ? { x: -46, y: -2 }
                      : emirate.id === 'ajman'
                        ? { x: -40, y: -8 }
                        : emirate.id === 'uaq'
                          ? { x: -50, y: -8 }
                          : emirate.id === 'rak'
                            ? { x: -42, y: -14 }
                            : emirate.id === 'fujairah'
                              ? { x: 2, y: 28 }
                              : emirate.id === 'dubai'
                                ? { x: 30, y: 24 }
                                : { x: 0, y: 30 };

                  return (
                    <g
                      key={emirate.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`عرض خدمات إمارة ${emirate.nameAr}`}
                      aria-pressed={isActive}
                      onClick={() => setSelectedId(emirate.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(emirate.id);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <circle
                        cx={emirate.mapX}
                        cy={emirate.mapY}
                        r={isActive ? 17 : 12}
                        fill={isActive ? 'rgba(230,214,46,0.22)' : 'transparent'}
                      />
                      <circle
                        cx={emirate.mapX}
                        cy={emirate.mapY}
                        r={isActive ? 8.5 : 6}
                        fill={isActive ? '#E6D62E' : '#121210'}
                        stroke={isActive ? '#FFFFFF' : '#D8C61C'}
                        strokeWidth={isActive ? 2.5 : 2}
                      />
                      <text
                        x={emirate.mapX + labelOffset.x}
                        y={emirate.mapY + labelOffset.y}
                        textAnchor="middle"
                        fill={isActive ? '#E6D62E' : '#F4F4F0'}
                        stroke="#181815"
                        strokeWidth="4"
                        paintOrder="stroke"
                        fontSize={isActive ? '16' : '13.5'}
                        fontFamily="Cairo, Tajawal, sans-serif"
                        fontWeight={isActive ? '800' : '600'}
                      >
                        {emirate.nameAr}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-4 text-xs text-neutral-300">
              ملاحظة: الرسم توضيحي لشبكة التغطية، وتتوفر الرحلات والتوصيل من الباب إلى الباب داخل كافة الإمارات وبينها.
            </p>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-ink-muted">
                <MapPin className="h-4 w-4 text-brand-gold-dark" aria-hidden="true" />
                <span>{activeEmirate.regionLabel}</span>
              </div>

              <h3 className="mt-2 font-display text-3xl font-extrabold text-ink">
                إمارة {activeEmirate.nameAr}
              </h3>
              <p className="mt-3 text-sm leading-7 text-ink-secondary sm:text-base">
                {activeEmirate.summary}
              </p>

              <div className="mt-6 border-t border-line pt-5">
                <h4 className="text-sm font-bold text-ink">أبرز خطوط التوصيل اليومي</h4>
                <ul className="mt-2.5 grid gap-2 text-sm text-ink-secondary">
                  {activeEmirate.carliftCorridors.map((route) => (
                    <li key={route} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold-dark" aria-hidden="true" />
                      <span>{route}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <h4 className="text-sm font-bold text-ink">نطاق توصيل الطلبات</h4>
                <p className="mt-1.5 text-sm leading-7 text-ink-secondary">
                  {activeEmirate.deliveryScope}
                </p>
              </div>

              <div className="mt-5 border-t border-line pt-5">
                <h4 className="text-sm font-bold text-ink">مناطق استلام رئيسية</h4>
                <p className="mt-1.5 text-sm text-ink-muted">
                  {activeEmirate.popularPickupAreas.join(' · ')}
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <a
                href={buildWhatsAppLink(`السلام عليكم الطارش إكسبرس، أرغب بحجز خدمة توصيل من/إلى إمارة ${activeEmirate.nameAr}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 py-2.5 text-sm font-bold text-surface transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>احجز في {activeEmirate.nameAr} عبر واتساب</span>
              </a>

              <button
                type="button"
                onClick={() => onBookFromEmirate(activeEmirate.id)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-ink/20 bg-surface px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:border-ink hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
              >
                <span>تجهيز طلب انطلاقاً من {activeEmirate.nameAr}</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
