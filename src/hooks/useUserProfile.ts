import { useCallback, useEffect, useState } from 'react';
import type {
  ExamAttempt,
  LabLogEntry,
  SubscriptionTier,
  UserProfile,
  UserRole,
} from '../types/chemistry.ts';

const STORAGE_KEY = 'chemical_practice_pro_profile_v1';

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Aline Uwimana',
  email: 'learner@chemicalpracticepro.org',
  role: 'student',
  institution: 'University of Rwanda — College of Science & Technology',
  country: 'Rwanda',
  tier: 'student_premium',
  currentLevel: 3,
  completedLessonIds: ['gen-atomic-stoich'],
  bookmarkedChemicalIds: ['sulfuric-acid', 'sodium-hydroxide'],
  bookmarkedLessonIds: ['ana-titration-ph'],
  labLogs: [
    {
      id: 'seed-log-1',
      experimentTitle: 'Strong Acid – Strong Base Standardization (HCl vs NaOH)',
      recordedAt: '2026-12-16 14:20',
      measuredValue: '25.00 mL NaOH (0.100 M) → pH 7.00',
      observation: 'Phenolphthalein shifted sharply from colorless to faint persistent pink at 25.00 mL.',
      safetyVerified: true,
    },
  ],
  examAttempts: [
    {
      id: 'seed-exam-1',
      level: 1,
      title: 'Level 1: Basic Chemistry Assessment',
      scorePercent: 90,
      passed: true,
      date: '2026-12-15',
    },
  ],
  registeredAt: '2026-12-10',
};

export function useUserProfile() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
      }
    } catch {
      // Fallback to default profile
    }
    return DEFAULT_PROFILE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const updateAccount = useCallback(
    (patch: Partial<Pick<UserProfile, 'fullName' | 'email' | 'role' | 'institution' | 'country' | 'currentLevel'>>) => {
      setProfile((prev) => ({ ...prev, ...patch }));
    },
    [],
  );

  const setRole = useCallback((role: UserRole) => {
    setProfile((prev) => ({ ...prev, role }));
  }, []);

  const setTier = useCallback((tier: SubscriptionTier) => {
    setProfile((prev) => ({ ...prev, tier }));
  }, []);

  const toggleLessonComplete = useCallback((lessonId: string) => {
    setProfile((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      const completedLessonIds = exists
        ? prev.completedLessonIds.filter((id) => id !== lessonId)
        : [...prev.completedLessonIds, lessonId];
      return { ...prev, completedLessonIds };
    });
  }, []);

  const toggleChemicalBookmark = useCallback((chemicalId: string) => {
    setProfile((prev) => {
      const exists = prev.bookmarkedChemicalIds.includes(chemicalId);
      const bookmarkedChemicalIds = exists
        ? prev.bookmarkedChemicalIds.filter((id) => id !== chemicalId)
        : [...prev.bookmarkedChemicalIds, chemicalId];
      return { ...prev, bookmarkedChemicalIds };
    });
  }, []);

  const toggleLessonBookmark = useCallback((lessonId: string) => {
    setProfile((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      const bookmarkedLessonIds = exists
        ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
        : [...prev.bookmarkedLessonIds, lessonId];
      return { ...prev, bookmarkedLessonIds };
    });
  }, []);

  const addLabLog = useCallback((entry: Omit<LabLogEntry, 'id' | 'recordedAt'>) => {
    const newEntry: LabLogEntry = {
      ...entry,
      id: `lab-${Date.now()}`,
      recordedAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
    };
    setProfile((prev) => ({
      ...prev,
      labLogs: [newEntry, ...prev.labLogs].slice(0, 25),
    }));
  }, []);

  const addExamAttempt = useCallback((attempt: Omit<ExamAttempt, 'id' | 'date'>) => {
    const newAttempt: ExamAttempt = {
      ...attempt,
      id: `exam-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
    };
    setProfile((prev) => ({
      ...prev,
      examAttempts: [newAttempt, ...prev.examAttempts].slice(0, 25),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProfile(DEFAULT_PROFILE);
  }, []);

  return {
    profile,
    updateAccount,
    setRole,
    setTier,
    toggleLessonComplete,
    toggleChemicalBookmark,
    toggleLessonBookmark,
    addLabLog,
    addExamAttempt,
    resetProgress,
  };
}
