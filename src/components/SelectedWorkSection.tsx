import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectItem, SELECTED_PROJECTS } from '../data/studioData';

interface SelectedWorkSectionProps {
  onSelectProject: (project: ProjectItem) => void;
  onStartProject: () => void;
  onSeeAllWork: () => void;
}

export const SelectedWorkSection: React.FC<SelectedWorkSectionProps> = ({
  onSelectProject,
  onStartProject,
  onSeeAllWork,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const total = SELECTED_PROJECTS.length;
  const activeProject = SELECTED_PROJECTS[activeIndex];

  const prev = () => setActiveIndex((i) => (i - 1 + total) % total);
  const next = () => setActiveIndex((i) => (i + 1) % total);

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(total).padStart(2, '0');

  return (
    <section
      id="work"
      className="relative dot-grid-light text-[#0D0D0F] pt-16 sm:pt-24 pb-24 sm:pb-32 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {/* Top Row: Kicker + Counter */}
        <div className="flex items-center justify-between gap-4 mb-10 sm:mb-12">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B]">
            <span className="w-2 h-2 rounded-full bg-[#001EFF]" aria-hidden="true" />
            <span>SELECTED WORK</span>
          </div>

          <div className="font-mono text-[13px] tabular-nums text-[#71717A]">
            <span className="text-[#0D0D0F] font-semibold">{formattedIndex}</span> /{' '}
            {formattedTotal}
          </div>
        </div>

        {/* Center Stage: Giant Headline Behind Curved Showcase Cards */}
        <div className="relative min-h-[380px] sm:min-h-[460px] flex items-center justify-center my-4 sm:my-6">
          <div className="text-center max-w-[950px] mx-auto select-none pointer-events-none z-0">
            <h2 className="text-[46px] sm:text-[74px] lg:text-[92px] font-bold tracking-[-0.045em] leading-[0.98] text-balance">
              <span className="block text-[#0D0D0F]">Made with care.</span>
              <span className="block bg-gradient-to-r from-[#001EFF] via-[#4D6EFF] to-[#0014A8] bg-clip-text text-transparent">
                Built to last.
              </span>
            </h2>
          </div>

          <div
            className="absolute inset-0 z-10 flex items-center justify-center"
            style={{ perspective: '1300px' }}
          >
            {SELECTED_PROJECTS.map((project, idx) => {
              let offset = idx - activeIndex;
              if (offset > Math.floor(total / 2)) offset -= total;
              if (offset < -Math.floor(total / 2)) offset += total;

              const isCenter = offset === 0;
              const isVisible = Math.abs(offset) <= 1;

              const translateX = offset * 430;
              const translateZ = isCenter ? 0 : -220;
              const rotateY = offset * -24;
              const scale = isCenter ? 1 : 0.78;
              const opacity = isCenter ? 1 : isVisible ? 0.92 : 0;

              return (
                <motion.div
                  key={project.id}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY,
                    scale,
                    opacity,
                  }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => {
                    if (!isCenter) {
                      setActiveIndex(idx);
                    } else if (project.isNextCard) {
                      onStartProject();
                    } else {
                      onSelectProject(project);
                    }
                  }}
                  style={{
                    zIndex: isCenter ? 30 : 20 - Math.abs(offset),
                    pointerEvents: isVisible ? 'auto' : 'none',
                  }}
                  className="absolute w-[84vw] max-w-[500px] aspect-[16/10] cursor-pointer will-change-transform"
                >
                  {project.isNextCard ? (
                    <div className="w-full h-full rounded-[24px] bg-white/95 backdrop-blur-md border border-black/10 shadow-[0_28px_70px_rgba(0,0,0,0.14)] p-4 flex items-center justify-center">
                      <div className="w-full h-full rounded-[18px] border border-dashed border-[#001EFF]/35 flex flex-col items-center justify-center text-center p-6">
                        <span className="w-11 h-11 rounded-full bg-[#001EFF] text-white inline-flex items-center justify-center mb-4 shadow-md">
                          <Plus className="w-5 h-5" />
                        </span>
                        <div className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#0D0D0F] leading-tight">
                          Your project.
                        </div>
                        <div className="text-[20px] sm:text-[24px] font-medium tracking-[-0.02em] text-[#71717A] leading-tight">
                          Could be next.
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-white border border-black/10 shadow-[0_28px_70px_rgba(0,0,0,0.18)]">
                      {project.image && !brokenImages[project.id] ? (
                        <img
                          src={project.image}
                          alt={`${project.title} user interface`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setBrokenImages((p) => ({ ...p, [project.id]: true }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#0D0E12] text-white p-7 flex flex-col justify-between relative overflow-hidden">
                          <div
                            className="absolute inset-0 opacity-60"
                            style={{
                              backgroundImage:
                                'radial-gradient(#0026FF 1.2px, transparent 1.2px)',
                              backgroundSize: '10px 10px',
                            }}
                          />
                          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-white/60">
                            <span>{project.client}</span>
                            <span>{project.year}</span>
                          </div>
                          <div className="relative z-10">
                            <div className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] mb-1">
                              {project.title}
                            </div>
                            <div className="text-sm text-white/70">
                              {project.stack.join(' · ')}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Controls Bar */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h3 className="text-[22px] sm:text-[26px] font-bold tracking-[-0.025em] text-[#0D0D0F]">
              {activeProject.title}
            </h3>
            <p className="text-[13px] text-[#71717A] mt-0.5 tabular-nums">
              {activeProject.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous project"
              className="w-11 h-11 rounded-full bg-white border border-black/10 hover:border-black/30 text-[#0D0D0F] inline-flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next project"
              className="w-11 h-11 rounded-full bg-white border border-black/10 hover:border-black/30 text-[#0D0D0F] inline-flex items-center justify-center shadow-sm transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onSeeAllWork}
              className="px-5 py-3 rounded-full bg-white border border-black/12 hover:border-[#001EFF] text-[#0D0D0F] text-[13px] font-semibold shadow-sm transition-colors cursor-pointer whitespace-nowrap"
            >
              All 600 projects &amp; 30 tools →
            </button>

            <button
              type="button"
              onClick={() =>
                activeProject.isNextCard
                  ? onStartProject()
                  : onSelectProject(activeProject)
              }
              className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white shadow-[0_10px_28px_rgba(0,30,255,0.28)] transition-all cursor-pointer whitespace-nowrap shrink-0 ml-1"
            >
              <span className="text-[14px] font-semibold">
                {activeProject.isNextCard ? 'Start a project' : 'View case study'}
              </span>
              <span className="w-9 h-9 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
