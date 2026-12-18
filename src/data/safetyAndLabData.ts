import type {
  EmergencyContact,
  GhsHazardInfo,
  LabEquipment,
  SubscriptionTier,
  WaterQualityStandard,
} from '../types/chemistry.ts';

export const GHS_HAZARDS: GhsHazardInfo[] = [
  {
    code: 'GHS01',
    title: 'Exploding Bomb',
    meaning: 'Explosives, self-reactive substances, and organic peroxides',
    examples: 'Picric acid (dry), organic peroxides',
    requiredAction: 'Avoid shock, friction, heat, and sparks; specialized authorization required.',
  },
  {
    code: 'GHS02',
    title: 'Flame',
    meaning: 'Flammable gases, liquids, solids, aerosols, and pyrophorics',
    examples: 'Ethanol, Acetone, Glacial Acetic Acid, Hexane',
    requiredAction: 'Eliminate open flames and static ignition; store in UL/FM flammable safety cabinets.',
  },
  {
    code: 'GHS03',
    title: 'Flame Over Circle',
    meaning: 'Oxidizing gases, liquids, and solids that intensify fire',
    examples: 'Hydrogen peroxide (30%), Potassium permanganate, Nitric acid',
    requiredAction: 'Segregate completely from flammables, organics, and reducing agents.',
  },
  {
    code: 'GHS04',
    title: 'Gas Cylinder',
    meaning: 'Gases under pressure (compressed, liquefied, dissolved)',
    examples: 'Nitrogen, Oxygen, Argon, Carbon dioxide cylinders',
    requiredAction: 'Chain cylinders upright to structural support; use rated pressure regulators.',
  },
  {
    code: 'GHS05',
    title: 'Corrosion',
    meaning: 'Severe skin burns, permanent eye damage, and metal corrosion',
    examples: 'Sulfuric acid, Sodium hydroxide, Hydrochloric acid, Ammonia',
    requiredAction: 'Wear splash goggles + face shield + chemical-resistant gloves; keep eyewash accessible.',
  },
  {
    code: 'GHS06',
    title: 'Skull & Crossbones',
    meaning: 'Acute toxicity (fatal or toxic if swallowed, inhaled, or skin contact)',
    examples: 'Methanol, Cyanide salts, Mercury compounds',
    requiredAction: 'Strict locked inventory, fume hood containment, and trained personnel only.',
  },
  {
    code: 'GHS07',
    title: 'Exclamation Mark',
    meaning: 'Skin/eye irritation, skin sensitization, or acute narcotic effects',
    examples: 'Acetone vapors, dilute acids, Copper(II) sulfate',
    requiredAction: 'Use ventilation, gloves, and eye protection; wash thoroughly after handling.',
  },
  {
    code: 'GHS08',
    title: 'Health Hazard',
    meaning: 'Carcinogenicity, mutagenicity, reproductive toxicity, organ toxicity',
    examples: 'Benzene, Formaldehyde, Potassium dichromate',
    requiredAction: 'Closed-system or certified fume hood handling; medical surveillance where applicable.',
  },
  {
    code: 'GHS09',
    title: 'Environment',
    meaning: 'Hazardous to the aquatic environment (acute or chronic)',
    examples: 'Copper(II) sulfate, Sodium hypochlorite, Potassium permanganate',
    requiredAction: 'Never discharge to drains or waterways; collect in labeled environmental waste streams.',
  },
];

export const LAB_EQUIPMENT_CATALOG: LabEquipment[] = [
  {
    id: 'volumetric-flask',
    name: 'Class A Volumetric Flask',
    category: 'Volumetric',
    precision: '±0.08 mL (100 mL Class A)',
    purpose: 'Preparing primary standard solutions of exact known molar concentration at calibration temperature (20 °C).',
    calibrationRule: 'Never heat or dry a Class A volumetric flask in an oven (>40 °C), as thermal expansion permanently alters calibration.',
    safetyChecklist: [
      'Inspect neck and stopper for star cracks before filling',
      'Read bottom of meniscus at eye level',
      'Invert stoppered flask 15–20 times for homogeneity',
    ],
  },
  {
    id: 'burette',
    name: '50 mL Borosilicate Burette',
    category: 'Volumetric',
    precision: '±0.05 mL per reading',
    purpose: 'Delivering variable, precisely measured volumes of titrant during acid-base, redox, or complexometric titrations.',
    calibrationRule: 'Condition burette with 3 small rinses of titrant; ensure zero air bubbles remain in the tip below the PTFE stopcock.',
    safetyChecklist: [
      'Fill burette below eye level using a small funnel',
      'Remove funnel immediately after filling',
      'Rinse thoroughly with deionized water after caustic NaOH use',
    ],
  },
  {
    id: 'analytical-balance',
    name: 'Analytical Balance (0.1 mg)',
    category: 'Analytical Instrument',
    precision: '±0.0001 g (0.1 mg)',
    purpose: 'High-precision mass determination of analytical reagents, primary standards, and gravimetric precipitates.',
    calibrationRule: 'Verify bubble level, perform internal/external reference weight check (e.g., 100.0000 g E2 weight), and close draft shields before reading.',
    safetyChecklist: [
      'Never weigh hot objects or corrosive solids directly on the stainless pan',
      'Use a weighing boat or glass vial',
      'Brush away spilled powders immediately after zeroing',
    ],
  },
  {
    id: 'ph-meter',
    name: 'Digital Benchtop pH Meter',
    category: 'Analytical Instrument',
    precision: '±0.01 pH units',
    purpose: 'Measuring hydrogen ion activity across water quality testing, QC buffer verification, and titration endpoints.',
    calibrationRule: 'Perform 2-point or 3-point calibration daily using fresh certified buffers (pH 4.01, 7.00, 10.01) with slope check 95%–102%.',
    safetyChecklist: [
      'Never wipe the glass sensing bulb with dry tissue (blot gently)',
      'Store electrode bulb hydrated in 3 M KCl storage solution, never distilled water',
      'Rinse with DI water between buffer standards',
    ],
  },
  {
    id: 'fume-hood',
    name: 'Chemical Fume Hood',
    category: 'Containment & Safety',
    precision: 'Face velocity 0.4–0.6 m/s (80–120 fpm)',
    purpose: 'Local exhaust ventilation capturing toxic, corrosive, or flammable vapors away from the operator breathing zone.',
    calibrationRule: 'Confirm airflow alarm is green and verify sash height is positioned at the certified working stop mark.',
    safetyChecklist: [
      'Work at least 15 cm inside the sash opening',
      'Never block rear baffle slots with tall bottles',
      'Keep sash lowered when unattended',
    ],
  },
  {
    id: 'spectrophotometer',
    name: 'UV-Vis Spectrophotometer',
    category: 'Analytical Instrument',
    precision: '±1 nm wavelength accuracy',
    purpose: 'Quantitative absorbance measurement using Beer-Lambert Law (A = εbc) for water contaminants, nitrates, and transition metal ions.',
    calibrationRule: 'Blank instrument with reagent/solvent matched cuvette before measuring calibration curve standards.',
    safetyChecklist: [
      'Hold cuvettes only by frosted sides',
      'Wipe optical faces with lint-free lens tissue',
      'Cap volatile organic cuvettes to avoid instrument corrosion',
    ],
  },
];

export const WATER_QUALITY_STANDARDS: WaterQualityStandard[] = [
  {
    parameter: 'pH (Potable & Surface Water)',
    unit: 'pH units',
    whoRwandaLimit: '6.5 – 8.5',
    typicalMethod: 'Electrometric glass electrode (calibrated 4 / 7 / 10)',
    environmentalImpact: 'Values <6.5 corrode pipes and mobilize heavy metals; >8.5 reduce chlorine disinfection efficacy.',
  },
  {
    parameter: 'Turbidity',
    unit: 'NTU',
    whoRwandaLimit: '≤ 5.0 NTU (ideal ≤ 1.0 NTU)',
    typicalMethod: 'Nephelometric turbidimeter (90° light scatter)',
    environmentalImpact: 'Suspended clay/organic matter shields pathogens from UV or chlorination treatment.',
  },
  {
    parameter: 'Dissolved Oxygen (DO)',
    unit: 'mg/L O₂',
    whoRwandaLimit: '≥ 5.0 mg/L (aquatic health)',
    typicalMethod: 'Optical DO probe or Winkler iodometric titration',
    environmentalImpact: 'Low DO (<3 mg/L) indicates organic pollution or eutrophication, causing fish kills.',
  },
  {
    parameter: 'Nitrate (as NO₃⁻)',
    unit: 'mg/L',
    whoRwandaLimit: '≤ 50 mg/L (WHO / RSB)',
    typicalMethod: 'UV-Vis spectrophotometry (cadmium reduction / salicylate)',
    environmentalImpact: 'Agricultural runoff excess triggers algal blooms and infant methemoglobinemia risk.',
  },
  {
    parameter: 'Free Residual Chlorine',
    unit: 'mg/L Cl₂',
    whoRwandaLimit: '0.2 – 0.5 mg/L (distribution)',
    typicalMethod: 'DPD colorimetric spectrophotometry at 515 nm',
    environmentalImpact: 'Too low allows microbial regrowth; excessive levels cause taste issues and disinfection byproducts.',
  },
  {
    parameter: 'Lead (Pb)',
    unit: 'mg/L',
    whoRwandaLimit: '≤ 0.01 mg/L',
    typicalMethod: 'AAS / ICP-MS / anodic stripping voltammetry',
    environmentalImpact: 'Cumulative neurotoxin requiring strict industrial effluent zero-discharge enforcement.',
  },
];

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    country: 'Rwanda (Primary Launch Market)',
    agency: 'Rwanda National Emergency / Police / Ambulance & RSB Chemical Safety',
    phone: '112 (Emergency) · 912 (EMS) · +250 788 303 492 (RSB)',
    notes: 'Report major chemical spills or environmental releases to REMA and institutional safety officers immediately.',
  },
  {
    country: 'Kenya',
    agency: 'National Disaster Operations / NEMA / Poison Control',
    phone: '999 / 112 · +254 20 272 6300 (KNH Poison Info)',
    notes: 'Provide chemical name, CAS number, and SDS Section 4 first-aid steps.',
  },
  {
    country: 'Uganda',
    agency: 'Uganda Emergency Services / NEMA',
    phone: '999 / 112',
    notes: 'Evacuate upwind and isolate hazardous spill perimeter.',
  },
  {
    country: 'Tanzania',
    agency: 'Tanzania Fire & Rescue / Government Chemist Laboratory Authority',
    phone: '114 (Fire/Hazmat) · 112',
    notes: 'Keep SDS binder accessible for responding emergency teams.',
  },
  {
    country: 'International (EU / UK / US)',
    agency: 'Regional Emergency & Poison Control Centers',
    phone: '112 (EU) · 999 (UK) · 911 / 1-800-222-1222 (US Poison Control)',
    notes: 'Always refer to local institutional EHS hotlines posted inside your laboratory.',
  },
];

export interface SubscriptionPlan {
  id: SubscriptionTier;
  name: string;
  priceRwf: string;
  usdApprox: string;
  audience: string;
  features: string[];
}

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free Learner',
    priceRwf: '0 RWF/month',
    usdApprox: 'Free forever',
    audience: 'Secondary & introductory learners',
    features: [
      'Level 1 Basic Chemistry academy lessons',
      'Core chemical product safety search',
      'GHS hazard symbol & PPE reference',
      '5 daily AI Chemistry Assistant queries',
    ],
  },
  {
    id: 'student_basic',
    name: 'Student Basic',
    priceRwf: '2,000 RWF/month',
    usdApprox: '~$1.50/mo',
    audience: 'High school & TVET chemistry students',
    features: [
      'Training Levels 1–3 unlocked',
      'Full interactive virtual titration & pH lab',
      'Personal learning library & quiz tracking',
      'Multilingual lesson translation (EN/FR/RW/SW)',
    ],
  },
  {
    id: 'student_premium',
    name: 'Student Premium',
    priceRwf: '5,000 RWF/month',
    usdApprox: '~$3.70/mo',
    audience: 'University undergraduates & exam candidates',
    features: [
      'All 6 Professional Training Levels',
      'Unlimited AI Chemistry Assistant & label scanner',
      'Adaptive practice examinations & completion records',
      'Full 16-section SDS learning worksheets',
    ],
  },
  {
    id: 'professional',
    name: 'Professional',
    priceRwf: '10,000 RWF/month',
    usdApprox: '~$7.40/mo',
    audience: 'Lab technicians, QC analysts & EHS officers',
    features: [
      'Chemical Quality Control & ISO 17025 modules',
      'Environmental water/soil/air compliance tools',
      'Exportable lab calibration & observation logs',
      'Priority AI SDS interpretation & bilingual reports',
    ],
  },
  {
    id: 'institutional',
    name: 'Institutional',
    priceRwf: 'Custom pricing',
    usdApprox: 'Multi-seat licensing',
    audience: 'Universities, labs & industrial centers',
    features: [
      'Cohort management & teacher/instructor dashboard',
      'Institution-wide chemical inventory & SDS compliance',
      'Multi-seat exam analytics & custom curricula',
      'Dedicated onboarding in Rwanda, East Africa & globally',
    ],
  },
];
