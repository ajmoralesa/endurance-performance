// --------------- Type definitions ---------------

export interface MetaboliteNode {
  id: string
  name: string
  formula?: string
  carbons: number
  location: 'cytoplasm' | 'mitochondria' | 'blood'
}

export interface EnzymeInfo {
  id: string
  name: string
  abbreviation: string
  isRateLimiting: boolean
  activators: { molecule: string; exerciseContext: string }[]
  inhibitors: { molecule: string; exerciseContext: string }[]
  thresholdRelevance?: string
}

export interface PathwayStep {
  stepNumber: number
  enzyme: EnzymeInfo
  substrate: string
  product: string
  atpChange: number
  nadhChange: number
  isInvestmentPhase: boolean
  revealGroup: number
  description: string
}

export type ThresholdZone = 'below_lt1' | 'between' | 'above_lt2'

// --------------- Glycolysis pathway data (Gleeson Fig. 4.4) ---------------

export const glycolysisSteps: PathwayStep[] = [
  {
    stepNumber: 1,
    enzyme: {
      id: 'hk',
      name: 'Hexokinase',
      abbreviation: 'HK',
      isRateLimiting: false,
      activators: [
        { molecule: 'Insulin / GLUT4', exerciseContext: 'Exercise increases GLUT4 translocation → more glucose entry' },
      ],
      inhibitors: [
        { molecule: 'Glucose-6-phosphate', exerciseContext: 'Product inhibition — relieved during exercise as G6P is consumed rapidly' },
      ],
      thresholdRelevance: 'Entry gate for blood glucose. During exercise, GLUT4 translocation bypasses insulin dependence.',
    },
    substrate: 'Glucose',
    product: 'Glucose-6-P',
    atpChange: -1,
    nadhChange: 0,
    isInvestmentPhase: true,
    revealGroup: 1,
    description: 'Phosphorylation traps glucose in the cell',
  },
  {
    stepNumber: 2,
    enzyme: {
      id: 'gpi',
      name: 'Glucosephosphate isomerase',
      abbreviation: 'GPI',
      isRateLimiting: false,
      activators: [],
      inhibitors: [],
    },
    substrate: 'Glucose-6-P',
    product: 'Fructose-6-P',
    atpChange: 0,
    nadhChange: 0,
    isInvestmentPhase: true,
    revealGroup: 1,
    description: 'Isomerization — rearranges the carbon skeleton',
  },
  {
    stepNumber: 3,
    enzyme: {
      id: 'pfk',
      name: 'Phosphofructokinase',
      abbreviation: 'PFK',
      isRateLimiting: true,
      activators: [
        { molecule: 'AMP / ADP', exerciseContext: 'Fall in ATP during exercise → AMP rises → strong PFK activation' },
        { molecule: 'NH₃ (ammonia)', exerciseContext: 'Adenine nucleotide deamination during intense exercise activates PFK' },
        { molecule: 'Pi', exerciseContext: 'Inorganic phosphate rises as PCr breaks down → activates PFK' },
      ],
      inhibitors: [
        { molecule: 'ATP (high)', exerciseContext: 'At rest, high ATP keeps PFK in check — glycolysis stays slow' },
        { molecule: 'Citrate', exerciseContext: 'High citrate = TCA cycle is saturated → slows glycolysis' },
        { molecule: 'H⁺ (low pH)', exerciseContext: 'Acidosis from lactate accumulation inhibits PFK — a metabolic brake' },
      ],
      thresholdRelevance: 'THE rate-limiting step. PFK is the metabolic gatekeeper: when energy demand exceeds aerobic supply, AMP/ADP activate PFK → glycolytic flux surges → lactate rises. H⁺ inhibition creates a negative feedback loop that links pH to glycolytic rate.',
    },
    substrate: 'Fructose-6-P',
    product: 'Fructose-1,6-bisP',
    atpChange: -1,
    nadhChange: 0,
    isInvestmentPhase: true,
    revealGroup: 1,
    description: 'Committed step — second ATP invested. THE rate-limiting reaction',
  },
  {
    stepNumber: 4,
    enzyme: {
      id: 'aldo',
      name: 'Aldolase',
      abbreviation: 'ALDO',
      isRateLimiting: false,
      activators: [],
      inhibitors: [],
    },
    substrate: 'Fructose-1,6-bisP',
    product: 'DHAP + G3P',
    atpChange: 0,
    nadhChange: 0,
    isInvestmentPhase: false,
    revealGroup: 2,
    description: '6-carbon molecule splits into two 3-carbon fragments',
  },
  {
    stepNumber: 5,
    enzyme: {
      id: 'tpi',
      name: 'Triose phosphate isomerase',
      abbreviation: 'TPI',
      isRateLimiting: false,
      activators: [],
      inhibitors: [],
    },
    substrate: 'DHAP',
    product: 'G3P',
    atpChange: 0,
    nadhChange: 0,
    isInvestmentPhase: false,
    revealGroup: 2,
    description: 'DHAP converted to G3P — from here, ×2 for all remaining steps',
  },
  {
    stepNumber: 6,
    enzyme: {
      id: 'gapdh',
      name: 'Glyceraldehyde-3-P dehydrogenase',
      abbreviation: 'GAPDH',
      isRateLimiting: false,
      activators: [
        { molecule: 'NAD⁺', exerciseContext: 'Requires NAD⁺ — this is the step that creates the "NADH problem" at high flux' },
      ],
      inhibitors: [
        { molecule: 'NADH (high)', exerciseContext: 'If NAD⁺ is depleted, this step stalls → glycolysis stops unless LDH regenerates NAD⁺' },
      ],
      thresholdRelevance: 'The NAD⁺ bottleneck. At high glycolytic rates, NAD⁺ becomes limiting. LDH must regenerate NAD⁺ by converting pyruvate → lactate. This is WHY lactate is produced — not O₂ lack, but NAD⁺ recycling.',
    },
    substrate: 'G3P',
    product: '1,3-bisPG',
    atpChange: 0,
    nadhChange: 1,
    isInvestmentPhase: false,
    revealGroup: 3,
    description: 'Oxidation + phosphorylation — produces NADH (×2). NAD⁺ required!',
  },
  {
    stepNumber: 7,
    enzyme: {
      id: 'pgk',
      name: 'Phosphoglycerate kinase',
      abbreviation: 'PGK',
      isRateLimiting: false,
      activators: [],
      inhibitors: [],
    },
    substrate: '1,3-bisPG',
    product: '3-PG',
    atpChange: 1,
    nadhChange: 0,
    isInvestmentPhase: false,
    revealGroup: 3,
    description: 'First ATP produced (×2) — substrate-level phosphorylation',
  },
  {
    stepNumber: 8,
    enzyme: {
      id: 'pgm',
      name: 'Phosphoglycerate mutase',
      abbreviation: 'PGM',
      isRateLimiting: false,
      activators: [],
      inhibitors: [],
    },
    substrate: '3-PG',
    product: '2-PG',
    atpChange: 0,
    nadhChange: 0,
    isInvestmentPhase: false,
    revealGroup: 3,
    description: 'Phosphate group moves from C3 to C2',
  },
  {
    stepNumber: 9,
    enzyme: {
      id: 'eno',
      name: 'Enolase',
      abbreviation: 'ENO',
      isRateLimiting: false,
      activators: [],
      inhibitors: [],
    },
    substrate: '2-PG',
    product: 'PEP',
    atpChange: 0,
    nadhChange: 0,
    isInvestmentPhase: false,
    revealGroup: 3,
    description: 'Dehydration — creates high-energy phosphoenolpyruvate',
  },
  {
    stepNumber: 10,
    enzyme: {
      id: 'pk',
      name: 'Pyruvate kinase',
      abbreviation: 'PK',
      isRateLimiting: false,
      activators: [
        { molecule: 'AMP / ADP', exerciseContext: 'Low energy charge drives pyruvate production during exercise' },
        { molecule: 'Fructose-1,6-bisP', exerciseContext: 'Feed-forward activation — PFK product activates PK' },
      ],
      inhibitors: [
        { molecule: 'ATP (high)', exerciseContext: 'At rest, high ATP slows pyruvate production' },
        { molecule: 'Acetyl-CoA', exerciseContext: 'Abundant acetyl-CoA signals TCA saturation' },
      ],
      thresholdRelevance: 'Final ATP-producing step. Feed-forward from PFK product (F-1,6-bisP) ensures coordinated activation. When PFK opens the gate, PK follows.',
    },
    substrate: 'PEP',
    product: 'Pyruvate',
    atpChange: 1,
    nadhChange: 0,
    isInvestmentPhase: false,
    revealGroup: 3,
    description: 'Second ATP produced (×2). Pyruvate is THE decision point → lactate or mitochondria',
  },
]

// --------------- Pyruvate decision enzymes ---------------

export const ldhInfo: EnzymeInfo = {
  id: 'ldh',
  name: 'Lactate dehydrogenase',
  abbreviation: 'LDH',
  isRateLimiting: false,
  activators: [
    { molecule: 'High NADH/NAD⁺ ratio', exerciseContext: 'When NAD⁺ is depleted by rapid glycolysis, LDH is thermodynamically favored' },
    { molecule: 'High [pyruvate]', exerciseContext: 'Mass action — more pyruvate pushes the reaction toward lactate' },
  ],
  inhibitors: [
    { molecule: 'Low [pyruvate]', exerciseContext: 'At low intensity, pyruvate is consumed by PDH before it accumulates' },
  ],
  thresholdRelevance: 'LDH is NOT a "failure" enzyme. It is a NAD⁺ regeneration mechanism that allows glycolysis to continue at high rates. Without LDH, glycolysis would stall at step 6 (GAPDH). The LDH reaction is reversible — lactate can be oxidized back to pyruvate.',
}

export const pdhInfo: EnzymeInfo = {
  id: 'pdh',
  name: 'Pyruvate dehydrogenase complex',
  abbreviation: 'PDH',
  isRateLimiting: true,
  activators: [
    { molecule: 'Ca²⁺', exerciseContext: 'Muscle contraction releases Ca²⁺ → activates PDH → promotes aerobic oxidation' },
    { molecule: 'Low ATP/ADP ratio', exerciseContext: 'Energy deficit signals mitochondria to oxidize more pyruvate' },
    { molecule: 'Low acetyl-CoA/CoA', exerciseContext: 'When acetyl-CoA is consumed by TCA, more pyruvate can enter' },
    { molecule: 'Low NADH/NAD⁺', exerciseContext: 'When mitochondrial NADH is consumed by ETC, PDH can proceed' },
  ],
  inhibitors: [
    { molecule: 'High ATP', exerciseContext: 'At rest — abundant energy → PDH suppressed → glucose spared' },
    { molecule: 'High acetyl-CoA', exerciseContext: 'TCA saturated → no need for more acetyl-CoA → pyruvate backs up' },
    { molecule: 'High NADH', exerciseContext: 'Mitochondrial NADH surplus → ETC at capacity → PDH slows' },
  ],
  thresholdRelevance: 'PDH is the GATE to aerobic oxidation. Its maximal capacity determines how much pyruvate can be oxidized. When glycolytic pyruvate flux exceeds PDH capacity, the excess MUST go to lactate. This mismatch is the metabolic basis of the lactate threshold — not O₂ availability.',
}

// --------------- Zone descriptions for PyruvateDecision ---------------

export const zoneDescriptions: Record<ThresholdZone, { title: string; text: string; nadText: string; color: string }> = {
  below_lt1: {
    title: 'Zone 1 — Below LT1',
    text: 'Pyruvate flux ≤ PDH capacity. Steady-state lactate (~0.5–1.5 mmol/L). NAD⁺ regenerated aerobically via the electron transport chain.',
    nadText: 'NAD⁺ pool: balanced. Mitochondrial ETC re-oxidizes NADH fast enough.',
    color: '#43A047',
  },
  between: {
    title: 'Zone 2 — LT1 to LT2',
    text: 'Glycolytic rate rising. NAD⁺ regeneration increasingly via LDH. Lactate accumulating but clearable — production ≈ clearance at a new elevated steady state.',
    nadText: 'NAD⁺ pool: tightening. LDH increasingly needed to recycle NAD⁺.',
    color: 'var(--insep-gold-dark, #B38D52)',
  },
  above_lt2: {
    title: 'Zone 3 — Above LT2',
    text: 'Glycolytic flux >> mitochondrial capacity. NAD⁺ crisis. Lactate production >> clearance. Accumulation is exponential. pH drops → PFK inhibition → eventual failure.',
    nadText: 'NAD⁺ pool: critically depleted. LDH working maximally to sustain glycolysis.',
    color: 'var(--insep-red, #C5243D)',
  },
}
