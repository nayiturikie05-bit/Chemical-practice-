import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  FileText,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { ChemicalProduct, LanguageCode } from '../types/chemistry.ts';
import { CHEMICAL_DATABASE } from '../data/chemicalsData.ts';
import { TRANSLATIONS } from '../data/i18n.ts';
import { GhsPictogram } from './GhsPictogram.tsx';

interface ChemicalDatabaseViewProps {
  lang: LanguageCode;
  bookmarkedChemicalIds: string[];
  onToggleBookmark: (id: string) => void;
  onAskAiAboutChemical: (chemical: ChemicalProduct) => void;
}

export function ChemicalDatabaseView({
  lang,
  bookmarkedChemicalIds,
  onToggleBookmark,
  onAskAiAboutChemical,
}: ChemicalDatabaseViewProps) {
  const t = TRANSLATIONS[lang];
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('All');
  const [selected, setSelected] = useState<ChemicalProduct>(CHEMICAL_DATABASE[0]);
  const [detailTab, setDetailTab] = useState<'properties' | 'sds' | 'storage'>('properties');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CHEMICAL_DATABASE.filter((c) => {
      const matchesCat = category === 'All' || c.category === category;
      const matchesQ =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.casNumber.toLowerCase().includes(q) ||
        c.formula.toLowerCase().includes(q) ||
        c.iupacName.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [query, category]);

  const categories = ['All', 'Acid', 'Base', 'Solvent', 'Oxidizer', 'Salt'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Global Chemical Product Database</h1>
          <p className="text-sm text-slate-600 mt-1">
            Verified CAS identifiers, physical properties, GHS hazard classifications, SDS summaries, storage compatibility, and disposal rules.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-500">
          {filtered.length} of {CHEMICAL_DATABASE.length} substances shown
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.common.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#059669]"
          />
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                category === cat
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Chemical List */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 max-h-[680px] overflow-y-auto">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              No chemical matches "{query}". Try a CAS number like 7664-93-9 or formula like NaOH.
            </div>
          ) : (
            filtered.map((chem) => {
              const isSelected = selected.id === chem.id;
              return (
                <button
                  key={chem.id}
                  type="button"
                  onClick={() => setSelected(chem)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-emerald-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 font-mono">
                    <span>CAS {chem.casNumber} · {chem.category}</span>
                    <span className={chem.signalWord === 'Danger' ? 'text-rose-700 font-semibold' : 'text-emerald-700'}>
                      {chem.signalWord === 'None' ? 'Non-Hazardous' : chem.signalWord}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-3 mt-1">
                    <span className="text-sm font-bold text-[#0B1F3A]">{chem.name}</span>
                    <span className="text-xs font-mono font-semibold text-slate-700">{chem.formula}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {chem.ghsCodes.length > 0 ? (
                      chem.ghsCodes.map((code) => (
                        <GhsPictogram key={code} code={code} size="sm" showLabel={false} />
                      ))
                    ) : (
                      <span className="text-xs text-emerald-700">No GHS hazard pictogram</span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Detailed Substance & SDS Card */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs font-mono text-slate-500">
                CAS {selected.casNumber} · {selected.formula} · {selected.molarMass}
              </div>
              <h2 className="text-2xl font-bold text-[#0B1F3A] mt-1">{selected.name}</h2>
              <div className="text-xs text-slate-600 mt-0.5">
                IUPAC: {selected.iupacName} · Signal Word: <strong className={selected.signalWord === 'Danger' ? 'text-rose-700' : 'text-emerald-700'}>{selected.signalWord}</strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onToggleBookmark(selected.id)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                <Bookmark
                  className={`w-3.5 h-3.5 ${
                    bookmarkedChemicalIds.includes(selected.id)
                      ? 'fill-[#059669] text-[#059669]'
                      : ''
                  }`}
                />
                <span>
                  {bookmarkedChemicalIds.includes(selected.id) ? t.common.saved : t.common.saveToLibrary}
                </span>
              </button>
              <button
                type="button"
                onClick={() => onAskAiAboutChemical(selected)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explain SDS with AI</span>
              </button>
            </div>
          </div>

          {/* GHS Pictogram Bar */}
          {selected.ghsCodes.length > 0 && (
            <div className="flex flex-wrap items-center gap-4 bg-slate-50 border border-slate-200 rounded-lg p-3">
              {selected.ghsCodes.map((code) => (
                <GhsPictogram key={code} code={code} size="md" showLabel />
              ))}
            </div>
          )}

          {/* Sub-tabs */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 w-fit">
            {[
              { id: 'properties', label: 'Properties & Uses' },
              { id: 'sds', label: 'Safety Data Sheet (SDS)' },
              { id: 'storage', label: 'Storage & Disposal' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDetailTab(tab.id as typeof detailTab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  detailTab === tab.id
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {detailTab === 'properties' && (
            <div className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="border border-slate-200 rounded-lg p-3">
                  <div className="text-xs text-slate-500">Physical State</div>
                  <div className="font-medium text-[#0B1F3A] mt-0.5">{selected.physicalProperties.state}</div>
                </div>
                <div className="border border-slate-200 rounded-lg p-3">
                  <div className="text-xs text-slate-500">Density / Boiling / Melting</div>
                  <div className="font-mono text-xs text-[#0B1F3A] mt-1">
                    {selected.physicalProperties.density} · BP {selected.physicalProperties.boilingPoint} · MP {selected.physicalProperties.meltingPoint}
                  </div>
                </div>
                <div className="border border-slate-200 rounded-lg p-3 sm:col-span-2">
                  <div className="text-xs text-slate-500">Water Solubility &amp; Chemical Reactivity</div>
                  <div className="text-sm text-slate-700 mt-0.5">
                    {selected.physicalProperties.solubility}. {selected.chemicalProperties}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#0B1F3A] mb-2">Industrial &amp; Educational Applications</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selected.applications.map((app) => (
                    <li key={app} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="text-[#059669] font-mono">•</span>
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {detailTab === 'sds' && (
            <div className="space-y-4">
              <div className="border border-rose-200 bg-rose-50/50 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-rose-900">
                  <AlertTriangle className="w-4 h-4 text-rose-700" />
                  <span>Verified Hazard &amp; H/P Statements</span>
                </div>
                <ul className="space-y-1 text-xs text-rose-950 font-mono">
                  {selected.hStatements.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                  {selected.pStatements.map((p) => (
                    <li key={p} className="text-slate-700">{p}</li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {[
                  { title: 'Section 1: Identification', body: selected.sdsSummary.section1Identification },
                  { title: 'Section 2: Hazard Identification', body: selected.sdsSummary.section2Hazards },
                  { title: 'Section 4: First Aid Measures', body: selected.sdsSummary.section4FirstAid },
                  { title: 'Section 7: Handling & Storage', body: selected.sdsSummary.section7HandlingStorage },
                  { title: 'Section 8: Exposure & PPE', body: selected.sdsSummary.section8ExposurePpe },
                  { title: 'Section 13: Disposal Considerations', body: selected.sdsSummary.section13Disposal },
                ].map((sec) => (
                  <div key={sec.title} className="border border-slate-200 rounded-lg p-3 space-y-1">
                    <div className="font-bold text-[#0B1F3A] flex items-center gap-1.5">
                      <FileText className="w-3.5 h-3.5 text-[#059669]" />
                      <span>{sec.title}</span>
                    </div>
                    <p className="text-slate-600 leading-relaxed">{sec.body}</p>
                  </div>
                ))}
              </div>

              <div className="border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="text-xs font-bold text-[#0B1F3A]">Emergency First-Aid Reference</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
                  <div><strong>Skin:</strong> {selected.firstAid.skin}</div>
                  <div><strong>Eyes:</strong> {selected.firstAid.eyes}</div>
                  <div><strong>Inhalation:</strong> {selected.firstAid.inhalation}</div>
                  <div><strong>Ingestion:</strong> {selected.firstAid.ingestion}</div>
                </div>
              </div>
            </div>
          )}

          {detailTab === 'storage' && (
            <div className="space-y-4">
              <div className="border border-slate-200 rounded-lg p-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0B1F3A]">
                  <ShieldCheck className="w-4 h-4 text-[#059669]" />
                  <span>Required Personal Protective Equipment (PPE)</span>
                </div>
                <ul className="space-y-1 text-sm text-slate-700">
                  {selected.ppeRequired.map((ppe) => (
                    <li key={ppe}>• {ppe}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
                <div className="text-xs font-bold text-[#0B1F3A]">Compatible Storage Guidance</div>
                <p className="text-sm text-slate-700">{selected.storageGuidance}</p>
              </div>

              <div className="border border-amber-200 bg-amber-50/50 rounded-lg p-4 space-y-1.5">
                <div className="text-xs font-bold text-amber-900">Incompatible Chemicals (Never Co-Store)</div>
                <ul className="text-sm text-amber-950 space-y-1">
                  {selected.incompatibleWith.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
                <div className="text-xs font-bold text-[#0B1F3A]">Approved Waste &amp; Disposal Guidance</div>
                <p className="text-sm text-slate-700">{selected.disposalGuidance}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
