import { useEffect, useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  FOLDERS,
  type AviationDocument,
  type CrewMember,
  type FindingItem,
  type OrgTag,
} from '../data/aviationData';

function useEscapeClose(onClose: () => void) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);
}

interface SearchModalProps {
  docs: AviationDocument[];
  crew: CrewMember[];
  findings: FindingItem[];
  onClose: () => void;
  onSelectDoc: (doc: AviationDocument) => void;
  onSelectCrew: () => void;
  onSelectFinding: () => void;
}

export function UniversalSearchModal({
  docs,
  crew,
  findings,
  onClose,
  onSelectDoc,
  onSelectCrew,
  onSelectFinding,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  useEscapeClose(onClose);

  const ql = query.trim().toLowerCase();
  const docMatches = docs.filter(
    (d) =>
      !ql ||
      d.title.toLowerCase().includes(ql) ||
      d.id.toLowerCase().includes(ql) ||
      d.folder.toLowerCase().includes(ql)
  );
  const crewMatches = ql
    ? crew.filter(
        (c) =>
          c.name.toLowerCase().includes(ql) ||
          c.fleet.toLowerCase().includes(ql) ||
          c.license.toLowerCase().includes(ql)
      )
    : [];
  const findingMatches = ql
    ? findings.filter(
        (f) =>
          f.id.toLowerCase().includes(ql) ||
          f.title.toLowerCase().includes(ql) ||
          f.owner.toLowerCase().includes(ql)
      )
    : [];

  return (
    <div
      className="fixed inset-0 z-50 bg-brand-navy/40 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-20 p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Universal Aviation Search"
        onClick={(e) => e.stopPropagation()}
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-2xl max-w-xl w-full p-5 space-y-3"
      >
        <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
          <span className="font-headline text-[15px] font-semibold text-brand-navy">
            Universal Aviation Search
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-light-on-surface-variant hover:text-brand-navy hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search aircraft, CAA, ATO, crew, CAPA, or document ID..."
          autoFocus
          className="w-full px-3.5 py-2.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-interactive-blue"
        />

        <div className="space-y-1.5 max-h-72 overflow-y-auto pr-0.5">
          {(ql ? docMatches : docs.slice(0, 4)).map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => {
                onSelectDoc(d);
                onClose();
              }}
              className="w-full text-left p-2.5 rounded-lg hover:bg-soft-blue-surface flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <span className="font-body text-xs font-medium text-brand-navy truncate">
                {d.title}
              </span>
              <span className="font-mono text-[11px] text-interactive-blue-ink shrink-0">
                {d.id}
              </span>
            </button>
          ))}

          {crewMatches.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onSelectCrew();
                onClose();
              }}
              className="w-full text-left p-2.5 rounded-lg hover:bg-soft-blue-surface flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <span className="font-body text-xs font-medium text-brand-navy truncate">
                {c.name}
              </span>
              <span className="font-mono text-[11px] text-light-on-surface-variant shrink-0">
                {c.fleet} · {c.base}
              </span>
            </button>
          ))}

          {findingMatches.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                onSelectFinding();
                onClose();
              }}
              className="w-full text-left p-2.5 rounded-lg hover:bg-soft-blue-surface flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <span className="font-body text-xs font-medium text-brand-navy truncate">
                {f.title}
              </span>
              <span className="font-mono text-[11px] text-urgent-orange-ink shrink-0">
                {f.id}
              </span>
            </button>
          ))}

          {ql &&
            docMatches.length === 0 &&
            crewMatches.length === 0 &&
            findingMatches.length === 0 && (
              <div className="py-6 text-center text-xs text-light-on-surface-variant">
                No matching aviation records found for “{query}”.
              </div>
            )}
        </div>
      </div>
    </div>
  );
}

interface UploadDocModalProps {
  defaultFolder: string;
  onClose: () => void;
  onSubmit: (doc: {
    title: string;
    folder: string;
    linkedOrgs: OrgTag[];
    summary: string;
  }) => void;
}

const ALL_ORG_TAGS: OrgTag[] = ['Airline', 'ATO', 'CAA', 'MRO'];

export function UploadDocModal({ defaultFolder, onClose, onSubmit }: UploadDocModalProps) {
  const [title, setTitle] = useState('');
  const [folder, setFolder] = useState(defaultFolder);
  const [summary, setSummary] = useState('');
  const [linkedOrgs, setLinkedOrgs] = useState<OrgTag[]>(['Airline', 'ATO', 'CAA']);
  useEscapeClose(onClose);

  function toggleOrg(tag: OrgTag) {
    setLinkedOrgs((prev) =>
      prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Upload and Link Aviation Document"
        onClick={(e) => e.stopPropagation()}
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-2xl max-w-md w-full p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-lg font-bold text-brand-navy">
            Upload &amp; Link Aviation Document
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-light-on-surface-variant hover:text-brand-navy hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({
              title: title.trim() || 'Linked Training & Operations Directive',
              folder,
              linkedOrgs: linkedOrgs.length > 0 ? linkedOrgs : ['Airline'],
              summary:
                summary.trim() ||
                'Uploaded demonstration document synchronized across authorised organisational trees.',
            });
          }}
          className="space-y-3.5"
        >
          <div className="space-y-1">
            <label htmlFor="doc-title-input" className="block text-xs font-semibold text-brand-navy">
              Document Title
            </label>
            <input
              id="doc-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., A350 EBT Recurrent Supplement"
              className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface focus:outline-none focus:border-interactive-blue"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="doc-folder-select" className="block text-xs font-semibold text-brand-navy">
              Knowledge Collection
            </label>
            <select
              id="doc-folder-select"
              value={folder}
              onChange={(e) => setFolder(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface focus:outline-none focus:border-interactive-blue"
            >
              {FOLDERS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.id}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label htmlFor="doc-summary-input" className="block text-xs font-semibold text-brand-navy">
              Summary (optional)
            </label>
            <textarea
              id="doc-summary-input"
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Brief regulatory scope or operational note..."
              className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface focus:outline-none focus:border-interactive-blue resize-none"
            />
          </div>

          <div className="space-y-2">
            <div className="text-xs font-semibold text-brand-navy">
              Linked Organisations (shared single record)
            </div>
            <div className="flex flex-wrap gap-3 text-xs text-light-on-surface">
              {ALL_ORG_TAGS.map((tag) => (
                <label key={tag} className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={linkedOrgs.includes(tag)}
                    onChange={() => toggleOrg(tag)}
                    className="rounded border-light-outline-variant accent-brand-navy cursor-pointer"
                  />
                  <span>{tag}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-light-outline-variant text-xs font-semibold text-brand-navy hover:bg-light-surface-container-low cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary text-xs font-semibold cursor-pointer"
            >
              Upload &amp; Sync
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface HazardModalProps {
  onClose: () => void;
  onSubmit: (hazard: {
    title: string;
    owner: string;
    riskInit: string;
    riskRes: string;
    level: string;
  }) => void;
}

export function ReportHazardModal({ onClose, onSubmit }: HazardModalProps) {
  const [title, setTitle] = useState('');
  const [owner, setOwner] = useState('Capt. Layla Al-Harbi');
  const [riskInit, setRiskInit] = useState('3C');
  const [riskRes, setRiskRes] = useState('2B');
  useEscapeClose(onClose);

  return (
    <div
      className="fixed inset-0 z-50 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Report Safety Hazard"
        onClick={(e) => e.stopPropagation()}
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl shadow-2xl max-w-md w-full p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-lg font-bold text-brand-navy">
            Log SMS Safety Report
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-light-on-surface-variant hover:text-brand-navy hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit({
              title: title.trim() || 'Runway Foreign Object Debris Observation — OKBK Apron',
              owner: owner.trim() || 'Safety Manager',
              riskInit,
              riskRes,
              level: riskInit.startsWith('5') || riskInit.startsWith('4') ? 'Level 1 Critical' : 'Level 2 Major',
            });
          }}
          className="space-y-3.5"
        >
          <div className="space-y-1">
            <label htmlFor="hazard-title" className="block text-xs font-semibold text-brand-navy">
              Hazard Description
            </label>
            <input
              id="hazard-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Ground vehicle incursion near Stand 14"
              className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface focus:outline-none focus:border-interactive-blue"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="hazard-owner" className="block text-xs font-semibold text-brand-navy">
              Assigned Owner
            </label>
            <input
              id="hazard-owner"
              type="text"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs text-light-on-surface focus:outline-none focus:border-interactive-blue"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label htmlFor="risk-init" className="block text-xs font-semibold text-brand-navy">
                Initial Risk
              </label>
              <select
                id="risk-init"
                value={riskInit}
                onChange={(e) => setRiskInit(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs font-mono text-light-on-surface focus:outline-none focus:border-interactive-blue"
              >
                {['5A', '4B', '4C', '3B', '3C', '3D', '2C'].map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label htmlFor="risk-res" className="block text-xs font-semibold text-brand-navy">
                Residual Risk
              </label>
              <select
                id="risk-res"
                value={riskRes}
                onChange={(e) => setRiskRes(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-light-surface-container-low border border-light-outline-variant text-xs font-mono text-light-on-surface focus:outline-none focus:border-interactive-blue"
              >
                {['2A', '2B', '1B', '1C', '1D', '1E'].map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg border border-light-outline-variant text-xs font-semibold text-brand-navy hover:bg-light-surface-container-low cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary text-xs font-semibold cursor-pointer"
            >
              Submit Report
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ToastBannerProps {
  title: string;
  detail: string;
  onDismiss: () => void;
}

export function ToastBanner({ title, detail, onDismiss }: ToastBannerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 animate-toast-in flex items-center gap-3 px-4 py-3 rounded-xl bg-light-surface-container-lowest border border-interactive-blue shadow-xl max-w-sm"
    >
      <CheckCircle2 className="w-5 h-5 text-interactive-blue-ink shrink-0" aria-hidden="true" />
      <div className="min-w-0">
        <div className="font-headline text-xs font-bold text-light-on-surface">{title}</div>
        <div className="font-mono text-[11px] text-light-on-surface-variant truncate">{detail}</div>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="text-light-on-surface-variant hover:text-brand-navy shrink-0 cursor-pointer"
      >
        <X className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
