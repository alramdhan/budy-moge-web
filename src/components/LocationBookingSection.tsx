import {
  Check,
  CheckCircle2,
  Compass,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import {motion} from 'motion/react';
import {FormEvent, useEffect, useState} from 'react';
import {
  BookingFormInput,
  SHOP_INFO,
  buildMapsSearchUrl,
  buildWhatsAppUrl,
  validateBookingInput,
} from '../utils/workshopLogic';

interface LocationBookingSectionProps {
  selectedService: string;
}

const SERVICE_OPTIONS = [
  'Servis Berkala & Tune-Up',
  'Diagnostik EFI & Kelistrikan',
  'Custom Build & Exhaust Setup',
  'Konsultasi Parts & Apparel',
  'Persiapan Touring & Inspeksi Rem',
];

export function LocationBookingSection({
  selectedService,
}: LocationBookingSectionProps) {
  const [copiedField, setCopiedField] = useState<'address' | 'pluscode' | null>(
    null,
  );

  const [booking, setBooking] = useState<BookingFormInput>({
    riderName: '',
    whatsapp: '',
    bikeModel: '',
    serviceType: selectedService || SERVICE_OPTIONS[0],
    preferredDate: '',
    notes: '',
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof BookingFormInput, string>>
  >({});
  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingFormInput | null>(null);

  useEffect(() => {
    if (selectedService) {
      setBooking((prev) => ({...prev, serviceType: selectedService}));
    }
  }, [selectedService]);

  const handleCopy = async (text: string, field: 'address' | 'pluscode') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback still acknowledges user intent when clipboard permission is restricted
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingInput(booking);
    if (!validation.valid) {
      setErrors(validation.errors);
      setConfirmedBooking(null);
      return;
    }

    setErrors({});
    setConfirmedBooking({...booking});
  };

  const mapsUrl = buildMapsSearchUrl(SHOP_INFO.plusCode);

  return (
    <section
      id="lokasi"
      className="scroll-mt-20 border-b border-white/8 bg-[#0E0E10] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D97706]">
                Lokasi & Kontak
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
                Singgah ke Bengkel di Ciawi, Bogor
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#A19E95]">
                Akses mudah dari gerbang Tol Ciawi maupun jalur wisata Puncak.
                Silakan hubungi telepon bengkel sebelum datang untuk kepastian
                slot lift motor Anda.
              </p>

              <div className="mt-8 space-y-6 rounded-xl border border-white/10 bg-[#131316] p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-[#A19E95]">
                    <MapPin className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                    <span>Alamat Bengkel</span>
                  </div>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[#F4F3EF]">
                    {SHOP_INFO.address}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(SHOP_INFO.address, 'address')}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#D97706] transition-colors hover:text-[#F4F3EF] cursor-pointer"
                  >
                    {copiedField === 'address' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Alamat tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin alamat</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border-t border-white/8 pt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#A19E95]">
                    <Compass className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                    <span>Plus Code Lokasi</span>
                  </div>
                  <p className="mt-2 font-mono text-sm font-medium text-[#F4F3EF]">
                    {SHOP_INFO.plusCode}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopy(SHOP_INFO.plusCode, 'pluscode')}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#D97706] transition-colors hover:text-[#F4F3EF] cursor-pointer"
                  >
                    {copiedField === 'pluscode' ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Plus Code tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Plus Code</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="border-t border-white/8 pt-5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#A19E95]">
                    <Phone className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                    <span>Telepon & WhatsApp Bengkel</span>
                  </div>
                  <a
                    href={`tel:${SHOP_INFO.phoneRaw}`}
                    className="mt-2 inline-block font-mono text-lg font-medium text-[#F4F3EF] transition-colors hover:text-[#D97706] tabular-nums"
                  >
                    {SHOP_INFO.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs text-[#A19E95]">
                    {SHOP_INFO.hoursSummary} · {SHOP_INFO.sundayNote}
                  </p>
                </div>

                <div className="border-t border-white/8 pt-5">
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-md border border-white/15 px-4 py-2.5 text-sm font-medium text-[#F4F3EF] transition-colors hover:border-[#D97706]/60 hover:bg-white/5"
                  >
                    <span>Buka di Google Maps</span>
                    <ExternalLink className="h-4 w-4 text-[#D97706]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            id="reservasi"
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="scroll-mt-24 lg:col-span-7"
          >
            <div className="rounded-xl border border-white/10 bg-[#131316] p-6 md:p-8">
              <p className="text-xs font-semibold tracking-wider text-[#D97706]">
                Reservasi Servis
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F4F3EF] md:text-3xl">
                Jadwalkan Pengecekan Unit Anda
              </h3>
              <p className="mt-2 text-sm text-[#A19E95]">
                Lengkapi data motor di bawah ini untuk menyiapkan ringkasan
                antrean servis dan terhubung langsung ke WhatsApp bengkel.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-medium text-[#D6D3CD]"
                    >
                      Nama Lengkap
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      value={booking.riderName}
                      onChange={(e) =>
                        setBooking((prev) => ({...prev, riderName: e.target.value}))
                      }
                      placeholder="Nama lengkap Anda"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                    />
                    {errors.riderName && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.riderName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-wa"
                      className="block text-xs font-medium text-[#D6D3CD]"
                    >
                      Nomor WhatsApp
                    </label>
                    <input
                      id="booking-wa"
                      type="tel"
                      value={booking.whatsapp}
                      onChange={(e) =>
                        setBooking((prev) => ({...prev, whatsapp: e.target.value}))
                      }
                      placeholder="0857-xxxx-xxxx"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 font-mono text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                    />
                    {errors.whatsapp && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-bike"
                      className="block text-xs font-medium text-[#D6D3CD]"
                    >
                      Model Harley / Moge
                    </label>
                    <input
                      id="booking-bike"
                      type="text"
                      value={booking.bikeModel}
                      onChange={(e) =>
                        setBooking((prev) => ({...prev, bikeModel: e.target.value}))
                      }
                      placeholder="Mis. Road King / Sportster 1200"
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                    />
                    {errors.bikeModel && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.bikeModel}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-medium text-[#D6D3CD]"
                    >
                      Jenis Layanan
                    </label>
                    <select
                      id="booking-service"
                      value={booking.serviceType}
                      onChange={(e) =>
                        setBooking((prev) => ({
                          ...prev,
                          serviceType: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] focus:border-[#D97706] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.serviceType && (
                      <p className="mt-1 text-xs text-red-400">
                        {errors.serviceType}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-medium text-[#D6D3CD]"
                  >
                    Rencana Tanggal Kunjungan (Opsional)
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={booking.preferredDate}
                    onChange={(e) =>
                      setBooking((prev) => ({
                        ...prev,
                        preferredDate: e.target.value,
                      }))
                    }
                    className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 font-mono text-sm text-[#F4F3EF] focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-medium text-[#D6D3CD]"
                  >
                    Keluhan / Catatan Tambahan (Opsional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={booking.notes}
                    onChange={(e) =>
                      setBooking((prev) => ({...prev, notes: e.target.value}))
                    }
                    placeholder="Contoh: Mesin terasa brebet di putaran bawah atau ingin cek ukuran jaket kulit..."
                    className="mt-1.5 w-full rounded-md border border-white/12 bg-[#0B0B0C] px-3.5 py-2.5 text-sm text-[#F4F3EF] placeholder:text-[#6E6B64] focus:border-[#D97706] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#A19E95]">
                    Konfirmasi jadwal diteruskan langsung ke {SHOP_INFO.phoneDisplay}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D97706] px-6 py-2.5 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-[#E58A1E] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F3EF]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Buat Ringkasan Reservasi</span>
                  </button>
                </div>
              </form>

              {confirmedBooking && (
                <div
                  role="status"
                  className="mt-6 rounded-lg border border-[#D97706]/40 bg-[#0B0B0C] p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#D97706]"
                      aria-hidden="true"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-[#F4F3EF]">
                        Ringkasan Reservasi Siap Dikirim
                      </h4>
                      <p className="mt-1 text-xs text-[#A19E95]">
                        {confirmedBooking.riderName} · {confirmedBooking.bikeModel}{' '}
                        · {confirmedBooking.serviceType}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={buildWhatsAppUrl(
                            SHOP_INFO.phoneRaw,
                            confirmedBooking,
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-2 rounded-md bg-[#D97706] px-4 py-2 text-xs font-semibold text-[#0B0B0C] transition-colors hover:bg-[#E58A1E]"
                        >
                          <span>Kirim via WhatsApp ({SHOP_INFO.phoneDisplay})</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setConfirmedBooking(null)}
                          className="min-h-[40px] rounded-md border border-white/12 px-3 py-2 text-xs font-medium text-[#A19E95] hover:text-[#F4F3EF] cursor-pointer"
                        >
                          Ubah Data
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
