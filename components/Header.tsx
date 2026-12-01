import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {BUSINESS_INFO} from '../data/businessData';

interface HeaderProps {
  onQuoteClick: () => void;
}

const NAV_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Our Work', href: '#our-work'},
  {label: 'Contact', href: '#contact'},
];

export function Header({onQuoteClick}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleMobileNav = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#DCD0C2] bg-[#F7F2EC]/95 shadow-[0_4px_24px_rgba(37,33,29,0.05)] backdrop-blur-md'
          : 'border-b border-transparent bg-[#F7F2EC]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-4 sm:px-6 lg:px-10">
        {/* Zone 1: Single-line serif brand wordmark */}
        <a
          href="#home"
          className="font-serif text-lg font-medium tracking-tight text-[#25211D] whitespace-nowrap shrink-0 sm:text-xl"
        >
          <span className="hidden sm:inline">{BUSINESS_INFO.name}</span>
          <span className="sm:hidden">{BUSINESS_INFO.shortName}</span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-1 text-sm font-medium text-[#25211D]/80 transition-colors duration-200 hover:text-[#25211D] whitespace-nowrap shrink-0"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#25211D] transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onQuoteClick();
            }}
            className="hidden min-h-[42px] items-center justify-center rounded-[3px] bg-[#25211D] px-5 py-2.5 text-xs font-medium tracking-[0.06em] text-[#FFFCF8] uppercase transition-colors duration-200 hover:bg-[#3A342E] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Get a Free Quote
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[3px] border border-[#DCD0C2] bg-[#FFFCF8] text-[#25211D] transition-colors hover:border-[#9A8978] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{opacity: 0, y: -8}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: -8}}
            transition={{duration: 0.2, ease: [0.16, 1, 0.3, 1]}}
            className="border-t border-[#DCD0C2] bg-[#F7F2EC] px-4 pb-6 pt-4 shadow-lg lg:hidden sm:px-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#DCD0C2]/70">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNav(item.href);
                  }}
                  className="flex min-h-[48px] items-center justify-between py-3 text-base font-medium text-[#25211D] transition-colors hover:text-[#756555]"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-xs text-[#9A8978]">
                    0{NAV_LINKS.indexOf(item) + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="mt-5 flex flex-col gap-3 border-t border-[#DCD0C2] pt-5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onQuoteClick();
                }}
                className="flex min-h-[46px] w-full items-center justify-center rounded-[3px] bg-[#25211D] px-6 py-3 text-xs font-medium tracking-[0.08em] text-[#FFFCF8] uppercase transition-colors hover:bg-[#3A342E]"
              >
                Get a Free Quote
              </a>
              <p className="text-center text-xs text-[#756555]">{BUSINESS_INFO.tagline}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
