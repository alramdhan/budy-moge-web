import assert from 'node:assert/strict';
import test from 'node:test';
import {
  INITIAL_REVIEWS,
  SHOP_INFO,
  buildMapsSearchUrl,
  buildWhatsAppUrl,
  calculateReviewStats,
  filterReviews,
  normalizeIndonesianPhone,
  validateBookingInput,
  validateReviewInput,
} from './workshopLogic';

test('SHOP_INFO preserves exact required workshop metadata', () => {
  assert.equal(SHOP_INFO.name, 'Budy moge Harley');
  assert.equal(SHOP_INFO.category, 'Motorcycle repair shop');
  assert.equal(
    SHOP_INFO.aboutTagline,
    'Legendary brand of American motorcycles, plus apparel & more at some branches.',
  );
  assert.equal(
    SHOP_INFO.address,
    'Jl. Karakal No.25, Jambu Luwuk, Kec. Ciawi, Kabupaten Bogor, Jawa Barat 16720',
  );
  assert.equal(SHOP_INFO.phoneDisplay, '0857-8176-2627');
  assert.equal(
    SHOP_INFO.plusCode,
    '8V5Q+36 Jambu Luwuk, Bogor Regency, West Java',
  );
});

test('calculateReviewStats computes accurate average and distribution', () => {
  const stats = calculateReviewStats(INITIAL_REVIEWS);
  assert.equal(stats.total, 4);
  assert.equal(stats.average, 4.8);
  const fiveStar = stats.distribution.find((d) => d.stars === 5);
  const fourStar = stats.distribution.find((d) => d.stars === 4);
  assert.equal(fiveStar?.count, 3);
  assert.equal(fiveStar?.percentage, 75);
  assert.equal(fourStar?.count, 1);
  assert.equal(fourStar?.percentage, 25);
});

test('calculateReviewStats handles empty list gracefully', () => {
  const stats = calculateReviewStats([]);
  assert.equal(stats.total, 0);
  assert.equal(stats.average, 0);
  assert.equal(stats.distribution.length, 5);
});

test('filterReviews filters by category and returns all when selected', () => {
  assert.equal(filterReviews(INITIAL_REVIEWS, 'all').length, 4);
  assert.equal(filterReviews(INITIAL_REVIEWS, 'engine').length, 2);
  assert.equal(filterReviews(INITIAL_REVIEWS, 'custom').length, 1);
  assert.equal(filterReviews(INITIAL_REVIEWS, 'apparel').length, 1);
});

test('validateReviewInput catches missing/short fields and accepts valid input', () => {
  const invalid = validateReviewInput({
    author: 'A',
    bikeModel: 'HD',
    category: 'engine',
    rating: 0,
    comment: 'Bagus',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.author);
  assert.ok(invalid.errors.bikeModel);
  assert.ok(invalid.errors.rating);
  assert.ok(invalid.errors.comment);

  const valid = validateReviewInput({
    author: 'Bagas Prakoso',
    bikeModel: 'Harley-Davidson Breakout',
    category: 'custom',
    rating: 5,
    comment: 'Pengerjaan presisi, motor langsung siap turing ke Puncak.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('validateBookingInput validates Indonesian WhatsApp numbers and required fields', () => {
  const bad = validateBookingInput({
    riderName: '',
    whatsapp: '12345',
    bikeModel: '',
    serviceType: '',
    preferredDate: '',
    notes: '',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.riderName);
  assert.ok(bad.errors.whatsapp);
  assert.ok(bad.errors.bikeModel);
  assert.ok(bad.errors.serviceType);

  const good = validateBookingInput({
    riderName: 'Yuda Pratama',
    whatsapp: '0857-8176-2627',
    bikeModel: 'Harley-Davidson Iron 883',
    serviceType: 'Servis Berkala & Tune-Up',
    preferredDate: '2026-11-28',
    notes: 'Cek rem depan',
  });
  assert.equal(good.valid, true);
});

test('phone normalization and URL builders format cleanly', () => {
  assert.equal(normalizeIndonesianPhone('0857-8176-2627'), '6285781762627');
  const waUrl = buildWhatsAppUrl('6285781762627', {
    riderName: 'Arif',
    whatsapp: '081234567890',
    bikeModel: 'Sportster S',
    serviceType: 'Tune-Up',
    preferredDate: '',
    notes: '',
  });
  assert.match(waUrl, /^https:\/\/wa\.me\/6285781762627\?text=/);
  assert.match(decodeURIComponent(waUrl), /Sportster S/);

  const mapUrl = buildMapsSearchUrl(SHOP_INFO.plusCode);
  assert.match(mapUrl, /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&query=/);
});
