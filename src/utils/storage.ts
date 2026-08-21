import { UserProfile, WorkoutLogItem, PersonalRecord, Badge, WorkoutPlan } from '../types';
import { PRESET_WORKOUT_PLANS } from '../data/presetPlans';
import { INITIAL_BADGES } from '../data/badges';

const STORAGE_KEYS = {
  PROFILE: 'pulsefit_user_profile_v2',
  LOGS: 'pulsefit_workout_logs_v2',
  PRS: 'pulsefit_personal_records_v2',
  BADGES: 'pulsefit_badges_v2',
  CUSTOM_PLANS: 'pulsefit_custom_plans_v2',
  ACTIVE_SESSION: 'pulsefit_active_session_v2'
};

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: 'Athlete',
  age: 24,
  gender: 'male',
  weightKg: 72,
  heightCm: 176,
  goal: 'muscle_gain',
  fitnessLevel: 'Intermediate',
  preferredDaysPerWeek: 5,
  activePlanId: 'ppl_hypertrophy',
  unit: 'kg',
  streak: 3,
  lastWorkoutDate: new Date(Date.now() - 86400000).toISOString().split('T')[0],
  soundEnabled: true,
  language: 'en',
  createdAt: new Date().toISOString()
};

// Seed sample log items so the user immediately sees charts and history
export const SAMPLE_INITIAL_LOGS: WorkoutLogItem[] = [
  {
    id: 'log_seed_1',
    date: new Date(Date.now() - 3 * 86400000).toISOString(),
    title: 'Push Day (Chest, Shoulders, Triceps)',
    planTitle: 'Push Pull Legs (PPL) Hypertrophy',
    durationSeconds: 2840,
    totalVolumeKg: 4320,
    totalSets: 18,
    feeling: 'awesome',
    notes: 'Hit new PR on bench press! Felt great energy throughout.',
    exercises: [
      {
        exerciseId: 'barbell_bench_press',
        name: 'Barbell Flat Bench Press',
        muscleGroup: 'Chest',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 60, completed: true },
          { setNumber: 2, reps: 10, weightKg: 70, completed: true },
          { setNumber: 3, reps: 8, weightKg: 80, completed: true },
          { setNumber: 4, reps: 6, weightKg: 85, completed: true }
        ]
      },
      {
        exerciseId: 'incline_dumbbell_press',
        name: 'Incline Dumbbell Press',
        muscleGroup: 'Chest',
        sets: [
          { setNumber: 1, reps: 12, weightKg: 22, completed: true },
          { setNumber: 2, reps: 10, weightKg: 24, completed: true },
          { setNumber: 3, reps: 10, weightKg: 26, completed: true }
        ]
      },
      {
        exerciseId: 'overhead_press',
        name: 'Standing Barbell Overhead Press (OHP)',
        muscleGroup: 'Shoulders',
        sets: [
          { setNumber: 1, reps: 8, weightKg: 40, completed: true },
          { setNumber: 2, reps: 8, weightKg: 45, completed: true },
          { setNumber: 3, reps: 7, weightKg: 47.5, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log_seed_2',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    title: 'Pull Day (Back, Rear Delts, Biceps)',
    planTitle: 'Push Pull Legs (PPL) Hypertrophy',
    durationSeconds: 2950,
    totalVolumeKg: 5120,
    totalSets: 17,
    feeling: 'good',
    notes: 'Great lat pump on pull-ups and heavy deadlifts.',
    exercises: [
      {
        exerciseId: 'barbell_deadlift',
        name: 'Conventional Barbell Deadlift',
        muscleGroup: 'Back',
        sets: [
          { setNumber: 1, reps: 5, weightKg: 100, completed: true },
          { setNumber: 2, reps: 5, weightKg: 120, completed: true },
          { setNumber: 3, reps: 5, weightKg: 130, completed: true }
        ]
      },
      {
        exerciseId: 'pull_ups',
        name: 'Pull-Up / Chin-Up',
        muscleGroup: 'Back',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 0, completed: true },
          { setNumber: 2, reps: 8, weightKg: 0, completed: true },
          { setNumber: 3, reps: 8, weightKg: 0, completed: true }
        ]
      },
      {
        exerciseId: 'barbell_bicep_curl',
        name: 'Standing Barbell / EZ-Bar Curl',
        muscleGroup: 'Biceps',
        sets: [
          { setNumber: 1, reps: 12, weightKg: 25, completed: true },
          { setNumber: 2, reps: 10, weightKg: 30, completed: true },
          { setNumber: 3, reps: 10, weightKg: 30, completed: true }
        ]
      }
    ]
  },
  {
    id: 'log_seed_3',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    title: 'Legs & Core Day',
    planTitle: 'Push Pull Legs (PPL) Hypertrophy',
    durationSeconds: 3100,
    totalVolumeKg: 5890,
    totalSets: 19,
    feeling: 'tough',
    notes: 'Deep quad burn on Bulgarian split squats!',
    exercises: [
      {
        exerciseId: 'barbell_squat',
        name: 'Barbell Back Squat',
        muscleGroup: 'Quads',
        sets: [
          { setNumber: 1, reps: 8, weightKg: 80, completed: true },
          { setNumber: 2, reps: 8, weightKg: 95, completed: true },
          { setNumber: 3, reps: 6, weightKg: 105, completed: true },
          { setNumber: 4, reps: 6, weightKg: 110, completed: true }
        ]
      },
      {
        exerciseId: 'bulgarian_split_squat',
        name: 'Bulgarian Split Squat',
        muscleGroup: 'Quads',
        sets: [
          { setNumber: 1, reps: 10, weightKg: 16, completed: true },
          { setNumber: 2, reps: 10, weightKg: 18, completed: true },
          { setNumber: 3, reps: 10, weightKg: 20, completed: true }
        ]
      }
    ]
  }
];

export const INITIAL_PRS: PersonalRecord[] = [
  { exerciseId: 'barbell_bench_press', exerciseName: 'Barbell Flat Bench Press', maxWeightKg: 85, maxReps: 6, estimated1RMKg: 98, achievedAt: new Date(Date.now() - 3 * 86400000).toISOString() },
  { exerciseId: 'barbell_deadlift', exerciseName: 'Conventional Barbell Deadlift', maxWeightKg: 130, maxReps: 5, estimated1RMKg: 146, achievedAt: new Date(Date.now() - 2 * 86400000).toISOString() },
  { exerciseId: 'barbell_squat', exerciseName: 'Barbell Back Squat', maxWeightKg: 110, maxReps: 6, estimated1RMKg: 128, achievedAt: new Date(Date.now() - 1 * 86400000).toISOString() },
  { exerciseId: 'overhead_press', exerciseName: 'Standing Barbell Overhead Press (OHP)', maxWeightKg: 47.5, maxReps: 7, estimated1RMKg: 57, achievedAt: new Date(Date.now() - 3 * 86400000).toISOString() }
];

export function getUserProfile(): UserProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) return DEFAULT_USER_PROFILE;
    return { ...DEFAULT_USER_PROFILE, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_USER_PROFILE;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.error('Failed to save profile', e);
  }
}

export function getWorkoutLogs(): WorkoutLogItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.LOGS);
    if (!raw) return SAMPLE_INITIAL_LOGS;
    return JSON.parse(raw);
  } catch {
    return SAMPLE_INITIAL_LOGS;
  }
}

export function saveWorkoutLogs(logs: WorkoutLogItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.LOGS, JSON.stringify(logs));
  } catch (e) {
    console.error('Failed to save logs', e);
  }
}

export function getPersonalRecords(): PersonalRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PRS);
    if (!raw) return INITIAL_PRS;
    return JSON.parse(raw);
  } catch {
    return INITIAL_PRS;
  }
}

export function savePersonalRecords(prs: PersonalRecord[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.PRS, JSON.stringify(prs));
  } catch (e) {
    console.error('Failed to save PRs', e);
  }
}

export function getBadges(): Badge[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BADGES);
    if (!raw) return INITIAL_BADGES;
    return JSON.parse(raw);
  } catch {
    return INITIAL_BADGES;
  }
}

export function saveBadges(badges: Badge[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
  } catch (e) {
    console.error('Failed to save badges', e);
  }
}

export function getCustomPlans(): WorkoutPlan[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_PLANS);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function saveCustomPlans(plans: WorkoutPlan[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_PLANS, JSON.stringify(plans));
  } catch (e) {
    console.error('Failed to save custom plans', e);
  }
}

// 1RM Calculator using Epley & Brzycki average formula
export function calculate1RM(weightKg: number, reps: number): { epley: number; brzycki: number; average: number } {
  if (reps <= 1) return { epley: weightKg, brzycki: weightKg, average: weightKg };
  const epley = Math.round(weightKg * (1 + reps / 30));
  const brzycki = Math.round(weightKg * (36 / (37 - reps)));
  const average = Math.round((epley + brzycki) / 2);
  return { epley, brzycki, average };
}

// Check and update streak when a workout is saved
export function updateStreak(profile: UserProfile): { streak: number; lastWorkoutDate: string } {
  const todayStr = new Date().toISOString().split('T')[0];
  if (!profile.lastWorkoutDate) {
    return { streak: 1, lastWorkoutDate: todayStr };
  }

  const lastDate = new Date(profile.lastWorkoutDate);
  const todayDate = new Date(todayStr);
  const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Already worked out today
    return { streak: profile.streak, lastWorkoutDate: todayStr };
  } else if (diffDays === 1) {
    // Consecutive day
    return { streak: profile.streak + 1, lastWorkoutDate: todayStr };
  } else {
    // Streak reset
    return { streak: 1, lastWorkoutDate: todayStr };
  }
}

// Check & unlock badges based on logs and profile
export function evaluateBadges(logs: WorkoutLogItem[], profile: UserProfile, badges: Badge[]): { updatedBadges: Badge[]; newlyUnlocked: Badge[] } {
  const totalWorkouts = logs.length;
  const totalSets = logs.reduce((acc, l) => acc + l.totalSets, 0);
  const totalVolume = logs.reduce((acc, l) => acc + l.totalVolumeKg, 0);
  const streak = profile.streak;

  const newlyUnlocked: Badge[] = [];
  const updatedBadges = badges.map(badge => {
    let progress = badge.progress;
    let unlocked = badge.unlocked;

    if (badge.id === 'first_workout') {
      progress = Math.min(totalWorkouts, 1);
      if (!unlocked && totalWorkouts >= 1) {
        unlocked = true;
        badge.unlockedAt = new Date().toISOString();
        newlyUnlocked.push({ ...badge, unlocked: true });
      }
    } else if (badge.id === 'streak_3') {
      progress = Math.min(streak, 3);
      if (!unlocked && streak >= 3) {
        unlocked = true;
        badge.unlockedAt = new Date().toISOString();
        newlyUnlocked.push({ ...badge, unlocked: true });
      }
    } else if (badge.id === 'streak_7') {
      progress = Math.min(streak, 7);
      if (!unlocked && streak >= 7) {
        unlocked = true;
        badge.unlockedAt = new Date().toISOString();
        newlyUnlocked.push({ ...badge, unlocked: true });
      }
    } else if (badge.id === 'workouts_10') {
      progress = Math.min(totalWorkouts, 10);
      if (!unlocked && totalWorkouts >= 10) {
        unlocked = true;
        badge.unlockedAt = new Date().toISOString();
        newlyUnlocked.push({ ...badge, unlocked: true });
      }
    } else if (badge.id === 'volume_10k') {
      progress = Math.min(totalVolume, 10000);
      if (!unlocked && totalVolume >= 10000) {
        unlocked = true;
        badge.unlockedAt = new Date().toISOString();
        newlyUnlocked.push({ ...badge, unlocked: true });
      }
    } else if (badge.id === 'sets_50') {
      progress = Math.min(totalSets, 50);
      if (!unlocked && totalSets >= 50) {
        unlocked = true;
        badge.unlockedAt = new Date().toISOString();
        newlyUnlocked.push({ ...badge, unlocked: true });
      }
    }

    return { ...badge, progress, unlocked };
  });

  return { updatedBadges, newlyUnlocked };
}
