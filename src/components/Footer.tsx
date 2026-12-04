import React from 'react';
import {
  CV_PDF_URL,
  getWhatsAppUrl,
  SOCIAL_LINKS,
  StudioRoute,
} from '../data/studioData';
import { BrandMark } from './BrandMark';
import { HalftoneFooterWordmark } from './HalftoneFooterWordmark';

interface FooterProps {
  onNavigate: (route: StudioRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="dot-grid-light text-[#0D0D0F] pt-6 border-t border-black/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-16">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate({ page: 'home', section: 'studio' })}
              className="inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-[#626269] hover:bg-[#494950] text-white mb-5 transition-colors cursor-pointer"
            >
              <BrandMark size="sm" />
              <span className="text-[13px] font-bold tracking-[0.02em] uppercase">
                ALI REZK
              </span>
            </button>

            <p className="text-[14px] leading-[1.6] text-[#52525B] max-w-[300px] mb-5">
              CEO &amp; Founder · Senior Full-Stack &amp; Mobile Engineer. 900+ projects
              delivered, 31+ books authored.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-[13px] font-semibold">
              <span className="inline-flex items-center gap-2 text-[#0D0D0F]">
                <span
                  className="w-2 h-2 rounded-full bg-emerald-500 inline-block"
                  aria-hidden="true"
                />
                <span>Available for new projects</span>
              </span>
              <a
                href={CV_PDF_URL}
                target="_blank"
                rel="noreferrer"
                className="text-[#001EFF] hover:underline"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Links Columns */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-4">
                EXPLORE
              </div>
              <ul className="space-y-2.5 text-[14px] font-medium">
                {[
                  {
                    num: '01',
                    label: 'How it works',
                    route: { page: 'home', section: 'how-it-works' } as StudioRoute,
                  },
                  {
                    num: '02',
                    label: 'Work (600+)',
                    route: { page: 'work' } as StudioRoute,
                  },
                  {
                    num: '03',
                    label: 'Pricing',
                    route: { page: 'home', section: 'pricing' } as StudioRoute,
                  },
                  {
                    num: '04',
                    label: 'FAQ',
                    route: { page: 'home', section: 'faq' } as StudioRoute,
                  },
                  {
                    num: '05',
                    label: 'About',
                    route: { page: 'about' } as StudioRoute,
                  },
                ].map((item) => (
                  <li key={item.num}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.route)}
                      className="inline-flex items-baseline gap-2.5 text-[#0D0D0F] hover:text-[#001EFF] transition-colors cursor-pointer"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                        {item.num}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-4">
                SERVICES
              </div>
              <ul className="space-y-2.5 text-[14px] font-medium text-[#0D0D0F]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'ux-design' })}
                    className="hover:text-[#001EFF] transition-colors cursor-pointer"
                  >
                    UX Design
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'development' })}
                    className="hover:text-[#001EFF] transition-colors cursor-pointer"
                  >
                    Web Development
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'security' })}
                    className="hover:text-[#001EFF] transition-colors cursor-pointer"
                  >
                    Security &amp; Audit
                  </button>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#001EFF] transition-colors"
                  >
                    WhatsApp Chat
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-4">
                LINKS
              </div>
              <ul className="space-y-2.5 text-[14px] font-medium text-[#0D0D0F]">
                {SOCIAL_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-[#001EFF] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-black/10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12px] text-[#71717A]">
          <span>
            © {new Date().getFullYear()} Ali Rezk Asker — All rights reserved.
          </span>
          <span>San Diego, US · Cairo, EG</span>
        </div>
      </div>

      {/* Complete Beaded Blue ALI REZK Wordmark */}
      <HalftoneFooterWordmark />
    </footer>
  );
};
