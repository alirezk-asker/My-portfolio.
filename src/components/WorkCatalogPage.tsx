import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  ExternalLink,
  GitFork,
  Layers,
  MessageCircle,
  Search,
  Star,
  Terminal,
  X,
} from 'lucide-react';
import { getWhatsAppUrl, StudioRoute } from '../data/studioData';
import {
  ALL_19_DOMAINS,
  CatalogProject,
  GITHUB_TOOLS_30,
  PROJECTS_600,
  UiLayoutStyle,
} from '../data/workCatalog';

interface WorkCatalogPageProps {
  onNavigate: (route: StudioRoute) => void;
  onStartProject: (preset?: string) => void;
}

type SortMode = 'important' | 'strong' | 'medium' | 'newest';

const PAGE_SIZE = 24;

/**
 * Pure flat edge-to-edge UI interface screen generator (no laptops, no device frames).
 * Uses real high-res flat UI screens where mapped, or deterministic lightweight flat UI views per domain.
 */
const FlatUiScreen: React.FC<{
  project: CatalogProject;
  expanded?: boolean;
}> = ({ project, expanded = false }) => {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} pure flat UI`}
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover object-top"
      />
    );
  }

  const style: UiLayoutStyle = project.uiStyle;
  const isLight =
    style === 'editorial-light' ||
    style === 'commerce-clean' ||
    style === 'mobile-app';
  const seed = Number(project.code) || 1;
  const barHeights = [34, 62, 48, 84, 58, 92, 74, 66].map(
    (h, idx) => ((h + seed * (idx + 3)) % 68) + 24
  );

  if (isLight) {
    return (
      <div className="w-full h-full bg-[#F8F9FB] text-[#0D0D0F] p-3.5 sm:p-4 flex flex-col justify-between select-none overflow-hidden">
        {/* Flat App Header */}
        <div className="flex items-center justify-between border-b border-black/8 pb-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2.5 h-2.5 rounded-sm bg-[#001EFF] shrink-0" />
            <span className="font-bold text-[10px] sm:text-[11px] truncate tracking-tight">
              {project.title}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[8px] font-mono text-[#71717A] shrink-0">
            <span>{project.stack[0]}</span>
            <span className="px-1.5 py-0.5 rounded bg-[#001EFF] text-white font-semibold">
              {project.metric}
            </span>
          </div>
        </div>

        {/* Pure Flat Multi-Column Screen Body */}
        {style === 'mobile-app' ? (
          <div className="grid grid-cols-12 gap-2 my-2 flex-1 min-h-0">
            <div className="col-span-5 rounded-lg bg-white border border-black/8 p-2 flex flex-col justify-between">
              <div className="text-[8px] font-mono text-[#001EFF] uppercase">
                Mobile Flow
              </div>
              <div className="space-y-1">
                <div className="h-2 w-full rounded bg-[#0D0D0F]/80" />
                <div className="h-1.5 w-3/4 rounded bg-black/15" />
              </div>
              <div className="grid grid-cols-2 gap-1">
                <div className="rounded bg-[#EEF2FF] p-1 text-[8px] font-bold text-[#001EFF] text-center">
                  60fps
                </div>
                <div className="rounded bg-[#F4F4F5] p-1 text-[8px] font-semibold text-center">
                  iOS/Android
                </div>
              </div>
            </div>
            <div className="col-span-7 rounded-lg bg-white border border-black/8 p-2 flex flex-col justify-between">
              <div className="flex items-center justify-between text-[8px] font-semibold">
                <span>Live State View</span>
                <span className="text-emerald-600">{project.year}</span>
              </div>
              <div className="flex items-end gap-1 h-12 pt-1">
                {barHeights.slice(0, 6).map((h, idx) => (
                  <div
                    key={idx}
                    style={{ height: `${h}%` }}
                    className={`flex-1 rounded-t ${
                      idx === 4 ? 'bg-[#001EFF]' : 'bg-[#D4D4D8]'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-black/6 text-[8px] text-[#52525B]">
                <span>{project.stack[1] || 'Native'}</span>
                <span className="font-mono text-[#001EFF]">Active</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-2.5 my-2 flex-1 min-h-0">
            <div className="col-span-7 rounded-lg bg-white border border-black/8 p-2.5 flex flex-col justify-between">
              <div>
                <div className="text-[8px] font-mono uppercase text-[#001EFF] mb-1">
                  {project.domainName}
                </div>
                <div
                  className={`${
                    expanded ? 'text-[15px]' : 'text-[11px]'
                  } font-bold leading-tight tracking-tight text-[#0D0D0F]`}
                >
                  {project.title}
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-2">
                <span className="px-2 py-0.5 rounded-full bg-[#0D0D0F] text-white text-[8px] font-semibold">
                  Explore UI
                </span>
                <span className="px-2 py-0.5 rounded-full border border-black/15 text-[8px] text-[#52525B]">
                  {project.stack[0]}
                </span>
              </div>
            </div>
            <div className="col-span-5 rounded-lg bg-[#0D0D0F] text-white p-2.5 flex flex-col justify-between">
              <div className="text-[8px] font-mono text-white/55">SYSTEM METRIC</div>
              <div className="text-[11px] font-bold text-[#60A5FA]">
                {project.metric}
              </div>
              <div className="flex flex-wrap gap-1">
                {project.stack.slice(0, 2).map((s) => (
                  <span
                    key={s}
                    className="px-1.5 py-0.5 rounded bg-white/10 text-[7px] font-mono"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom Status Bar */}
        <div className="flex items-center justify-between text-[8px] font-mono text-[#71717A] pt-1 border-t border-black/6">
          <span>PRJ-{project.code}</span>
          <span>{project.stack.slice(0, 3).join(' · ')}</span>
        </div>
      </div>
    );
  }

  // Dark Interface Preview (Fintech, AI, Cloud, Data, Game/Desktop)
  return (
    <div className="w-full h-full bg-[#0B0D14] text-white p-3.5 sm:p-4 flex flex-col justify-between select-none overflow-hidden">
      {/* Flat Top Nav Bar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#001EFF] shrink-0" />
          <span className="text-[10px] sm:text-[11px] font-semibold truncate">
            {project.title}
          </span>
        </div>
        <span className="px-2 py-0.5 rounded bg-[#001EFF]/25 border border-[#001EFF]/60 text-[8px] font-mono text-[#7D96FF] shrink-0">
          {project.metric}
        </span>
      </div>

      {/* Main Workspace Grid */}
      <div className="grid grid-cols-12 gap-2 my-2 flex-1 min-h-0">
        {/* Left Sidebar / Stack List */}
        <div className="col-span-4 rounded-lg bg-[#141824] border border-white/8 p-2 flex flex-col justify-between">
          <div className="text-[8px] font-mono text-white/45 uppercase">MODULES</div>
          <div className="space-y-1 my-auto">
            {project.stack.slice(0, 3).map((tech, idx) => (
              <div
                key={tech}
                className={`px-1.5 py-0.5 rounded text-[8px] font-mono truncate ${
                  idx === 0
                    ? 'bg-[#001EFF] text-white'
                    : 'bg-white/[0.04] text-white/70'
                }`}
              >
                {tech}
              </div>
            ))}
          </div>
          <div className="text-[8px] font-mono text-emerald-400">● ONLINE</div>
        </div>

        {/* Main Telemetry / Visualization Panel */}
        <div className="col-span-8 rounded-lg bg-[#141824] border border-white/8 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[8px] font-mono text-white/55">
              {style === 'ai-workspace'
                ? 'INFERENCE PIPELINE'
                : style === 'cloud-devops'
                ? 'CLUSTER HEALTH'
                : style === 'game-desktop'
                ? 'VIEWPORT RUNTIME'
                : 'LIVE TELEMETRY'}
            </span>
            <span className="text-[8px] font-mono text-[#7D96FF]">
              {project.year}
            </span>
          </div>

          <div className="flex items-end gap-1 h-14 pt-1">
            {barHeights.map((h, idx) => (
              <div
                key={idx}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t ${
                  idx === 5
                    ? 'bg-[#001EFF]'
                    : idx === 3
                    ? 'bg-[#3B82F6]'
                    : 'bg-white/15'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-[8px] font-mono text-white/50 pt-1 border-t border-white/8">
            <span>TIER: {project.tier.toUpperCase()}</span>
            <span>SCORE {project.priorityScore}/100</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="flex items-center justify-between text-[8px] font-mono text-white/45 pt-1 border-t border-white/8">
        <span>PRJ-{project.code}</span>
        <span className="truncate ml-2">{project.domainName}</span>
      </div>
    </div>
  );
};

export const WorkCatalogPage: React.FC<WorkCatalogPageProps> = ({
  onNavigate,
  onStartProject,
}) => {
  const [activeTab, setActiveTab] = useState<'projects' | 'tools'>('projects');
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [sortMode, setSortMode] = useState<SortMode>('important');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState<CatalogProject | null>(
    null
  );

  // Tools filter state
  const [toolCategory, setToolCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = PROJECTS_600.filter((p) => {
      if (selectedDomain !== 'all' && p.domainId !== selectedDomain) return false;
      if (sortMode === 'strong' && p.tier !== 'strong') return false;
      if (sortMode === 'medium' && p.tier !== 'medium') return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.domainName.toLowerCase().includes(q) ||
        p.code.includes(q) ||
        p.stack.some((s) => s.toLowerCase().includes(q))
      );
    });

    if (sortMode === 'important') {
      list = [...list].sort((a, b) => b.priorityScore - a.priorityScore);
    } else if (sortMode === 'newest') {
      list = [...list].sort(
        (a, b) => Number(b.year) - Number(a.year) || b.priorityScore - a.priorityScore
      );
    }

    return list;
  }, [selectedDomain, sortMode, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedProjects = filteredProjects.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const filteredTools = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GITHUB_TOOLS_30.filter((t) => {
      if (toolCategory !== 'all' && t.category !== toolCategory) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.language.toLowerCase().includes(q)
      );
    });
  }, [toolCategory, searchQuery]);

  const handleCopyInstall = (id: string, cmd: string) => {
    navigator.clipboard?.writeText(cmd);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  return (
    <article className="min-h-screen dot-grid-light text-[#0D0D0F] pt-28 sm:pt-36 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-black/10 hover:border-black/30 text-[#0D0D0F] text-[13px] font-semibold shadow-sm transition-colors cursor-pointer mb-8"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to studio</span>
        </button>

        {/* Page Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-black/10">
          <div>
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#52525B] mb-4">
              <span className="w-2 h-2 rounded-full bg-[#001EFF]" />
              <span>COMPLETE ENGINEERING ARCHIVE</span>
            </div>
            <h1 className="text-[42px] sm:text-[64px] lg:text-[74px] font-bold tracking-[-0.045em] leading-[0.96] mb-5 text-balance">
              <span className="text-[#0D0D0F]">600 Projects.</span>{' '}
              <span className="text-[#71717A]">19 Domains. 30 GitHub Tools.</span>
            </h1>
            <p className="text-[16px] sm:text-[18px] leading-[1.6] text-[#52525B] max-w-[680px]">
              Every build organized across all 19 technical specialties — filter by
              priority tier (Strong vs Medium), engineering discipline, or explore the
              30 open-source developer tools on GitHub.
            </p>
          </div>

          {/* Primary Switch Tabs: 600 Projects vs 30 GitHub Tools */}
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-full bg-[#18181B] text-white self-start shrink-0 shadow-md">
            <button
              type="button"
              onClick={() => {
                setActiveTab('projects');
                setPage(1);
              }}
              className={`px-5 py-2.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'projects'
                  ? 'bg-[#001EFF] text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              600 Projects (19 Domains)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tools')}
              className={`px-5 py-2.5 rounded-full text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                activeTab === 'tools'
                  ? 'bg-[#001EFF] text-white'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              30 GitHub Tools
            </button>
          </div>
        </div>

        {/* Sticky Top Filter Bar */}
        <div className="py-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Search Box */}
            <div className="relative flex-1 max-w-[460px]">
              <Search className="w-4 h-4 text-[#71717A] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={
                  activeTab === 'projects'
                    ? 'Search 600 projects by name, domain, or tech stack...'
                    : 'Search 30 GitHub tools by name or language...'
                }
                className="w-full h-11 pl-11 pr-4 rounded-full bg-white border border-black/12 text-[13px] font-medium placeholder:text-[#A1A1AA] focus:outline-none focus:border-[#001EFF]"
              />
            </div>

            {/* Priority / Tier Filter Pills */}
            {activeTab === 'projects' ? (
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'important', label: 'Most Important · الأهم' },
                    { id: 'strong', label: 'Strong Tier · الأقوى' },
                    { id: 'medium', label: 'Medium Tier · متوسط' },
                    { id: 'newest', label: 'Newest First' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setSortMode(mode.id);
                      setPage(1);
                    }}
                    className={`px-4 py-2 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      sortMode === mode.id
                        ? 'bg-[#0D0D0F] text-white border-[#0D0D0F]'
                        : 'bg-white text-[#52525B] border-black/12 hover:border-black/30'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {[
                  'all',
                  'AI & ML',
                  'Full-Stack',
                  'Mobile',
                  'DevOps & Cloud',
                  'Security & QA',
                  'Data & CLI',
                ].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setToolCategory(cat)}
                    className={`px-4 py-2 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                      toolCategory === cat
                        ? 'bg-[#0D0D0F] text-white border-[#0D0D0F]'
                        : 'bg-white text-[#52525B] border-black/12 hover:border-black/30'
                    }`}
                  >
                    {cat === 'all' ? 'All 30 Tools' : cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 19 Engineering Domains Horizontal Filter Strip */}
          {activeTab === 'projects' && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedDomain('all');
                  setPage(1);
                }}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
                  selectedDomain === 'all'
                    ? 'bg-[#001EFF] text-white border-[#001EFF]'
                    : 'bg-white text-[#18181B] border-black/12 hover:border-[#001EFF]'
                }`}
              >
                All 19 Domains (600)
              </button>

              {ALL_19_DOMAINS.map((dom) => (
                <button
                  key={dom.id}
                  type="button"
                  onClick={() => {
                    setSelectedDomain(dom.id);
                    setPage(1);
                  }}
                  className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium border transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5 ${
                    selectedDomain === dom.id
                      ? 'bg-[#001EFF] text-white border-[#001EFF]'
                      : 'bg-white text-[#3F3F46] border-black/10 hover:border-black/30'
                  }`}
                >
                  <span>{dom.shortName}</span>
                  <span
                    className={`text-[10px] font-mono ${
                      selectedDomain === dom.id ? 'text-white/80' : 'text-[#71717A]'
                    }`}
                  >
                    {dom.count}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ============================================================
            TAB 1: 600 PROJECTS ACROSS 19 DOMAINS (PURE FLAT UI CARDS)
           ============================================================ */}
        {activeTab === 'projects' && (
          <>
            <div className="flex items-center justify-between text-[13px] text-[#52525B] mb-6 tabular-nums">
              <span>
                Showing <strong className="text-[#0D0D0F]">{filteredProjects.length}</strong>{' '}
                matching builds · Page {currentPage} of {totalPages}
              </span>
              <span className="font-mono text-[12px]">
                Click any project for full flat UI &amp; spec
              </span>
            </div>

            {paginatedProjects.length === 0 ? (
              <div className="rounded-[24px] bg-white border border-black/10 p-12 text-center">
                <p className="text-[16px] font-semibold text-[#0D0D0F] mb-2">
                  No projects match your current filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDomain('all');
                    setSortMode('important');
                    setSearchQuery('');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-full bg-[#001EFF] text-white text-[13px] font-semibold cursor-pointer"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {paginatedProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group text-left rounded-[24px] bg-white border border-black/10 hover:border-[#001EFF]/60 shadow-sm hover:shadow-[0_18px_45px_rgba(0,0,0,0.08)] overflow-hidden transition-all flex flex-col cursor-pointer"
                  >
                    {/* Pure Flat UI Interface Preview (Zero Frames) */}
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-black/8">
                      <FlatUiScreen project={project} />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between w-full">
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="font-mono text-[11px] text-[#71717A]">
                            PRJ-{project.code} · {project.year}
                          </span>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${
                              project.tier === 'strong'
                                ? 'bg-[#001EFF]/10 text-[#001EFF]'
                                : 'bg-[#F4F4F5] text-[#52525B]'
                            }`}
                          >
                            {project.tier === 'strong' ? 'Strong · الأقوى' : 'Medium · متوسط'}
                          </span>
                        </div>

                        <h3 className="text-[18px] font-bold tracking-[-0.02em] text-[#0D0D0F] group-hover:text-[#001EFF] transition-colors mb-1">
                          {project.title}
                        </h3>
                        <div className="text-[12px] font-medium text-[#71717A] mb-2.5">
                          {project.domainName} ({project.level})
                        </div>
                        <p className="text-[13px] leading-[1.55] text-[#52525B] line-clamp-2 mb-4">
                          {project.summary}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-black/8 flex items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 3).map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-0.5 rounded-full bg-[#F4F4F5] text-[11px] font-medium text-[#27272A]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#001EFF] shrink-0" />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}

            {/* Pagination Bar */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  disabled={currentPage === 1}
                  onClick={() => {
                    setPage((p) => Math.max(1, p - 1));
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-full bg-white border border-black/12 text-[13px] font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Previous
                </button>

                <div className="flex flex-wrap items-center gap-1.5">
                  {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                    let pageNum = i + 1;
                    if (totalPages > 7) {
                      if (currentPage <= 4) pageNum = i + 1;
                      else if (currentPage >= totalPages - 3)
                        pageNum = totalPages - 6 + i;
                      else pageNum = currentPage - 3 + i;
                    }
                    return (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => {
                          setPage(pageNum);
                          window.scrollTo({ top: 180, behavior: 'smooth' });
                        }}
                        className={`w-9 h-9 rounded-full text-[13px] font-semibold tabular-nums transition-colors cursor-pointer ${
                          currentPage === pageNum
                            ? 'bg-[#001EFF] text-white'
                            : 'bg-white border border-black/10 text-[#0D0D0F] hover:border-black/30'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  disabled={currentPage === totalPages}
                  onClick={() => {
                    setPage((p) => Math.min(totalPages, p + 1));
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="px-4 py-2 rounded-full bg-white border border-black/12 text-[13px] font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}

        {/* ============================================================
            TAB 2: 30 COMPLETE GITHUB OPEN-SOURCE TOOLS
           ============================================================ */}
        {activeTab === 'tools' && (
          <div>
            <div className="rounded-[26px] bg-[#141417] text-white p-6 sm:p-8 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="font-mono text-[12px] text-[#4C6FFF] mb-2">
                  GITHUB OPEN SOURCE · 36,000+ TOTAL STARS · 4,000+ FORKS
                </div>
                <h2 className="text-[26px] sm:text-[34px] font-bold tracking-[-0.03em]">
                  30 Complete Developer Tools &amp; SDKs
                </h2>
              </div>
              <a
                href="https://github.com/alirezk-asker"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#001EFF] hover:bg-[#1A35FF] text-white text-[13px] font-semibold self-start whitespace-nowrap transition-colors"
              >
                <Code2 className="w-4 h-4" />
                <span>Open @alirezk-asker on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredTools.map((tool) => (
                <div
                  key={tool.id}
                  className="rounded-[24px] bg-white border border-black/10 p-6 flex flex-col justify-between hover:border-[#001EFF]/60 transition-colors shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-[11px] font-semibold text-[#001EFF]">
                        TOOL {tool.code} · {tool.category}
                      </span>
                      <div className="flex items-center gap-3 text-[12px] font-mono text-[#52525B] tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                          {tool.stars.toLocaleString()}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="w-3.5 h-3.5 text-[#71717A]" />
                          {tool.forks}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-[20px] font-bold tracking-[-0.02em] text-[#0D0D0F] mb-1">
                      {tool.name}
                    </h3>
                    <div className="text-[12px] font-mono text-[#71717A] mb-3">
                      alirezk-asker/{tool.repoSlug} · {tool.version} · {tool.language}
                    </div>

                    <p className="text-[13.5px] leading-[1.6] text-[#52525B] mb-4">
                      {tool.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {tool.highlights.map((h) => (
                        <span
                          key={h}
                          className="px-2.5 py-1 rounded-full bg-[#F4F4F5] text-[11px] font-medium text-[#27272A]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-black/8">
                    {/* Terminal Install Command */}
                    <div className="flex items-center justify-between gap-2 rounded-xl bg-[#0D0E12] text-white px-3.5 py-2.5 font-mono text-[11px]">
                      <div className="flex items-center gap-2 min-w-0">
                        <Terminal className="w-3.5 h-3.5 text-[#4C6FFF] shrink-0" />
                        <span className="truncate">{tool.installCmd}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyInstall(tool.id, tool.installCmd)}
                        aria-label={`Copy install command for ${tool.name}`}
                        className="text-white/70 hover:text-white shrink-0 cursor-pointer"
                      >
                        {copiedId === tool.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-[12px]">
                      <span className="font-mono text-[#71717A]">
                        License: {tool.license}
                      </span>
                      <a
                        href={tool.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-[#001EFF] hover:underline"
                      >
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Project Flat UI Inspector Modal */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[780px] rounded-[28px] bg-white border border-black/10 shadow-2xl overflow-hidden"
          >
            <div className="aspect-[16/9] w-full border-b border-black/10 relative">
              <FlatUiScreen project={selectedProject} expanded />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project detail"
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 hover:bg-black text-white inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <span className="font-mono text-[12px] text-[#001EFF] font-semibold">
                  PRJ-{selectedProject.code} · {selectedProject.domainName} (
                  {selectedProject.level})
                </span>
                <span className="px-3 py-1 rounded-full bg-[#F4F4F5] text-[12px] font-semibold text-[#18181B]">
                  {selectedProject.tier === 'strong' ? 'Strong · الأقوى' : 'Medium · متوسط'} ·{' '}
                  {selectedProject.year}
                </span>
              </div>

              <h3 className="text-[26px] sm:text-[32px] font-bold tracking-[-0.03em] mb-3">
                {selectedProject.title}
              </h3>

              <p className="text-[15px] leading-[1.6] text-[#52525B] mb-5">
                {selectedProject.summary}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F4F4F5] text-[12px] font-semibold text-[#18181B]"
                  >
                    <Layers className="w-3 h-3 text-[#001EFF]" />
                    <span>{tech}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-black/10">
                <a
                  href={getWhatsAppUrl(
                    `Hello Ali Rezk! I viewed project PRJ-${selectedProject.code} (${selectedProject.title}) in ${selectedProject.domainName} and would like a similar build.`
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#001EFF] hover:bg-[#0017D6] text-white text-[13px] font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Request Similar Build on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedProject(null);
                    onStartProject('Larger project');
                  }}
                  className="px-5 py-3 rounded-full bg-[#F4F4F5] hover:bg-[#E4E4E7] text-[#0D0D0F] text-[13px] font-semibold cursor-pointer"
                >
                  Open Project Inquiry Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
};
