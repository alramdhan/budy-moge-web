export type ServiceCategory = 'all' | 'engine' | 'custom' | 'apparel';

export interface ReviewItem {
  id: string;
  author: string;
  bikeModel: string;
  category: Exclude<ServiceCategory, 'all'>;
  rating: number;
  dateLabel: string;
  comment: string;
  serviceDone: string;
}

export interface ReviewStats {
  total: number;
  average: number;
  distribution: Array<{stars: number; count: number; percentage: number}>;
}

export interface ReviewFormInput {
  author: string;
  bikeModel: string;
  category: Exclude<ServiceCategory, 'all'>;
  rating: number;
  comment: string;
}

export interface ReviewValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ReviewFormInput, string>>;
}

export interface BookingFormInput {
  riderName: string;
  whatsapp: string;
  bikeModel: string;
  serviceType: string;
  preferredDate: string;
  notes: string;
}

export interface BookingValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof BookingFormInput, string>>;
}

export const SHOP_INFO = {
  name: 'Budy moge Harley',
  category: 'Motorcycle repair shop',
  aboutTagline:
    'Legendary brand of American motorcycles, plus apparel & more at some branches.',
  address:
    'Jl. Karakal No.25, Jambu Luwuk, Kec. Ciawi, Kabupaten Bogor, Jawa Barat 16720',
  phoneDisplay: '0857-8176-2627',
  phoneRaw: '6285781762627',
  plusCode: '8V5Q+36 Jambu Luwuk, Bogor Regency, West Java',
  hoursSummary: 'Senin – Sabtu · 09:00 – 18:00 WIB',
  sundayNote: 'Minggu · Riding & Janji Temu Khusus',
} as const;

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Raka Mahendra',
    bikeModel: 'Harley-Davidson Sportster Forty-Eight 1200',
    category: 'engine',
    rating: 5,
    dateLabel: 'Oktober 2026',
    serviceDone: 'Tune-Up & Kalibrasi Injeksi',
    comment:
      'Tarikan V-Twin balik padat dan suhu mesin jauh lebih stabil waktu macet arah Puncak. Mekaniknya paham detail karakter mesin American cruiser, pengerjaan rapi tanpa ribet.',
  },
  {
    id: 'rev-2',
    author: 'Dimas Prawira',
    bikeModel: 'Harley-Davidson Road Glide Special',
    category: 'custom',
    rating: 5,
    dateLabel: 'September 2026',
    serviceDone: 'Setup Knalpot & Handlebar Touring',
    comment:
      'Pemasangan stang dan penyesuaian kabel rem presisi banget. Suara knalpot nge-bass bulat khas elang jalanan, posisi riding jauh lebih nyaman buat turing lintas Jawa.',
  },
  {
    id: 'rev-3',
    author: 'Hendra Wijaya',
    bikeModel: 'Harley-Davidson Fat Boy 114',
    category: 'engine',
    rating: 5,
    dateLabel: 'Agustus 2026',
    serviceDone: 'Servis Berkala & Penggantian Oli Primer',
    comment:
      'Bengkel moge paling tenang di kawasan Ciawi. Semua komponen dicek satu per satu pakai kunci torsi standar, transparansi part jelas sebelum dipasang.',
  },
  {
    id: 'rev-4',
    author: 'Satria Nugroho',
    bikeModel: 'Harley-Davidson Street Bob',
    category: 'apparel',
    rating: 4,
    dateLabel: 'Juli 2026',
    serviceDone: 'Jaket Kulit & Perlengkapan Touring',
    comment:
      'Selain servis rutin sebelum sunmori ke Jambu Luwuk, sekalian ambil sarung tangan kulit dan helm. Pilihan apparel-nya clean, cocok buat anak motor yang suka gaya minimalis.',
  },
];

export const CATEGORY_LABELS: Record<ServiceCategory, string> = {
  all: 'Semua Ulasan',
  engine: 'Engine & Tune-Up',
  custom: 'Custom & Restoration',
  apparel: 'Apparel & Parts',
};

export function calculateReviewStats(reviews: ReviewItem[]): ReviewStats {
  const total = reviews.length;
  const counts = new Map<number, number>([
    [5, 0],
    [4, 0],
    [3, 0],
    [2, 0],
    [1, 0],
  ]);

  if (total === 0) {
    return {
      total: 0,
      average: 0,
      distribution: [5, 4, 3, 2, 1].map((stars) => ({
        stars,
        count: 0,
        percentage: 0,
      })),
    };
  }

  let sum = 0;
  for (const item of reviews) {
    const clamped = Math.min(5, Math.max(1, Math.round(item.rating)));
    sum += clamped;
    counts.set(clamped, (counts.get(clamped) ?? 0) + 1);
  }

  const average = Math.round((sum / total) * 10) / 10;
  const distribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = counts.get(stars) ?? 0;
    return {
      stars,
      count,
      percentage: Math.round((count / total) * 100),
    };
  });

  return {total, average, distribution};
}

export function filterReviews(
  reviews: ReviewItem[],
  category: ServiceCategory,
): ReviewItem[] {
  if (category === 'all') {
    return reviews;
  }
  return reviews.filter((review) => review.category === category);
}

export function validateReviewInput(
  input: ReviewFormInput,
): ReviewValidationResult {
  const errors: Partial<Record<keyof ReviewFormInput, string>> = {};

  if (input.author.trim().length < 2) {
    errors.author = 'Masukkan nama Anda (minimal 2 karakter).';
  }
  if (input.bikeModel.trim().length < 3) {
    errors.bikeModel = 'Cantumkan tipe motor (mis. Sportster 883, Road King).';
  }
  if (!Number.isFinite(input.rating) || input.rating < 1 || input.rating > 5) {
    errors.rating = 'Pilih rating antara 1 sampai 5 bintang.';
  }
  if (input.comment.trim().length < 12) {
    errors.comment = 'Tuliskan pengalaman servis minimal 12 karakter.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function normalizeIndonesianPhone(rawPhone: string): string {
  const digits = rawPhone.replace(/\D/g, '');
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`;
  }
  if (digits.startsWith('62')) {
    return digits;
  }
  return digits;
}

export function validateBookingInput(
  input: BookingFormInput,
): BookingValidationResult {
  const errors: Partial<Record<keyof BookingFormInput, string>> = {};

  if (input.riderName.trim().length < 2) {
    errors.riderName = 'Nama rider wajib diisi.';
  }

  const normalizedPhone = input.whatsapp.replace(/[\s\-()]/g, '');
  if (!/^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(normalizedPhone)) {
    errors.whatsapp =
      'Masukkan nomor WhatsApp Indonesia yang valid (contoh: 085781762627).';
  }

  if (input.bikeModel.trim().length < 3) {
    errors.bikeModel = 'Isi model motor Anda (contoh: Harley Softail / Fat Bob).';
  }

  if (!input.serviceType.trim()) {
    errors.serviceType = 'Pilih jenis layanan bengkel.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildWhatsAppUrl(
  shopPhoneRaw: string,
  booking: BookingFormInput,
): string {
  const lines = [
    `Halo Budy moge Harley, saya ingin konsultasi/reservasi servis:`,
    `- Nama: ${booking.riderName.trim()}`,
    `- No. WA: ${booking.whatsapp.trim()}`,
    `- Unit Motor: ${booking.bikeModel.trim()}`,
    `- Layanan: ${booking.serviceType.trim()}`,
  ];

  if (booking.preferredDate.trim()) {
    lines.push(`- Rencana Kunjungan: ${booking.preferredDate.trim()}`);
  }
  if (booking.notes.trim()) {
    lines.push(`- Catatan: ${booking.notes.trim()}`);
  }

  const text = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${shopPhoneRaw}?text=${text}`;
}

export function buildMapsSearchUrl(plusCodeOrAddress: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(plusCodeOrAddress)}`;
}
