import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Code2,
  Cpu,
  Download,
  Figma,
  Layers,
  LayoutGrid,
  Lock,
  MessageCircle,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  CV_PDF_URL,
  ENGINEERING_DOMAINS,
  getWhatsAppUrl,
  PORTRAIT_IMAGE,
  SELECTED_PROJECTS,
  StudioRoute,
  TIMELINE_ENTRIES,
  UX_SHOWCASES,
  YEAR_BY_YEAR_LOG,
} from '../data/studioData';
import { DitherWaveDivider } from './DitherWaveDivider';
import { HalftoneGlobe } from './HalftoneGlobe';
import { HalftoneProcessVisual } from './HalftoneProcessVisual';

interface SubPageProps {
  route: StudioRoute;
  onNavigate: (route: StudioRoute) => void;
  onStartProject: (preset?: string) => void;
}

const BackButton: React.FC<{
  onClick: () => void;
  label?: string;
  dark?: boolean;
}> = ({ onClick, label = 'Back to studio', dark = false }) => (
  <button
    type="button"
    onClick={onClick}
    className={`inline-flex items-center gap-2.5 px-4 py-2 rounded-full text-[13px] font-semibold shadow-sm transition-colors cursor-pointer mb-10 ${
      dark
        ? 'bg-white/15 hover:bg-white/25 border border-white/20 text-white'
        : 'bg-white border border-black/10 hover:border-black/30 text-[#0D0D0F]'
    }`}
  >
    <ArrowLeft className="w-3.5 h-3.5" />
    <span>{label}</span>
  </button>
);

export const SubPages: React.FC<SubPageProps> = ({
  route,
  onNavigate,
  onStartProject,
}) => {
  const [switchMode, setSwitchMode] = useState<'it' | 'cmd'>('it');
  const [uxCaseIndex, setUxCaseIndex] = useState(0);
  const [wireframeMode, setWireframeMode] = useState(false);

  /* =========================================================
     1. UX DESIGN PAGE (Matches Screenshot 5 + Pro UI Lab)
     ========================================================= */
  if (route.page === 'ux-design') {
    const activeCase = UX_SHOWCASES[uxCaseIndex];

    return (
      <article className="min-h-screen">
        {/* Hero matching Screenshot 5 */}
        <section className="dot-grid-gray text-white pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <BackButton onClick={() => onNavigate({ page: 'home' })} dark />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/85 mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#001EFF]" />
                  <span>SERVICE 01</span>
                </div>

                <h1 className="text-[54px] sm:text-[78px] lg:text-[90px] font-bold tracking-[-0.045em] leading-[0.95] text-white mb-6">
                  UX Design
                </h1>

                <p className="text-[19px] sm:text-[23px] leading-[1.4] text-white/85 font-medium max-w-[560px] mb-8">
                  Interfaces built on research, so people can use them without being
                  told how.
                </p>

                <div className="flex flex-wrap gap-2.5 max-w-[540px] mb-10">
                  {[
                    'User Research',
                    'Wireframing',
                    'Prototyping',
                    'Visual Design',
                    'Design Systems',
                    'Usability Testing',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="px-4 py-1.5 rounded-full border border-white/25 bg-white/[0.06] text-[13px] font-medium text-white/90"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onStartProject('Larger project')}
                    className="group inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white shadow-[0_10px_28px_rgba(0,30,255,0.35)] transition-all cursor-pointer"
                  >
                    <div className="text-left leading-tight">
                      <div className="text-[14px] font-semibold">Start a project</div>
                      <div className="text-[11px] text-white/80 font-normal">
                        Free intro call · No obligation
                      </div>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate({ page: 'home', section: 'pricing' })}
                    className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-white/15 hover:bg-white/22 border border-white/25 text-white transition-all cursor-pointer"
                  >
                    <span className="text-[14px] font-semibold">See pricing</span>
                    <span className="w-10 h-10 rounded-full bg-white text-[#0D0D0F] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                </div>
              </div>

              {/* Vibrant Electric Blue Icon Tile matching Screenshot 5 */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-[290px] h-[290px] sm:w-[340px] sm:h-[340px] rounded-[44px] bg-gradient-to-br from-[#002EFF] via-[#001EFF] to-[#0012A8] shadow-[0_32px_70px_rgba(0,24,200,0.42)] flex items-center justify-center">
                  <LayoutGrid className="w-24 h-24 text-white stroke-[1.9]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <DitherWaveDivider direction="light-to-dark" />

        {/* Interactive First-Class Design Showcase & Figma System Lab */}
        <section className="dot-grid-dark text-white py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
              <div>
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/60 mb-4">
                  <span className="w-2 h-2 rounded-full bg-[#001EFF]" />
                  <span>SELECTED UX SYSTEMS</span>
                </div>
                <h2 className="text-[36px] sm:text-[52px] font-bold tracking-[-0.035em] leading-[1.02] text-balance">
                  Crafted in Figma.{' '}
                  <span className="text-[#8E8E93]">Tested on real screens.</span>
                </h2>
              </div>

              {/* Interactive Wireframe vs High-Fidelity Toggle */}
              <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-[#18181B] border border-white/10 self-start">
                <button
                  type="button"
                  onClick={() => setWireframeMode(false)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                    !wireframeMode
                      ? 'bg-[#001EFF] text-white'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Final UI
                </button>
                <button
                  type="button"
                  onClick={() => setWireframeMode(true)}
                  className={`px-4 py-2 rounded-full text-[13px] font-semibold transition-colors cursor-pointer ${
                    wireframeMode
                      ? 'bg-[#001EFF] text-white'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  Wireframe Blueprint
                </button>
              </div>
            </div>

            {/* Interactive Case Switcher */}
            <div className="flex flex-wrap gap-2.5 mb-8">
              {UX_SHOWCASES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setUxCaseIndex(idx)}
                  className={`px-5 py-2.5 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                    uxCaseIndex === idx
                      ? 'bg-white text-[#0D0D0F] border-white'
                      : 'bg-[#18181B] text-white/75 border-white/10 hover:border-white/30'
                  }`}
                >
                  0{idx + 1}. {item.name}
                </button>
              ))}
            </div>

            {/* Design Inspection Board */}
            <div className="rounded-[30px] bg-[#17171A] border border-white/8 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                {wireframeMode ? (
                  /* Crisp Interactive Wireframe Architectural Blueprint */
                  <div className="aspect-[16/10] rounded-[22px] bg-[#0B0C10] border border-[#001EFF]/40 p-6 sm:p-8 flex flex-col justify-between font-mono text-xs text-white/70">
                    <div className="flex items-center justify-between border border-dashed border-white/20 rounded-xl px-4 py-3">
                      <span>[LOGO / {activeCase.name.toUpperCase()}]</span>
                      <div className="flex gap-3">
                        <span className="px-2 py-0.5 border border-white/20 rounded">
                          NAV_01
                        </span>
                        <span className="px-2 py-0.5 border border-[#001EFF] text-[#4C6FFF] rounded">
                          PRIMARY_CTA
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-12 gap-4 my-4 flex-1">
                      <div className="col-span-7 border border-dashed border-white/20 rounded-xl p-4 flex flex-col justify-between">
                        <div className="space-y-2">
                          <div className="h-3 w-24 bg-[#001EFF]/50 rounded" />
                          <div className="h-6 w-3/4 bg-white/15 rounded" />
                          <div className="h-4 w-2/3 bg-white/10 rounded" />
                        </div>
                        <div className="flex gap-2">
                          <div className="h-9 w-28 bg-[#001EFF]/70 rounded-full" />
                          <div className="h-9 w-24 border border-white/25 rounded-full" />
                        </div>
                      </div>
                      <div className="col-span-5 border border-dashed border-[#001EFF]/50 rounded-xl p-4 flex items-center justify-center text-[#4C6FFF]">
                        [INTERACTIVE_CANVAS / MEDIA]
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {activeCase.metrics.map((m) => (
                        <div
                          key={m}
                          className="border border-dashed border-white/20 rounded-lg px-3 py-2 text-center"
                        >
                          {m}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="aspect-[16/10] rounded-[20px] overflow-hidden border border-white/10 bg-[#0D0D0F]">
                    <img
                      src={activeCase.image}
                      alt={`${activeCase.name} interface`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 space-y-5">
                <div>
                  <div className="text-[12px] font-mono text-[#4C6FFF] mb-2">
                    {activeCase.tag}
                  </div>
                  <h3 className="text-[28px] font-bold tracking-[-0.025em] mb-3">
                    {activeCase.name}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#A1A1AA]">
                    {activeCase.uxArchitecture}
                  </p>
                </div>

                {/* UX Problem & Visual Hierarchy Breakdown */}
                <div className="grid grid-cols-1 gap-3 rounded-2xl bg-white/[0.03] border border-white/8 p-4">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4C6FFF] mb-1">
                      Friction Solved
                    </div>
                    <p className="text-[13px] leading-[1.55] text-white/80">
                      {activeCase.problem}
                    </p>
                  </div>
                  <div className="border-t border-white/8 pt-3">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-1">
                      Visual Hierarchy &amp; Rhythm
                    </div>
                    <p className="text-[13px] leading-[1.55] text-white/80">
                      {activeCase.visualHierarchy}
                    </p>
                  </div>
                </div>

                {/* Color Tokens */}
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-2.5">
                    Color Tokens
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    {activeCase.palette.map((hex) => (
                      <div key={hex} className="flex items-center gap-2">
                        <span
                          className="w-5 h-5 rounded-full border border-white/20 inline-block"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="font-mono text-[11px] text-white/70">
                          {hex}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Typography & Spec Pills */}
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-1.5">
                    Typography &amp; System Metrics
                  </div>
                  <div className="text-[13px] font-medium text-white mb-3">
                    {activeCase.typeScale}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeCase.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/12 text-[12px] font-medium text-white/85"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Interface & UX Annotations Across All Systems */}
            <div className="mt-16 sm:mt-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#4C6FFF] mb-2">
                    DETAILED UI &amp; UX BREAKDOWNS
                  </div>
                  <h3 className="text-[28px] sm:text-[38px] font-bold tracking-[-0.03em]">
                    Every screen explained.
                  </h3>
                </div>
                <p className="text-[14px] text-[#A1A1AA] max-w-[380px]">
                  Full interface views paired with the structural, typographic, and
                  usability decisions behind each layout.
                </p>
              </div>

              <div className="space-y-8">
                {UX_SHOWCASES.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-[28px] bg-[#141417] border border-white/8 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-6">
                      <div className="aspect-[16/10] rounded-[18px] overflow-hidden border border-white/10 bg-[#0D0D0F]">
                        <img
                          src={item.image}
                          alt={`${item.name} pure UI screen`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[12px] text-[#4C6FFF]">
                          0{idx + 1} · {item.tag}
                        </span>
                        <span className="text-[12px] font-medium text-emerald-400">
                          {item.metrics[0]}
                        </span>
                      </div>

                      <h4 className="text-[24px] sm:text-[28px] font-bold tracking-[-0.025em]">
                        {item.name}
                      </h4>

                      <p className="text-[14px] leading-[1.6] text-[#A1A1AA]">
                        {item.outcomeNote}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                        {item.annotations.map((note, nIdx) => (
                          <div
                            key={note.area}
                            className="rounded-2xl bg-white/[0.03] border border-white/8 p-4"
                          >
                            <div className="font-mono text-[11px] text-[#4C6FFF] mb-1">
                              0{nIdx + 1}
                            </div>
                            <div className="text-[13px] font-bold text-white mb-1">
                              {note.area}
                            </div>
                            <p className="text-[12px] leading-[1.5] text-[#A1A1AA]">
                              {note.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Stage Design Process */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
              {[
                {
                  num: '01',
                  title: 'Research & Flows',
                  desc: 'Mapping every user journey, entry point, and edge state before opening visual styling.',
                  icon: Layers,
                },
                {
                  num: '02',
                  title: 'Wireframes',
                  desc: 'Rapid structural blueprints so we validate hierarchy, copy weight, and navigation early.',
                  icon: Figma,
                },
                {
                  num: '03',
                  title: 'Visual System',
                  desc: 'Bespoke typography, spacing tokens, and interactive states crafted in Figma.',
                  icon: Sparkles,
                },
                {
                  num: '04',
                  title: '2 Feedback Rounds',
                  desc: 'Direct Figma review links where you comment on screens before any code begins.',
                  icon: Check,
                },
              ].map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="rounded-[26px] bg-[#17171A] border border-white/8 p-7 flex flex-col justify-between min-h-[240px]"
                  >
                    <div>
                      <div className="font-mono text-[12px] text-[#71717A] mb-4">
                        {step.num}
                      </div>
                      <h3 className="text-[20px] font-bold mb-3">{step.title}</h3>
                      <p className="text-[14px] leading-[1.6] text-[#A1A1AA]">
                        {step.desc}
                      </p>
                    </div>
                    <Icon className="w-6 h-6 text-[#2E4DFF] mt-6" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <DitherWaveDivider direction="dark-to-light" />
      </article>
    );
  }

  /* =========================================================
     2. WEB DEVELOPMENT PAGE
     ========================================================= */
  if (route.page === 'development') {
    return (
      <article className="min-h-screen">
        <section className="dot-grid-gray text-white pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <BackButton onClick={() => onNavigate({ page: 'home' })} dark />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-white/85 mb-5">
                  <span className="w-2 h-2 rounded-full bg-[#001EFF]" />
                  <span>SERVICE 02</span>
                </div>
                <h1 className="text-[48px] sm:text-[74px] font-bold tracking-[-0.04em] leading-[0.96] mb-6 text-balance">
                  Engineering &amp; Build
                </h1>
                <p className="text-[19px] sm:text-[22px] leading-[1.45] text-white/85 max-w-[580px] mb-8">
                  900+ delivered builds across Full-Stack Web, Mobile Apps, AI, Cloud,
                  and Systems Architecture — engineered for speed and clarity.
                </p>

                <div className="flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onStartProject('Larger project')}
                    className="group inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white shadow-[0_10px_28px_rgba(0,30,255,0.35)] transition-all cursor-pointer"
                  >
                    <span className="text-[14px] font-semibold">Discuss a build</span>
                    <span className="w-9 h-9 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </button>
                  <a
                    href={getWhatsAppUrl('Hello Ali Rezk! I want to discuss a development project.')}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-[14px] font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-[36px] bg-[#111113] p-6 h-[340px] sm:h-[380px] border border-white/10 shadow-2xl">
                <HalftoneProcessVisual activeStep={3} />
              </div>
            </div>
          </div>
        </section>

        <DitherWaveDivider direction="light-to-dark" />

        <section className="dot-grid-dark text-white py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <h2 className="text-[32px] sm:text-[44px] font-bold tracking-[-0.03em] mb-12">
              Technical depth across 19+ domains.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              {[
                {
                  num: '01',
                  title: 'Senior Full-Stack & Mobile',
                  desc: 'Production React, Next.js, TypeScript, Node.js, and React Native apps architected end-to-end.',
                },
                {
                  num: '02',
                  title: 'AI, Data & Automation',
                  desc: 'Neural voice models (TELL · 10k+ stars), machine learning pipelines, data engineering, and automation.',
                },
                {
                  num: '03',
                  title: '30+ Open-Source Tools',
                  desc: 'Over 36,000 GitHub stars and 4,000 forks across libraries, CLI tools, and developer utilities.',
                },
              ].map((card) => (
                <div
                  key={card.num}
                  className="rounded-[26px] bg-[#17171A] border border-white/8 p-8"
                >
                  <div className="font-mono text-[12px] text-[#71717A] mb-4">
                    {card.num}
                  </div>
                  <h3 className="text-[22px] font-bold mb-3">{card.title}</h3>
                  <p className="text-[15px] leading-[1.6] text-[#A1A1AA]">{card.desc}</p>
                  <Code2 className="w-6 h-6 text-[#2E4DFF] mt-6" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <DitherWaveDivider direction="dark-to-light" />
      </article>
    );
  }

  /* =========================================================
     3. SECURITY & AUDIT PAGE
     ========================================================= */
  if (route.page === 'security') {
    return (
      <article className="min-h-screen">
        <section className="dot-grid-light pt-28 sm:pt-36 pb-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <BackButton onClick={() => onNavigate({ page: 'home' })} />

            <div className="max-w-[820px]">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#001EFF]" />
                <span>SECURITY &amp; AUDIT</span>
              </div>
              <h1 className="text-[44px] sm:text-[68px] font-bold tracking-[-0.04em] leading-[0.98] mb-6 text-balance">
                <span className="block text-[#0D0D0F]">Built in,</span>
                <span className="block text-[#71717A]">not bolted on.</span>
              </h1>
              <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#52525B] max-w-[600px] mb-10">
                Security checks happen alongside every sprint—never as an afterthought
                before launch day. Inputs, headers, dependencies, and API boundaries are
                hardened from commit one.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                {[
                  {
                    icon: ShieldCheck,
                    title: 'Strict Input & Schema Validation',
                    desc: 'All forms and API payloads are validated server-side with sanitized outputs.',
                  },
                  {
                    icon: Lock,
                    title: 'Zero Exposed Secrets',
                    desc: 'Credentials stay strictly server-side with scoped permissions and CSP headers.',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-[24px] bg-white border border-black/10 p-7"
                    >
                      <Icon className="w-7 h-7 text-[#001EFF] mb-4" />
                      <h3 className="text-[19px] font-bold mb-2">{item.title}</h3>
                      <p className="text-[14px] leading-[1.6] text-[#52525B]">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => onStartProject('Custom project')}
                className="group inline-flex items-center gap-5 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white shadow-[0_10px_28px_rgba(0,30,255,0.28)] transition-all cursor-pointer"
              >
                <span className="text-[14px] font-semibold">Request a security review</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </section>
      </article>
    );
  }

  /* =========================================================
     4. ABOUT PAGE (Matches Screenshots 1, 2, 3, 4, 6 + Bio & CV)
     ========================================================= */
  if (route.page === 'about') {
    return (
      <article className="min-h-screen">
        {/* Hero with Polaroid Photo Frame (Screenshot 6) */}
        <section className="dot-grid-gray text-white pt-28 sm:pt-36 pb-20 sm:pb-24">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <BackButton onClick={() => onNavigate({ page: 'home' })} dark />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-7">
                <h1 className="text-[48px] sm:text-[72px] lg:text-[82px] font-bold tracking-[-0.04em] leading-[0.98] mb-6 text-balance">
                  <span className="block text-white">Ali Rezk.</span>
                  <span className="block text-white/65">Founder &amp; Developer.</span>
                </h1>

                <p className="text-[17px] sm:text-[20px] leading-[1.55] text-white/90 max-w-[600px] mb-8">
                  CEO &amp; Founder of 6+ companies, Programming Mentor who has
                  trained 14,000+ students, author of 31+ technical books, and
                  software engineer with 5+ years of experience delivering 900+ projects
                  and 30+ open-source tools on GitHub. Studied Engineering at Delta
                  University (2023–2025) and currently studying at San Diego University
                  in the US.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 mb-10">
                  <a
                    href={CV_PDF_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-3 pl-5 pr-5 py-3 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white text-[14px] font-semibold shadow-lg transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Download Official CV (PDF)</span>
                  </a>

                  <a
                    href={getWhatsAppUrl('Hello Ali Rezk! I read your About page and want to connect.')}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white text-[14px] font-semibold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp · 01201847164</span>
                  </a>
                </div>

                <div className="flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
                  <span>SCROLL TO EXPLORE</span>
                  <span className="w-16 h-px bg-white/30" />
                </div>
              </div>

              {/* Tilted Polaroid Photo Card matching Screenshot 6 */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="w-[290px] sm:w-[340px] bg-[#F6F5F0] p-4 pb-6 shadow-[0_32px_80px_rgba(0,0,0,0.45)] rotate-[2.2deg] hover:rotate-0 transition-transform duration-300">
                  <div className="aspect-square overflow-hidden bg-[#18181B] mb-5">
                    <img
                      src={PORTRAIT_IMAGE}
                      alt="Ali Rezk"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center font-mono text-[12px] font-semibold tracking-[0.12em] uppercase text-[#3F3F46]">
                    HI, IT&apos;S ME
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <DitherWaveDivider direction="light-to-dark" />

        {/* Dotted World Globe Section Centered on Egypt */}
        <section className="dot-grid-dark text-white py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6">
                <h2 className="text-[44px] sm:text-[62px] font-bold tracking-[-0.04em] leading-[1.0] mb-6 text-balance">
                  <span className="block text-white">Egypt Roots.</span>
                  <span className="block text-[#8E8E93]">San Diego &amp; Global.</span>
                </h2>
                <p className="text-[16px] leading-[1.6] text-[#A1A1AA] max-w-[470px] mb-10">
                  Rooted in Egypt — from Delta University Faculty of Engineering
                  (2023–2025) to San Diego University, US (2025–Now) — mentoring
                  14,000+ students and partnering with founders and teams worldwide.
                </p>

                <div className="divide-y divide-white/10 border-t border-b border-white/10 text-[14px]">
                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                      ORIGIN · PINNED
                    </span>
                    <span className="font-semibold text-white">
                      Egypt (Cairo) · San Diego, US
                    </span>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                      MENTORSHIP
                    </span>
                    <span className="font-semibold text-white">
                      Programming Mentor · 14,000+ Students Trained
                    </span>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                      COMPANIES
                    </span>
                    <span className="font-semibold text-white">
                      CEO &amp; Founder of 6+ Startups
                    </span>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#71717A]">
                      PUBLICATIONS &amp; CODE
                    </span>
                    <span className="font-semibold text-white">
                      31+ Books · 900+ Projects · 30+ GitHub Tools
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 h-[340px] sm:h-[460px]">
                <HalftoneGlobe />
              </div>
            </div>
          </div>
        </section>

        {/* Interactive "Flip the switch." IT / CMD Section (Screenshots 1 & 2) */}
        <section className="dot-grid-dark text-white pb-24 sm:pb-32">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <div className="flex items-center justify-between mb-6">
              <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-white/50">
                ENGINEERING VS DESIGN
              </div>
              <span className="text-[13px] font-medium text-white/65">
                Flip the switch.
              </span>
            </div>

            <div className="rounded-[34px] bg-[#17171A] border border-white/8 px-6 sm:px-12 py-16 sm:py-24 text-center">
              {/* Giant Toggle */}
              <div className="flex items-center justify-center gap-6 sm:gap-10 mb-12 select-none">
                <button
                  type="button"
                  onClick={() => setSwitchMode('it')}
                  className={`text-[40px] sm:text-[64px] font-bold tracking-[-0.04em] transition-colors cursor-pointer ${
                    switchMode === 'it' ? 'text-white' : 'text-white/25'
                  }`}
                >
                  IT
                </button>

                <button
                  type="button"
                  onClick={() => setSwitchMode((m) => (m === 'it' ? 'cmd' : 'it'))}
                  aria-label="Flip between Engineering and Creative Design"
                  className={`relative w-[138px] sm:w-[164px] h-[68px] sm:h-[78px] rounded-full p-2 transition-colors duration-300 cursor-pointer flex items-center overflow-hidden ${
                    switchMode === 'cmd'
                      ? 'bg-[#FACC15] shadow-[0_0_40px_rgba(250,204,21,0.35)]'
                      : 'bg-transparent border-2 border-white/80'
                  }`}
                >
                  {switchMode === 'cmd' && (
                    <span className="absolute left-3 inset-y-0 flex items-center gap-1.5 text-black/45 pointer-events-none">
                      <Palette className="w-4 h-4" />
                      <PenTool className="w-4 h-4" />
                      <Layers className="w-4 h-4" />
                    </span>
                  )}
                  <span
                    className={`w-[50px] h-[50px] sm:w-[58px] sm:h-[58px] rounded-full bg-white shadow-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] relative z-10 ${
                      switchMode === 'cmd'
                        ? 'translate-x-[68px] sm:translate-x-[86px]'
                        : 'translate-x-0'
                    }`}
                  />
                </button>

                <button
                  type="button"
                  onClick={() => setSwitchMode('cmd')}
                  className={`text-[40px] sm:text-[64px] font-bold tracking-[-0.04em] transition-colors cursor-pointer ${
                    switchMode === 'cmd' ? 'text-[#FACC15]' : 'text-white/25'
                  }`}
                >
                  CMOB
                </button>
              </div>

              {switchMode === 'it' ? (
                <div className="max-w-[560px] mx-auto">
                  <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] mb-4">
                    I could build.
                  </h3>
                  <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#A1A1AA] mb-5">
                    Since 2021, I&apos;ve delivered 900+ projects and 30+ GitHub tools —
                    reaching Senior level in Full-Stack &amp; Mobile App Development,
                    alongside deep expertise across AI, Data, DevOps, and Systems.
                  </p>
                  <div className="inline-flex items-center gap-2 text-[13px] font-mono text-white/75">
                    Full-Stack · Mobile Apps · Python · AI/ML · C/C++ · Cloud
                  </div>
                </div>
              ) : (
                <div className="max-w-[560px] mx-auto">
                  <h3 className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] mb-4">
                    I wanted to create.
                  </h3>
                  <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#A1A1AA] mb-5">
                    Leading 6+ companies as CEO &amp; Founder, mentoring 14,000+
                    programming students, writing 31+ technical books, and pairing UX
                    research with Figma design systems so every product feels effortless.
                  </p>
                  <div className="inline-flex items-center gap-2 text-[13px] font-mono text-[#FACC15]">
                    14k+ Students Mentored · Figma · 31+ Books · 6+ Startups
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        <DitherWaveDivider direction="dark-to-light" />

        {/* Timeline Section (Screenshot 3) */}
        <section className="dot-grid-light text-[#0D0D0F] py-20 sm:py-28">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#001EFF]" />
              <span>02 · TIMELINE</span>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
              <h2 className="text-[44px] sm:text-[62px] font-bold tracking-[-0.04em] leading-[0.98] text-balance">
                <span className="block text-[#0D0D0F]">The road so far.</span>
                <span className="block text-[#71717A]">Never picked a side.</span>
              </h2>
              <p className="text-[15px] text-[#52525B] max-w-[360px]">
                Universities, 6+ startups, 14,000+ mentored students, 31+ books and 900+
                projects, in the order they happened.
              </p>
            </div>

            <div className="divide-y divide-black/10 border-t border-b border-black/10 mb-14">
              {TIMELINE_ENTRIES.map((row) => (
                <div
                  key={row.num}
                  className="py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex flex-wrap items-baseline gap-4 sm:gap-8">
                    <span className="font-mono text-[12px] text-[#A1A1AA] w-6">
                      {row.num}
                    </span>
                    <span className="text-[16px] font-bold tabular-nums w-24">
                      {row.period}
                    </span>
                    <span
                      className={`text-[20px] sm:text-[24px] font-bold tracking-[-0.02em] ${
                        row.highlight ? 'text-[#001EFF]' : 'text-[#0D0D0F]'
                      }`}
                    >
                      {row.title}
                    </span>
                    <span className="text-[14px] text-[#71717A]">{row.place}</span>
                  </div>
                  <span className="px-4 py-1.5 rounded-full border border-black/12 bg-white text-[12px] font-medium text-[#52525B] self-start sm:self-auto whitespace-nowrap">
                    {row.badge}
                  </span>
                </div>
              ))}
            </div>

            {/* Year-by-Year Learned & Built Chronology (Under Universities) */}
            <div className="mb-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#001EFF] mb-2">
                    YEAR BY YEAR · LEARNED &amp; BUILT (2021–2026)
                  </div>
                  <h3 className="text-[28px] sm:text-[36px] font-bold tracking-[-0.03em] text-[#0D0D0F]">
                    Every year, a new layer shipped.
                  </h3>
                </div>
                <p className="text-[14px] text-[#52525B] max-w-[360px]">
                  What I studied, mastered, and built year by year alongside Delta
                  University and San Diego University.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {YEAR_BY_YEAR_LOG.map((entry) => (
                  <div
                    key={entry.year}
                    className="rounded-[24px] bg-white border border-black/8 p-6 shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[22px] font-bold text-[#001EFF] tabular-nums">
                          {entry.year}
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#F4F4F5] text-[11px] font-semibold text-[#52525B]">
                          {entry.focusTag}
                        </span>
                      </div>

                      <h4 className="text-[17px] font-bold tracking-[-0.015em] text-[#0D0D0F] mb-4">
                        {entry.milestone}
                      </h4>

                      <div className="space-y-3 text-[13px] leading-[1.55]">
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#71717A] mb-0.5">
                            LEARNED
                          </div>
                          <p className="text-[#3F3F46]">{entry.learned}</p>
                        </div>
                        <div className="pt-2.5 border-t border-black/6">
                          <div className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#001EFF] mb-0.5">
                            BUILT &amp; ACHIEVED
                          </div>
                          <p className="text-[#18181B] font-medium">{entry.built}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 19 Engineering Domains Matrix (Senior vs Strong Junior) */}
            <div className="rounded-[30px] bg-white border border-black/8 p-7 sm:p-10 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-black/10">
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#001EFF] mb-1">
                    5+ YEARS · 19 TECHNICAL SPECIALIZATIONS
                  </div>
                  <h3 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.025em]">
                    Engineering Matrix
                  </h3>
                </div>
                <a
                  href={CV_PDF_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D0D0F] hover:bg-[#001EFF] text-white text-[13px] font-semibold transition-colors self-start"
                >
                  <Download className="w-4 h-4" />
                  <span>Full CV (PDF)</span>
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#001EFF] mb-3">
                    Senior Level
                  </div>
                  <div className="space-y-3">
                    {ENGINEERING_DOMAINS.senior.map((skill) => (
                      <div
                        key={skill}
                        className="rounded-2xl bg-[#001EFF] text-white p-4 font-bold text-[16px] flex items-center justify-between"
                      >
                        <span>{skill}</span>
                        <Cpu className="w-5 h-5 opacity-80" />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-8">
                  <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-3">
                    Strong Junior Across All Core Disciplines
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {ENGINEERING_DOMAINS.strongJunior.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F4F4F5] border border-black/8 text-[13px] font-semibold text-[#18181B]"
                      >
                        <Terminal className="w-3.5 h-3.5 text-[#001EFF]" />
                        <span>{skill}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </article>
    );
  }

  /* =========================================================
     5. CASE STUDY PAGE
     ========================================================= */
  const projectIndex = SELECTED_PROJECTS.findIndex(
    (p) => p.id === (route.page === 'case-study' ? route.projectId : '')
  );
  const project = SELECTED_PROJECTS[projectIndex >= 0 ? projectIndex : 0];
  const nextProject =
    SELECTED_PROJECTS[(Math.max(0, projectIndex) + 1) % (SELECTED_PROJECTS.length - 1)];

  return (
    <article className="min-h-screen">
      <section className="dot-grid-light pt-28 sm:pt-36 pb-20">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
          <BackButton
            onClick={() => onNavigate({ page: 'home', section: 'work' })}
            label="Back to selected work"
          />

          <div className="flex flex-wrap items-center gap-2 text-[12px] font-medium text-[#71717A] mb-4 tabular-nums">
            <span>{project.client}</span>
            <span>·</span>
            <span>{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
          </div>

          <h1 className="text-[40px] sm:text-[64px] font-bold tracking-[-0.04em] leading-[1.0] mb-6 max-w-[900px] text-balance">
            {project.title}
          </h1>
          <p className="text-[17px] leading-[1.6] text-[#52525B] max-w-[680px] mb-10">
            {project.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-[24px] bg-white border border-black/8 p-6"
              >
                <div className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#71717A] mb-1">
                  {m.label}
                </div>
                <div className="text-[32px] font-bold tracking-[-0.03em] text-[#0D0D0F] tabular-nums">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[26px] overflow-hidden bg-white border border-black/10 shadow-xl aspect-[16/9] mb-14">
            {project.image ? (
              <img
                src={project.image}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full bg-[#0D0E12] text-white p-12 flex flex-col justify-between relative overflow-hidden">
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    backgroundImage:
                      'radial-gradient(#0026FF 1.5px, transparent 1.5px)',
                    backgroundSize: '14px 14px',
                  }}
                />
                <div className="relative z-10 font-mono text-sm text-white/60">
                  {project.client} · {project.year}
                </div>
                <div className="relative z-10 text-4xl sm:text-5xl font-bold">
                  {project.title}
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-black/10">
            <div className="lg:col-span-4">
              <h2 className="text-[20px] font-bold mb-3">The challenge</h2>
              <p className="text-[15px] leading-[1.65] text-[#52525B]">
                {project.challenge}
              </p>
            </div>
            <div className="lg:col-span-4">
              <h2 className="text-[20px] font-bold mb-3">The solution</h2>
              <p className="text-[15px] leading-[1.65] text-[#52525B]">
                {project.solution}
              </p>
            </div>
            <div className="lg:col-span-4">
              <h2 className="text-[20px] font-bold mb-3">Deliverables &amp; Stack</h2>
              <ul className="space-y-2 mb-5">
                {project.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 text-[14px] font-medium text-[#18181B]"
                  >
                    <Check className="w-4 h-4 text-[#001EFF]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
              <div className="font-mono text-[12px] text-[#71717A]">
                {project.stack.join(' · ')}
              </div>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.08em] text-[#71717A] mb-1">
                NEXT CASE STUDY
              </div>
              <div className="text-[24px] font-bold">{nextProject.title}</div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ page: 'case-study', projectId: nextProject.id })
                }
                className="px-5 py-3 rounded-full bg-white border border-black/12 text-[14px] font-semibold hover:border-black/30 transition-colors cursor-pointer"
              >
                Read next case study →
              </button>
              <button
                type="button"
                onClick={() => onStartProject('Larger project')}
                className="group inline-flex items-center gap-4 pl-6 pr-2 py-2 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white text-[14px] font-semibold cursor-pointer"
              >
                <span>Start a similar project</span>
                <span className="w-9 h-9 rounded-full bg-white text-[#001EFF] inline-flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
};
