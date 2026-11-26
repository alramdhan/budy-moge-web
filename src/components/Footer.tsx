import {SHOP_INFO} from '../utils/workshopLogic';
import {EagleMark} from './EagleMark';

export function Footer() {
  return (
    <footer className="bg-[#0B0B0C] py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-8 border-b border-white/8 pb-8 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <EagleMark className="h-5 w-8 text-[#D97706]" />
              <span className="font-display text-xl font-bold tracking-tight text-[#F4F3EF]">
                {SHOP_INFO.name}
              </span>
            </div>
            <p className="mt-2 text-xs text-[#A19E95]">
              {SHOP_INFO.category} · {SHOP_INFO.address}
            </p>
            <p className="mt-1 font-mono text-xs text-[#A19E95] tabular-nums">
              {SHOP_INFO.phoneDisplay} · {SHOP_INFO.plusCode}
            </p>
          </div>

          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#A19E95]"
          >
            <a href="#overview" className="transition-colors hover:text-[#F4F3EF]">
              Overview
            </a>
            <a href="#layanan" className="transition-colors hover:text-[#F4F3EF]">
              Layanan
            </a>
            <a href="#about" className="transition-colors hover:text-[#F4F3EF]">
              About
            </a>
            <a href="#reviews" className="transition-colors hover:text-[#F4F3EF]">
              Reviews
            </a>
            <a href="#lokasi" className="transition-colors hover:text-[#F4F3EF]">
              Lokasi
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6E6B64]">
          <p>© {new Date().getFullYear()} {SHOP_INFO.name}. Ciawi, Kabupaten Bogor.</p>
          <p>{SHOP_INFO.aboutTagline}</p>
        </div>
      </div>
    </footer>
  );
}
