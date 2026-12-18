import type { AcademyLesson, PeriodicElement } from '../types/chemistry.ts';

export const TRAINING_LEVELS = [
  {
    level: 1 as const,
    title: 'Basic Chemistry',
    focus: 'Atomic structure, periodic trends, bonding, mole concept, and chemical equations.',
  },
  {
    level: 2 as const,
    title: 'Chemical Products & Properties',
    focus: 'CAS identifiers, acids/bases/solvents/salts, physical constants, and industrial uses.',
  },
  {
    level: 3 as const,
    title: 'Laboratory Fundamentals',
    focus: 'Glassware precision, analytical balances, titration, documentation, and measurement error.',
  },
  {
    level: 4 as const,
    title: 'Chemical Safety & Industrial Practices',
    focus: 'GHS hazard classification, SDS mastery, PPE selection, segregation, and spill response.',
  },
  {
    level: 5 as const,
    title: 'Quality Control & Environmental Chemistry',
    focus: 'Calibration traceability, ISO/IEC 17025 QA, water/soil/air testing, and green waste practices.',
  },
  {
    level: 6 as const,
    title: 'Advanced Professional Education',
    focus: 'Thermodynamics, chemical kinetics, instrumental spectroscopy, and institutional safety leadership.',
  },
];

export const ACADEMY_LESSONS: AcademyLesson[] = [
  {
    id: 'gen-atomic-stoich',
    title: 'Atomic Structure, Moles & Balanced Equations',
    discipline: 'General',
    level: 1,
    durationMinutes: 18,
    summary:
      'Understand how protons, neutrons, and valence electrons govern chemical reactivity, and balance reactions using conservation of mass and molar stoichiometry.',
    keyEquation: 'n = m / M   |   C₁V₁ = C₂V₂',
    concepts: [
      'Avogadro constant (6.022 × 10²³ entities/mol) connects microscopic atoms to measurable laboratory grams.',
      'Balancing equations preserves the exact count of every element on reactant and product sides.',
      'Limiting reactant determines the maximum theoretical yield of a chemical process.',
    ],
    safetyRule:
      'Always verify stoichiometric mass and heat output before scaling any neutralization or dilution in a real laboratory.',
    quiz: [
      {
        id: 'q1-1',
        question: 'How many moles are present in 19.62 g of H2SO4 (molar mass = 98.08 g/mol)?',
        options: ['0.10 mol', '0.20 mol', '0.50 mol', '2.00 mol'],
        correctIndex: 1,
        explanation: 'n = m / M = 19.62 g / 98.08 g/mol = 0.200 mol.',
        safetyNote: 'When preparing 0.20 mol aqueous H2SO4, always add acid slowly into water with cooling.',
      },
      {
        id: 'q1-2',
        question: 'Using C₁V₁ = C₂V₂, what volume of 2.0 M NaOH is needed to prepare 500 mL of 0.40 M NaOH?',
        options: ['50 mL', '100 mL', '200 mL', '250 mL'],
        correctIndex: 1,
        explanation: 'V₁ = (0.40 M × 500 mL) / 2.0 M = 100 mL diluted to 500 mL mark.',
        safetyNote: 'Wear splash goggles and nitrile gloves while transferring 2.0 M caustic solutions.',
      },
    ],
  },
  {
    id: 'org-functional-groups',
    title: 'Organic Functional Groups & Solvent Polarity',
    discipline: 'Organic',
    level: 2,
    durationMinutes: 22,
    summary:
      'Classify alcohols, ketones, carboxylic acids, and esters by structure, hydrogen bonding, boiling points, and safe industrial solvent selection.',
    keyEquation: 'R-OH (Alcohol)   |   R-CO-R′ (Ketone)   |   R-COOH (Carboxylic Acid)',
    concepts: [
      'Hydroxyl (-OH) groups enable hydrogen bonding, raising boiling points compared to similarly sized alkanes.',
      'Polar aprotic solvents (e.g., acetone) dissolve polar solutes without donating acidic protons.',
      'Flash point determines whether an organic solvent produces ignitable vapors at room temperature.',
    ],
    safetyRule:
      'Low-flash-point organic solvents (ethanol, acetone) must never be heated with open flames; use water baths inside a fume hood.',
    quiz: [
      {
        id: 'q2-1',
        question: 'Why does acetone (56 °C) evaporate faster than ethanol (78.4 °C) at room temperature?',
        options: [
          'Acetone lacks intermolecular hydrogen bonding between its own molecules',
          'Acetone has a higher molar mass',
          'Ethanol is a non-polar hydrocarbon',
          'Acetone reacts exothermically with nitrogen',
        ],
        correctIndex: 0,
        explanation: 'Acetone is polar aprotic (no O-H bond), so it cannot form intermolecular hydrogen bonds with itself.',
        safetyNote: 'Because acetone flashes at -20 °C, keep away from all spark and static sources.',
      },
    ],
  },
  {
    id: 'ana-titration-ph',
    title: 'Analytical Chemistry: Acid-Base Titration & pH Curves',
    discipline: 'Inorganic & Analytical',
    level: 3,
    durationMinutes: 25,
    summary:
      'Master volumetric standardization, indicator endpoint selection, equivalence point stoichiometry, and uncertainty control in analytical laboratories.',
    keyEquation: 'HCl(aq) + NaOH(aq) → NaCl(aq) + H₂O(l)   |   pH = -log₁₀[H⁺]',
    concepts: [
      'Equivalence point occurs when moles of titrant added stoichiometrically match moles of analyte.',
      'Phenolphthalein transitions cleanly across pH 8.2–10.0; methyl orange transitions across pH 3.1–4.4.',
      'Meniscus readings must be taken at eye level from the bottom of the concave curve to avoid parallax error.',
    ],
    safetyRule:
      'Never pipette acids or bases by mouth; always use a calibrated pipette filler bulb or micropipette.',
    quiz: [
      {
        id: 'q3-1',
        question: 'If 25.00 mL of 0.100 M HCl is titrated with 0.100 M NaOH, what is the pH at the equivalence point (25 °C)?',
        options: ['pH 2.00', 'pH 5.20', 'pH 7.00', 'pH 9.40'],
        correctIndex: 2,
        explanation: 'Strong acid + strong base produces neutral NaCl(aq) at equivalence, giving pH 7.00 at 25 °C.',
        safetyNote: 'Ensure burette stopcock is tight and inspect glassware for hairline cracks prior to filling.',
      },
    ],
  },
  {
    id: 'phy-thermo-kinetics',
    title: 'Physical Chemistry: Enthalpy, Equilibrium & Reaction Rates',
    discipline: 'Physical',
    level: 6,
    durationMinutes: 28,
    summary:
      'Connect activation energy, Le Chatelier equilibrium shifts, and exothermic dilution thermodynamics to safe industrial reactor operation.',
    keyEquation: 'ΔG = ΔH - TΔS   |   k = A·e^(-Ea / RT)',
    concepts: [
      'Exothermic reactions (ΔH < 0) release heat into the surroundings, raising solution temperature rapidly if uncooled.',
      'Temperature increases exponentially accelerate rate constant k according to the Arrhenius equation.',
      'Catalysts lower activation energy Ea without altering thermodynamic equilibrium ΔG.',
    ],
    safetyRule:
      'Thermal runaway occurs when heat generation exceeds cooling capacity; industrial dilution and neutralization require controlled feed rates.',
    quiz: [
      {
        id: 'q4-1',
        question: 'According to the Arrhenius equation, what effect does lowering activation energy Ea with a catalyst have?',
        options: [
          'It shifts ΔH to be more negative',
          'It increases the reaction rate constant k in both forward and reverse directions',
          'It changes the final equilibrium constant Keq',
          'It stops exothermic heat release',
        ],
        correctIndex: 1,
        explanation: 'A catalyst lowers the energy barrier Ea, speeding up attainment of equilibrium without shifting ΔH or Keq.',
        safetyNote: 'Trace metal impurities can accidentally catalyze H2O2 decomposition; never contaminate stock bottles.',
      },
    ],
  },
  {
    id: 'eq-redox-balance',
    title: 'Chemical Equations, Oxidation States & Redox Balancing',
    discipline: 'Equations & Stoichiometry',
    level: 4,
    durationMinutes: 20,
    summary:
      'Assign oxidation numbers accurately, identify oxidizing and reducing agents, and balance half-reactions in acidic and basic aqueous solutions.',
    keyEquation: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O',
    concepts: [
      'In permanganate (MnO4⁻), manganese has a +7 oxidation state and accepts 5 electrons to form pale Mn²⁺.',
      'Chlorine in NaClO (+1) disproportionates or releases Cl2(0) gas when mixed improperly with acids.',
      'Half-reaction electron balance ensures charge conservation alongside mass balance.',
    ],
    safetyRule:
      'Never mix oxidizing salts (permanganates, hypochlorites, peroxides) with organic solvents or unapproved acids.',
    quiz: [
      {
        id: 'q5-1',
        question: 'What is the oxidation state of manganese in potassium permanganate (KMnO4)?',
        options: ['+2', '+4', '+6', '+7'],
        correctIndex: 3,
        explanation: 'K is +1 and four O atoms total -8, so Mn must be +7 for a neutral compound.',
        safetyNote: 'Strong +7 oxidizers can ignite glycerol or alcohols on contact.',
      },
    ],
  },
];

export const PERIODIC_ELEMENTS: PeriodicElement[] = [
  { number: 1, symbol: 'H', name: 'Hydrogen', atomicMass: '1.008', category: 'Nonmetal', group: 1, period: 1, oxidationStates: '-1, +1', labRelevance: 'Acid-base chemistry (H⁺), pH scale, fuel cells' },
  { number: 2, symbol: 'He', name: 'Helium', atomicMass: '4.0026', category: 'Noble Gas', group: 18, period: 1, oxidationStates: '0', labRelevance: 'GC carrier gas, cryogenic NMR cooling' },
  { number: 3, symbol: 'Li', name: 'Lithium', atomicMass: '6.94', category: 'Alkali Metal', group: 1, period: 2, oxidationStates: '+1', labRelevance: 'Battery electrochemistry, flame photometry' },
  { number: 6, symbol: 'C', name: 'Carbon', atomicMass: '12.011', category: 'Nonmetal', group: 14, period: 2, oxidationStates: '-4 to +4', labRelevance: 'Backbone of organic chemistry, activated carbon filtration' },
  { number: 7, symbol: 'N', name: 'Nitrogen', atomicMass: '14.007', category: 'Nonmetal', group: 15, period: 2, oxidationStates: '-3 to +5', labRelevance: 'Inert blanketing gas, Kjeldahl protein/water testing' },
  { number: 8, symbol: 'O', name: 'Oxygen', atomicMass: '15.999', category: 'Nonmetal', group: 16, period: 2, oxidationStates: '-2, -1', labRelevance: 'Dissolved oxygen (DO) water quality, oxidation processes' },
  { number: 9, symbol: 'F', name: 'Fluorine', atomicMass: '18.998', category: 'Halogen', group: 17, period: 2, oxidationStates: '-1', labRelevance: 'Fluoride water monitoring, PTFE labware' },
  { number: 11, symbol: 'Na', name: 'Sodium', atomicMass: '22.990', category: 'Alkali Metal', group: 1, period: 3, oxidationStates: '+1', labRelevance: 'NaOH bases, NaCl standards, flame test (589 nm)' },
  { number: 12, symbol: 'Mg', name: 'Magnesium', atomicMass: '24.305', category: 'Alkaline Earth', group: 2, period: 3, oxidationStates: '+2', labRelevance: 'Water hardness EDTA titration (Ca²⁺/Mg²⁺)' },
  { number: 13, symbol: 'Al', name: 'Aluminum', atomicMass: '26.982', category: 'Post-Transition', group: 13, period: 3, oxidationStates: '+3', labRelevance: 'Coagulant alum in water treatment; reacts with strong bases' },
  { number: 14, symbol: 'Si', name: 'Silicon', atomicMass: '28.085', category: 'Metalloid', group: 14, period: 3, oxidationStates: '-4, +4', labRelevance: 'Borosilicate 3.3 lab glassware (SiO2), silica gel TLC' },
  { number: 15, symbol: 'P', name: 'Phosphorus', atomicMass: '30.974', category: 'Nonmetal', group: 15, period: 3, oxidationStates: '-3, +3, +5', labRelevance: 'Phosphate buffers, eutrophication water monitoring' },
  { number: 16, symbol: 'S', name: 'Sulfur', atomicMass: '32.06', category: 'Nonmetal', group: 16, period: 3, oxidationStates: '-2, +4, +6', labRelevance: 'Sulfuric acid, sulfates, SO2 air quality monitoring' },
  { number: 17, symbol: 'Cl', name: 'Chlorine', atomicMass: '35.45', category: 'Halogen', group: 17, period: 3, oxidationStates: '-1, +1, +5, +7', labRelevance: 'Water disinfection residual, chloride argentometry' },
  { number: 19, symbol: 'K', name: 'Potassium', atomicMass: '39.098', category: 'Alkali Metal', group: 1, period: 4, oxidationStates: '+1', labRelevance: 'pH electrode KCl storage solution, KMnO4 titrant' },
  { number: 20, symbol: 'Ca', name: 'Calcium', atomicMass: '40.078', category: 'Alkaline Earth', group: 2, period: 4, oxidationStates: '+2', labRelevance: 'Calcium carbonate buffering, water hardness testing' },
  { number: 24, symbol: 'Cr', name: 'Chromium', atomicMass: '51.996', category: 'Transition Metal', group: 6, period: 4, oxidationStates: '+2, +3, +6', labRelevance: 'Industrial tannery effluent monitoring (Cr VI vs Cr III)' },
  { number: 25, symbol: 'Mn', name: 'Manganese', atomicMass: '54.938', category: 'Transition Metal', group: 7, period: 4, oxidationStates: '+2, +4, +7', labRelevance: 'Permanganometry redox titration, drinking water threshold' },
  { number: 26, symbol: 'Fe', name: 'Iron', atomicMass: '55.845', category: 'Transition Metal', group: 8, period: 4, oxidationStates: '+2, +3', labRelevance: 'Colorimetric iron testing, redox catalysis' },
  { number: 29, symbol: 'Cu', name: 'Copper', atomicMass: '63.546', category: 'Transition Metal', group: 11, period: 4, oxidationStates: '+1, +2', labRelevance: 'CuSO4 spectrophotometry, galvanic cells, plumbing corrosion' },
  { number: 30, symbol: 'Zn', name: 'Zinc', atomicMass: '65.38', category: 'Transition Metal', group: 12, period: 4, oxidationStates: '+2', labRelevance: 'Galvanized protection, EDTA complexometric standard' },
  { number: 82, symbol: 'Pb', name: 'Lead', atomicMass: '207.2', category: 'Post-Transition', group: 14, period: 6, oxidationStates: '+2, +4', labRelevance: 'Strict environmental heavy-metal monitoring (WHO limit 0.01 mg/L)' },
];
