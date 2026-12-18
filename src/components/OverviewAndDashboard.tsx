import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Globe2,
  Microscope,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { AppView, LanguageCode, UserProfile, UserRole } from '../types/chemistry.ts';
import { TRANSLATIONS } from '../data/i18n.ts';
import { ACADEMY_LESSONS, TRAINING_LEVELS } from '../data/academyData.ts';
import { CHEMICAL_DATABASE } from '../data/chemicalsData.ts';
import { SUBSCRIPTION_PLANS } from '../data/safetyAndLabData.ts';

interface OverviewAndDashboardProps {
  mode: 'overview' | 'dashboard';
  lang: LanguageCode;
  profile: UserProfile;
  onNavigate: (view: AppView) => void;
  onUpdateAccount: (
    patch: Partial<Pick<UserProfile, 'fullName' | 'email' | 'role' | 'institution' | 'country' | 'currentLevel'>>,
  ) => void;
  onSelectTier: (tier: UserProfile['tier']) => void;
}

export function OverviewAndDashboard({
  mode,
  lang,
  profile,
  onNavigate,
  onUpdateAccount,
  onSelectTier,
}: OverviewAndDashboardProps) {
  const t = TRANSLATIONS[lang];
  const [formState, setFormState] = useState({
    fullName: profile.fullName,
    email: profile.email,
    role: profile.role,
    institution: profile.institution,
    country: profile.country,
    currentLevel: profile.currentLevel,
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAccount(formState);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  if (mode === 'overview') {
    return (
      <div className="space-y-16">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-xl p-8 lg:p-10">
            <div className="space-y-5">
              <div className="text-xs font-mono tracking-wide text-emerald-700">
                {t.motto} · Rwanda &amp; Global Platform
              </div>
              <h1
                className="text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-[#0B1F3A] leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {t.hero.headline}
              </h1>
              <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                {t.hero.subheadline}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{t.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('lab')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0B1F3A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FlaskConical className="w-4 h-4 text-[#059669]" />
                  <span>{t.hero.secondaryCta}</span>
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-slate-500">
              <span>{t.hero.disclaimer}</span>
              <span className="font-mono text-slate-700 whitespace-nowrap shrink-0">
                Founder: Nayituriki Emmanuel
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 relative rounded-xl overflow-hidden border border-slate-200 bg-[#0B1F3A] min-h-[300px]">
            <img
              src="/src/assets/images/hero_chemistry_lab_1797571400279.jpg"
              alt="Analytical chemistry laboratory training bench with titration burettes and digital pH meter"
              referrerPolicy="no-referrer"
              className="w-full h-full lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/20 to-transparent flex items-end p-6">
              <div className="text-white space-y-1">
                <div className="text-xs font-mono text-emerald-300">
                  {t.slogan}
                </div>
                <p className="text-sm font-medium text-slate-100">
                  Students · Educators · Lab Technicians · Chemical Industry
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column Quantitative Strip below Hero */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Training Progression', value: '6 Levels', detail: 'Basic to Professional' },
            { label: 'Chemical SDS Profiles', value: `${CHEMICAL_DATABASE.length} Verified`, detail: 'CAS, GHS & Disposal' },
            { label: 'Core Modules', value: '6 Pillars', detail: 'Academy to Environmental' },
            { label: 'Interface Languages', value: '4 Languages', detail: 'EN · FR · RW · SW' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-1"
            >
              <div className="text-xs text-slate-500">{stat.label}</div>
              <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
                {stat.value}
              </div>
              <div className="text-xs text-emerald-700 font-medium">{stat.detail}</div>
            </div>
          ))}
        </section>

        {/* 6 Main Application Modules */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Core Application Modules
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Six integrated scientific training and chemical safety modules built for academic and industrial readiness.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('assistant')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#059669] hover:text-[#047857] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>Ask AI Chemistry Assistant</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                num: '01',
                title: 'Chemistry Learning Academy',
                desc: 'General, organic, inorganic, analytical, and physical chemistry with periodic table and quizzes.',
                view: 'academy' as AppView,
                icon: BookOpen,
                image: '/src/assets/images/module_equipment_bench_1797571400700.jpg',
                alt: 'Borosilicate laboratory glassware and digital analytical balance',
              },
              {
                num: '02',
                title: 'Laboratory Practice Training',
                desc: 'Equipment identification, calibration rules, virtual acid-base titration, and measurement logs.',
                view: 'lab' as AppView,
                icon: FlaskConical,
                image: '',
                alt: '',
              },
              {
                num: '03',
                title: 'Chemical Product Database',
                desc: 'Verified CAS numbers, formulas, properties, industrial uses, storage matrix, and SDS lessons.',
                view: 'chemicals' as AppView,
                icon: Microscope,
                image: '',
                alt: '',
              },
              {
                num: '04',
                title: 'Chemical Safety Center',
                desc: 'All 9 GHS hazard pictograms, PPE standards, spill response, and regional emergency hotlines.',
                view: 'safety' as AppView,
                icon: ShieldAlert,
                image: '/src/assets/images/module_safety_ppe_1797571398937.jpg',
                alt: 'Laboratory personal protective equipment with lab coat, goggles, nitrile gloves, and GHS manual',
              },
              {
                num: '05',
                title: 'Chemical Quality Control',
                desc: 'ISO/IEC 17025 traceability, pipette/balance calibration verification, and QA/QC SOP logs.',
                view: 'qc_env' as AppView,
                icon: ShieldCheck,
                image: '/src/assets/images/module_quality_control_1797571400735.jpg',
                alt: 'Analytical quality control workbench with calibration standards and logbook',
              },
              {
                num: '06',
                title: 'Environmental Chemistry',
                desc: 'Rwanda & WHO water quality standards, soil/air monitoring, and sustainable waste stewardship.',
                view: 'qc_env' as AppView,
                icon: Globe2,
                image: '/src/assets/images/module_water_analysis_1797571401526.jpg',
                alt: 'Environmental water quality testing station with sample bottles and multiparameter meter',
              },
            ].map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.num}
                  type="button"
                  onClick={() => onNavigate(mod.view)}
                  className="group text-left bg-white border border-slate-200 hover:border-[#059669] rounded-xl overflow-hidden transition-colors flex flex-col justify-between cursor-pointer"
                >
                  {mod.image ? (
                    <div className="h-44 w-full overflow-hidden bg-slate-100 border-b border-slate-200">
                      <img
                        src={mod.image}
                        alt={mod.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    </div>
                  ) : (
                    <div className="h-44 w-full bg-[#0B1F3A] p-6 flex flex-col justify-between border-b border-slate-200 text-white">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-emerald-300">Module {mod.num}</span>
                        <Icon className="w-5 h-5 text-emerald-300" />
                      </div>
                      <div className="text-lg font-bold font-display">{mod.title}</div>
                    </div>
                  )}
                  <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono text-slate-500 mb-1">
                        {mod.num}. Interactive Module
                      </div>
                      <h3 className="text-lg font-bold text-[#0B1F3A] group-hover:text-[#059669] transition-colors">
                        {mod.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{mod.desc}</p>
                    </div>
                    <div className="pt-4 flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                      <span>Open module</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 6 Training Levels + Commercial Packages */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h2 className="text-xl font-bold text-[#0B1F3A]">6 Professional Training Levels</h2>
            <p className="text-sm text-slate-600">
              Structured competency progression from secondary chemistry fundamentals to laboratory leadership.
            </p>
            <div className="divide-y divide-slate-200">
              {TRAINING_LEVELS.map((lvl) => (
                <div key={lvl.level} className="py-3 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-sm font-semibold text-[#0B1F3A]">
                      Level {lvl.level}: {lvl.title}
                    </div>
                    <div className="text-xs text-slate-600 mt-0.5">{lvl.focus}</div>
                  </div>
                  {profile.currentLevel >= lvl.level && (
                    <span className="text-xs font-mono text-emerald-700 whitespace-nowrap shrink-0">
                      Unlocked
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-[#0B1F3A]">
                  Subscription &amp; Institutional Access Plans
                </h2>
                <p className="text-sm text-slate-600">
                  Designed for learners, universities, laboratories, and industry in Rwanda and globally.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SUBSCRIPTION_PLANS.map((plan) => {
                const active = profile.tier === plan.id;
                return (
                  <div
                    key={plan.id}
                    className={`rounded-lg border p-4 flex flex-col justify-between transition-colors ${
                      active
                        ? 'border-[#059669] bg-emerald-50/40'
                        : 'border-slate-200 bg-slate-50/50'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#0B1F3A]">{plan.name}</h3>
                        <span className="text-xs font-mono font-semibold text-[#059669]">
                          {plan.priceRwf}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500">
                        {plan.audience} · {plan.usdApprox}
                      </div>
                      <ul className="space-y-1 pt-1">
                        {plan.features.map((f) => (
                          <li key={f} className="text-xs text-slate-700 flex items-start gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#059669] shrink-0 mt-0.5" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectTier(plan.id)}
                      className={`mt-4 w-full py-2 px-3 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-[#0B1F3A] text-white'
                          : 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      {active ? 'Current Plan' : `Select ${plan.name}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    );
  }

  // Student Dashboard & Account Registration Mode
  const completionPct = Math.round(
    (profile.completedLessonIds.length / ACADEMY_LESSONS.length) * 100,
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0B1F3A]">
            Student &amp; Practitioner Dashboard
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Track your training progression, virtual lab entries, assessment results, and account registration.
          </p>
        </div>
        <div className="text-xs font-mono text-slate-600">
          Active Plan: <strong className="text-[#0B1F3A]">{profile.tier.replace('_', ' ').toUpperCase()}</strong>
        </div>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Current Level</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            Level {profile.currentLevel} / 6
          </div>
          <div className="text-xs text-emerald-700 mt-1">
            {TRAINING_LEVELS.find((l) => l.level === profile.currentLevel)?.title}
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Academy Completion</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {completionPct}%
          </div>
          <div className="text-xs text-slate-600 mt-1">
            {profile.completedLessonIds.length} of {ACADEMY_LESSONS.length} modules
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Lab Documentation Logs</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {profile.labLogs.length}
          </div>
          <div className="text-xs text-slate-600 mt-1">Verified simulation runs</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <div className="text-xs text-slate-500">Passed Assessments</div>
          <div className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
            {profile.examAttempts.filter((a) => a.passed).length}
          </div>
          <div className="text-xs text-slate-600 mt-1">Educational certificates</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Account & Registration Form */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#0B1F3A]">Learner Registration &amp; Profile</h2>
            {savedNotice && (
              <span className="text-xs font-semibold text-emerald-700">Saved locally</span>
            )}
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
              <input
                type="text"
                required
                value={formState.fullName}
                onChange={(e) => setFormState((s) => ({ ...s, fullName: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
              <input
                type="email"
                required
                value={formState.email}
                onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Role</label>
                <select
                  value={formState.role}
                  onChange={(e) => setFormState((s) => ({ ...s, role: e.target.value as UserRole }))}
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]"
                >
                  <option value="student">Student</option>
                  <option value="teacher">Teacher / Instructor</option>
                  <option value="technician">Lab Technician</option>
                  <option value="admin">Institution Admin</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Training Level</label>
                <select
                  value={formState.currentLevel}
                  onChange={(e) =>
                    setFormState((s) => ({
                      ...s,
                      currentLevel: Number(e.target.value) as UserProfile['currentLevel'],
                    }))
                  }
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]"
                >
                  {TRAINING_LEVELS.map((l) => (
                    <option key={l.level} value={l.level}>
                      Level {l.level}: {l.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                School / University / Laboratory
              </label>
              <input
                type="text"
                value={formState.institution}
                onChange={(e) => setFormState((s) => ({ ...s, institution: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Country / Region</label>
              <input
                type="text"
                value={formState.country}
                onChange={(e) => setFormState((s) => ({ ...s, country: e.target.value }))}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#059669]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-lg bg-[#0B1F3A] hover:bg-[#132f57] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Save Profile Settings
          </button>
        </form>

        {/* Recent Activity & Quick Actions */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Recent Virtual Lab Documentation</h2>
              <button
                type="button"
                onClick={() => onNavigate('lab')}
                className="text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
              >
                Open Virtual Lab
              </button>
            </div>
            <div className="divide-y divide-slate-200">
              {profile.labLogs.slice(0, 4).map((log) => (
                <div key={log.id} className="py-3 space-y-1">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-[#0B1F3A]">
                      {log.experimentTitle}
                    </span>
                    <span className="text-xs font-mono text-slate-500 whitespace-nowrap">
                      {log.recordedAt}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-emerald-700">{log.measuredValue}</div>
                  <p className="text-xs text-slate-600">{log.observation}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#0B1F3A]">Assessment &amp; Certification History</h2>
              <button
                type="button"
                onClick={() => onNavigate('exams')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669] hover:underline cursor-pointer"
              >
                <Award className="w-3.5 h-3.5" />
                <span>Take Examination</span>
              </button>
            </div>
            <div className="divide-y divide-slate-200">
              {profile.examAttempts.map((ex) => (
                <div key={ex.id} className="py-2.5 flex items-center justify-between gap-4 text-sm">
                  <div>
                    <div className="font-medium text-[#0B1F3A]">{ex.title}</div>
                    <div className="text-xs text-slate-500">{ex.date}</div>
                  </div>
                  <div className="text-right font-mono tabular-nums">
                    <span className="font-bold text-[#0B1F3A]">{ex.scorePercent}%</span>
                    <span className="text-xs ml-2 text-emerald-700">
                      {ex.passed ? 'Passed' : 'Review'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
