import {ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {SHOP_INFO} from '../utils/workshopLogic';
import {ImageFrame} from './ImageFrame';
import WorkshopEngine01 from '/src/assets/images/workshop_precision_engine_1795660606549.jpg';
import RiderApparel01 from '/src/assets/images/rider_apparel_corner_1795660607239.jpg';

interface OverviewSectionProps {
  averageRating: number;
  totalReviews: number;
  onSelectService: (serviceName: string) => void;
}

const CAPABILITIES = [
  {
    index: '01.',
    title: 'Perawatan Berkala & Engine Tune-Up',
    serviceValue: 'Servis Berkala & Tune-Up',
    summary:
      'Ganti oli mesin, primary, transmisi, kalibrasi pengapian, serta inspeksi torsi baut standar pabrikan untuk mesin Twin Cam, Milwaukee-Eight, dan Evolution.',
    spec: 'Interval 5.000 km · Torque Spec OEM',
  },
  {
    index: '02.',
    title: 'Diagnostik EFI & Kelistrikan Moge',
    serviceValue: 'Diagnostik EFI & Kelistrikan',
    summary:
      'Penelusuran sensor, modul pengisian daya, aki berkapasitas tinggi, dan pemetaan ulang injeksi agar mesin tetap dingin saat melaju di jalur menanjak Puncak.',
    spec: 'Voltase & Sensor Calibration',
  },
  {
    index: '03.',
    title: 'Custom Setup, Knalpot & Handling',
    serviceValue: 'Custom Build & Exhaust Setup',
    summary:
      'Penyetelan ergonomi stang, suspensi touring, pengereman cakram ganda, hingga pemasangan sistem pembuangan berkarakter bass yang halus namun berwibawa.',
    spec: 'Ergonomi Turing & Performa',
  },
  {
    index: '04.',
    title: 'Apparel, Helm & Aksesori Pengendara',
    serviceValue: 'Konsultasi Parts & Apparel',
    summary:
      'Perlengkapan berkendara pilihan mulai dari jaket kulit, sarung tangan pelindung, helm open-face, hingga suku cadang fast-moving untuk persiapan sunmori.',
    spec: 'Gear Kulit & Suku Cadang Pilihan',
  },
];

export function OverviewSection({
  averageRating,
  totalReviews,
  onSelectService,
}: OverviewSectionProps) {
  return (
    <section
      id="overview"
      className="scroll-mt-20 border-b border-white/8 bg-[#0B0B0C] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{opacity: 0, y: 18}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.15}}
          transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
          className="grid grid-cols-1 gap-8 border-b border-white/10 pb-12 lg:grid-cols-12"
        >
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wider text-[#D97706]">
              Overview
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
              {SHOP_INFO.name} — {SHOP_INFO.category}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <p className="text-base leading-relaxed text-[#D6D3CD]">
              {SHOP_INFO.aboutTagline}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#A19E95]">
              Berlokasi strategis di jalur Jambu Luwuk, Ciawi — persinggahan
              ideal sebelum maupun selepas perjalanan menanjak menuju kawasan
              Puncak dan Bogor Selatan. Setiap unit ditangani secara teliti
              dengan transparansi diagnosa dan ruang bengkel yang tertib.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/8 pt-6 sm:grid-cols-4">
              <div>
                <p className="text-xs text-[#A19E95]">Rating Bengkel</p>
                <p className="mt-1 font-mono text-lg font-medium text-[#F4F3EF] tabular-nums">
                  {averageRating > 0 ? `${averageRating} / 5.0` : 'Baru'}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A19E95]">Ulasan Rider</p>
                <p className="mt-1 font-mono text-lg font-medium text-[#F4F3EF] tabular-nums">
                  {totalReviews} terdata
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A19E95]">Plus Code</p>
                <p className="mt-1 font-mono text-sm font-medium text-[#F4F3EF] tabular-nums">
                  8V5Q+36
                </p>
              </div>
              <div>
                <p className="text-xs text-[#A19E95]">Kontak Langsung</p>
                <p className="mt-1 font-mono text-sm font-medium text-[#D97706] tabular-nums">
                  {SHOP_INFO.phoneDisplay}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <div id="layanan" className="scroll-mt-24 pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#D97706]">
                Layanan Bengkel
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-[#F4F3EF] md:text-3xl">
                Standar Kerja Mekanik & Perlengkapan Rider
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#A19E95]">
              Pilih layanan di bawah untuk langsung menjadwalkan pemeriksaan
              unit Anda bersama mekanik kami.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#131316] lg:col-span-7"
            >
              <div className="grid h-full grid-cols-1 md:grid-cols-12">
                <div className="min-h-[220px] md:col-span-6">
                  <ImageFrame
                    src={WorkshopEngine01}
                    alt="Mekanik menyetel torsi mesin V-Twin Harley-Davidson dengan kunci torsi presisi"
                    fallbackTitle="Precision V-Twin Tuning"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:col-span-6">
                  <div>
                    <p className="text-xs font-medium text-[#D97706]">
                      {CAPABILITIES[0].index}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-bold text-[#F4F3EF]">
                      {CAPABILITIES[0].title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5B1A8]">
                      {CAPABILITIES[0].summary}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/8 pt-4">
                    <p className="font-mono text-xs text-[#A19E95]">
                      {CAPABILITIES[0].spec}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectService(CAPABILITIES[0].serviceValue)}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D97706] transition-colors hover:text-[#F4F3EF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                    >
                      <span>Booking layanan ini</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131316] p-6 lg:col-span-5"
            >
              <div>
                <p className="text-xs font-medium text-[#D97706]">
                  {CAPABILITIES[1].index}
                </p>
                <h4 className="mt-2 font-display text-2xl font-bold text-[#F4F3EF]">
                  {CAPABILITIES[1].title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#B5B1A8]">
                  {CAPABILITIES[1].summary}
                </p>
              </div>
              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="font-mono text-xs text-[#A19E95]">
                  {CAPABILITIES[1].spec}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(CAPABILITIES[1].serviceValue)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D97706] transition-colors hover:text-[#F4F3EF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <span>Booking layanan ini</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1]}}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#131316] p-6 lg:col-span-5"
            >
              <div>
                <p className="text-xs font-medium text-[#D97706]">
                  {CAPABILITIES[2].index}
                </p>
                <h4 className="mt-2 font-display text-2xl font-bold text-[#F4F3EF]">
                  {CAPABILITIES[2].title}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#B5B1A8]">
                  {CAPABILITIES[2].summary}
                </p>
              </div>
              <div className="mt-6 border-t border-white/8 pt-4">
                <p className="font-mono text-xs text-[#A19E95]">
                  {CAPABILITIES[2].spec}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService(CAPABILITIES[2].serviceValue)}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D97706] transition-colors hover:text-[#F4F3EF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <span>Booking layanan ini</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.15}}
              transition={{duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1]}}
              className="overflow-hidden rounded-xl border border-white/10 bg-[#131316] lg:col-span-7"
            >
              <div className="grid h-full grid-cols-1 md:grid-cols-12">
                <div className="min-h-[220px] md:col-span-6">
                  <ImageFrame
                    src={RiderApparel01}
                    alt="Sudut apparel bengkel berisi jaket kulit hitam, helm open-face, dan sarung tangan motor"
                    fallbackTitle="Apparel & Rider Lounge"
                    className="h-full w-full"
                    imgClassName="transition-transform duration-500 ease-out hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col justify-between p-6 md:col-span-6">
                  <div>
                    <p className="text-xs font-medium text-[#D97706]">
                      {CAPABILITIES[3].index}
                    </p>
                    <h4 className="mt-2 font-display text-2xl font-bold text-[#F4F3EF]">
                      {CAPABILITIES[3].title}
                    </h4>
                    <p className="mt-3 text-sm leading-relaxed text-[#B5B1A8]">
                      {CAPABILITIES[3].summary}
                    </p>
                  </div>
                  <div className="mt-6 border-t border-white/8 pt-4">
                    <p className="font-mono text-xs text-[#A19E95]">
                      {CAPABILITIES[3].spec}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectService(CAPABILITIES[3].serviceValue)}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#D97706] transition-colors hover:text-[#F4F3EF] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                    >
                      <span>Tanyakan stok & ukuran</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
