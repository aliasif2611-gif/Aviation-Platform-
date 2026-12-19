import { Bell, FolderOpen, GitFork, Globe, PlaneTakeoff, Search } from 'lucide-react';
import type { NavId } from '../data/aviationData';

interface TopNavProps {
  activeNav: NavId;
  onSelectNav: (nav: NavId) => void;
  urgentCount: number;
  onOpenSearch: () => void;
  onOpenExpiry: () => void;
}

const NAV_ITEMS: Array<{ id: NavId; label: string; Icon: typeof Globe }> = [
  { id: 'ecosystem', label: 'Aviation Ecosystem', Icon: Globe },
  { id: 'organisations', label: 'Organisations', Icon: GitFork },
  { id: 'operations', label: 'Operations', Icon: PlaneTakeoff },
  { id: 'library', label: 'Knowledge Library', Icon: FolderOpen },
];

export function TopNav({
  activeNav,
  onSelectNav,
  urgentCount,
  onOpenSearch,
  onOpenExpiry,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Left: JETSTREAM Logo & Identity */}
        <button
          type="button"
          onClick={() => onSelectNav('ecosystem')}
          className="flex items-center gap-3 text-left shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-blue rounded-md"
        >
          <div className="w-9 h-9 rounded-lg bg-brand-navy flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="#E8F2F8" strokeWidth="1.4" opacity="0.65" />
              <path d="M4 13.5L12 7.5L20 13.5L12 11.2L4 13.5Z" fill="#FFFFFF" />
            </svg>
          </div>
          <div className="leading-tight">
            <div className="font-headline text-[15px] font-bold text-brand-navy tracking-tight whitespace-nowrap">
              JETSTREAM
            </div>
            <div className="font-body text-xs text-light-on-surface-variant hidden sm:block whitespace-nowrap">
              Aviation Command Environment
            </div>
          </div>
        </button>

        {/* Centre: 4 Primary Navigation Destinations (desktop) */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1 min-w-0">
          {NAV_ITEMS.map(({ id, label, Icon }) => {
            const active = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectNav(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-blue ${
                  active
                    ? 'bg-soft-blue-surface text-brand-navy border border-interactive-blue/60'
                    : 'text-light-on-surface-variant border border-transparent hover:text-brand-navy hover:bg-light-surface-container-low'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right: Universal Search, Notifications, Profile */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search ecosystem"
            className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-interactive-blue text-light-on-surface-variant hover:text-brand-navy font-body text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-blue"
          >
            <Search className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden xl:inline">Search ecosystem</span>
          </button>

          <button
            type="button"
            onClick={onOpenExpiry}
            aria-label={`Open expiry and CAPA alerts (${urgentCount} urgent)`}
            className="relative inline-flex items-center justify-center w-9 h-9 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-interactive-blue text-brand-navy transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-blue"
          >
            <Bell className="w-4 h-4" aria-hidden="true" />
            {urgentCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-dispatch-crimson text-light-on-error font-mono text-[11px] font-semibold leading-[18px] text-center tabular-nums">
                {urgentCount}
              </span>
            )}
          </button>

          <div className="hidden xl:flex items-center gap-2.5 pl-2.5 ml-0.5 border-l border-light-outline-variant shrink-0">
            <div className="w-8 h-8 rounded-full bg-brand-navy text-light-on-primary flex items-center justify-center font-headline text-xs font-bold">
              AM
            </div>
            <div className="text-left leading-tight">
              <div className="font-headline text-xs font-semibold text-brand-navy whitespace-nowrap">
                Accountable Mgr
              </div>
              <div className="font-mono text-[11px] text-light-on-surface-variant whitespace-nowrap tabular-nums">
                OKAC · KWI
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Mobile Primary Navigation"
        className="md:hidden flex items-center gap-1 px-4 pb-2.5 overflow-x-auto border-t border-light-outline-variant/60 pt-2"
      >
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = activeNav === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectNav(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-label text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-soft-blue-surface text-brand-navy border border-interactive-blue/60'
                  : 'text-light-on-surface-variant border border-transparent hover:bg-light-surface-container-low'
              }`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
