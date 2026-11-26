import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useState} from 'react';
import {SHOP_INFO} from '../utils/workshopLogic';

const NAV_LINKS = [
  {label: 'Overview', href: '#overview'},
  {label: 'Layanan', href: '#layanan'},
  {label: 'About', href: '#about'},
  {label: 'Reviews', href: '#reviews'},
  {label: 'Lokasi', href: '#lokasi'},
];

interface NavbarProps {
  onReserveClick: () => void;
}

export function Navbar({onReserveClick}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleMobileReserve = () => {
    setMobileOpen(false);
    onReserveClick();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#0B0B0C]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#F4F3EF] transition-colors hover:text-[#D97706] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
        >
          {SHOP_INFO.name}
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A19E95]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 transition-colors duration-200 hover:text-[#F4F3EF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D97706]"
            >
              <span>{item.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D97706] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#D97706] px-4 py-2 text-sm font-semibold text-[#0B0B0C] transition-colors duration-150 hover:bg-[#E58A1E] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4F3EF]"
          >
            Reservasi Servis
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-[#F4F3EF] transition-colors hover:bg-white/5 md:hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-white/8 bg-[#0E0E10] px-6 py-4 md:hidden"
          >
            <nav aria-label="Menu seluler" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-[#D6D3CD] transition-colors hover:text-[#D97706]"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={handleMobileReserve}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#D97706] px-4 py-2.5 text-sm font-semibold text-[#0B0B0C] transition-colors hover:bg-[#E58A1E] cursor-pointer"
              >
                Reservasi Servis
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
