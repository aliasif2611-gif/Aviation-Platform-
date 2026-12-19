import { useState } from 'react';
import { ArrowRight, FileText, Search, Upload } from 'lucide-react';
import {
  FOLDERS,
  IMAGES,
  type AviationDocument,
  type OrgId,
  type OrgTag,
} from '../data/aviationData';
import { AviationImage } from './AviationImage';

interface LibraryViewProps {
  docs: AviationDocument[];
  activeFolder: string;
  onSelectFolder: (folder: string) => void;
  selectedDocId: string;
  onSelectDocId: (id: string) => void;
  onOpenUploadModal: () => void;
  onJumpToOrg: (org: OrgId) => void;
}

function orgTagToId(tag: OrgTag): OrgId {
  if (tag === 'MRO') return 'engineering';
  if (tag === 'CAA') return 'caa';
  if (tag === 'ATO') return 'ato';
  return 'airline';
}

export function LibraryView({
  docs,
  activeFolder,
  onSelectFolder,
  selectedDocId,
  onSelectDocId,
  onOpenUploadModal,
  onJumpToOrg,
}: LibraryViewProps) {
  const [search, setSearch] = useState('');

  const trimmed = search.trim().toLowerCase();
  const folderDocs = docs.filter((d) => {
    const matchFolder = trimmed !== '' ? true : d.folder === activeFolder;
    const matchSearch =
      trimmed === '' ||
      d.title.toLowerCase().includes(trimmed) ||
      d.id.toLowerCase().includes(trimmed) ||
      d.summary.toLowerCase().includes(trimmed) ||
      d.folder.toLowerCase().includes(trimmed);
    return matchFolder && matchSearch;
  });

  const selectedDoc =
    docs.find((d) => d.id === selectedDocId) ?? folderDocs[0] ?? docs[0];

  return (
    <main className="max-w-[1680px] w-full mx-auto px-4 sm:px-6 py-5 space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold text-brand-navy">
            Aviation Knowledge Library
          </h1>
          <p className="font-body text-sm text-light-on-surface-variant mt-0.5">
            Dimensional regulatory collections with shared cross-organisation document linking.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-light-on-surface-variant pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search documents & IDs..."
              aria-label="Search knowledge library documents"
              className="pl-9 pr-3 py-2 w-56 sm:w-64 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-xs text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-interactive-blue"
            />
          </div>

          <button
            type="button"
            onClick={onOpenUploadModal}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-brand-navy hover:bg-light-primary-container text-light-on-primary font-label text-[13px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Upload &amp; Link Document</span>
          </button>
        </div>
      </div>

      {/* 8 Dimensional Aviation Folder Components */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {FOLDERS.map((f) => {
          const active = activeFolder === f.id && trimmed === '';
          const count = docs.filter((d) => d.folder === f.id).length;

          const previewImg =
            f.preview === 'aircraft'
              ? IMAGES.airline
              : f.preview === 'sim'
              ? IMAGES.ato
              : f.preview === 'engine'
              ? IMAGES.engineering
              : f.preview === 'caa'
              ? IMAGES.caa
              : null;

          return (
            <button
              key={f.id}
              type="button"
              onClick={() => {
                onSelectFolder(f.id);
                setSearch('');
              }}
              className="folder-card text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-interactive-blue rounded-xl"
            >
              <div
                className={`w-28 h-2.5 ml-2 folder-tab transition-colors ${
                  active ? 'bg-brand-navy' : 'bg-light-surface-container-highest'
                }`}
              />
              <div
                className={`p-4 rounded-xl rounded-tl-none border transition-colors h-full flex flex-col justify-between gap-3 ${
                  active
                    ? 'bg-soft-blue-surface border-interactive-blue shadow-sm'
                    : 'bg-light-surface-container-lowest border-light-outline-variant hover:border-interactive-blue/60'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="w-12 h-12 rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-center overflow-hidden shrink-0">
                    {previewImg ? (
                      <AviationImage src={previewImg} alt={f.id} />
                    ) : (
                      <FileText className="w-5 h-5 text-brand-navy" aria-hidden="true" />
                    )}
                  </div>
                  <span className="font-mono text-xs font-semibold text-brand-navy tabular-nums">
                    {count} {count === 1 ? 'doc' : 'docs'}
                  </span>
                </div>

                <div>
                  <div className="font-headline text-[15px] font-semibold text-brand-navy leading-snug">
                    {f.id}
                  </div>
                  <div className="font-body text-xs text-light-on-surface-variant mt-1 leading-relaxed">
                    {f.desc}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Connected Folder List & Document Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-4 space-y-2.5">
          <div className="font-headline text-[15px] font-semibold text-brand-navy pb-2.5 border-b border-light-outline-variant flex items-center justify-between">
            <span>{trimmed ? 'Search Results' : activeFolder}</span>
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              {folderDocs.length}
            </span>
          </div>

          {folderDocs.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-sm text-light-on-surface-variant">
                No documents found in this collection.
              </p>
              <button
                type="button"
                onClick={onOpenUploadModal}
                className="text-xs font-semibold text-interactive-blue-ink hover:underline cursor-pointer"
              >
                Upload the first document
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {folderDocs.map((d) => {
                const isSelected = selectedDoc?.id === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => onSelectDocId(d.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-soft-blue-surface border-interactive-blue'
                        : 'bg-light-surface-container-low border-light-outline-variant hover:border-interactive-blue/60'
                    }`}
                  >
                    <div className="font-headline text-sm font-semibold text-brand-navy leading-snug">
                      {d.title}
                    </div>
                    <div className="font-mono text-[11px] text-interactive-blue-ink mt-1 tabular-nums">
                      {d.id} · {d.version} · {d.date}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-xl p-6 space-y-5">
          {selectedDoc ? (
            <>
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-light-outline-variant">
                <div className="min-w-0">
                  <div className="font-mono text-xs text-interactive-blue-ink font-medium tabular-nums">
                    {selectedDoc.id} · {selectedDoc.version} · {selectedDoc.date}
                  </div>
                  <h2 className="font-headline text-xl font-bold text-brand-navy mt-1 leading-snug">
                    {selectedDoc.title}
                  </h2>
                </div>
                <span className="font-mono text-xs font-medium text-brand-navy shrink-0">
                  {selectedDoc.scope}
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="font-label text-xs font-semibold text-light-on-surface-variant">
                  Document Summary
                </div>
                <p className="font-body text-sm text-light-on-surface leading-relaxed max-w-2xl">
                  {selectedDoc.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-light-outline-variant space-y-3">
                <div className="font-label text-xs font-semibold text-brand-navy">
                  Connected Organisations (Shared Single Source of Truth)
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedDoc.linkedOrgs.map((orgTag) => (
                    <button
                      key={orgTag}
                      type="button"
                      onClick={() => onJumpToOrg(orgTagToId(orgTag))}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-light-surface-container-low border border-interactive-blue/60 text-brand-navy font-mono text-xs font-semibold hover:bg-soft-blue-surface transition-colors cursor-pointer"
                    >
                      <span>{orgTag} Tree</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p className="text-sm text-light-on-surface-variant py-8 text-center">
              Select a document to view its metadata and connected organisations.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
