import {ArrowDownRight, ArrowUpRight, Phone} from 'lucide-react';
import {motion} from 'motion/react';
import {SHOP_INFO} from '../utils/workshopLogic';
import {EagleMark} from './EagleMark';
import {ImageFrame} from './ImageFrame';
import HeroHarley from '/public/assets/aistudio/7fae6ec103a446c3ab1d8ef691c5db60_tplv-wopfjsm1ax-aigc_resize_mark_720_720_5b096ff6.webp';

interface HeroSectionProps {
  onReserveClick: () => void;
}

export function HeroSection({onReserveClick}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/8 bg-[#0B0B0C]"
    >
      <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{opacity: 0, y: 16}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.55, ease: [0.16, 1, 0.3, 1]}}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="mb-5 flex items-center gap-3 text-sm font-medium text-[#D97706]">
                <EagleMark className="h-5 w-8 text-[#D97706]" />
                <span>{SHOP_INFO.category}</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[#F4F3EF]"
                style={{fontSize: 'clamp(2.5rem, 4.4vw, 4rem)', lineHeight: 1.02}}
              >
                Presisi Mesin V-Twin untuk Para Penunggang Elang Jalanan.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B5B1A8]">
                {SHOP_INFO.name} menghadirkan perawatan mekanikal presisi,
                penyetelan performa, dan perlengkapan berkendara bagi komunitas
                Harley-Davidson dan motor besar di koridor Ciawi, Bogor.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onReserveClick}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D97706] px-6 py-3 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E58A1E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F3EF]"
                >
                  <span>Jadwalkan Servis</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href="#overview"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 px-5 py-3 text-sm font-medium text-[#F4F3EF] transition-colors duration-150 hover:border-white/30 hover:bg-white/5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
                >
                  <span>Lihat Overview</span>
                  <ArrowDownRight className="h-4 w-4 text-[#A19E95]" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-5 text-xs text-[#A19E95]">
              <p className="font-medium text-[#F4F3EF]">
                Jambu Luwuk · Kec. Ciawi · Kabupaten Bogor
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono tabular-nums">
                <a
                  href={`tel:${SHOP_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-1.5 text-[#D97706] transition-colors hover:text-[#F4F3EF]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SHOP_INFO.phoneDisplay}</span>
                </a>
                <span aria-hidden="true">·</span>
                <span>{SHOP_INFO.hoursSummary}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{opacity: 0, scale: 0.98}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.08}}
            className="lg:col-span-7"
          >
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-xl border border-white/10 lg:min-h-[460px]">
              <ImageFrame
                src={HeroHarley}
                alt="Deretan motor besar Harley-Davidson dan cruiser touring di dalam bengkel Budy moge Harley Ciawi"
                fallbackTitle="Budy moge Harley — Workshop Bay"
                priority
                className="h-full w-full"
                imgClassName="object-[82%_center] transition-transform duration-700 ease-out hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0C]/90 via-[#0B0B0C]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6">
                <div>
                  <p className="text-xs font-medium text-[#D97706]">
                    {SHOP_INFO.name}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F3EF]">
                    Jl. Karakal No.25, Jambu Luwuk
                  </p>
                </div>
                <p className="font-mono text-xs text-[#D6D3CD] tabular-nums">
                  8V5Q+36 Jambu Luwuk
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
