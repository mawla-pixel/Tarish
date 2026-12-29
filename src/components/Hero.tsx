import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Instagram, MapPin, MessageCircle, Pause, Play } from 'lucide-react';
import { COMPANY_INFO, KEY_HIGHLIGHTS, MEDIA_ASSETS } from '../data/tarishData';
import { buildWhatsAppLink } from '../utils/booking';
import { BrandMark } from './BrandMark';

interface HeroProps {
  onQuickBookCarlift: () => void;
}

export function Hero({ onQuickBookCarlift }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    videoEl.defaultMuted = true;
    videoEl.muted = true;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      videoEl.pause();
      setIsVideoPlaying(false);
      return;
    }

    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsVideoPlaying(false);
      });
    }
  }, []);

  const toggleVideoPlayback = () => {
    const videoEl = videoRef.current;
    if (!videoEl) return;

    if (videoEl.paused) {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise
          .then(() => setIsVideoPlaying(true))
          .catch(() => setIsVideoPlaying(false));
      } else {
        setIsVideoPlaying(true);
      }
    } else {
      videoEl.pause();
      setIsVideoPlaying(false);
    }
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-ink/20 bg-ink text-surface">
      {/* Full-bleed looping live-action Dubai traffic & highway video */}
      <video
        ref={videoRef}
        src={MEDIA_ASSETS.heroVideo}
        poster={MEDIA_ASSETS.heroVideoPoster}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        data-testid="hero-background-video"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Measured directional scrim: crisp Arabic contrast while keeping moving video vivid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-ink/84 via-ink/56 to-ink/28"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/78 via-transparent to-ink/30"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-12 pt-10 sm:px-6 lg:px-8 lg:pb-16 lg:pt-16">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="mb-4 text-sm font-medium text-brand-gold-bright">
              {COMPANY_INFO.nameAr} · {COMPANY_INFO.nameEn} · دولة الإمارات العربية المتحدة
            </p>

            <h1
              className="font-display font-extrabold leading-[1.18] tracking-tight text-surface drop-shadow-sm"
              style={{
                fontSize: 'clamp(2.25rem, 4.3vw, 3.6rem)',
                textWrap: 'balance',
              }}
            >
              خدمات توصيل سريعة وموثوقة في جميع إمارات الدولة
            </h1>

            <p className="mt-5 max-w-xl text-base leading-8 text-neutral-100/95 sm:text-lg">
              توصيل يومي وشهري للموظفين والطلبة والمشاوير الخاصة، وتوصيل فوري للطلبات والطرود والمستندات من الباب للباب بين أبوظبي ودبي والشارقة وعجمان وأم القيوين ورأس الخيمة والفجيرة.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppLink('السلام عليكم الطارش إكسبرس، أرغب بحجز خدمة توصيل.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg bg-whatsapp px-6 py-3 text-base font-bold text-surface shadow-sm transition-colors duration-150 hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-bright"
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
                className="inline-flex min-h-12 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/30 bg-surface/95 px-5 py-3 text-sm font-bold text-ink transition-colors duration-150 hover:border-brand-gold-bright hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-bright"
              >
                <span>إرسال طلب حجز</span>
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-5 text-sm text-neutral-100">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                <a
                  href={COMPANY_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-brand-gold-bright hover:underline hover:underline-offset-4"
                >
                  <MapPin className="h-4 w-4 text-brand-gold-bright" aria-hidden="true" />
                  <span>موقع الشركة على الخريطة</span>
                </a>
                <span aria-hidden="true" className="text-white/30">
                  /
                </span>
                <a
                  href={COMPANY_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-brand-gold-bright hover:underline hover:underline-offset-4"
                >
                  <Instagram className="h-4 w-4 text-surface" aria-hidden="true" />
                  <span dir="ltr">{COMPANY_INFO.instagramHandle}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={toggleVideoPlayback}
                aria-pressed={!isVideoPlaying}
                aria-label={isVideoPlaying ? 'إيقاف فيديو الخلفية' : 'تشغيل فيديو الخلفية'}
                className="inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/25 bg-ink/55 px-3 py-1.5 text-xs font-semibold text-surface backdrop-blur-sm transition-colors hover:border-brand-gold-bright hover:bg-ink/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-bright"
              >
                {isVideoPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-brand-gold-bright" aria-hidden="true" />
                    <span>إيقاف الفيديو</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-brand-gold-bright" aria-hidden="true" />
                    <span>تشغيل الفيديو</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between gap-6 rounded-2xl border border-white/15 bg-ink/48 p-6 backdrop-blur-sm sm:p-7">
              <div className="flex items-center justify-center rounded-xl bg-surface px-4 py-3 shadow-sm sm:px-6 sm:py-4">
                <BrandMark variant="hero" />
              </div>

              <div>
                <div className="mb-2.5 flex items-center justify-between text-xs font-medium text-neutral-100">
                  <span>شبكة خطوط الإمارات السبع</span>
                  <span dir="ltr" className="tabular-nums text-brand-gold-bright">
                    UAE 7 Emirates
                  </span>
                </div>

                <svg
                  viewBox="0 0 360 120"
                  role="img"
                  aria-label="رسم توضيحي لمسار التوصيل بين جميع إمارات دولة الإمارات السبع"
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

        <div className="mt-10 grid grid-cols-2 divide-y divide-white/15 rounded-xl border border-white/15 bg-ink/70 backdrop-blur-md sm:grid-cols-4 sm:divide-x sm:divide-x-reverse sm:divide-y-0">
          {KEY_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="px-5 py-5">
              <p className="text-xs font-medium text-neutral-300">{item.label}</p>
              <p
                dir={item.value === COMPANY_INFO.whatsappDisplay ? 'ltr' : undefined}
                className="mt-1.5 font-display text-base font-bold text-surface tabular-nums sm:text-lg"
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
