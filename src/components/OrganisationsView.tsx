import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Compass,
  Factory,
  FolderOpen,
  GraduationCap,
  IdCard,
  Landmark,
  Minus,
  Monitor,
  Plane,
  Plus,
  Search,
  Shield,
  Users,
  Wrench,
} from 'lucide-react';
import {
  ORG_TAG_BY_ID,
  ORG_TREES,
  type AviationDocument,
  type OrgId,
  type OrgNode,
} from '../data/aviationData';

interface OrganisationsViewProps {
  treeOrg: OrgId;
  onSelectTreeOrg: (org: OrgId) => void;
  docs: AviationDocument[];
  onOpenDocument: (doc: AviationDocument) => void;
}

const ORG_BUTTONS: Array<{ id: OrgId; label: string }> = [
  { id: 'airline', label: 'Airline (AOC)' },
  { id: 'caa', label: 'Civil Aviation (CAA)' },
  { id: 'ato', label: 'Training (ATO)' },
  { id: 'engineering', label: 'Engineering (MRO)' },
];

function NodeIcon({ icon, className }: { icon: OrgNode['icon']; className?: string }) {
  switch (icon) {
    case 'compass': return <Compass className={className} aria-hidden="true" />;
    case 'users': return <Users className={className} aria-hidden="true" />;
    case 'graduation': return <GraduationCap className={className} aria-hidden="true" />;
    case 'shield': return <Shield className={className} aria-hidden="true" />;
    case 'badge-check': return <BadgeCheck className={className} aria-hidden="true" />;
    case 'wrench': return <Wrench className={className} aria-hidden="true" />;
    case 'landmark': return <Landmark className={className} aria-hidden="true" />;
    case 'folder': return <FolderOpen className={className} aria-hidden="true" />;
    case 'id-card': return <IdCard className={className} aria-hidden="true" />;
    case 'plane': return <Plane className={className} aria-hidden="true" />;
    case 'book': return <BookOpen className={className} aria-hidden="true" />;
    case 'monitor': return <Monitor className={className} aria-hidden="true" />;
    case 'award': return <Award className={className} aria-hidden="true" />;
    case 'factory': return <Factory className={className} aria-hidden="true" />;
  }
}

export function OrganisationsView({
  treeOrg,
  onSelectTreeOrg,
  docs,
  onOpenDocument,
}: OrganisationsViewProps) {
  const [activeNodeId, setActiveNodeId] = useState<string | null>('trn-chk');
  const [inSubTree, setInSubTree] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [search, setSearch] = useState('');

  const org = ORG_TREES[treeOrg];
  const filteredNodes = org.nodes.filter(
    (n) =>
      !search.trim() ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.children.some((ch) => ch.toLowerCase().includes(search.toLowerCase()))
  );
  const selectedNode = org.nodes.find((n) => n.id === activeNodeId) ?? org.nodes[0];
  const trainingNode = org.nodes.find((n) => n.id === 'trn-chk');
  const orgTag = ORG_TAG_BY_ID[treeOrg];
  const orgDocs = docs.filter((d) => d.linkedOrgs.includes(orgTag));

  function switchOrg(next: OrgId) {
    onSelectTreeOrg(next);
    setInSubTree(false);
    setActiveNodeId(ORG_TREES[next].nodes[0]?.id ?? null);
    setSearch('');
  }

  return (
    <main className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-5 space-y-4">
      {/* Top Tree Toolbar */}
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {ORG_BUTTONS.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => switchOrg(btn.id)}
              className={`px-3.5 py-2 rounded-lg font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                treeOrg === btn.id
                  ? 'bg-brand-navy text-light-on-primary'
                  : 'bg-light-surface-container-low text-light-on-surface-variant hover:text-brand-navy'
              }`}
            >
              {btn.label}
            </button>
          ))}

          {inSubTree && (
            <button
              type="button"
              onClick={() => setInSubTree(false)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-soft-blue-surface text-brand-navy font-label text-xs font-semibold border border-interactive-blue/60 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to {org.root.title}</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tree nodes..."
              aria-label="Search organisation tree nodes"
              className="pl-8 pr-3 py-1.5 w-44 sm:w-52 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-interactive-blue"
            />
          </div>

          <div className="flex items-center gap-1 bg-light-surface-container-low border border-light-outline-variant rounded-lg p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.1).toFixed(2))))}
              aria-label="Zoom out"
              className="w-7 h-7 flex items-center justify-center rounded text-brand-navy hover:bg-light-surface-container-lowest cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <span className="font-mono text-xs font-medium text-brand-navy w-11 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.15, Number((z + 0.1).toFixed(2))))}
              aria-label="Zoom in"
              className="w-7 h-7 flex items-center justify-center rounded text-brand-navy hover:bg-light-surface-container-lowest cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        {/* Organisational Tree Canvas */}
        <div className="lg:col-span-8 studio-stage border border-light-outline-variant rounded-xl p-6 overflow-auto min-h-[500px]">
          <div
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top center',
              transition: 'transform 200ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            className="space-y-2"
          >
            {inSubTree && trainingNode ? (
              <div className="flex flex-col items-center">
                <div className="px-6 py-4 rounded-xl bg-brand-navy text-light-on-primary shadow-md text-center max-w-md w-full">
                  <div className="font-mono text-[11px] text-soft-blue-surface tracking-wide">
                    Organisational Sub-Tree
                  </div>
                  <div className="font-headline text-lg font-bold mt-0.5">
                    Training and Checking
                  </div>
                </div>

                <svg className="w-full h-10" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M400 0 V20 M80 20 H720 M80 20 V40 M240 20 V40 M400 20 V40 M560 20 V40 M720 20 V40"
                    fill="none"
                    stroke="#2782AA"
                    strokeWidth="2"
                    className="tree-line"
                  />
                </svg>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 w-full">
                  {trainingNode.children.map((sub) => (
                    <div
                      key={sub}
                      className="p-4 rounded-xl bg-light-surface-container-lowest border border-interactive-blue/70"
                    >
                      <div className="font-headline text-sm font-semibold text-brand-navy leading-snug">
                        {sub}
                      </div>
                      <div className="font-mono text-[11px] text-interactive-blue-ink mt-1.5">
                        Active Programme
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="px-6 py-4 rounded-xl bg-brand-navy text-light-on-primary shadow-md flex items-center gap-3.5 max-w-lg w-full">
                  <div className="w-10 h-10 rounded-lg bg-light-primary-container flex items-center justify-center shrink-0">
                    <NodeIcon icon={org.root.icon} className="w-5 h-5 text-light-on-primary" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] text-soft-blue-surface truncate">
                      {org.root.type}
                    </div>
                    <div className="font-headline text-lg font-bold leading-snug">
                      {org.root.title}
                    </div>
                  </div>
                </div>

                <svg className="w-full h-10" viewBox="0 0 800 40" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M400 0 V20 M100 20 H700 M100 20 V40 M300 20 V40 M500 20 V40 M700 20 V40"
                    fill="none"
                    stroke="#2782AA"
                    strokeWidth="1.8"
                    className="tree-line"
                  />
                </svg>

                {filteredNodes.length === 0 ? (
                  <div className="py-12 text-center text-sm text-light-on-surface-variant">
                    No organisational units match “{search}”.
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 w-full">
                    {filteredNodes.map((n) => {
                      const isSelected = selectedNode?.id === n.id;
                      return (
                        <div
                          key={n.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setActiveNodeId(n.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setActiveNodeId(n.id);
                            }
                          }}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-3 ${
                            isSelected
                              ? 'bg-soft-blue-surface border-interactive-blue shadow-sm'
                              : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-interactive-blue/60'
                          }`}
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <NodeIcon icon={n.icon} className="w-5 h-5 text-brand-navy shrink-0" />
                              <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
                                {n.children.length}
                              </span>
                            </div>
                            <div className="font-headline text-[15px] font-semibold text-brand-navy mt-2 leading-snug">
                              {n.title}
                            </div>
                            <div className="font-body text-xs text-light-on-surface-variant mt-0.5">
                              {n.type}
                            </div>

                            <ul className="mt-3 pt-2.5 border-t border-light-outline-variant/80 space-y-1">
                              {n.children.slice(0, 3).map((ch) => (
                                <li key={ch} className="font-body text-xs text-light-on-surface truncate">
                                  • {ch}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {n.hasSubTree && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setInSubTree(true);
                              }}
                              className="w-full py-2 px-3 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <span>Expand Sub-Tree</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Context & Connected Documents Inspector */}
        <aside className="lg:col-span-4 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 space-y-4">
          <div className="pb-3 border-b border-light-outline-variant">
            <div className="font-mono text-xs text-interactive-blue-ink font-medium">
              Selected Node
            </div>
            <h2 className="font-headline text-lg font-bold text-brand-navy mt-0.5">
              {selectedNode ? selectedNode.title : org.root.title}
            </h2>
            <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
              {selectedNode ? selectedNode.type : org.root.type}
            </p>

            {selectedNode && (
              <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs text-light-on-surface">
                {selectedNode.children.map((c, idx) => (
                  <span key={c}>
                    {c}
                    {idx < selectedNode.children.length - 1 && (
                      <span className="ml-2 text-light-outline" aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="font-label text-xs font-semibold text-brand-navy tabular-nums">
                Connected Knowledge Records ({orgDocs.length})
              </div>
            </div>
            <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
              Documents linked to {orgTag} appear here automatically with shared IDs and versions.
            </p>

            <div className="space-y-2 max-h-[360px] overflow-y-auto pr-0.5">
              {orgDocs.length === 0 ? (
                <p className="text-xs text-light-on-surface-variant py-4 text-center">
                  No documents linked to {orgTag}.
                </p>
              ) : (
                orgDocs.map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onOpenDocument(d)}
                    className="w-full text-left p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant hover:border-interactive-blue hover:bg-soft-blue-surface/50 transition-colors cursor-pointer"
                  >
                    <div className="font-headline text-xs font-semibold text-brand-navy leading-snug">
                      {d.title}
                    </div>
                    <div className="font-mono text-[11px] text-interactive-blue-ink mt-1 tabular-nums">
                      {d.id} · {d.version} · {d.linkedOrgs.join(' ↔ ')}
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
