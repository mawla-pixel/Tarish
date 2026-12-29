import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppLink,
  createSavedBookingRecord,
  filterServicesByCategory,
  formatBookingWhatsAppMessage,
  isValidUaePhone,
  normalizeUaePhone,
  validateBookingForm,
} from './booking';
import { COMPANY_INFO, SERVICE_ITEMS } from '../data/tarishData';

test('normalizes UAE phone numbers from international and local formats', () => {
  assert.equal(normalizeUaePhone('+971 50 160 1068'), '0501601068');
  assert.equal(normalizeUaePhone('00971501601068'), '0501601068');
  assert.equal(normalizeUaePhone('971501601068'), '0501601068');
  assert.equal(normalizeUaePhone('050-160-1068'), '0501601068');
});

test('validates UAE mobile and landline numbers accurately', () => {
  assert.equal(isValidUaePhone('0501601068'), true);
  assert.equal(isValidUaePhone('+971551234567'), true);
  assert.equal(isValidUaePhone('041234567'), true);
  assert.equal(isValidUaePhone('12345'), false);
  assert.equal(isValidUaePhone('050123'), false);
});

test('validateBookingForm rejects empty required fields with Arabic errors', () => {
  const errors = validateBookingForm({
    serviceType: 'carlift',
    frequency: 'monthly',
    fromEmirateId: '',
    toEmirateId: 'dubai',
    fullName: '',
    phone: 'bad',
    pickupTime: '',
    notes: '',
  });

  assert.ok(errors.fullName);
  assert.ok(errors.phone);
  assert.ok(errors.fromEmirateId);
  assert.equal(errors.toEmirateId, undefined);
});

test('filterServicesByCategory returns matching services only', () => {
  const all = filterServicesByCategory(SERVICE_ITEMS, 'all');
  const carlift = filterServicesByCategory(SERVICE_ITEMS, 'carlift');
  const delivery = filterServicesByCategory(SERVICE_ITEMS, 'delivery');

  assert.equal(all.length, SERVICE_ITEMS.length);
  assert.ok(carlift.length > 0 && carlift.every((item) => item.category === 'carlift'));
  assert.ok(delivery.length > 0 && delivery.every((item) => item.category === 'delivery'));
});

test('buildWhatsAppLink points directly to Tarish Express number and encodes text', () => {
  assert.equal(buildWhatsAppLink(), COMPANY_INFO.whatsappUrl);
  const url = buildWhatsAppLink('مرحبا الطارش إكسبرس');
  assert.ok(url.startsWith('https://wa.me/+971501601068?text='));
  assert.ok(decodeURIComponent(url.split('?text=')[1]).includes('الطارش إكسبرس'));
});

test('createSavedBookingRecord creates complete summary with normalized phone and WhatsApp link', () => {
  const record = createSavedBookingRecord(
    {
      serviceType: 'delivery',
      frequency: 'express_same_day',
      fromEmirateId: 'sharjah',
      toEmirateId: 'abudhabi',
      fullName: 'أحمد محمد',
      phone: '+971 50 123 4567',
      pickupTime: '10:00 صباحاً',
      notes: 'طرد متوسط الحجم',
    },
    new Date(1700000123456),
  );

  assert.equal(record.reference, 'TE-23456');
  assert.equal(record.phone, '0501234567');
  assert.equal(record.fromEmirateName, 'الشارقة');
  assert.equal(record.toEmirateName, 'أبوظبي');
  assert.ok(record.whatsappUrl.startsWith('https://wa.me/+971501601068?text='));

  const message = formatBookingWhatsAppMessage(record, record.reference);
  assert.ok(message.includes('الشارقة'));
  assert.ok(message.includes('أبوظبي'));
  assert.ok(message.includes('TE-23456'));
  assert.ok(!/كارل?فت/.test(message));
});

test('user-facing data and booking messages never contain the removed carlift wording', async () => {
  const { KEY_HIGHLIGHTS, MEDIA_GALLERY_ITEMS, UAE_EMIRATES } = await import('../data/tarishData');
  const forbidden = /كارل?ي?فت|كار\s*لي?فت/;

  const combinedText = [
    ...KEY_HIGHLIGHTS.map((h) => `${h.label} ${h.value}`),
    ...MEDIA_GALLERY_ITEMS.map((m) => `${m.title} ${m.caption} ${m.alt}`),
    ...SERVICE_ITEMS.map((s) => `${s.title} ${s.summary} ${s.details} ${s.imageAlt} ${s.whatsappPrompt}`),
    ...UAE_EMIRATES.map((e) => `${e.regionLabel} ${e.summary} ${e.deliveryScope}`),
    formatBookingWhatsAppMessage({
      serviceType: 'carlift',
      frequency: 'monthly',
      fromEmirateId: 'dubai',
      toEmirateId: 'sharjah',
      fullName: 'سارة علي',
      phone: '0501601068',
      pickupTime: '8:00 صباحاً',
      notes: '',
    }),
  ].join('\n');

  assert.equal(forbidden.test(combinedText), false);
});

