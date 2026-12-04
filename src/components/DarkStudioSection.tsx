import React, { useRef } from 'react';
import {
  ArrowRight,
  Download,
  MonitorSmartphone,
  Network,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  CAPABILITY_CARDS,
  CV_PDF_URL,
  PORTRAIT_IMAGE,
  StudioRoute,
  TOOLS_LIST,
} from '../data/studioData';
import { BrandMark } from './BrandMark';

interface DarkStudioSectionProps {
  onNavigate: (route: StudioRoute) => void;
}

const STATEMENT_WORDS =
  'Every pixel matters. I design in Figma, build what I design and check the security along the way. One person from first sketch to launch, so nothing gets lost in a handover.'.split(
    ' '
  );

const CapabilityIcon: React.FC<{ icon: string }> = ({ icon }) => {
  const cls = 'w-7 h-7 text-[#2E4DFF] stroke-[1.5]';
  switch (icon) {
    case 'architecture':
      return <Network className={cls} />;
    case 'security':
      return <ShieldCheck className={cls} />;
    case 'ux':
      return <MonitorSmartphone className={cls} />;
    case 'pricing':
      return <ScrollText className={cls} />;
    default:
      return <Network className={cls} />;
  }
};

export const DarkStudioSection: React.FC<DarkStudioSectionProps> = ({
  onNavigate,
}) => {
  const statementRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: statementRef,
    offset: ['start 0.85', 'end 0.45'],
  });

  return (
    <section className="dot-grid-dark text-white pt-16 sm:pt-24 pb-20 sm:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {/* Scroll-Reveal Philosophy Statement */}
        <div ref={statementRef} className="max-w-[920px] mb-20 sm:mb-28">
          <p className="text-[28px] sm:text-[38px] lg:text-[44px] font-semibold leading-[1.2] tracking-[-0.028em]">
            {STATEMENT_WORDS.map((word, index) => {
              const start = index / STATEMENT_WORDS.length;
              const end = Math.min(1, start + 0.14);
              return (
                <WordReveal
                  key={index}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                  initiallyBright={index < 6}
                />
              );
            })}
          </p>
        </div>

        {/* "The tools." Marquee Card */}
        <div className="rounded-[28px] bg-[#18181B]/95 border border-white/6 p-7 sm:p-10 mb-20 sm:mb-28 overflow-hidden">
          <div className="mb-8">
            <h2 className="text-[24px] sm:text-[30px] font-bold tracking-[-0.025em] text-white leading-tight">
              The tools.
            </h2>
            <p className="text-[22px] sm:text-[28px] font-medium tracking-[-0.025em] text-[#8E8E93] leading-tight">
              Picked for the job, not the trend.
            </p>
          </div>

          <div className="marquee-mask overflow-hidden py-1">
            <div className="animate-marquee flex items-center gap-3">
              {[...TOOLS_LIST, ...TOOLS_LIST].map((tool, i) => (
                <span
                  key={`${tool}-${i}`}
                  className="inline-flex items-center px-5 py-2.5 rounded-full bg-[#1F1F23] border border-white/10 text-[14px] font-medium text-white/90 whitespace-nowrap shrink-0 hover:border-[#001EFF] hover:text-white transition-colors"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* "One person. From first sketch to launch." + 4 Capability Cards */}
        <div id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col justify-between">
            <div>
              <div className="flex items-center mb-8">
                <img
                  src={PORTRAIT_IMAGE}
                  alt="Ali Rezk"
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#111113] relative z-10 bg-[#27272A]"
                />
                <BrandMark
                  size="lg"
                  className="-ml-3 border-2 border-[#111113] shadow-lg"
                />
              </div>

              <h2 className="text-[32px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.08] mb-6 text-balance">
                <span className="block text-white">One person.</span>
                <span className="block text-[#8E8E93]">
                  From first sketch to launch.
                </span>
              </h2>

              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#A1A1AA] max-w-[440px] mb-8">
                I&apos;m Ali Rezk — CEO &amp; Founder of 6+ companies, Programming
                Mentor who has trained 14,000+ students, author of 31+ technical
                books, and Senior Full-Stack &amp; Mobile Engineer with 5+ years of
                experience and 900+ delivered projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate({ page: 'about' })}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#1C1C1F] hover:bg-[#27272A] border border-white/15 text-white transition-all cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#001EFF]"
              >
                <span className="text-[14px] font-semibold">More about me</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#0D0D0F] inline-flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>

              <a
                href={CV_PDF_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 border border-white/12 text-[13px] font-semibold text-white transition-colors whitespace-nowrap"
              >
                <Download className="w-4 h-4" />
                <span>View CV</span>
              </a>
            </div>
          </div>

          {/* Right 2x2 Capability Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {CAPABILITY_CARDS.map((card) => (
              <button
                key={card.number}
                type="button"
                onClick={() => card.routeTarget && onNavigate(card.routeTarget)}
                className="group text-left rounded-[26px] bg-[#17171A] border border-white/6 p-7 sm:p-8 flex flex-col justify-between min-h-[290px] hover:border-[#001EFF]/60 transition-colors cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-[12px] tabular-nums text-[#71717A]">
                      {card.number}
                    </span>
                    <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-[#4C6FFF] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <h3 className="text-[20px] font-bold tracking-[-0.02em] leading-snug text-white">
                    {card.title}
                  </h3>
                  <p className="text-[19px] font-medium tracking-[-0.02em] leading-snug text-[#8E8E93] mb-4">
                    {card.subtitle}
                  </p>
                  <p className="text-[14px] leading-[1.6] text-[#A1A1AA]">
                    {card.description}
                  </p>
                </div>

                <div className="mt-8 pt-2">
                  <CapabilityIcon icon={card.icon} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

interface WordRevealProps {
  word: string;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
  range: [number, number];
  initiallyBright: boolean;
}

const WordReveal: React.FC<WordRevealProps> = ({
  word,
  progress,
  range,
  initiallyBright,
}) => {
  const opacity = useTransform(progress, range, [initiallyBright ? 1 : 0.34, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em] text-white">
      {word}
    </motion.span>
  );
};
