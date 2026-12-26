import {
  BookingServiceType,
  COMPANY_INFO,
  ServiceCategory,
  ServiceItem,
  TRIP_FREQUENCY_LABELS,
  TripFrequency,
  UAE_EMIRATES,
} from '../data/tarishData';

export interface BookingFormInput {
  serviceType: BookingServiceType;
  frequency: TripFrequency;
  fromEmirateId: string;
  toEmirateId: string;
  fullName: string;
  phone: string;
  pickupTime: string;
  notes: string;
}

export interface BookingValidationErrors {
  fullName?: string;
  phone?: string;
  fromEmirateId?: string;
  toEmirateId?: string;
}

export interface SavedBookingRecord extends BookingFormInput {
  reference: string;
  createdAtIso: string;
  whatsappUrl: string;
  fromEmirateName: string;
  toEmirateName: string;
}

export function normalizeUaePhone(raw: string): string {
  const digits = raw.replace(/[^\d+]/g, '').replace(/(?!^)\+/g, '');
  if (digits.startsWith('+971')) {
    return `0${digits.slice(4)}`;
  }
  if (digits.startsWith('00971')) {
    return `0${digits.slice(5)}`;
  }
  if (digits.startsWith('971') && digits.length >= 11) {
    return `0${digits.slice(3)}`;
  }
  return digits;
}

export function isValidUaePhone(raw: string): boolean {
  const normalized = normalizeUaePhone(raw);
  return /^05\d{8}$/.test(normalized) || /^0[234679]\d{7}$/.test(normalized);
}

export function validateBookingForm(input: BookingFormInput): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'يرجى إدخال الاسم الكامل.';
  }

  if (!input.phone.trim()) {
    errors.phone = 'يرجى إدخال رقم الهاتف للتواصل.';
  } else if (!isValidUaePhone(input.phone)) {
    errors.phone = 'يرجى إدخال رقم إماراتي صحيح (مثال: 0501234567).';
  }

  const validEmirateIds = new Set(UAE_EMIRATES.map((e) => e.id));
  if (!input.fromEmirateId || !validEmirateIds.has(input.fromEmirateId)) {
    errors.fromEmirateId = 'يرجى اختيار إمارة الانطلاق أو الاستلام.';
  }
  if (!input.toEmirateId || !validEmirateIds.has(input.toEmirateId)) {
    errors.toEmirateId = 'يرجى اختيار إمارة الوصول أو التسليم.';
  }

  return errors;
}

export function getEmirateNameById(id: string): string {
  return UAE_EMIRATES.find((item) => item.id === id)?.nameAr ?? id;
}

export function filterServicesByCategory(
  services: ServiceItem[],
  category: ServiceCategory,
): ServiceItem[] {
  if (category === 'all') {
    return services;
  }
  return services.filter((service) => service.category === category);
}

export function buildWhatsAppLink(message?: string): string {
  if (!message || !message.trim()) {
    return COMPANY_INFO.whatsappUrl;
  }
  return `${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(message.trim())}`;
}

export function formatBookingWhatsAppMessage(input: BookingFormInput, reference?: string): string {
  const serviceLabel = input.serviceType === 'carlift' ? 'كارليفت (نقل ركاب)' : 'توصيل طلبات وطرود';
  const fromName = getEmirateNameById(input.fromEmirateId);
  const toName = getEmirateNameById(input.toEmirateId);
  const freqLabel = TRIP_FREQUENCY_LABELS[input.frequency];
  const phoneNormalized = normalizeUaePhone(input.phone) || input.phone.trim();

  const lines = [
    `السلام عليكم ${COMPANY_INFO.nameAr} (${COMPANY_INFO.nameEn})`,
    reference ? `رقم الطلب: ${reference}` : null,
    `الخدمة: ${serviceLabel}`,
    `نوع الحجز: ${freqLabel}`,
    `من: ${fromName}`,
    `إلى: ${toName}`,
    input.pickupTime.trim() ? `الوقت المفضل: ${input.pickupTime.trim()}` : null,
    `الاسم: ${input.fullName.trim()}`,
    `رقم الهاتف: ${phoneNormalized}`,
    input.notes.trim() ? `ملاحظات: ${input.notes.trim()}` : null,
  ].filter((line): line is string => Boolean(line));

  return lines.join('\n');
}

export function createBookingReference(timestampMs: number): string {
  const tail = String(Math.abs(Math.floor(timestampMs))).slice(-5);
  return `TE-${tail}`;
}

export function createSavedBookingRecord(
  input: BookingFormInput,
  now: Date = new Date(),
): SavedBookingRecord {
  const reference = createBookingReference(now.getTime());
  const message = formatBookingWhatsAppMessage(input, reference);
  return {
    ...input,
    phone: normalizeUaePhone(input.phone),
    fullName: input.fullName.trim(),
    pickupTime: input.pickupTime.trim(),
    notes: input.notes.trim(),
    reference,
    createdAtIso: now.toISOString(),
    whatsappUrl: buildWhatsAppLink(message),
    fromEmirateName: getEmirateNameById(input.fromEmirateId),
    toEmirateName: getEmirateNameById(input.toEmirateId),
  };
}
