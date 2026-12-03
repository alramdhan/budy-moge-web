import {motion} from 'motion/react';
import {SHOP_INFO} from '../utils/workshopLogic';
import {EagleMark} from './EagleMark';
import {ImageFrame} from './ImageFrame';
import EagleCustomTank from '/src/assets/images/eagle_custom_tank_1795660605859.jpg';

const HERITAGE_POINTS = [
  {
    index: '01.',
    heading: 'Filosofi Elang & Anak Motor',
    body: 'Elang melambangkan ketajaman pandang, daya jelajah jauh, dan kendali penuh di tiap tikungan. Prinsip itu kami terapkan dalam setiap pemeriksaan rangka, pengereman, dan keseimbangan mesin.',
  },
  {
    index: '02.',
    heading: 'Spesialisasi Mesin Amerika',
    body: 'Dari karakter torsi rendah Evolution, Twin Cam, hingga Milwaukee-Eight, seluruh pengerjaan mengikuti standar torsi dan celah komponen tanpa kompromi.',
  },
  {
    index: '03.',
    heading: 'Ruang Singgah Jalur Ciawi',
    body: 'Terletak di Jambu Luwuk, Ciawi, bengkel ini dirancang tenang dan bersih bagi pengendara untuk berdiskusi teknis, memilih apparel kulit, atau menanti penyetelan sebelum kembali ke jalan.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-white/8 bg-[#0E0E10] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-xl border border-white/10">
              <ImageFrame
                src={EagleCustomTank}
                alt="Tangki bensin Harley-Davidson hitam matte dengan emblem elang kuningan di atas mesin V-Twin"
                fallbackTitle="Emblem Elang — Budy moge Harley"
                className="h-full w-full"
                imgClassName="transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/75 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-xs text-[#D6D3CD]">
                  V-Twin Craftsmanship · Ciawi, Bogor
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <div className="flex items-center gap-3">
                <EagleMark animated className="h-6 w-10 text-[#F4F3EF]" />
                <p className="text-xs font-semibold tracking-wider text-[#D97706]">
                  About
                </p>
              </div>

              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F3EF] md:text-4xl">
                Warisan Besi Amerika dalam Ruang Bengkel yang Minimalis
              </h2>

              <p className="mt-4 rounded-lg border border-white/10 bg-[#131316] p-5 text-base font-medium leading-relaxed text-[#F4F3EF]">
                “{SHOP_INFO.aboutTagline}”
              </p>
            </div>

            <div className="mt-8 space-y-6 border-t border-white/10 pt-6">
              {HERITAGE_POINTS.map((point) => (
                <div key={point.index} className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-4">
                  <div className="sm:col-span-4">
                    <span className="font-mono text-xs text-[#D97706]">
                      {point.index}
                    </span>
                    <h3 className="mt-0.5 text-sm font-semibold text-[#F4F3EF]">
                      {point.heading}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#A19E95] sm:col-span-8">
                    {point.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
