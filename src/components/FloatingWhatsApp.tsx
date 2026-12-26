import { COMPANY_INFO } from '../data/tarishData';
import { buildWhatsAppLink } from '../utils/booking';

export function FloatingWhatsApp() {
  return (
    <div
      data-testid="floating-contact-stack"
      className="fixed bottom-5 right-4 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6"
    >
      <a
        href={`tel:${COMPANY_INFO.whatsappInternational}`}
        aria-label={`اتصل بنا على الرقم ${COMPANY_INFO.whatsappDisplay}`}
        title={`اتصال: ${COMPANY_INFO.whatsappDisplay}`}
        data-testid="floating-call-button"
        className="group relative flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#22E568] text-white shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-transform duration-150 hover:scale-105 hover:bg-[#1ad15c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[58px] sm:w-[58px]"
      >
        <span
          dir="ltr"
          className="pointer-events-none absolute right-[calc(100%+10px)] hidden whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-surface tabular-nums opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          {COMPANY_INFO.whatsappDisplay}
        </span>
        <svg
          viewBox="0 0 24 24"
          className="h-7 w-7 fill-current sm:h-[30px] sm:w-[30px]"
          aria-hidden="true"
        >
          <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.07 21 3 13.93 3 5a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2Z" />
        </svg>
      </a>

      <a
        href={buildWhatsAppLink('السلام عليكم الطارش إكسبرس، أرغب بالاستفسار عن خدمات الكارليفت أو التوصيل.')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`تواصل واتساب مع الطارش إكسبرس على الرقم ${COMPANY_INFO.whatsappDisplay}`}
        title={`واتساب: ${COMPANY_INFO.whatsappDisplay}`}
        data-testid="floating-whatsapp-button"
        className="group relative flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[#4CD964] text-white shadow-[0_6px_18px_rgba(0,0,0,0.22)] transition-transform duration-150 hover:scale-105 hover:bg-[#3cc754] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:h-[58px] sm:w-[58px]"
      >
        <span
          dir="ltr"
          className="pointer-events-none absolute right-[calc(100%+10px)] hidden whitespace-nowrap rounded-lg bg-ink px-3 py-1.5 text-xs font-bold text-surface tabular-nums opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          {COMPANY_INFO.whatsappDisplay}
        </span>
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 fill-current sm:h-9 sm:w-9"
          aria-hidden="true"
        >
          <path d="M16.02 4C9.39 4 4 9.39 4 16.02c0 2.12.55 4.19 1.6 6.02L4 28l6.13-1.6a11.98 11.98 0 0 0 5.89 1.54h.01C22.65 27.94 28 22.55 28 15.92 28 12.71 26.75 9.69 24.49 7.42 22.22 5.15 19.22 4 16.02 4Zm0 21.74h-.01a9.8 9.8 0 0 1-5-1.37l-.36-.21-3.64.95.97-3.55-.23-.37a9.76 9.76 0 0 1-1.5-5.2c0-5.41 4.4-9.81 9.81-9.81 2.62 0 5.08 1.02 6.93 2.88a9.75 9.75 0 0 1 2.87 6.94c0 5.41-4.4 9.74-9.84 9.74Zm5.38-7.33c-.29-.15-1.74-.86-2.01-.96-.27-.1-.47-.15-.66.15-.2.29-.76.96-.93 1.15-.17.2-.34.22-.64.07-.29-.15-1.24-.46-2.37-1.46-.88-.78-1.47-1.75-1.64-2.04-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.2-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.91-2.18-.24-.57-.48-.5-.66-.51h-.56c-.2 0-.51.07-.78.37-.27.29-1.03 1.01-1.03 2.45 0 1.44 1.05 2.84 1.2 3.04.15.2 2.07 3.16 5.01 4.43.7.3 1.25.48 1.67.62.7.22 1.34.19 1.85.12.56-.08 1.74-.71 1.98-1.4.25-.69.25-1.28.17-1.4-.07-.12-.27-.2-.56-.34Z" />
        </svg>
      </a>
    </div>
  );
}
