import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  ChevronDown,
  GitFork,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  CONTEXTS,
  ECOSYSTEM_MODULES,
  type AviationDocument,
  type ContextId,
  type OrgTag,
} from '../data/aviationData';
import { AviationImage } from './AviationImage';

interface EcosystemViewProps {
  activeContext: ContextId;
  onSelectContext: (ctx: ContextId) => void;
  onExploreOrg: (ctx: ContextId) => void;
  onOpenLibrary: () => void;
  onOpenOperations: () => void;
  onOpenSafety: () => void;
  docs: AviationDocument[];
  onResetDemoData: () => void;
}

const CONTEXT_TABS: Array<{ id: ContextId; label: string }> = [
  { id: 'framework', label: 'Global Framework' },
  { id: 'airline', label: 'Airline' },
  { id: 'caa', label: 'CAA' },
  { id: 'ato', label: 'ATO' },
  { id: 'engineering', label: 'Engineering' },
];

const PATH_BRANCHES: Array<{ label: string; tag?: string; ctx: ContextId }> = [
  { label: 'International Aviation System', ctx: 'framework' },
  { label: 'Global Organisations (ICAO / EASA)', ctx: 'framework' },
  { label: 'National Aviation Authorities', tag: 'CAA', ctx: 'caa' },
  { label: 'Airline Organisations', tag: 'AOC', ctx: 'airline' },
  { label: 'Training Organisations', tag: 'ATO', ctx: 'ato' },
  { label: 'Engineering & Maintenance', tag: 'MRO', ctx: 'engineering' },
];

export function EcosystemView({
  activeContext,
  onSelectContext,
  onExploreOrg,
  onOpenLibrary,
  onOpenOperations,
  onOpenSafety,
  docs,
  onResetDemoData,
}: EcosystemViewProps) {
  const [leftSearch, setLeftSearch] = useState('');
  const [parallax, setParallax] = useState({ x: 0, y: 0, active: false });

  const ctx = CONTEXTS[activeContext];

  const linkedDocs = docs.filter((d) => {
    if (activeContext === 'framework') return true;
    const map: Record<Exclude<ContextId, 'framework'>, OrgTag> = {
      airline: 'Airline',
      caa: 'CAA',
      ato: 'ATO',
      engineering: 'MRO',
    };
    return d.linkedOrgs.includes(map[activeContext]);
  });

  const filteredBranches = PATH_BRANCHES.filter((b) => {
    if (!leftSearch.trim()) return true;
    const q = leftSearch.toLowerCase();
    return b.label.toLowerCase().includes(q) || (b.tag?.toLowerCase().includes(q) ?? false);
  });

  function handleStageMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 6;
    setParallax({ x, y, active: true });
  }

  function handleStageMouseLeave() {
    setParallax({ x: 0, y: 0, active: false });
  }

  return (
    <main className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-5 space-y-6">
      {/* 3-ZONE IMMERSIVE COMMAND WORKSPACE (25% / 50% / 25%) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        {/* LEFT CONTEXT NAVIGATION */}
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-headline text-[15px] font-semibold text-brand-navy">
                Connected Aviation Path
              </span>
              <button
                type="button"
                onClick={() => {
                  setLeftSearch('');
                  onSelectContext('framework');
                }}
                className="font-label text-xs font-semibold text-interactive-blue-ink hover:underline cursor-pointer"
              >
                Reset
              </button>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={leftSearch}
                onChange={(e) => setLeftSearch(e.target.value)}
                placeholder="Filter path..."
                aria-label="Filter connected aviation path"
                className="w-full pl-8 pr-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-interactive-blue"
              />
            </div>

            {/* Hierarchical Exploration Navigator */}
            <div className="space-y-1.5 text-sm">
              <button
                type="button"
                onClick={() => onSelectContext('framework')}
                className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                  activeContext === 'framework'
                    ? 'bg-soft-blue-surface text-brand-navy font-semibold border border-interactive-blue/60'
                    : 'hover:bg-light-surface-container-low text-light-on-surface border border-transparent'
                }`}
              >
                <span className="truncate">Chicago Convention 1944</span>
                <ChevronDown className="w-4 h-4 shrink-0 text-light-on-surface-variant" aria-hidden="true" />
              </button>

              <div className="pl-3 ml-2.5 border-l border-light-outline-variant space-y-1">
                {filteredBranches.length === 0 ? (
                  <p className="px-3 py-2 text-xs text-light-on-surface-variant">
                    No matching path nodes.
                  </p>
                ) : (
                  filteredBranches.map((branch) => {
                    const isSelected = Boolean(branch.tag && activeContext === branch.ctx);
                    return (
                      <button
                        key={branch.label}
                        type="button"
                        onClick={() => onSelectContext(branch.ctx)}
                        className={`w-full text-left px-3 py-2 rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-soft-blue-surface text-brand-navy font-semibold border border-interactive-blue/60'
                            : 'text-light-on-surface-variant hover:text-brand-navy hover:bg-light-surface-container-low border border-transparent'
                        }`}
                      >
                        <span className="text-xs truncate">{branch.label}</span>
                        {branch.tag && (
                          <span className="font-mono text-[11px] font-medium shrink-0 text-brand-navy/80">
                            {branch.tag}
                          </span>
                        )}
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-light-outline-variant flex items-center justify-between gap-2 text-xs text-light-on-surface-variant">
            <button
              type="button"
              onClick={onResetDemoData}
              className="inline-flex items-center gap-1.5 hover:text-brand-navy transition-colors cursor-pointer"
              title="Restore initial fictional operational dataset"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset Demo Data</span>
            </button>
            <span className="font-mono text-xs text-brand-navy font-medium tabular-nums">
              {docs.length} Docs
            </span>
          </div>
        </aside>

        {/* CENTRAL IMMERSIVE AVIATION STAGE */}
        <div
          className="lg:col-span-6 studio-stage border border-light-outline-variant rounded-xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden min-h-[520px]"
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
        >
          {/* Top Heading & Context Selector */}
          <div className="relative z-10 text-center space-y-3">
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-brand-navy tracking-tight text-balance">
              {ctx.title}
            </h1>

            <div
              role="tablist"
              aria-label="Aviation Ecosystem Context"
              className="inline-flex flex-wrap items-center justify-center gap-1 p-1 rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant shadow-sm"
            >
              {CONTEXT_TABS.map((t) => {
                const active = activeContext === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => onSelectContext(t.id)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-brand-navy text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-brand-navy'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <p className="font-body text-sm text-light-on-surface-variant max-w-xl mx-auto">
              {ctx.subtitle}
            </p>
          </div>

          {/* Dominant Realistic Aviation Visual */}
          <div className="relative my-5 flex items-center justify-center flex-1">
            <div
              className="aircraft-parallax w-full max-w-[680px] rounded-xl overflow-hidden shadow-lg border border-light-outline-variant bg-light-surface-container-lowest aspect-[16/9] max-h-[310px]"
              style={{
                transform: parallax.active
                  ? `translate3d(${parallax.x}px, ${parallax.y}px, 0) scale(1.01)`
                  : 'translate3d(0, 0, 0) scale(1)',
              }}
            >
              <AviationImage src={ctx.image} alt={ctx.imageAlt} />
            </div>
          </div>

          {/* Stage Footer Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-light-outline-variant/80">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-brand-navy">
              <span className="font-semibold">{ctx.entityCode}</span>
              <span className="text-light-outline" aria-hidden="true">·</span>
              <span className="text-light-on-surface-variant font-body">{ctx.jurisdiction}</span>
            </div>
            <button
              type="button"
              onClick={() => onExploreOrg(ctx.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore Organisation</span>
              <GitFork className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* RIGHT CONTEXTUAL INTELLIGENCE PANEL */}
        <aside className="lg:col-span-3 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-4">
          <div className="space-y-4">
            <div>
              <div className="font-mono text-xs text-interactive-blue-ink font-medium">
                {ctx.entityCode}
              </div>
              <h2 className="font-headline text-lg font-bold text-brand-navy mt-0.5 leading-snug">
                {ctx.entityName}
              </h2>
            </div>

            <div className="space-y-3 divide-y divide-light-outline-variant">
              <div className="pb-3">
                <div className="font-label text-xs font-semibold text-light-on-surface-variant mb-2">
                  Connected Entities
                </div>
                <ul className="space-y-1.5 text-xs text-brand-navy">
                  {ctx.connectedOrgs.map((o) => (
                    <li key={o} className="leading-relaxed">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>

              {ctx.departments && (
                <div className="py-3">
                  <div className="font-label text-xs font-semibold text-light-on-surface-variant mb-2">
                    Organisational Departments
                  </div>
                  <p className="text-xs text-light-on-surface leading-relaxed">
                    {ctx.departments.join(' · ')}
                  </p>
                </div>
              )}

              {ctx.programmes && (
                <div className="py-3">
                  <div className="font-label text-xs font-semibold text-light-on-surface-variant mb-1.5">
                    Training Programmes &amp; Simulators
                  </div>
                  <p className="text-xs text-brand-navy font-medium mb-1.5">{ctx.simulators}</p>
                  <ul className="space-y-1 text-xs text-light-on-surface-variant">
                    {ctx.programmes.map((p) => (
                      <li key={p}>• {p}</li>
                    ))}
                  </ul>
                </div>
              )}

              {ctx.branches && (
                <div className="py-3">
                  <div className="font-label text-xs font-semibold text-light-on-surface-variant mb-2">
                    Primary Directorates
                  </div>
                  <p className="text-xs text-light-on-surface leading-relaxed">
                    {ctx.branches.join(' · ')}
                  </p>
                </div>
              )}

              <div className="pt-3">
                <div className="font-label text-xs font-semibold text-light-on-surface-variant mb-2 tabular-nums">
                  Related Standards &amp; Documents ({linkedDocs.length})
                </div>
                <ul className="space-y-1 text-xs text-light-on-surface">
                  {ctx.standards.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-light-outline-variant">
            <button
              type="button"
              onClick={() => onExploreOrg(ctx.id)}
              className="px-3 py-2 rounded-lg bg-soft-blue-surface text-brand-navy font-label text-xs font-semibold hover:bg-interactive-blue hover:text-light-on-secondary transition-colors whitespace-nowrap cursor-pointer"
            >
              Explore Tree
            </button>
            <button
              type="button"
              onClick={onOpenLibrary}
              className="px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-brand-navy font-label text-xs font-semibold hover:border-interactive-blue transition-colors whitespace-nowrap cursor-pointer"
            >
              View Documents
            </button>
            <button
              type="button"
              onClick={onOpenOperations}
              className="col-span-2 px-3 py-2 rounded-lg bg-brand-navy text-light-on-primary font-label text-xs font-semibold hover:bg-light-primary-container transition-colors whitespace-nowrap cursor-pointer"
            >
              Open Operations Workspace
            </button>
          </div>
        </aside>
      </section>

      {/* ASYMMETRIC FUNCTIONAL AVIATION ENVIRONMENT MODULES */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-headline text-lg font-bold text-brand-navy">
            Aviation Environment Modules
          </h2>
          <span className="font-body text-xs text-light-on-surface-variant">
            Select any module to focus the command stage or open its workspace
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {ECOSYSTEM_MODULES.map((m) => (
            <article
              key={m.id}
              className={`${
                m.wide ? 'lg:col-span-2' : ''
              } bg-light-surface-container-lowest border border-light-outline-variant hover:border-interactive-blue rounded-xl overflow-hidden flex flex-col sm:flex-row transition-colors`}
            >
              {m.image ? (
                <div
                  className={`${
                    m.wide ? 'sm:w-48' : 'sm:w-32 lg:w-36'
                  } h-36 sm:h-auto shrink-0 bg-light-surface-container-low overflow-hidden`}
                >
                  <AviationImage src={m.image} alt={m.title} />
                </div>
              ) : (
                <div className="sm:w-48 h-36 sm:h-auto shrink-0 bg-soft-blue-surface flex items-center justify-center p-4">
                  <div className="w-28 h-20 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm p-3 flex flex-col justify-between">
                    <div className="flex items-center justify-between">
                      <ShieldCheck className="w-4 h-4 text-interactive-blue-ink" aria-hidden="true" />
                      <span className="font-mono text-xs font-semibold text-brand-navy">SMS</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full rounded bg-light-surface-container" />
                      <div className="h-1.5 w-2/3 rounded bg-interactive-blue" />
                    </div>
                  </div>
                </div>
              )}

              <div className="p-4 flex flex-col justify-between flex-1 min-w-0 gap-3">
                <div>
                  <h3 className="font-headline text-[15px] font-semibold text-brand-navy">
                    {m.title}
                  </h3>
                  <p className="font-body text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => {
                      if (m.id === 'safety') {
                        onOpenSafety();
                      } else {
                        onSelectContext(m.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-interactive-blue-ink hover:underline cursor-pointer"
                  >
                    <span>{m.action}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
