import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { PROCESS_STEPS, StudioRoute } from '../data/studioData';
import { HalftoneProcessVisual } from './HalftoneProcessVisual';

interface HowItWorksSectionProps {
  onNavigate: (route: StudioRoute) => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  onNavigate,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const [manualLock, setManualLock] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (manualLock) return;
    const stepIndex = Math.min(
      PROCESS_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STEPS.length))
    );
    if (stepIndex !== activeStep) {
      setActiveStep(stepIndex);
    }
  });

  const selectStep = (idx: number) => {
    setManualLock(true);
    setActiveStep(idx);
    setTimeout(() => setManualLock(false), 1200);
  };

  const current = PROCESS_STEPS[activeStep];
  const stepAngleGap = 28;

  return (
    <section
      id="how-it-works"
      ref={containerRef}
      className="relative dot-grid-dark text-white lg:h-[260vh]"
    >
      <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-between overflow-hidden py-24 sm:py-28">
        <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-10 flex-1 flex flex-col justify-between relative">
          {/* Top Header Row */}
          <div className="flex items-center justify-between gap-4 relative z-20 pt-2">
            <div className="flex flex-wrap items-center gap-3 text-[12px] sm:text-[13px]">
              <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-[0.08em] text-white/75">
                <span className="w-2 h-2 rounded-full bg-[#001EFF]" aria-hidden="true" />
                HOW IT WORKS
              </span>
              <span className="text-[#8E8E93] font-medium text-[15px] sm:text-[17px]">
                From first call to launch.
              </span>
            </div>

            <div className="font-mono text-[13px] tabular-nums text-white/50">
              <span className="text-white font-semibold">{current.number}</span> / 05
            </div>
          </div>

          {/* Orbital Step Track on the Left */}
          <div
            aria-label="Process steps dial"
            className="hidden lg:block absolute left-[-420px] top-1/2 -translate-y-1/2 w-[620px] h-[620px] pointer-events-none select-none"
          >
            <div className="w-full h-full rounded-full border border-white/10 relative">
              {PROCESS_STEPS.map((step, idx) => {
                const relativeOffset = idx - activeStep;
                const angleDeg = relativeOffset * stepAngleGap;
                const angleRad = (angleDeg * Math.PI) / 180;
                const radius = 310;
                const x = 310 + Math.cos(angleRad) * radius;
                const y = 310 + Math.sin(angleRad) * radius;
                const isActive = idx === activeStep;

                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => selectStep(idx)}
                    style={{
                      left: `${x}px`,
                      top: `${y}px`,
                      transform: 'translate(-50%, -50%)',
                    }}
                    className="pointer-events-auto absolute flex items-center gap-4 cursor-pointer group transition-all duration-300 focus-visible:outline-2 focus-visible:outline-[#001EFF]"
                    aria-label={`Step ${step.number}: ${step.title}`}
                    aria-current={isActive ? 'step' : undefined}
                  >
                    <span
                      className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-[#0026FF] shadow-[0_0_20px_rgba(0,38,255,0.9)] scale-110 ring-4 ring-[#0026FF]/25'
                          : 'bg-[#111113] border border-white/25 group-hover:border-white/60 scale-75'
                      }`}
                    />
                    <span
                      className={`font-mono tabular-nums transition-all duration-300 ${
                        isActive
                          ? 'text-[22px] font-bold text-white'
                          : 'text-[19px] font-semibold text-white/30 group-hover:text-white/70'
                      }`}
                    >
                      {step.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mobile/Tablet Step Pills */}
          <div className="flex lg:hidden items-center gap-2 overflow-x-auto py-4 mt-4">
            {PROCESS_STEPS.map((step, idx) => (
              <button
                key={step.number}
                type="button"
                onClick={() => selectStep(idx)}
                className={`px-3.5 py-2 rounded-full font-mono text-xs tabular-nums whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  idx === activeStep
                    ? 'bg-[#001EFF] border-[#001EFF] text-white'
                    : 'bg-[#18181B] border-white/10 text-white/60 hover:text-white'
                }`}
              >
                {step.number} · {step.title}
              </button>
            ))}
          </div>

          {/* Main Content Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center my-auto py-8 relative z-20">
            <div className="lg:col-span-5 lg:col-start-3">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="font-mono text-[12px] font-semibold tracking-[0.06em] text-[#4C6FFF] uppercase mb-3">
                    STEP {current.number}
                  </div>
                  <h2 className="text-[42px] sm:text-[56px] lg:text-[62px] font-bold tracking-[-0.035em] leading-[1.02] text-white mb-5 text-balance">
                    {current.title}
                  </h2>
                  <p className="text-[16px] sm:text-[17px] leading-[1.6] text-[#A1A1AA] max-w-[430px] mb-7">
                    {current.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 mb-7">
                    {current.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.03] text-[13px] font-medium text-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {current.linkLabel && current.routeTarget && (
                    <button
                      type="button"
                      onClick={() => onNavigate(current.routeTarget!)}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-white border-b border-white/30 pb-1 hover:border-white transition-colors cursor-pointer"
                    >
                      <span>{current.linkLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2 mt-8">
                <button
                  type="button"
                  onClick={() => selectStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  aria-label="Previous step"
                  className="w-9 h-9 rounded-full border border-white/15 inline-flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    selectStep(Math.min(PROCESS_STEPS.length - 1, activeStep + 1))
                  }
                  disabled={activeStep === PROCESS_STEPS.length - 1}
                  aria-label="Next step"
                  className="w-9 h-9 rounded-full border border-white/15 inline-flex items-center justify-center text-white/75 hover:text-white hover:border-white/40 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 h-[280px] sm:h-[360px] lg:h-[420px]">
              <HalftoneProcessVisual activeStep={activeStep} />
            </div>
          </div>

          <div className="h-2" />
        </div>
      </div>
    </section>
  );
};
