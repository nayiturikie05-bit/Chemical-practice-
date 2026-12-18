import { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Download,
  FlaskConical,
  Trash2,
  Users,
} from 'lucide-react';
import type { AppView, ExamAttempt, UserProfile } from '../types/chemistry.ts';
import { ACADEMY_LESSONS, TRAINING_LEVELS } from '../data/academyData.ts';
import { CHEMICAL_DATABASE } from '../data/chemicalsData.ts';
import { SUBSCRIPTION_PLANS } from '../data/safetyAndLabData.ts';

interface ExamsLibraryAdminViewProps {
  mode: 'exams' | 'library' | 'admin';
  profile: UserProfile;
  onAddExamAttempt: (attempt: Omit<ExamAttempt, 'id' | 'date'>) => void;
  onToggleChemicalBookmark: (id: string) => void;
  onToggleLessonBookmark: (id: string) => void;
  onSelectTier: (tier: UserProfile['tier']) => void;
  onNavigate: (view: AppView) => void;
  onResetProgress: () => void;
}

const EXAM_QUESTIONS = [
  {
    id: 'ex1',
    level: 1,
    q: 'Which formula expresses the dilution relationship between stock and diluted molarity?',
    options: ['PV = nRT', 'C₁V₁ = C₂V₂', 'pH = pKa + log([A⁻]/[HA])', 'ΔG = ΔH - TΔS'],
    correct: 1,
  },
  {
    id: 'ex2',
    level: 2,
    q: 'What is the CAS registry number for Sulfuric Acid (H2SO4)?',
    options: ['1310-73-2', '64-17-5', '7664-93-9', '7722-84-1'],
    correct: 2,
  },
  {
    id: 'ex3',
    level: 3,
    q: 'Where should a Class A volumetric flask be dried?',
    options: [
      'In a 150 °C drying oven for 2 hours',
      'Air-dried at room temperature (never heated in an oven)',
      'Directly over a Bunsen burner flame',
      'Inside a microwave chamber',
    ],
    correct: 1,
  },
  {
    id: 'ex4',
    level: 4,
    q: 'What hazardous gas is released if Hydrochloric Acid accidentally contacts Sodium Hypochlorite (bleach)?',
    options: ['Oxygen gas', 'Helium gas', 'Toxic Chlorine gas (Cl₂)', 'Nitrogen gas'],
    correct: 2,
  },
  {
    id: 'ex5',
    level: 5,
    q: 'Under WHO and Rwanda Standards Board (RSB) drinking water guidelines, what is the acceptable pH range?',
    options: ['2.0 – 4.0', '6.5 – 8.5', '9.5 – 11.0', '12.0 – 13.5'],
    correct: 1,
  },
];

export function ExamsLibraryAdminView({
  mode,
  profile,
  onAddExamAttempt,
  onToggleChemicalBookmark,
  onToggleLessonBookmark,
  onSelectTier,
  onNavigate,
  onResetProgress,
}: ExamsLibraryAdminViewProps) {
  const [examLevel, setExamLevel] = useState<number>(profile.currentLevel);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);

  const handleSubmitExam = (e: React.FormEvent) => {
    e.preventDefault();
    let correctCount = 0;
    for (const q of EXAM_QUESTIONS) {
      if (answers[q.id] === q.correct) correctCount += 1;
    }
    const pct = Math.round((correctCount / EXAM_QUESTIONS.length) * 100);
    setSubmittedScore(pct);
    const levelObj = TRAINING_LEVELS.find((l) => l.level === examLevel);
    onAddExamAttempt({
      level: examLevel,
      title: `Level ${examLevel}: ${levelObj?.title ?? 'Assessment'}`,
      scorePercent: pct,
      passed: pct >= 70,
    });
  };

  const handleExportLibraryJson = () => {
    const blob = new Blob([JSON.stringify(profile, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chemical-practice-pro-record-${profile.fullName.toLowerCase().replace(/\s+/g, '-')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (mode === 'exams') {
    const latestPassed = profile.examAttempts.find((a) => a.passed);

    return (
      <div className="space-y-8">
        <div className="border-b border-slate-200 pb-4">
          <h1 className="text-2xl font-bold text-[#0B1F3A]">
            Examinations &amp; Educational Certification
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Assess knowledge across chemistry fundamentals, SDS compliance, equipment calibration, and environmental standards.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSubmitExam}
            className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#0B1F3A]">Competency Examination</h2>
                <p className="text-xs text-slate-500">Passing threshold: 70% · 5 core questions</p>
              </div>
              <select
                value={examLevel}
                onChange={(e) => setExamLevel(Number(e.target.value))}
                className="px-3 py-1.5 text-xs font-semibold border border-slate-300 rounded-lg bg-white"
              >
                {TRAINING_LEVELS.map((l) => (
                  <option key={l.level} value={l.level}>
                    Level {l.level}: {l.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-5">
              {EXAM_QUESTIONS.map((q, idx) => (
                <div key={q.id} className="space-y-2 border-b border-slate-100 pb-4 last:border-b-0">
                  <div className="text-sm font-semibold text-[#0B1F3A]">
                    {idx + 1}. {q.q}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, optIdx) => {
                      const picked = answers[q.id] === optIdx;
                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                          className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                            picked
                              ? 'border-[#059669] bg-emerald-50 text-emerald-950 font-semibold'
                              : 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <button
                type="submit"
                disabled={Object.keys(answers).length < EXAM_QUESTIONS.length}
                className="px-5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] disabled:bg-slate-300 text-white text-sm font-semibold cursor-pointer"
              >
                Submit Examination
              </button>
              {submittedScore !== null && (
                <span className="text-sm font-mono font-bold text-[#0B1F3A]">
                  Score: {submittedScore}% ({submittedScore >= 70 ? 'Passed' : 'Needs Review'})
                </span>
              )}
            </div>
          </form>

          {/* Educational Completion Certificate Preview */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border-2 border-[#0B1F3A] rounded-xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div className="text-xs font-mono uppercase tracking-wider text-[#059669] font-bold">
                  Educational Completion Record
                </div>
                <Award className="w-6 h-6 text-[#0B1F3A]" />
              </div>
              {latestPassed ? (
                <div className="space-y-2">
                  <div className="text-xs text-slate-500">Awarded to</div>
                  <div className="text-xl font-bold text-[#0B1F3A]">{profile.fullName}</div>
                  <div className="text-xs text-slate-600">{profile.institution}</div>
                  <div className="pt-2 text-sm text-slate-800">
                    Successfully completed <strong>{latestPassed.title}</strong> with a verified score of{' '}
                    <span className="font-mono font-bold text-[#059669]">{latestPassed.scorePercent}%</span> on{' '}
                    <span className="font-mono">{latestPassed.date}</span>.
                  </div>
                </div>
              ) : (
                <div className="text-sm text-slate-600">
                  Pass any competency examination (≥70%) to unlock your educational completion record.
                </div>
              )}
              <div className="pt-3 border-t border-slate-200 text-[11px] text-slate-500 leading-relaxed">
                Compliance Notice: This record verifies completion of digital educational modules only. It does not constitute accredited physical laboratory licensing or legal professional certification.
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-[#0B1F3A]">Recent Exam Attempts</h3>
              <div className="divide-y divide-slate-100 text-xs">
                {profile.examAttempts.map((a) => (
                  <div key={a.id} className="py-2 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-[#0B1F3A]">{a.title}</div>
                      <div className="text-slate-500">{a.date}</div>
                    </div>
                    <div className="font-mono font-bold text-emerald-700">{a.scorePercent}%</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'library') {
    const savedChemicals = CHEMICAL_DATABASE.filter((c) =>
      profile.bookmarkedChemicalIds.includes(c.id),
    );
    const savedLessons = ACADEMY_LESSONS.filter((l) =>
      profile.bookmarkedLessonIds.includes(l.id),
    );

    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0B1F3A]">Personal Learning Library</h1>
            <p className="text-sm text-slate-600 mt-1">
              Your saved Safety Data Sheet profiles, bookmarked chemistry lessons, and exportable study log.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleExportLibraryJson}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-[#0B1F3A] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export Study Record (JSON)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-[#059669]" />
                <span>Saved Chemical SDS Profiles ({savedChemicals.length})</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('chemicals')}
                className="text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
              >
                Browse Database
              </button>
            </div>
            {savedChemicals.length === 0 ? (
              <p className="text-sm text-slate-500">No chemicals saved yet.</p>
            ) : (
              <div className="divide-y divide-slate-200">
                {savedChemicals.map((c) => (
                  <div key={c.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#0B1F3A]">{c.name}</div>
                      <div className="text-xs font-mono text-slate-500">
                        CAS {c.casNumber} · {c.formula}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleChemicalBookmark(c.id)}
                      className="text-xs text-rose-700 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1F3A] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#059669]" />
                <span>Bookmarked Academy Lessons ({savedLessons.length})</span>
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('academy')}
                className="text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
              >
                Open Academy
              </button>
            </div>
            {savedLessons.length === 0 ? (
              <p className="text-sm text-slate-500">No lessons bookmarked yet.</p>
            ) : (
              <div className="divide-y divide-slate-200">
                {savedLessons.map((l) => (
                  <div key={l.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-bold text-[#0B1F3A]">{l.title}</div>
                      <div className="text-xs text-slate-500">
                        {l.discipline} · Level {l.level}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleLessonBookmark(l.id)}
                      className="text-xs text-rose-700 hover:underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Institutional, Teacher & Administration Dashboard
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">
            Institutional, Teacher &amp; Administration Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Cohort progress supervision, chemical inventory safety auditing, subscription plans, and platform architecture reference.
          </p>
        </div>
        <button
          type="button"
          onClick={onResetProgress}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Reset Demo Learner Data</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-[#059669]" />
            <span>Active Institution</span>
          </div>
          <div className="text-base font-bold text-[#0B1F3A]">{profile.institution}</div>
          <div className="text-xs text-slate-500">{profile.country}</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-[#059669]" />
            <span>Supervision &amp; Compliance</span>
          </div>
          <div className="text-base font-bold font-mono text-[#0B1F3A]">
            {profile.labLogs.filter((l) => l.safetyVerified).length} / {profile.labLogs.length} Verified Logs
          </div>
          <div className="text-xs text-emerald-700">Pre-lab PPE checklist enforced</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-1">
          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
            <span>Active Commercial Tier</span>
          </div>
          <div className="text-base font-bold text-[#0B1F3A] capitalize">
            {profile.tier.replace('_', ' ')}
          </div>
          <div className="text-xs text-slate-500">RWF regional &amp; global billing ready</div>
        </div>
      </div>

      {/* Institutional Plan Switcher */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#0B1F3A]">Subscription Tier Management</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {SUBSCRIPTION_PLANS.map((p) => {
            const active = profile.tier === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectTier(p.id)}
                className={`text-left p-4 rounded-lg border transition-colors cursor-pointer ${
                  active
                    ? 'border-[#059669] bg-emerald-50/70'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="text-sm font-bold text-[#0B1F3A]">{p.name}</div>
                <div className="text-xs font-mono text-[#059669] mt-1">{p.priceRwf}</div>
                <div className="text-[11px] text-slate-500 mt-1">{p.audience}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* MVP Architecture & API Documentation Panel */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-[#0B1F3A]">
          MVP Architecture, API Endpoints &amp; Compliance Summary
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="border border-slate-200 rounded-lg p-4 space-y-2">
            <div className="font-bold text-[#0B1F3A]">Active Server API Endpoints (Express + Gemini)</div>
            <ul className="space-y-1.5 font-mono text-slate-700">
              <li>POST /api/ai/assist — Chemistry tutor, SDS &amp; calculation assistant</li>
              <li>POST /api/ai/analyze-label — Multimodal label &amp; GHS image recognition</li>
              <li>POST /api/ai/generate-exercise — Adaptive quiz generator (Levels 1–6)</li>
              <li>POST /api/ai/translate — Multilingual lesson translator (EN/FR/RW/SW)</li>
              <li>GET /api/health — Application health check</li>
            </ul>
          </div>
          <div className="border border-slate-200 rounded-lg p-4 space-y-2">
            <div className="font-bold text-[#0B1F3A]">Security, Safety &amp; Deployment Notes</div>
            <ul className="space-y-1.5 text-slate-700">
              <li>• API keys stay strictly server-side in environment secrets; never sent to browser bundles.</li>
              <li>• AI system instructions enforce zero synthesis guidance for explosives, illicit compounds, or toxic agents.</li>
              <li>• Cross-platform roadmap supports Flutter (Android/iOS) consuming the same REST JSON contract.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
