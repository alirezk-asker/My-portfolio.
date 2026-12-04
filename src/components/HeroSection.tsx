import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { HalftoneHeroSymbol } from './HalftoneHeroSymbol';

interface HeroSectionProps {
  onOpenContact: () => void;
  onSeeWork: () => void;
}

const WORDMARK_LETTERS = [
  { char: 'A', yMult: -58, xMult: -12, rotMult: -5 },
  { char: 'L', yMult: -95, xMult: -4, rotMult: 3 },
  { char: 'I', yMult: -38, xMult: 5, rotMult: -4 },
  { char: ' ', yMult: 0, xMult: 0, rotMult: 0 },
  { char: 'R', yMult: -108, xMult: 10, rotMult: 6 },
  { char: 'E', yMult: -48, xMult: -6, rotMult: -3 },
  { char: 'Z', yMult: -86, xMult: 14, rotMult: 5 },
  { char: 'K', yMult: -68, xMult: 20, rotMult: -4 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenContact,
  onSeeWork,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [cairoTime, setCairoTime] = useState(() =>
    new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Africa/Cairo',
    }).format(new Date())
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setCairoTime(
        new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
          timeZone: 'Africa/Cairo',
        }).format(new Date())
      );
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const handleSeeWork = () => {
    onSeeWork();
  };

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative dot-grid-light min-h-[92vh] pt-28 sm:pt-36 pb-8 overflow-x-clip"
    >
      {/* Interactive Scattered Halftone </> Visual on the Right */}
      <div className="absolute right-[-6%] sm:right-0 lg:right-[2%] top-[18%] sm:top-[14%] w-[95vw] sm:w-[58vw] lg:w-[46vw] h-[360px] sm:h-[480px] lg:h-[560px] z-10 opacity-95">
        <HalftoneHeroSymbol />
      </div>

      {/* pointer-events-none wrapper ensures mouse proximity reaches </> unobstructed */}
      <div className="relative z-20 pointer-events-none max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col justify-between min-h-[calc(92vh-9rem)]">
        {/* Top Copy & CTAs */}
        <div className="max-w-[700px] pt-4 sm:pt-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] sm:text-[13px] font-medium text-[#52525B] mb-6">
            <span className="inline-flex items-center gap-2 text-[#18181B]">
              <span
                className="w-2 h-2 rounded-full bg-emerald-500 inline-block"
                aria-hidden="true"
              />
              Available for new projects
            </span>
            <span>Cairo, EG</span>
            <span className="tabular-nums">{cairoTime} in Cairo</span>
          </div>

          <h1 className="text-[28px] sm:text-[36px] lg:text-[40px] font-semibold leading-[1.16] tracking-[-0.03em] text-balance mb-8">
            <span className="text-[#0D0D0F]">Every pixel matters. </span>
            <span className="text-[#8E8E93]">
              A creative developer who designs, builds and secures your website.
            </span>
          </h1>

          {/* Primary CTAs */}
          <div className="pointer-events-auto inline-flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onOpenContact}
              className="group inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white shadow-[0_10px_28px_rgba(0,30,255,0.28)] transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001EFF]"
            >
              <div className="text-left leading-tight">
                <div className="text-[14px] font-semibold">Start a project</div>
                <div className="text-[11px] text-white/80 font-normal">
                  Free intro call · No obligation
                </div>
              </div>
              <span className="w-10 h-10 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={handleSeeWork}
              className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-white/90 hover:bg-white border border-black/12 text-[#0D0D0F] shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0F]"
            >
              <span className="text-[14px] font-semibold">See the work</span>
              <span className="w-10 h-10 rounded-full bg-[#0D0D0F] text-white inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>

        {/* Hairline Divider & Giant ALI REZK Display Wordmark with GPU-only Scroll Scatter */}
        <div className="mt-16 sm:mt-24">
          <div className="border-t border-black/10 mb-5 sm:mb-7" />
          <div
            aria-label="ALI REZK"
            className="flex items-baseline justify-between select-none overflow-visible"
          >
            <div className="flex items-baseline w-full justify-between text-[15.2vw] sm:text-[14.2vw] lg:text-[13.6vw] font-bold leading-[0.86] tracking-[-0.045em] text-[#0D0D0F]">
              {WORDMARK_LETTERS.map((item, idx) =>
                item.char === ' ' ? (
                  <span key={idx} className="w-[4vw] shrink-0" />
                ) : (
                  <ScatterLetter
                    key={idx}
                    item={item}
                    scrollYProgress={scrollYProgress}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

interface ScatterLetterProps {
  item: (typeof WORDMARK_LETTERS)[number];
  scrollYProgress: ReturnType<typeof useScroll>['scrollYProgress'];
}

const ScatterLetter: React.FC<ScatterLetterProps> = ({ item, scrollYProgress }) => {
  const x = useTransform(scrollYProgress, [0, 0.65], [0, item.xMult]);
  const y = useTransform(scrollYProgress, [0, 0.65], [0, item.yMult]);
  const rotate = useTransform(scrollYProgress, [0, 0.65], [0, item.rotMult]);

  return (
    <motion.span
      style={{ x, y, rotate }}
      className="inline-block will-change-transform"
    >
      {item.char}
    </motion.span>
  );
};
