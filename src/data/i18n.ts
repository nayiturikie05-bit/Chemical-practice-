import type { LanguageCode } from '../types/chemistry.ts';

export interface TranslationBundle {
  brandTitle: string;
  slogan: string;
  motto: string;
  nav: {
    academy: string;
    chemicals: string;
    lab: string;
    safety: string;
    assistant: string;
  };
  workspaceTabs: {
    overview: string;
    dashboard: string;
    academy: string;
    chemicals: string;
    lab: string;
    safety: string;
    qcEnv: string;
    assistant: string;
    exams: string;
    library: string;
    admin: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    disclaimer: string;
  };
  common: {
    searchPlaceholder: string;
    saveToLibrary: string;
    saved: string;
    markComplete: string;
    completed: string;
    level: string;
    languageLabel: string;
    safetyNotice: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationBundle> = {
  en: {
    brandTitle: 'CHEMICAL PRACTICE PRO',
    slogan: 'Learn Chemistry. Practice Safely. Innovate Responsibly.',
    motto: 'LEARN • PRACTICE • PROTECT',
    nav: {
      academy: 'Academy',
      chemicals: 'Chemicals',
      lab: 'Virtual Lab',
      safety: 'Safety & SDS',
      assistant: 'AI Assistant',
    },
    workspaceTabs: {
      overview: 'Overview',
      dashboard: 'Student Dashboard',
      academy: 'Learning Academy',
      chemicals: 'Chemical Database',
      lab: 'Virtual Lab',
      safety: 'Safety & SDS',
      qcEnv: 'QC & Environment',
      assistant: 'AI Assistant',
      exams: 'Exams & Certificates',
      library: 'Personal Library',
      admin: 'Institutional & Admin',
    },
    hero: {
      headline: 'Global Chemistry Education, Laboratory Training & Chemical Safety',
      subheadline:
        'Built from Rwanda for learners, laboratory technicians, researchers, and industrial teams worldwide. Master chemical science, Safety Data Sheets, and safe laboratory practice.',
      primaryCta: 'Open Student Dashboard',
      secondaryCta: 'Launch Virtual Lab',
      disclaimer:
        'Educational simulations build foundational competency and do not replace qualified supervision or accredited physical laboratory authorization.',
    },
    common: {
      searchPlaceholder: 'Search by chemical name, CAS number, or formula...',
      saveToLibrary: 'Save to Library',
      saved: 'Saved in Library',
      markComplete: 'Mark Lesson Complete',
      completed: 'Lesson Completed',
      level: 'Level',
      languageLabel: 'Language',
      safetyNotice: 'Mandatory Laboratory Supervision & Prevention Protocol',
    },
  },
  fr: {
    brandTitle: 'CHEMICAL PRACTICE PRO',
    slogan: 'Apprendre la chimie. Pratiquer en sécurité. Innover de façon responsable.',
    motto: 'APPRENDRE • PRATIQUER • PROTÉGER',
    nav: {
      academy: 'Académie',
      chemicals: 'Produits',
      lab: 'Labo Virtuel',
      safety: 'Sécurité & FDS',
      assistant: 'Assistant IA',
    },
    workspaceTabs: {
      overview: 'Aperçu',
      dashboard: 'Tableau Étudiant',
      academy: 'Académie Chimie',
      chemicals: 'Base Chimique',
      lab: 'Labo Virtuel',
      safety: 'Sécurité & FDS',
      qcEnv: 'Qualité & Environnement',
      assistant: 'Assistant IA',
      exams: 'Examens & Certificats',
      library: 'Bibliothèque',
      admin: 'Institutions & Admin',
    },
    hero: {
      headline: 'Éducation Chimique Mondiale, Pratique de Laboratoire et Sécurité',
      subheadline:
        'Conçu au Rwanda pour les étudiants, techniciens de laboratoire, chercheurs et industries du monde entier. Maîtrisez la chimie, les FDS et les bonnes pratiques.',
      primaryCta: 'Ouvrir le Tableau Étudiant',
      secondaryCta: 'Lancer le Labo Virtuel',
      disclaimer:
        'Les simulations éducatives développent les compétences de base et ne remplacent pas la supervision qualifiée ni l’accréditation officielle.',
    },
    common: {
      searchPlaceholder: 'Rechercher par nom, numéro CAS ou formule...',
      saveToLibrary: 'Enregistrer',
      saved: 'Enregistré',
      markComplete: 'Terminer la leçon',
      completed: 'Leçon terminée',
      level: 'Niveau',
      languageLabel: 'Langue',
      safetyNotice: 'Supervision de laboratoire et protocole de prévention obligatoires',
    },
  },
  rw: {
    brandTitle: 'CHEMICAL PRACTICE PRO',
    slogan: 'Iga Ubutabire. Korera mu Mutekano. Hanga Ibishya mu Buryo Bunoze.',
    motto: 'IGA • KORA NEZA • RINDA',
    nav: {
      academy: 'Ishuri',
      chemicals: 'Imiti & Ibikoresho',
      lab: 'Laboratwari',
      safety: 'Umutekano & SDS',
      assistant: 'Umufasha wa AI',
    },
    workspaceTabs: {
      overview: 'Incamake',
      dashboard: 'Ikibaho cy’Umunyeshuri',
      academy: 'Ishuri ry’Ubutabire',
      chemicals: 'Ububiko bw’Imiti',
      lab: 'Laboratwari Ikoranabuhanga',
      safety: 'Umutekano & SDS',
      qcEnv: 'Ubuziranenge & Ibidukikije',
      assistant: 'Umufasha wa AI',
      exams: 'Ibizamini & Impamyabumenyi',
      library: 'Isomero Ryanjye',
      admin: 'Ibigo & Ubuyobozi',
    },
    hero: {
      headline: 'Ubumenyi bw’Ubutabire ku Isi, Imyitozo ya Laboratwari n’Umutekano',
      subheadline:
        'Yateguwe mu Rwanda ku bw’abanyeshuri, abakozi ba laboratwari, abashakashatsi n’inganda ku isi yose. Sobanukirwa imiti, impapuro za SDS n’imikorere myiza.',
      primaryCta: 'Fungura Ikibaho cy’Umunyeshuri',
      secondaryCta: 'Tangira Laboratwari',
      disclaimer:
        'Imyitozo y’ikoranabuhanga ifasha kwiga ariko ntisimbura umwarimu ubifitiye ubumenyi cyangwa uruhushya rwo gukorera muri laboratwari nyayo.',
    },
    common: {
      searchPlaceholder: 'Shakisha izina ry’umuti, nimero ya CAS cyangwa forimile...',
      saveToLibrary: 'Bika mu Isomero',
      saved: 'Byabitswe mu Isomero',
      markComplete: 'Rangiza Isomo',
      completed: 'Isomo Ryarangiye',
      level: 'Urwego',
      languageLabel: 'Ururimi',
      safetyNotice: 'Amabwiriza yo Gukurikiranwa n’Ababizobereyemo no Kwirinda Impanuka',
    },
  },
  sw: {
    brandTitle: 'CHEMICAL PRACTICE PRO',
    slogan: 'Jifunze Kemia. Fanya Kazi kwa Usalama. Buni kwa Uwajibikaji.',
    motto: 'JIFUNZE • FANYA • LINDA',
    nav: {
      academy: 'Chuo',
      chemicals: 'Kemikali',
      lab: 'Maabara Pepe',
      safety: 'Usalama & SDS',
      assistant: 'Msaidizi wa AI',
    },
    workspaceTabs: {
      overview: 'Muhtasari',
      dashboard: 'Dashibodi ya Mwanafunzi',
      academy: 'Chuo cha Kemia',
      chemicals: 'Hifadhidata ya Kemikali',
      lab: 'Maabara Pepe',
      safety: 'Usalama & SDS',
      qcEnv: 'Ubora & Mazingira',
      assistant: 'Msaidizi wa AI',
      exams: 'Mitihani & Vyeti',
      library: 'Maktaba Yangu',
      admin: 'Taasisi & Utawala',
    },
    hero: {
      headline: 'Elimu ya Kemia Duniani, Mafunzo ya Maabara na Usalama wa Kemikali',
      subheadline:
        'Imejengwa kuanzia Rwanda kwa wanafunzi, mafundi wa maabara, watafiti na viwanda duniani kote. Jifunze sayansi ya kemia, karatasi za SDS na mazoezi salama.',
      primaryCta: 'Fungua Dashibodi ya Mwanafunzi',
      secondaryCta: 'Anza Maabara Pepe',
      disclaimer:
        'Mazoezi ya maabara pepe hujenga uelewa wa msingi na hayachukui nafasi ya usimamizi wa mtaalamu au idhini rasmi ya maabara.',
    },
    common: {
      searchPlaceholder: 'Tafuta kwa jina la kemikali, namba ya CAS au fomula...',
      saveToLibrary: 'Hifadhi Maktabani',
      saved: 'Imehifadhiwa',
      markComplete: 'Kamilisha Somo',
      completed: 'Somo Limekamilika',
      level: 'Kiwango',
      languageLabel: 'Lugha',
      safetyNotice: 'Usimamizi wa Maabara na Itifaki ya Kinga ya Lazima',
    },
  },
};
