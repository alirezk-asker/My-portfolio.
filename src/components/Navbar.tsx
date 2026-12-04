import React, { useEffect, useState } from 'react';
import { Mail, Menu, User, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CV_PDF_URL, SOCIAL_LINKS, StudioRoute } from '../data/studioData';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onNavigate: (route: StudioRoute) => void;
  currentRoute: StudioRoute;
  activeSection: string;
}

const MENU_ITEMS: { num: string; label: string; route: StudioRoute; key: string }[] = [
  { num: '01', label: 'Studio', route: { page: 'home', section: 'studio' }, key: 'studio' },
  { num: '02', label: 'How it works', route: { page: 'home', section: 'how-it-works' }, key: 'how-it-works' },
  { num: '03', label: 'Work (600+)', route: { page: 'work' }, key: 'work' },
  { num: '04', label: 'Pricing', route: { page: 'home', section: 'pricing' }, key: 'pricing' },
  { num: '05', label: 'FAQ', route: { page: 'home', section: 'faq' }, key: 'faq' },
  { num: '06', label: 'About', route: { page: 'about' }, key: 'about' },
];

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  currentRoute,
  activeSection,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navigateAndClose = (route: StudioRoute) => {
    setMenuOpen(false);
    onNavigate(route);
  };

  return (
    <>
      <header className="fixed top-4 sm:top-6 left-0 right-0 z-40 px-4 sm:px-8 pointer-events-none">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Left Floating Brand Pill */}
          <button
            type="button"
            onClick={() => navigateAndClose({ page: 'home', section: 'studio' })}
            className="pointer-events-auto inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#3A3A40]/85 backdrop-blur-xl border border-white/15 text-white shadow-[0_8px_28px_rgba(0,0,0,0.22)] hover:bg-[#18181B]/95 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001EFF]"
          >
            <BrandMark size="sm" />
            <span className="text-[13px] font-bold tracking-[0.02em] uppercase">
              ALI REZK
            </span>
          </button>

          {/* Right Floating Action Capsule with Hover-Expanding Contact & About Pills */}
          <div className="pointer-events-auto inline-flex items-center gap-1 p-1.5 rounded-full bg-[#3A3A40]/85 backdrop-blur-xl border border-white/15 text-white shadow-[0_8px_28px_rgba(0,0,0,0.22)] shrink-0">
            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'home', section: 'contact' })}
              aria-label="Contact"
              className="group h-9 px-2.5 hover:px-3.5 rounded-full bg-[#001EFF] hover:bg-[#1935FF] text-white inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-[80px] group-hover:opacity-100 group-hover:ml-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                Contact
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose({ page: 'about' })}
              aria-label="About"
              className="group h-9 px-2.5 hover:px-3.5 rounded-full hover:bg-white/12 text-white/90 hover:text-white inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <User className="w-4 h-4 shrink-0" />
              <span className="max-w-0 overflow-hidden opacity-0 group-hover:max-w-[70px] group-hover:opacity-100 group-hover:ml-2 text-[13px] font-semibold whitespace-nowrap transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
                About
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 pl-2.5 pr-3.5 h-9 rounded-full hover:bg-white/12 text-white text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Menu className="w-4 h-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Blurred Backdrop + Floating Rounded Dark Menu Card */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/45 backdrop-blur-md"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 pt-4 sm:pt-6 flex justify-end">
              <motion.nav
                initial={{ opacity: 0, y: -12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                aria-label="Primary studio navigation"
                className="w-full max-w-[410px] rounded-[28px] bg-[#18181A]/96 border border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.55)] p-7 sm:p-8 text-white"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-white/45">
                    MENU
                  </span>
                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/18 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="space-y-1">
                  {MENU_ITEMS.map((item) => {
                    const isActive =
                      currentRoute.page === 'about'
                        ? item.key === 'about'
                        : currentRoute.page === 'work'
                        ? item.key === 'work'
                        : currentRoute.page === 'home' && activeSection === item.key;

                    return (
                      <li key={item.num}>
                        <button
                          type="button"
                          onClick={() => navigateAndClose(item.route)}
                          className="w-full group flex items-center justify-between py-2.5 rounded-xl transition-colors hover:text-white cursor-pointer text-left"
                        >
                          <div className="flex items-baseline gap-4">
                            <span className="font-mono text-xs tabular-nums text-white/35 group-hover:text-white/65 transition-colors">
                              {item.num}
                            </span>
                            <span
                              className={`text-[24px] sm:text-[26px] font-bold tracking-[-0.025em] transition-colors ${
                                isActive
                                  ? 'text-white'
                                  : 'text-white/88 group-hover:text-white'
                              }`}
                            >
                              {item.label}
                            </span>
                          </div>
                          {isActive && (
                            <span
                              className="w-2 h-2 rounded-full bg-[#001EFF]"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-3 text-[12px] text-white/65">
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'ux-design' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    UX Design →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'development' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Development →
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose({ page: 'security' })}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Security →
                  </button>
                  <a
                    href={CV_PDF_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[#4C6FFF] hover:text-white transition-colors"
                  >
                    CV (PDF) ↗
                  </a>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <span className="inline-flex items-center gap-2 text-white/75">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
                    Available
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-white/60 font-medium">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
