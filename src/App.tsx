import { useEffect, useRef, useState } from 'react';
import {
  INITIAL_CREW,
  INITIAL_DOCS,
  INITIAL_FINDINGS,
  type AviationDocument,
  type ContextId,
  type CrewMember,
  type FindingItem,
  type NavId,
  type OpsTabId,
  type OrgId,
  type OrgTag,
} from './data/aviationData';
import { TopNav } from './components/TopNav';
import { EcosystemView } from './components/EcosystemView';
import { OrganisationsView } from './components/OrganisationsView';
import { LibraryView } from './components/LibraryView';
import { OperationsView } from './components/OperationsView';
import {
  ReportHazardModal,
  ToastBanner,
  UniversalSearchModal,
  UploadDocModal,
} from './components/Modals';

const STORAGE_KEY = 'jetstream_caoms_state_v1';

interface PersistedState {
  docs: AviationDocument[];
  crew: CrewMember[];
  findings: FindingItem[];
}

function loadPersisted(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (Array.isArray(parsed.docs) && Array.isArray(parsed.crew) && Array.isArray(parsed.findings)) {
        return {
          docs: parsed.docs,
          crew: parsed.crew,
          findings: parsed.findings,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }
  return {
    docs: INITIAL_DOCS,
    crew: INITIAL_CREW,
    findings: INITIAL_FINDINGS,
  };
}

export default function App() {
  const initial = loadPersisted();

  const [activeNav, setActiveNav] = useState<NavId>('ecosystem');
  const [activeContext, setActiveContext] = useState<ContextId>('airline');
  const [treeOrg, setTreeOrg] = useState<OrgId>('airline');
  const [activeFolder, setActiveFolder] = useState<string>('Training Documents');
  const [selectedDocId, setSelectedDocId] = useState<string>('DOC-EBT-2026');
  const [opsTab, setOpsTab] = useState<OpsTabId>('training');

  const [docs, setDocs] = useState<AviationDocument[]>(initial.docs);
  const [crew, setCrew] = useState<CrewMember[]>(initial.crew);
  const [findings, setFindings] = useState<FindingItem[]>(initial.findings);

  const [searchOpen, setSearchOpen] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [hazardOpen, setHazardOpen] = useState(false);
  const [toast, setToast] = useState<{ title: string; detail: string } | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ docs, crew, findings }));
    } catch {
      // Ignore storage quota errors
    }
  }, [docs, crew, findings]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  function showToast(title: string, detail: string) {
    setToast({ title, detail });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3400);
  }

  function handleSelectContext(ctx: ContextId) {
    setActiveContext(ctx);
    if (ctx !== 'framework') {
      setTreeOrg(ctx);
    }
  }

  function handleExploreOrg(ctx: ContextId) {
    setTreeOrg(ctx === 'framework' ? 'airline' : ctx);
    setActiveNav('organisations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenDocument(doc: AviationDocument) {
    setSelectedDocId(doc.id);
    setActiveFolder(doc.folder);
    setActiveNav('library');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRenewCrew(id: string) {
    const target = crew.find((c) => c.id === id);
    if (!target) return;
    setCrew((prev) =>
      prev.map((c) =>
        c.id === id
          ? {
              ...c,
              daysLeft: 365,
              status: 'Valid',
              quals: c.quals.map((q) => ({ ...q, days: 365, exp: '2027-12-19' })),
            }
          : c
      )
    );
    showToast('Qualification Renewed', `${target.name} cleared for active duty`);
  }

  function handleCloseCapa(id: string) {
    const target = findings.find((f) => f.id === id);
    if (!target) return;
    setFindings((prev) =>
      prev.map((f) => (f.id === id ? { ...f, status: 'Closed' } : f))
    );
    showToast('CAPA Verified & Closed', `${target.id} risk reduced ${target.riskInit} → ${target.riskRes}`);
  }

  function handleUploadDoc(input: {
    title: string;
    folder: string;
    linkedOrgs: OrgTag[];
    summary: string;
  }) {
    const id = `DOC-${Math.floor(1000 + Math.random() * 9000)}`;
    const newDoc: AviationDocument = {
      id,
      folder: input.folder,
      title: input.title,
      version: 'v1.0',
      date: '2026-12-19',
      scope: 'Shared Connected Record',
      linkedOrgs: input.linkedOrgs,
      summary: input.summary,
    };
    setDocs((prev) => [newDoc, ...prev]);
    setActiveFolder(input.folder);
    setSelectedDocId(id);
    setUploadOpen(false);
    showToast('Document Linked Across Organisations', `${id} available in ${input.linkedOrgs.join(', ')}`);
  }

  function handleReportHazard(input: {
    title: string;
    owner: string;
    riskInit: string;
    riskRes: string;
    level: string;
  }) {
    const id = `CAPA-${Math.floor(200 + Math.random() * 799)}`;
    const newFinding: FindingItem = {
      id,
      type: 'SMS / Voluntary Safety Report',
      level: input.level,
      title: input.title,
      owner: input.owner,
      daysLeft: 14,
      status: 'Open',
      riskInit: input.riskInit,
      riskRes: input.riskRes,
    };
    setFindings((prev) => [newFinding, ...prev]);
    setHazardOpen(false);
    showToast('Safety Hazard Logged', `${id} assigned to ${input.owner}`);
  }

  function handleResetDemoData() {
    setDocs(INITIAL_DOCS);
    setCrew(INITIAL_CREW);
    setFindings(INITIAL_FINDINGS);
    setActiveFolder('Training Documents');
    setSelectedDocId('DOC-EBT-2026');
    showToast('Demo Dataset Restored', 'Initial aviation records reloaded');
  }

  const urgentCount =
    crew.filter((c) => c.daysLeft <= 15).length +
    findings.filter((f) => f.status === 'Open' && f.daysLeft <= 15).length;

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background pb-12">
      <TopNav
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        urgentCount={urgentCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenExpiry={() => {
          setActiveNav('operations');
          setOpsTab('expiry');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {activeNav === 'ecosystem' && (
        <EcosystemView
          activeContext={activeContext}
          onSelectContext={handleSelectContext}
          onExploreOrg={handleExploreOrg}
          onOpenLibrary={() => {
            setActiveNav('library');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenOperations={() => {
            setActiveNav('operations');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenSafety={() => {
            setActiveNav('operations');
            setOpsTab('safety');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          docs={docs}
          onResetDemoData={handleResetDemoData}
        />
      )}

      {activeNav === 'organisations' && (
        <OrganisationsView
          treeOrg={treeOrg}
          onSelectTreeOrg={setTreeOrg}
          docs={docs}
          onOpenDocument={handleOpenDocument}
        />
      )}

      {activeNav === 'library' && (
        <LibraryView
          docs={docs}
          activeFolder={activeFolder}
          onSelectFolder={setActiveFolder}
          selectedDocId={selectedDocId}
          onSelectDocId={setSelectedDocId}
          onOpenUploadModal={() => setUploadOpen(true)}
          onJumpToOrg={(org) => {
            setTreeOrg(org);
            setActiveNav('organisations');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {activeNav === 'operations' && (
        <OperationsView
          opsTab={opsTab}
          onSelectOpsTab={setOpsTab}
          crew={crew}
          findings={findings}
          onRenewCrew={handleRenewCrew}
          onCloseCapa={handleCloseCapa}
          onOpenHazardModal={() => setHazardOpen(true)}
        />
      )}

      {searchOpen && (
        <UniversalSearchModal
          docs={docs}
          crew={crew}
          findings={findings}
          onClose={() => setSearchOpen(false)}
          onSelectDoc={handleOpenDocument}
          onSelectCrew={() => {
            setActiveNav('operations');
            setOpsTab('training');
          }}
          onSelectFinding={() => {
            setActiveNav('operations');
            setOpsTab('audits');
          }}
        />
      )}

      {uploadOpen && (
        <UploadDocModal
          defaultFolder={activeFolder}
          onClose={() => setUploadOpen(false)}
          onSubmit={handleUploadDoc}
        />
      )}

      {hazardOpen && (
        <ReportHazardModal
          onClose={() => setHazardOpen(false)}
          onSubmit={handleReportHazard}
        />
      )}

      {toast && (
        <ToastBanner
          title={toast.title}
          detail={toast.detail}
          onDismiss={() => setToast(null)}
        />
      )}
    </div>
  );
}
