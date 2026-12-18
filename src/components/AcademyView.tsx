import { useState } from 'react';
import {
  Bookmark,
  Calculator,
  CheckCircle2,
  Languages,
  Loader2,
  ShieldAlert,
} from 'lucide-react';
import type { AcademyLesson, LanguageCode, PeriodicElement } from '../types/chemistry.ts';
import { ACADEMY_LESSONS, PERIODIC_ELEMENTS } from '../data/academyData.ts';
import { TRANSLATIONS } from '../data/i18n.ts';

interface AcademyViewProps {
  lang: LanguageCode;
  completedLessonIds: string[];
  bookmarkedLessonIds: string[];
  onToggleComplete: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

export function AcademyView({
  lang,
  completedLessonIds,
  bookmarkedLessonIds,
  onToggleComplete,
  onToggleBookmark,
}: AcademyViewProps) {
  const t = TRANSLATIONS[lang];
  const [subTab, setSubTab] = useState<'lessons' | 'periodic' | 'calculator'>('lessons');
  const [disciplineFilter, setDisciplineFilter] = useState<string>('All');
  const [selectedLesson, setSelectedLesson] = useState<AcademyLesson>(ACADEMY_LESSONS[0]);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [translatedText, setTranslatedText] = useState<string | null>(null);
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState<string | null>(null);

  // Periodic Table selection
  const [selectedElement, setSelectedElement] = useState<PeriodicElement>(PERIODIC_ELEMENTS[0]);
  const [elementCategory, setElementCategory] = useState<string>('All');

  // Stoichiometry & Dilution Calculator
  const [c1, setC1] = useState<string>('2.0');
  const [c2, setC2] = useState<string>('0.25');
  const [v2, setV2] = useState<string>('500');
  const [massGrams, setMassGrams] = useState<string>('19.62');
  const [molarMass, setMolarMass] = useState<string>('98.08');

  const disciplines = ['All', 'General', 'Organic', 'Inorganic & Analytical', 'Physical', 'Equations & Stoichiometry'];
  const filteredLessons =
    disciplineFilter === 'All'
      ? ACADEMY_LESSONS
      : ACADEMY_LESSONS.filter((l) => l.discipline === disciplineFilter);

  const c1Num = parseFloat(c1) || 0;
  const c2Num = parseFloat(c2) || 0;
  const v2Num = parseFloat(v2) || 0;
  const v1Required = c1Num > 0 ? (c2Num * v2Num) / c1Num : 0;
  const molesCalculated = (parseFloat(molarMass) || 0) > 0 ? (parseFloat(massGrams) || 0) / parseFloat(molarMass) : 0;

  const handleTranslateLesson = async (targetLang: LanguageCode) => {
    setTranslating(true);
    setTranslateError(null);
    try {
      const payloadText = `${selectedLesson.title}\n\n${selectedLesson.summary}\n\nKey Concepts:\n- ${selectedLesson.concepts.join(
        '\n- ',
      )}\n\nSafety Rule: ${selectedLesson.safetyRule}`;
      const resp = await fetch('/api/ai/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: payloadText, targetLanguage: targetLang }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setTranslateError(data.error || 'Translation unavailable.');
      } else {
        setTranslatedText(data.translated);
      }
    } catch {
      setTranslateError('Network error while translating lesson.');
    } finally {
      setTranslating(false);
    }
  };

  const categories = ['All', ...Array.from(new Set(PERIODIC_ELEMENTS.map((e) => e.category)))];
  const visibleElements =
    elementCategory === 'All'
      ? PERIODIC_ELEMENTS
      : PERIODIC_ELEMENTS.filter((e) => e.category === elementCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">Chemistry Learning Academy</h1>
          <p className="text-sm text-slate-600 mt-1">
            Structured modules across General, Organic, Analytical, and Physical chemistry with periodic reference and calculations.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          {[
            { id: 'lessons', label: 'Curriculum & Quizzes' },
            { id: 'periodic', label: 'Periodic Table' },
            { id: 'calculator', label: 'Calculations & Equations' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id as typeof subTab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                subTab === tab.id
                  ? 'bg-white text-[#0B1F3A] shadow-xs'
                  : 'text-slate-600 hover:text-[#0B1F3A]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'lessons' && (
        <div className="space-y-6">
          {/* Discipline Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {disciplines.map((disc) => (
              <button
                key={disc}
                type="button"
                onClick={() => {
                  setDisciplineFilter(disc);
                  const first =
                    disc === 'All'
                      ? ACADEMY_LESSONS[0]
                      : ACADEMY_LESSONS.find((l) => l.discipline === disc);
                  if (first) {
                    setSelectedLesson(first);
                    setTranslatedText(null);
                  }
                }}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  disciplineFilter === disc
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {disc}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Lesson Index */}
            <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {filteredLessons.map((lesson) => {
                const isSelected = selectedLesson.id === lesson.id;
                const isDone = completedLessonIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      setSelectedLesson(lesson);
                      setTranslatedText(null);
                      setTranslateError(null);
                    }}
                    className={`w-full text-left p-4 transition-colors cursor-pointer ${
                      isSelected ? 'bg-emerald-50/60' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>
                        {lesson.discipline} · Level {lesson.level}
                      </span>
                      {isDone && (
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Done
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-bold text-[#0B1F3A] mt-1">{lesson.title}</div>
                    <div className="text-xs text-slate-500 mt-1 font-mono">
                      {lesson.durationMinutes} min · {lesson.quiz.length} quiz check(s)
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Lesson Detail */}
            <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 lg:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div className="space-y-1">
                  <div className="text-xs text-slate-500">
                    {selectedLesson.discipline} · Training Level {selectedLesson.level} ·{' '}
                    {selectedLesson.durationMinutes} min
                  </div>
                  <h2 className="text-xl font-bold text-[#0B1F3A]">{selectedLesson.title}</h2>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onToggleBookmark(selectedLesson.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
                  >
                    <Bookmark
                      className={`w-3.5 h-3.5 ${
                        bookmarkedLessonIds.includes(selectedLesson.id)
                          ? 'fill-[#059669] text-[#059669]'
                          : ''
                      }`}
                    />
                    <span>
                      {bookmarkedLessonIds.includes(selectedLesson.id)
                        ? t.common.saved
                        : t.common.saveToLibrary}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleComplete(selectedLesson.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer ${
                      completedLessonIds.includes(selectedLesson.id)
                        ? 'bg-[#059669] text-white'
                        : 'bg-[#0B1F3A] text-white hover:bg-[#132f57]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>
                      {completedLessonIds.includes(selectedLesson.id)
                        ? t.common.completed
                        : t.common.markComplete}
                    </span>
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{selectedLesson.summary}</p>

              {selectedLesson.keyEquation && (
                <div className="bg-slate-50 border border-slate-200 rounded-lg px-4 py-3 font-mono text-sm text-[#0B1F3A]">
                  {selectedLesson.keyEquation}
                </div>
              )}

              <div className="space-y-2">
                <h3 className="text-sm font-bold text-[#0B1F3A]">Core Concepts</h3>
                <ul className="space-y-2">
                  {selectedLesson.concepts.map((concept) => (
                    <li key={concept} className="text-sm text-slate-700 flex items-start gap-2">
                      <span className="font-mono text-[#059669] mt-0.5">•</span>
                      <span>{concept}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-4 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-amber-900">Laboratory Safety Practice</div>
                  <p className="text-sm text-amber-900/90 mt-0.5">{selectedLesson.safetyRule}</p>
                </div>
              </div>

              {/* AI Lesson Translation Bar */}
              <div className="border-t border-slate-200 pt-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <Languages className="w-4 h-4 text-[#059669]" />
                    <span>Translate Lesson Summary with AI</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { code: 'rw' as LanguageCode, label: 'Kinyarwanda' },
                      { code: 'fr' as LanguageCode, label: 'Français' },
                      { code: 'sw' as LanguageCode, label: 'Kiswahili' },
                    ].map((opt) => (
                      <button
                        key={opt.code}
                        type="button"
                        disabled={translating}
                        onClick={() => handleTranslateLesson(opt.code)}
                        className="px-3 py-1 rounded-md border border-slate-300 bg-white hover:bg-slate-50 text-xs font-medium text-slate-800 cursor-pointer disabled:opacity-50"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
                {translating && (
                  <div className="flex items-center gap-2 text-xs text-slate-600">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Translating lesson preserving IUPAC chemical notation...</span>
                  </div>
                )}
                {translateError && (
                  <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-md p-3">
                    {translateError}
                  </div>
                )}
                {translatedText && (
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-sm text-slate-800 whitespace-pre-wrap leading-relaxed">
                    {translatedText}
                  </div>
                )}
              </div>

              {/* Interactive Lesson Quiz */}
              <div className="border-t border-slate-200 pt-5 space-y-4">
                <h3 className="text-sm font-bold text-[#0B1F3A]">Interactive Concept Check</h3>
                {selectedLesson.quiz.map((q) => {
                  const chosen = quizAnswers[q.id];
                  const answered = chosen !== undefined;
                  return (
                    <div key={q.id} className="border border-slate-200 rounded-lg p-4 space-y-3">
                      <div className="text-sm font-semibold text-[#0B1F3A]">{q.question}</div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, idx) => {
                          const isCorrect = idx === q.correctIndex;
                          const isPicked = chosen === idx;
                          let style = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                          if (answered && isCorrect) {
                            style = 'border-emerald-500 bg-emerald-50 text-emerald-950 font-medium';
                          } else if (answered && isPicked && !isCorrect) {
                            style = 'border-rose-400 bg-rose-50 text-rose-900';
                          }
                          return (
                            <button
                              key={opt}
                              type="button"
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                              className={`text-left px-3 py-2 rounded-md border text-xs transition-colors cursor-pointer ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="text-xs space-y-1 pt-1">
                          <div className={chosen === q.correctIndex ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                            {chosen === q.correctIndex ? 'Correct' : 'Incorrect'} — {q.explanation}
                          </div>
                          <div className="text-slate-600">Safety takeaway: {q.safetyNote}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'periodic' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setElementCategory(cat)}
                  className={`px-3 py-1 rounded-md border text-xs font-medium cursor-pointer whitespace-nowrap ${
                    elementCategory === cat
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {visibleElements.map((el) => {
                const active = selectedElement.number === el.number;
                return (
                  <button
                    key={el.number}
                    type="button"
                    onClick={() => setSelectedElement(el)}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#059669] bg-emerald-50/70'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-mono text-slate-500 tabular-nums">
                      <span>{el.number}</span>
                      <span>{el.atomicMass}</span>
                    </div>
                    <div className="text-xl font-bold font-display text-[#0B1F3A] mt-1">
                      {el.symbol}
                    </div>
                    <div className="text-xs text-slate-700 truncate">{el.name}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-baseline justify-between border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-mono text-slate-500">
                  Atomic No. {selectedElement.number} · {selectedElement.category}
                </div>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">
                  {selectedElement.name} ({selectedElement.symbol})
                </h2>
              </div>
              <div className="text-lg font-mono font-semibold text-[#059669] tabular-nums">
                {selectedElement.atomicMass} u
              </div>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex justify-between">
                <dt className="text-slate-500">Group / Period</dt>
                <dd className="font-mono text-[#0B1F3A]">
                  Group {selectedElement.group} · Period {selectedElement.period}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-slate-500">Common Oxidation States</dt>
                <dd className="font-mono text-[#0B1F3A]">{selectedElement.oxidationStates}</dd>
              </div>
              <div className="pt-2 border-t border-slate-200">
                <dt className="text-xs font-semibold text-slate-700 mb-1">
                  Laboratory &amp; Environmental Relevance
                </dt>
                <dd className="text-sm text-slate-700 leading-relaxed">
                  {selectedElement.labRelevance}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {subTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-[#0B1F3A]">Solution Dilution Calculator (C₁V₁ = C₂V₂)</h2>
            </div>
            <p className="text-sm text-slate-600">
              Compute the exact stock aliquot volume required to prepare a target laboratory molarity.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Stock C₁ (mol/L)</label>
                <input
                  type="number"
                  step="0.01"
                  value={c1}
                  onChange={(e) => setC1(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Target C₂ (mol/L)</label>
                <input
                  type="number"
                  step="0.01"
                  value={c2}
                  onChange={(e) => setC2(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Final Vol V₂ (mL)</label>
                <input
                  type="number"
                  step="1"
                  value={v2}
                  onChange={(e) => setV2(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
              <div className="text-xs text-slate-500">Required Stock Volume (V₁)</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
                {v1Required.toFixed(2)} mL
              </div>
              <div className="text-xs text-slate-600">
                Measure {v1Required.toFixed(2)} mL of stock and dilute to {v2Num.toFixed(1)} mL mark in a Class A volumetric flask.
                {c1Num >= 2 && ' Remember: Add concentrated acid slowly to water, never water to acid.'}
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Calculator className="w-5 h-5 text-[#059669]" />
              <h2 className="text-lg font-bold text-[#0B1F3A]">Mole &amp; Mass Converter (n = m / M)</h2>
            </div>
            <p className="text-sm text-slate-600">
              Convert weighed analytical mass into chemical moles using verified IUPAC molar masses.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Sample Mass m (g)</label>
                <input
                  type="number"
                  step="0.01"
                  value={massGrams}
                  onChange={(e) => setMassGrams(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Molar Mass M (g/mol)</label>
                <input
                  type="number"
                  step="0.01"
                  value={molarMass}
                  onChange={(e) => setMolarMass(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono border border-slate-300 rounded-lg"
                />
              </div>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1">
              <div className="text-xs text-slate-500">Amount of Substance (n)</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
                {molesCalculated.toFixed(4)} mol
              </div>
              <div className="text-xs font-mono text-slate-600">
                ≈ {(molesCalculated * 1000).toFixed(2)} mmol
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
