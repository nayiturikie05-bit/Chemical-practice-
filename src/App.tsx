import { useState } from 'react';
import type { AppView, ChemicalProduct, LanguageCode } from './types/chemistry.ts';
import { TRANSLATIONS } from './data/i18n.ts';
import { useUserProfile } from './hooks/useUserProfile.ts';
import { OverviewAndDashboard } from './components/OverviewAndDashboard.tsx';
import { AcademyView } from './components/AcademyView.tsx';
import { ChemicalDatabaseView } from './components/ChemicalDatabaseView.tsx';
import { VirtualLabView } from './components/VirtualLabView.tsx';
import { SafetyAndQcView } from './components/SafetyAndQcView.tsx';
import { AiAssistantView } from './components/AiAssistantView.tsx';
import { ExamsLibraryAdminView } from './components/ExamsLibraryAdminView.tsx';

export default function App() {
  const [view, setView] = useState<AppView>('overview');
  const [lang, setLang] = useState<LanguageCode>('en');
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);

  const {
    profile,
    updateAccount,
    setTier,
    toggleLessonComplete,
    toggleChemicalBookmark,
    toggleLessonBookmark,
    addLabLog,
    addExamAttempt,
    resetProgress,
  } = useUserProfile();

  const t = TRANSLATIONS[lang];

  const handleAskAiAboutChemical = (chem: ChemicalProduct) => {
    setAiInitialPrompt(
      `Explain the Safety Data Sheet (SDS), GHS hazards (${chem.ghsCodes.join(', ') || 'non-hazardous'}), compatible storage, and safe handling precautions for ${chem.name} (${chem.formula}, CAS ${chem.casNumber}).`,
    );
    setView('assistant');
  };

  const workspaceTabs: Array<{ id: AppView; label: string }> = [
    { id: 'overview', label: t.workspaceTabs.overview },
    { id: 'dashboard', label: t.workspaceTabs.dashboard },
    { id: 'academy', label: t.workspaceTabs.academy },
    { id: 'chemicals', label: t.workspaceTabs.chemicals },
    { id: 'lab', label: t.workspaceTabs.lab },
    { id: 'safety', label: t.workspaceTabs.safety },
    { id: 'qc_env', label: t.workspaceTabs.qcEnv },
    { id: 'assistant', label: t.workspaceTabs.assistant },
    { id: 'exams', label: t.workspaceTabs.exams },
    { id: 'library', label: t.workspaceTabs.library },
    { id: 'admin', label: t.workspaceTabs.admin },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strict 3-Zone Top Navigation Bar */}
      <header className="bg-[#0B1F3A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => setView('overview')}
            className="text-base sm:text-lg font-bold font-display tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.brandTitle}
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-200">
            {[
              { id: 'academy' as AppView, label: t.nav.academy },
              { id: 'chemicals' as AppView, label: t.nav.chemicals },
              { id: 'lab' as AppView, label: t.nav.lab },
              { id: 'safety' as AppView, label: t.nav.safety },
              { id: 'assistant' as AppView, label: t.nav.assistant },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setView(item.id)}
                className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === item.id
                    ? 'border-[#10B981] text-white font-semibold'
                    : 'border-transparent hover:text-white hover:border-slate-500'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setView('dashboard')}
              className="px-4 py-2 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.workspaceTabs.dashboard}
            </button>
          </div>
        </div>
      </header>

      {/* Workspace Screen Switcher & Multilingual Control Ribbon */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0">
            {workspaceTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setView(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  view === tab.id
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0 self-end lg:self-auto">
            <label htmlFor="lang-select" className="text-xs text-slate-500 whitespace-nowrap">
              {t.common.languageLabel}:
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => setLang(e.target.value as LanguageCode)}
              className="px-2.5 py-1 text-xs font-medium border border-slate-300 rounded-md bg-white text-[#0B1F3A]"
            >
              <option value="en">English (EN)</option>
              <option value="fr">Français (FR)</option>
              <option value="rw">Kinyarwanda (RW)</option>
              <option value="sw">Kiswahili (SW)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {(view === 'overview' || view === 'dashboard') && (
          <OverviewAndDashboard
            mode={view}
            lang={lang}
            profile={profile}
            onNavigate={setView}
            onUpdateAccount={updateAccount}
            onSelectTier={setTier}
          />
        )}

        {view === 'academy' && (
          <AcademyView
            lang={lang}
            completedLessonIds={profile.completedLessonIds}
            bookmarkedLessonIds={profile.bookmarkedLessonIds}
            onToggleComplete={toggleLessonComplete}
            onToggleBookmark={toggleLessonBookmark}
          />
        )}

        {view === 'chemicals' && (
          <ChemicalDatabaseView
            lang={lang}
            bookmarkedChemicalIds={profile.bookmarkedChemicalIds}
            onToggleBookmark={toggleChemicalBookmark}
            onAskAiAboutChemical={handleAskAiAboutChemical}
          />
        )}

        {view === 'lab' && (
          <VirtualLabView labLogs={profile.labLogs} onAddLabLog={addLabLog} />
        )}

        {(view === 'safety' || view === 'qc_env') && (
          <SafetyAndQcView mode={view} />
        )}

        {view === 'assistant' && (
          <AiAssistantView
            lang={lang}
            initialPrompt={aiInitialPrompt}
            onConsumeInitialPrompt={() => setAiInitialPrompt(null)}
          />
        )}

        {(view === 'exams' || view === 'library' || view === 'admin') && (
          <ExamsLibraryAdminView
            mode={view}
            profile={profile}
            onAddExamAttempt={addExamAttempt}
            onToggleChemicalBookmark={toggleChemicalBookmark}
            onToggleLessonBookmark={toggleLessonBookmark}
            onSelectTier={setTier}
            onNavigate={setView}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      {/* Clean Editorial Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            <span className="font-bold text-[#0B1F3A]">{t.brandTitle}</span>
            <span className="mx-2 text-slate-300">·</span>
            <span>{t.slogan}</span>
            <span className="mx-2 text-slate-300">·</span>
            <span>Founder: Nayituriki Emmanuel (Rwanda &amp; Global)</span>
          </div>
          <div className="text-slate-500">
            Educational training platform — physical laboratory operations require qualified supervision and local regulatory compliance.
          </div>
        </div>
      </footer>
    </div>
  );
}
