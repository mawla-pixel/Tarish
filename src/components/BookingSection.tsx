import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, RotateCcw } from 'lucide-react';
import {
  BookingServiceType,
  COMPANY_INFO,
  TRIP_FREQUENCY_LABELS,
  TripFrequency,
  UAE_EMIRATES,
} from '../data/tarishData';
import {
  BookingFormInput,
  BookingValidationErrors,
  SavedBookingRecord,
  createSavedBookingRecord,
  validateBookingForm,
} from '../utils/booking';

const STORAGE_KEY = 'tarish_express_recent_bookings';

interface BookingSectionProps {
  preferredServiceType: BookingServiceType;
  preferredFromEmirateId: string;
}

function loadSavedBookings(): SavedBookingRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 3) : [];
  } catch {
    return [];
  }
}

export function BookingSection({
  preferredServiceType,
  preferredFromEmirateId,
}: BookingSectionProps) {
  const [form, setForm] = useState<BookingFormInput>({
    serviceType: preferredServiceType,
    frequency: 'monthly',
    fromEmirateId: preferredFromEmirateId || 'dubai',
    toEmirateId: 'sharjah',
    fullName: '',
    phone: '',
    pickupTime: '',
    notes: '',
  });
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [submittedRecord, setSubmittedRecord] = useState<SavedBookingRecord | null>(null);
  const [recentBookings, setRecentBookings] = useState<SavedBookingRecord[]>([]);

  useEffect(() => {
    setRecentBookings(loadSavedBookings());
  }, []);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      serviceType: preferredServiceType,
      frequency: preferredServiceType === 'delivery' ? 'express_same_day' : 'monthly',
    }));
  }, [preferredServiceType]);

  useEffect(() => {
    if (!preferredFromEmirateId) return;
    setForm((prev) => ({
      ...prev,
      fromEmirateId: preferredFromEmirateId,
    }));
  }, [preferredFromEmirateId]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateBookingForm(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const record = createSavedBookingRecord(form);
    setSubmittedRecord(record);

    const updated = [record, ...recentBookings].slice(0, 3);
    setRecentBookings(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota restrictions
    }
  };

  const handleReset = () => {
    setSubmittedRecord(null);
    setErrors({});
    setForm((prev) => ({
      ...prev,
      fullName: '',
      phone: '',
      pickupTime: '',
      notes: '',
    }));
  };

  return (
    <section id="booking" className="border-b border-line bg-surface py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              جهّز طلب الحجز وأرسله عبر واتساب
            </h2>
            <p className="mt-4 text-base leading-8 text-ink-secondary">
              أدخل تفاصيل الرحلة أو التوصيلة وسنقوم بتجهيز رسالة كاملة ومنظمة لإرسالها مباشرة إلى فريق {COMPANY_INFO.nameAr} على الرقم{' '}
              <span dir="ltr" className="font-bold text-ink tabular-nums">
                {COMPANY_INFO.whatsappDisplay}
              </span>
              .
            </p>

            <div className="mt-8 space-y-4 border-t border-line pt-6 text-sm text-ink-secondary">
              <div>
                <h3 className="font-display text-base font-bold text-ink">1. اختر نوع الخدمة والمسار</h3>
                <p className="mt-1 leading-6">حدد ما إذا كنت ترغب بخدمة توصيل ركاب أو توصيل طلبات وطرود مع اختيار إمارة الانطلاق وإمارة الوصول.</p>
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-ink">2. تأكيد سريع للتسعيرة والموعد</h3>
                <p className="mt-1 leading-6">يرد عليك فريقنا مباشرة عبر واتساب لتأكيد السعر المناسب وموعد الاستلام الدقيق.</p>
              </div>
            </div>

            {recentBookings.length > 0 && (
              <div className="mt-8 border-t border-line pt-6">
                <h3 className="text-sm font-bold text-ink">آخر الطلبات المحفوظة على جهازك</h3>
                <ul className="mt-3 divide-y divide-line">
                  {recentBookings.map((item) => (
                    <li key={item.reference} className="flex items-center justify-between gap-3 py-3 text-sm">
                      <div>
                        <p className="font-semibold text-ink">
                          {item.fromEmirateName} ← {item.toEmirateName}
                        </p>
                        <p className="text-xs text-ink-muted">
                          {item.serviceType === 'carlift' ? 'توصيل ركاب' : 'توصيل طلبات'} ·{' '}
                          <span dir="ltr" className="tabular-nums">
                            {item.reference}
                          </span>
                        </p>
                      </div>
                      <a
                        href={item.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 text-xs font-bold text-whatsapp hover:underline"
                      >
                        إعادة الإرسال
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-canvas p-6 sm:p-8">
              {submittedRecord ? (
                <div className="space-y-6" role="status" aria-live="polite">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-whatsapp" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-ink">
                        تم تجهيز طلبك بنجاح
                      </h3>
                      <p className="mt-1 text-sm text-ink-secondary">
                        رقم الطلب المرجعي:{' '}
                        <span dir="ltr" className="font-bold text-ink tabular-nums">
                          {submittedRecord.reference}
                        </span>
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-xl border border-line bg-surface p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-ink-muted">الخدمة</dt>
                      <dd className="mt-1 font-bold text-ink">
                        {submittedRecord.serviceType === 'carlift' ? 'توصيل ركاب' : 'توصيل طلبات وطرود'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">نوع الحجز</dt>
                      <dd className="mt-1 font-bold text-ink">
                        {TRIP_FREQUENCY_LABELS[submittedRecord.frequency]}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">المسار</dt>
                      <dd className="mt-1 font-bold text-ink">
                        من {submittedRecord.fromEmirateName} إلى {submittedRecord.toEmirateName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">رقم التواصل</dt>
                      <dd dir="ltr" className="mt-1 text-right font-bold text-ink tabular-nums">
                        {submittedRecord.phone}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-ink-muted">الاسم</dt>
                      <dd className="mt-1 font-bold text-ink">{submittedRecord.fullName}</dd>
                    </div>
                    {submittedRecord.pickupTime && (
                      <div>
                        <dt className="text-xs text-ink-muted">الوقت المفضل</dt>
                        <dd className="mt-1 font-semibold text-ink">{submittedRecord.pickupTime}</dd>
                      </div>
                    )}
                    {submittedRecord.notes && (
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-ink-muted">ملاحظات</dt>
                        <dd className="mt-1 text-ink-secondary">{submittedRecord.notes}</dd>
                      </div>
                    )}
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={submittedRecord.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-whatsapp px-6 py-3 text-base font-bold text-surface transition-colors hover:bg-whatsapp-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                    >
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                      <span>إرسال الطلب الآن عبر واتساب</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 py-3 text-sm font-bold text-ink transition-colors hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>طلب جديد</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <span className="mb-2 block text-sm font-bold text-ink">نوع الخدمة</span>
                    <div className="grid grid-cols-2 gap-2 rounded-lg bg-surface-muted p-1">
                      <button
                        type="button"
                        aria-pressed={form.serviceType === 'carlift'}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            serviceType: 'carlift',
                            frequency: 'monthly',
                          }))
                        }
                        className={`min-h-11 rounded-md px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark ${
                          form.serviceType === 'carlift'
                            ? 'bg-ink text-surface'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        توصيل ركاب
                      </button>
                      <button
                        type="button"
                        aria-pressed={form.serviceType === 'delivery'}
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            serviceType: 'delivery',
                            frequency: 'express_same_day',
                          }))
                        }
                        className={`min-h-11 rounded-md px-4 py-2 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark ${
                          form.serviceType === 'delivery'
                            ? 'bg-ink text-surface'
                            : 'text-ink-secondary hover:text-ink'
                        }`}
                      >
                        توصيل طلبات وطرود
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-from" className="mb-1.5 block text-sm font-semibold text-ink">
                        من إمارة
                      </label>
                      <select
                        id="booking-from"
                        value={form.fromEmirateId}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fromEmirateId: e.target.value }));
                          setErrors((prev) => ({ ...prev, fromEmirateId: undefined }));
                        }}
                        className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                      >
                        {UAE_EMIRATES.map((emirate) => (
                          <option key={emirate.id} value={emirate.id}>
                            {emirate.nameAr}
                          </option>
                        ))}
                      </select>
                      {errors.fromEmirateId && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fromEmirateId}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-to" className="mb-1.5 block text-sm font-semibold text-ink">
                        إلى إمارة
                      </label>
                      <select
                        id="booking-to"
                        value={form.toEmirateId}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, toEmirateId: e.target.value }));
                          setErrors((prev) => ({ ...prev, toEmirateId: undefined }));
                        }}
                        className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                      >
                        {UAE_EMIRATES.map((emirate) => (
                          <option key={emirate.id} value={emirate.id}>
                            {emirate.nameAr}
                          </option>
                        ))}
                      </select>
                      {errors.toEmirateId && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.toEmirateId}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-frequency" className="mb-1.5 block text-sm font-semibold text-ink">
                        نوع الاشتراك / التوصيل
                      </label>
                      <select
                        id="booking-frequency"
                        value={form.frequency}
                        onChange={(e) =>
                          setForm((prev) => ({ ...prev, frequency: e.target.value as TripFrequency }))
                        }
                        className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                      >
                        {(Object.keys(TRIP_FREQUENCY_LABELS) as TripFrequency[]).map((key) => (
                          <option key={key} value={key}>
                            {TRIP_FREQUENCY_LABELS[key]}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="booking-time" className="mb-1.5 block text-sm font-semibold text-ink">
                        الوقت المفضل (اختياري)
                      </label>
                      <input
                        id="booking-time"
                        type="text"
                        placeholder="مثال: 7:30 صباحاً"
                        value={form.pickupTime}
                        onChange={(e) => setForm((prev) => ({ ...prev, pickupTime: e.target.value }))}
                        className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="booking-name" className="mb-1.5 block text-sm font-semibold text-ink">
                        الاسم الكامل
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        required
                        placeholder="أدخل اسمك"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        aria-invalid={Boolean(errors.fullName)}
                        className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="booking-phone" className="mb-1.5 block text-sm font-semibold text-ink">
                        رقم الهاتف (الإمارات)
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        dir="ltr"
                        required
                        placeholder="0501234567"
                        value={form.phone}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, phone: e.target.value }));
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        className="min-h-11 w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-right text-sm text-ink tabular-nums placeholder:text-ink-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs font-medium text-red-700">{errors.phone}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="booking-notes" className="mb-1.5 block text-sm font-semibold text-ink">
                      تفاصيل المنطقة أو الطلب (اختياري)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="اذكر اسم المنطقة، عدد الركاب، أو وصف الطرد..."
                      value={form.notes}
                      onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                      className="w-full rounded-lg border border-line bg-surface px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none focus:ring-2 focus:ring-brand-gold/40"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-ink px-6 py-3 text-base font-bold text-surface transition-colors duration-150 hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-gold-dark"
                  >
                    <span>تجهيز طلب الحجز</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
