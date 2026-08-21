export type GoalType = 
  | 'muscle_gain' 
  | 'fat_loss' 
  | 'strength' 
  | 'general_fitness' 
  | 'calisthenics';

export type FitnessLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export type MuscleGroup = 
  | 'Chest' 
  | 'Back' 
  | 'Shoulders' 
  | 'Biceps' 
  | 'Triceps' 
  | 'Quads' 
  | 'Hamstrings' 
  | 'Glutes' 
  | 'Calves' 
  | 'Abs & Core' 
  | 'Full Body';

export type EquipmentType = 
  | 'Barbell' 
  | 'Dumbbell' 
  | 'Machine / Cable' 
  | 'Bodyweight' 
  | 'Kettlebell' 
  | 'Bands';

export interface Exercise {
  id: string;
  name: string;
  hindiName?: string;
  muscleGroup: MuscleGroup;
  secondaryMuscles: MuscleGroup[];
  equipment: EquipmentType;
  difficulty: FitnessLevel;
  instructions: string[];
  formCues: string[];
  commonMistakes: string[];
  breathingTip: string;
  defaultSets: number;
  defaultReps: string;
  defaultRestSec: number;
  iconType: string;
  tempo?: string; // e.g. "3-0-1-0" (3s eccentric, 0s pause, 1s concentric)
}

export interface RoutineExercise {
  exerciseId: string;
  customName?: string;
  targetSets: number;
  targetReps: string;
  restSeconds: number;
  targetWeightKg?: number;
  notes?: string;
}

export interface WorkoutRoutine {
  id: string;
  title: string;
  dayName: string; // e.g., "Day 1 - Push", "Monday"
  focus: string;
  estimatedMinutes: number;
  exercises: RoutineExercise[];
}

export interface WorkoutPlan {
  id: string;
  title: string;
  subtitle: string;
  goal: GoalType;
  level: FitnessLevel;
  durationWeeks: number;
  daysPerWeek: number;
  equipmentRequired: string;
  description: string;
  badgeColor: string;
  tags: string[];
  routines: WorkoutRoutine[];
  isCustom?: boolean;
}

export interface SetLog {
  setNumber: number;
  reps: number;
  weightKg: number;
  completed: boolean;
  isWarmup?: boolean;
  rpe?: number; // Rate of Perceived Exertion (1-10)
}

export interface ActiveWorkoutState {
  planId?: string;
  routineId?: string;
  routineTitle: string;
  startedAt: number; // timestamp
  activeExerciseIndex: number;
  currentSetIndex: number;
  isResting: boolean;
  restSecondsTotal: number;
  restSecondsRemaining: number;
  isPaused: boolean;
  completedExercises: {
    [exerciseId: string]: SetLog[];
  };
  exerciseList: RoutineExercise[];
}

export interface WorkoutLogItem {
  id: string;
  date: string; // ISO string
  title: string;
  planTitle?: string;
  durationSeconds: number;
  totalVolumeKg: number;
  totalSets: number;
  exercises: {
    exerciseId: string;
    name: string;
    muscleGroup: string;
    sets: SetLog[];
  }[];
  notes?: string;
  feeling?: 'awesome' | 'good' | 'tired' | 'tough';
}

export interface PersonalRecord {
  exerciseId: string;
  exerciseName: string;
  maxWeightKg: number;
  maxReps: number;
  estimated1RMKg: number;
  achievedAt: string;
}

export interface UserProfile {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  weightKg: number;
  heightCm: number;
  goal: GoalType;
  fitnessLevel: FitnessLevel;
  preferredDaysPerWeek: number;
  activePlanId: string;
  unit: 'kg' | 'lbs';
  streak: number;
  lastWorkoutDate: string | null;
  soundEnabled: boolean;
  language: 'en' | 'hi'; // English or Hindi/Hinglish
  createdAt: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  iconName: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number;
  maxProgress: number;
}
