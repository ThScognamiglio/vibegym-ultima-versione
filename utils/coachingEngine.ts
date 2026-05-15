import { Log, WorkoutSession } from '../types';

export interface OverloadSuggestion {
  suggestedWeight: number;
  caption: string;
}

export function getProgressiveStep(currentWeight: number): number {
  if (currentWeight < 10) return 1.0;    // Manubri leggeri / cavi (passo di 1kg)
  if (currentWeight < 25) return 2.0;    // Manubri medi (passo di 2kg)
  if (currentWeight < 50) return 2.5;    // Bilanciere medio (dischi da 1.25kg)
  return 5.0;                            // Carichi pesanti (dischi da 2.5kg o Leg Press)
}

export function getOverloadSuggestion(lastLogs: Log[], targetReps: number): OverloadSuggestion | null {
  const completedLogs = lastLogs.filter(l => l.completed !== false);
  if (!completedLogs.length) return null;

  const maxReps = Math.max(...completedLogs.map(l => l.reps));
  const avgRpe = completedLogs.reduce((s, l) => s + (l.rpe ?? 7), 0) / completedLogs.length;
  const maxWeightSet = completedLogs.reduce((prev, current) => (prev.weight > current.weight) ? prev : current);
  const currentWeight = maxWeightSet.weight;

  // Suggeriamo solo se le ripetizioni target sono state raggiunte facilmente (RPE <= 8)
  if (maxReps >= targetReps && avgRpe <= 8 && currentWeight > 0) {
    const step = getProgressiveStep(currentWeight);
    let rpeFeedback = "ottimo";
    if (avgRpe < 6) rpeFeedback = "molto basso";
    else if (avgRpe <= 7.5) rpeFeedback = "basso";
    
    return {
      suggestedWeight: currentWeight + step,
      caption: `Hai chiuso ${maxReps} rep con RPE ${rpeFeedback} (${avgRpe.toFixed(0)}), il tuo potenziale neurale permette un incremento di carico.`
    };
  }

  return null;
}

// ─── INTERNAL WORKLOAD (sRPE - Metodo Foster) ────────────────────────────────

export interface SRPEResult {
  label: string;
  color: string;
  description: string;
}

export function calculateSRPE(session: WorkoutSession): number {
    return (session.durationMinutes || 0) * parseFloat(session.avgRpe || '0');
}

export function getSRPELabel(srpe: number): SRPEResult {
  if (srpe < 150) return { label: 'Recupero', color: 'text-green-500 bg-green-500', description: 'Sessione di recupero attivo/scarico.' };
  if (srpe < 300) return { label: 'Moderato', color: 'text-cyan-500 bg-cyan-500', description: 'Stimolo allenante ottimale.' };
  if (srpe < 450) return { label: 'Duro', color: 'text-orange-500 bg-orange-500', description: 'Stress elevato, necessita di recupero solido.' };
  if (srpe < 600) return { label: 'Molto Duro', color: 'text-red-500 bg-red-500', description: 'Sessione limite, abbassare volume a breve.' };
  return { label: 'Attenzione', color: 'text-red-900 bg-red-900', description: 'Rischio sovrallenamento elevato.' };
}

// ─── STRENGTH LEVELS (NSCA STANDARDS) ────────────────────────────────────────

export type NSCACategory = 'Pettorali (Spinta)' | 'Gambe (Accosciata)' | 'Gambe (Hinge)' | 'Spalle' | 'Dorso (Tirata)';

export interface StrengthResult {
  categoryName: NSCACategory;
  level: 'Novellino' | 'Beginner' | 'Novice' | 'Intermediate' | 'Advanced' | 'Elite';
  ratio: number;
  nextThreshold: number | null;
  ratioProgress: number; // 0 to 100
  isMachine: boolean;
  exerciseName?: string;
  rmUsed?: number;
}

// Multipli del peso corporeo (Uomini) standard NSCA + ExRx
const NSCA_THRESHOLDS: Record<NSCACategory, { levels: string[], values: number[] }> = {
  'Pettorali (Spinta)': {
    levels: ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Elite'],
    values: [0.50, 0.75, 1.00, 1.25, 1.50]
  },
  'Gambe (Accosciata)': { // Squat / Leg Press
    levels: ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Elite'],
    values: [0.75, 1.25, 1.50, 1.75, 2.00]
  },
  'Gambe (Hinge)': { // Stacco da terra (è Gambe, ma pesi maggiori)
    levels: ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Elite'],
    values: [1.00, 1.50, 1.75, 2.00, 2.50]
  },
  'Spalle': { // OHP
    levels: ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Elite'],
    values: [0.35, 0.50, 0.65, 0.80, 1.00]
  },
  'Dorso (Tirata)': { // Rematore
    levels: ['Beginner', 'Novice', 'Intermediate', 'Advanced', 'Elite'],
    values: [0.50, 0.75, 1.00, 1.25, 1.50]
  }
};

const KEYWORD_MAP: { category: NSCACategory, keywords: string[] }[] = [
  { category: 'Pettorali (Spinta)', keywords: ['panca', 'bench', 'chest', 'spinte', 'croci', 'pectoral'] },
  { category: 'Gambe (Hinge)', keywords: ['stacco', 'deadlift', 'stacchi', 'hip thrust'] }, 
  { category: 'Gambe (Accosciata)', keywords: ['squat', 'accosciata', 'leg press', 'pressa', 'leg extension', 'hack', 'affondi', 'lunge'] },
  { category: 'Spalle', keywords: ['military', 'ohp', 'lento', 'shoulder', 'deltoidi', 'alzate'] },
  { category: 'Dorso (Tirata)', keywords: ['rematore', 'row', 'pulley', 't-bar', 'dorso', 'lat machine', 'lat pulldown'] }
];

export function getStrengthLevel(rm1: number, bodyweight: number, exercise: { name: string, nscaCategory?: string }): StrengthResult | null {
  if (!bodyweight || bodyweight <= 0) return null;
  
  // Usa ESCLUSIVAMENTE la categoria impostata esplicitamente dal PT con il badge.
  // Ignora completamente il nome dell'esercizio per evitare accavallamenti.
  if (!exercise.nscaCategory) return null;

  const targetCategory = exercise.nscaCategory as NSCACategory;

  // Rileva se è una macchina per mostrare il flag ⚠️ nella UI
  const exNameLower = exercise.name.toLowerCase();
  const isMachine = exNameLower.includes('machine') || exNameLower.includes('macchina') ||
                    exNameLower.includes('pressa') || exNameLower.includes('cavi') ||
                    exNameLower.includes('pulley') || exNameLower.includes('pectoral');

  const ratio = rm1 / bodyweight;
  const thresholds = NSCA_THRESHOLDS[targetCategory];
  
  let levelIndex = -1;
  for (let i = thresholds.values.length - 1; i >= 0; i--) {
    if (ratio >= thresholds.values[i]) {
      levelIndex = i;
      break;
    }
  }

  if (levelIndex === -1) {
    return {
      categoryName: targetCategory,
      level: 'Novellino',
      ratio,
      nextThreshold: thresholds.values[0],
      ratioProgress: 0, // Global progress starts at 0 for Novellino
      isMachine,
      exerciseName: exercise.name,
      rmUsed: rm1
    };
  }

  const currentLevel = thresholds.levels[levelIndex] as StrengthResult['level'];
  const nextVal = levelIndex < thresholds.values.length - 1 ? thresholds.values[levelIndex + 1] : null;
  
  let progress = 100;
  let globalProgress = 100;

  if (nextVal) {
      const currentVal = thresholds.values[levelIndex];
      progress = ((ratio - currentVal) / (nextVal - currentVal)) * 100;
      globalProgress = ((levelIndex + (progress / 100)) / (thresholds.values.length - 1)) * 100;
  } else if (levelIndex === -1) {
      // Novellino: progressiamo verso il primo step (Beginner)
      const firstVal = thresholds.values[0];
      progress = (ratio / firstVal) * 100;
      globalProgress = 0; // O si potrebbe fare un pezzettino visuale prima del Beg
  }

  return {
    categoryName: targetCategory,
    level: currentLevel,
    ratio,
    nextThreshold: nextVal,
    ratioProgress: Math.min(100, Math.max(0, globalProgress)),
    isMachine,
    exerciseName: exercise.name,
    rmUsed: rm1
  };
}
