import { useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import {
  IMAGES,
  type CrewMember,
  type FindingItem,
  type OpsTabId,
} from '../data/aviationData';
import { AviationImage } from './AviationImage';

interface OperationsViewProps {
  opsTab: OpsTabId;
  onSelectOpsTab: (tab: OpsTabId) => void;
  crew: CrewMember[];
  findings: FindingItem[];
  onRenewCrew: (id: string) => void;
  onCloseCapa: (id: string) => void;
  onOpenHazardModal: () => void;
}

const OPS_TABS: Array<{ id: OpsTabId; label: string }> = [
  { id: 'training', label: 'Pilot Training & Crew' },
  { id: 'scheduling', label: 'Crew Scheduling' },
  { id: 'safety', label: 'Aviation Safety' },
  { id: 'audits', label: 'Audits & Inspections' },
  { id: 'engineering', label: 'Engineering Management' },
  { id: 'expiry', label: 'Expiry Management' },
];

const SEVERITIES = ['A', 'B', 'C', 'D', 'E'] as const;
const LIKELIHOODS = [5, 4, 3, 2, 1] as const;

export function OperationsView({
  opsTab,
  onSelectOpsTab,
  crew,
  findings,
  onRenewCrew,
  onCloseCapa,
  onOpenHazardModal,
}: OperationsViewProps) {
  const [roleFilter, setRoleFilter] = useState<'All' | 'Pilot' | 'Cabin Crew' | 'Engineer'>('All');
  const [simFleet, setSimFleet] = useState(18);
  const [simBlockHours, setSimBlockHours] = useState(5400);
  const [selectedRiskCell, setSelectedRiskCell] = useState<string | null>(null);

  return (
    <main className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-5 space-y-5">
      {/* Segmented Workspace Tabs */}
      <div
        role="tablist"
        aria-label="Operations Modules"
        className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-1.5 flex flex-wrap gap-1"
      >
        {OPS_TABS.map((t) => {
          const active = opsTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onSelectOpsTab(t.id)}
              className={`px-3.5 py-2 rounded-lg font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-brand-navy text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-brand-navy hover:bg-light-surface-container-low'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {/* 1. PILOT TRAINING & CREW */}
      {opsTab === 'training' && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 bg-light-surface-container-lowest border border-light-outline-variant rounded-lg">
              {(['All', 'Pilot', 'Cabin Crew', 'Engineer'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRoleFilter(r)}
                  className={`px-3 py-1.5 rounded-md font-label text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    roleFilter === r
                      ? 'bg-soft-blue-surface text-brand-navy'
                      : 'text-light-on-surface-variant hover:text-brand-navy'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              Showing {crew.filter((c) => roleFilter === 'All' || c.role === roleFilter).length} of{' '}
              {crew.length} personnel
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {crew
              .filter((c) => roleFilter === 'All' || c.role === roleFilter)
              .map((c) => {
                const statusColor =
                  c.daysLeft === 0
                    ? 'text-dispatch-crimson-ink'
                    : c.daysLeft <= 15
                    ? 'text-urgent-orange-ink'
                    : 'text-airworthy-emerald-ink';
                const statusLabel = c.daysLeft === 0 ? 'Grounded' : `${c.daysLeft}d left`;

                return (
                  <article
                    key={c.id}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-headline text-[15px] font-semibold text-brand-navy truncate">
                            {c.name}
                          </h3>
                          <p className="font-body text-xs text-light-on-surface-variant mt-0.5">
                            {c.rank} · {c.fleet} ({c.base})
                          </p>
                        </div>
                        <span className={`font-mono text-xs font-semibold shrink-0 tabular-nums ${statusColor}`}>
                          {statusLabel}
                        </span>
                      </div>

                      <div className="space-y-1.5 pt-2.5 border-t border-light-outline-variant">
                        {c.quals.map((q) => (
                          <div key={q.name} className="flex items-center justify-between text-xs">
                            <span className="text-light-on-surface">{q.name}</span>
                            <span className="font-mono text-light-on-surface-variant tabular-nums">
                              {q.exp}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRenewCrew(c.id)}
                      className="w-full py-2 px-3 rounded-lg bg-soft-blue-surface hover:bg-brand-navy text-brand-navy hover:text-light-on-primary font-label text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Log Passed Check / Renew (+12m)
                    </button>
                  </article>
                );
              })}
          </div>
        </section>
      )}

      {/* 2. CREW SCHEDULING */}
      {opsTab === 'scheduling' && (() => {
        const reqCap = Math.ceil((simBlockHours / 75) * 1.18);
        const delta = 82 - reqCap;
        return (
          <section className="space-y-4">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
              <label className="block space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-light-on-surface">Active Fleet</span>
                  <span className="font-mono font-semibold text-brand-navy tabular-nums">
                    {simFleet} Aircraft
                  </span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={40}
                  value={simFleet}
                  onChange={(e) => setSimFleet(Number(e.target.value))}
                  className="w-full accent-brand-navy cursor-pointer"
                />
              </label>

              <label className="block space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-light-on-surface">Monthly Block Hours</span>
                  <span className="font-mono font-semibold text-brand-navy tabular-nums">
                    {simBlockHours.toLocaleString()}h
                  </span>
                </div>
                <input
                  type="range"
                  min={1000}
                  max={12000}
                  step={200}
                  value={simBlockHours}
                  onChange={(e) => setSimBlockHours(Number(e.target.value))}
                  className="w-full accent-brand-navy cursor-pointer"
                />
              </label>

              <div className="p-3.5 rounded-lg bg-soft-blue-surface border border-interactive-blue/60 flex items-center justify-between gap-2">
                <div>
                  <div className="font-label text-xs font-semibold text-brand-navy">
                    Required Captains
                  </div>
                  <div
                    className={`font-mono text-[11px] font-medium tabular-nums mt-0.5 ${
                      delta >= 0 ? 'text-airworthy-emerald-ink' : 'text-dispatch-crimson-ink'
                    }`}
                  >
                    {delta >= 0 ? `+${delta} buffer vs 82 active` : `${delta} deficit vs 82 active`}
                  </div>
                </div>
                <span className="font-headline text-2xl font-bold text-brand-navy tabular-nums">
                  {reqCap}
                </span>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead className="bg-light-surface-container-low border-b border-light-outline-variant font-mono text-xs text-light-on-surface-variant">
                  <tr>
                    <th className="p-3.5 font-semibold">Crew &amp; 28d FTL</th>
                    <th className="p-3 font-semibold">MON</th>
                    <th className="p-3 font-semibold">TUE</th>
                    <th className="p-3 font-semibold">WED</th>
                    <th className="p-3 font-semibold">THU</th>
                    <th className="p-3 font-semibold">FRI</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant">
                  {crew.slice(0, 5).map((c) => (
                    <tr key={c.id} className="hover:bg-light-surface-container-low/60 transition-colors">
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span className="font-headline text-sm font-semibold text-brand-navy">
                            {c.name}
                          </span>
                          {c.daysLeft === 0 && (
                            <span className="font-mono text-[11px] font-semibold text-dispatch-crimson-ink">
                              LOCKED
                            </span>
                          )}
                        </div>
                        <div className="font-mono text-[11px] text-light-on-surface-variant tabular-nums mt-0.5">
                          {c.hours28d}/100h · {c.hours12m}/900h
                        </div>
                      </td>
                      <td className="p-3 font-mono text-xs font-medium text-brand-navy tabular-nums">
                        {c.daysLeft === 0 ? '—' : 'KWI–ATH'}
                      </td>
                      <td className="p-3 font-mono text-xs text-light-on-surface-variant">REST</td>
                      <td className="p-3 font-mono text-xs font-medium text-brand-navy tabular-nums">
                        {c.daysLeft === 0 ? '—' : 'KWI–DXB'}
                      </td>
                      <td className="p-3 font-mono text-xs font-semibold text-sovereign-gold-ink">
                        SIM EBT
                      </td>
                      <td className="p-3 font-mono text-xs font-medium text-brand-navy tabular-nums">
                        {c.daysLeft === 0 ? '—' : 'KWI–LHR'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        );
      })()}

      {/* 3. AVIATION SAFETY */}
      {opsTab === 'safety' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-headline text-lg font-bold text-brand-navy">
                ICAO Doc 9859 — 5×5 Risk Matrix
              </h2>
              {selectedRiskCell && (
                <button
                  type="button"
                  onClick={() => setSelectedRiskCell(null)}
                  className="text-xs font-semibold text-interactive-blue-ink hover:underline cursor-pointer"
                >
                  Clear filter
                </button>
              )}
            </div>

            <div className="grid grid-cols-6 gap-1.5 text-center font-mono text-xs">
              <div />
              {SEVERITIES.map((s) => (
                <div key={s} className="py-1 font-bold text-brand-navy">
                  {s}
                </div>
              ))}
              {LIKELIHOODS.map((l) => (
                <div key={l} className="contents">
                  <div className="flex items-center justify-center font-bold text-brand-navy tabular-nums">
                    {l}
                  </div>
                  {SEVERITIES.map((s, idx) => {
                    const code = `${l}${s}`;
                    const score = l * (5 - idx);
                    const cls =
                      score >= 12
                        ? 'bg-dispatch-crimson-soft text-dispatch-crimson-ink'
                        : score >= 6
                        ? 'bg-advisory-amber-soft text-advisory-amber-ink'
                        : 'bg-airworthy-emerald-soft text-airworthy-emerald-ink';
                    const isSelected = selectedRiskCell === code;
                    const hasReport = findings.some((f) => f.riskInit === code);

                    return (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setSelectedRiskCell(isSelected ? null : code)}
                        className={`p-2.5 rounded-lg font-bold transition-transform cursor-pointer tabular-nums ${cls} ${
                          isSelected ? 'ring-2 ring-brand-navy scale-[1.03]' : 'hover:opacity-90'
                        } ${hasReport ? 'underline underline-offset-2' : ''}`}
                        title={`Risk index ${code}${hasReport ? ' — active hazard logged' : ''}`}
                      >
                        {code}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>

            <p className="font-body text-xs text-light-on-surface-variant leading-relaxed">
              Underlined cells contain active safety reports. Select a cell to filter the reports list.
            </p>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-headline text-lg font-bold text-brand-navy">
                Active Safety Reports &amp; Hazards
              </h2>
              <button
                type="button"
                onClick={onOpenHazardModal}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Report Hazard</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {findings
                .filter((f) => !selectedRiskCell || f.riskInit === selectedRiskCell)
                .map((f) => (
                  <div
                    key={f.id}
                    className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <div className="font-headline text-sm font-semibold text-brand-navy">
                        {f.title}
                      </div>
                      <div className="font-mono text-[11px] text-light-on-surface-variant mt-1 tabular-nums">
                        {f.id} · Initial {f.riskInit} → Residual {f.riskRes} · {f.owner}
                      </div>
                    </div>
                    <span
                      className={`font-mono text-xs font-semibold shrink-0 ${
                        f.status === 'Closed' ? 'text-airworthy-emerald-ink' : 'text-urgent-orange-ink'
                      }`}
                    >
                      {f.status}
                    </span>
                  </div>
                ))}

              {selectedRiskCell &&
                findings.filter((f) => f.riskInit === selectedRiskCell).length === 0 && (
                  <p className="py-6 text-center text-xs text-light-on-surface-variant">
                    No active reports mapped to risk index {selectedRiskCell}.
                  </p>
                )}
            </div>
          </div>
        </section>
      )}

      {/* 4. AUDITS & INSPECTIONS */}
      {opsTab === 'audits' && (
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-headline text-lg font-bold text-brand-navy">
              Audit Findings &amp; CAPA Case Workflow
            </h2>
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              {findings.filter((f) => f.status === 'Open').length} open ·{' '}
              {findings.filter((f) => f.status === 'Closed').length} verified closed
            </span>
          </div>

          <div className="space-y-3">
            {findings.map((f) => (
              <article
                key={f.id}
                className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-wrap items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="font-mono text-xs text-interactive-blue-ink font-medium tabular-nums">
                    {f.id} · {f.type} · {f.level}
                  </div>
                  <h3 className="font-headline text-[15px] font-semibold text-brand-navy mt-1">
                    {f.title}
                  </h3>
                  <div className="font-body text-xs text-light-on-surface-variant mt-1 tabular-nums">
                    Owner: {f.owner} · Deadline: {f.daysLeft}d · Risk {f.riskInit} → {f.riskRes}
                  </div>
                </div>

                {f.status === 'Closed' ? (
                  <span className="inline-flex items-center gap-1.5 font-label text-xs font-semibold text-airworthy-emerald-ink shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Verified Closed</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onCloseCapa(f.id)}
                    className="px-4 py-2 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Verify Evidence &amp; Close
                  </button>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* 5. ENGINEERING MANAGEMENT */}
      {opsTab === 'engineering' && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden">
            <div className="h-56 overflow-hidden bg-light-surface-container-low">
              <AviationImage
                src={IMAGES.engineering}
                alt="High-bypass turbofan engine inside a Part-145 maintenance hangar"
              />
            </div>
            <div className="p-5">
              <h2 className="font-headline text-lg font-bold text-brand-navy">
                Part-145 Continuing Airworthiness
              </h2>
              <p className="font-body text-sm text-light-on-surface-variant mt-1.5 leading-relaxed">
                Real-time Part-66 certifying staff authorization and fleet Certificate of Release to
                Service governance.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {crew
              .filter((c) => c.role === 'Engineer')
              .map((e) => (
                <div
                  key={e.id}
                  className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 flex flex-wrap items-center justify-between gap-3"
                >
                  <div>
                    <div className="font-headline text-[15px] font-semibold text-brand-navy">
                      {e.name}
                    </div>
                    <div className="font-mono text-xs text-light-on-surface-variant mt-0.5 tabular-nums">
                      {e.rank} · {e.license} · {e.base}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        e.daysLeft === 0 ? 'text-dispatch-crimson-ink' : 'text-airworthy-emerald-ink'
                      }`}
                    >
                      {e.daysLeft === 0 ? 'Auth Expired' : `Valid (${e.daysLeft}d)`}
                    </span>
                    {e.daysLeft === 0 && (
                      <button
                        type="button"
                        onClick={() => onRenewCrew(e.id)}
                        className="px-3 py-1.5 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Renew
                      </button>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* 6. EXPIRY MANAGEMENT */}
      {opsTab === 'expiry' && (() => {
        const buckets = [
          {
            id: 'overdue',
            label: 'Overdue (0d)',
            items: crew.filter((c) => c.daysLeft === 0),
            accent: 'text-dispatch-crimson-ink',
          },
          {
            id: '7d',
            label: '7-Day Critical',
            items: crew.filter((c) => c.daysLeft > 0 && c.daysLeft <= 7),
            accent: 'text-dispatch-crimson-ink',
          },
          {
            id: '15d',
            label: '15-Day Urgent',
            items: crew.filter((c) => c.daysLeft > 7 && c.daysLeft <= 15),
            accent: 'text-urgent-orange-ink',
          },
          {
            id: '30d',
            label: '30-Day Advisory',
            items: crew.filter((c) => c.daysLeft > 15 && c.daysLeft <= 30),
            accent: 'text-advisory-amber-ink',
          },
        ];

        return (
          <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
            {buckets.map((b) => (
              <div
                key={b.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant">
                  <h3 className="font-headline text-[15px] font-semibold text-brand-navy">
                    {b.label}
                  </h3>
                  <span className={`font-mono text-sm font-bold tabular-nums ${b.accent}`}>
                    {b.items.length}
                  </span>
                </div>

                {b.items.length === 0 ? (
                  <p className="py-5 text-center text-xs text-light-on-surface-variant">
                    Clear — no items in this bucket.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {b.items.map((c) => (
                      <div
                        key={c.id}
                        className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="font-headline text-xs font-semibold text-brand-navy truncate">
                            {c.name}
                          </div>
                          <div className="font-mono text-[11px] text-light-on-surface-variant tabular-nums mt-0.5">
                            {c.fleet} · {c.base} · {c.daysLeft}d
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRenewCrew(c.id)}
                          className="px-2.5 py-1.5 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-xs font-semibold shrink-0 cursor-pointer"
                        >
                          Renew
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </section>
        );
      })()}
    </main>
  );
}
