import { WorkoutPlan } from '../types';

export const PRESET_WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: 'ppl_hypertrophy',
    title: 'Push Pull Legs (PPL) Hypertrophy',
    subtitle: 'Classic science-backed bodybuilding split for maximum muscle growth',
    goal: 'muscle_gain',
    level: 'Intermediate',
    durationWeeks: 8,
    daysPerWeek: 6,
    equipmentRequired: 'Barbell, Dumbbells, Cables',
    description: 'Separates muscle groups by movement patterns: pushing muscles (Chest, Shoulders, Triceps), pulling muscles (Back, Biceps, Rear Delts), and Legs & Core.',
    badgeColor: 'from-amber-500 to-orange-600',
    tags: ['Muscle Gain', 'Hypertrophy', '6-Day Split', 'Aesthetics'],
    routines: [
      {
        id: 'ppl_push_1',
        title: 'Push Day (Chest, Shoulders, Triceps)',
        dayName: 'Day 1 - Push A',
        focus: 'Chest & Anterior Deltoid Hypertrophy',
        estimatedMinutes: 50,
        exercises: [
          { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'incline_dumbbell_press', targetSets: 3, targetReps: '10-12', restSeconds: 75 },
          { exerciseId: 'overhead_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'dumbbell_lateral_raise', targetSets: 4, targetReps: '12-15', restSeconds: 45 },
          { exerciseId: 'tricep_rope_pushdown', targetSets: 3, targetReps: '12-15', restSeconds: 45 },
          { exerciseId: 'skullcrushers', targetSets: 3, targetReps: '10-12', restSeconds: 60 }
        ]
      },
      {
        id: 'ppl_pull_1',
        title: 'Pull Day (Back, Rear Delts, Biceps)',
        dayName: 'Day 2 - Pull A',
        focus: 'Lats, Rhomboids & Biceps Thickness',
        estimatedMinutes: 50,
        exercises: [
          { exerciseId: 'barbell_deadlift', targetSets: 3, targetReps: '5-6', restSeconds: 120 },
          { exerciseId: 'pull_ups', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'bent_over_row', targetSets: 4, targetReps: '8-10', restSeconds: 75 },
          { exerciseId: 'face_pulls', targetSets: 3, targetReps: '15-20', restSeconds: 45 },
          { exerciseId: 'barbell_bicep_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
          { exerciseId: 'incline_dumbbell_curl', targetSets: 3, targetReps: '10-12', restSeconds: 60 }
        ]
      },
      {
        id: 'ppl_legs_1',
        title: 'Legs & Core Day',
        dayName: 'Day 3 - Legs A',
        focus: 'Quads, Hamstrings & Glutes Development',
        estimatedMinutes: 55,
        exercises: [
          { exerciseId: 'barbell_squat', targetSets: 4, targetReps: '6-8', restSeconds: 120 },
          { exerciseId: 'bulgarian_split_squat', targetSets: 3, targetReps: '10-12 / leg', restSeconds: 60 },
          { exerciseId: 'romanian_deadlift', targetSets: 3, targetReps: '10-12', restSeconds: 75 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '15-20', restSeconds: 45 },
          { exerciseId: 'hanging_leg_raise', targetSets: 3, targetReps: '12-15', restSeconds: 45 },
          { exerciseId: 'plank', targetSets: 3, targetReps: '60 sec', restSeconds: 45 }
        ]
      }
    ]
  },
  {
    id: 'full_body_foundation',
    title: 'Full Body Mastery (3-Day Split)',
    subtitle: 'High frequency compound training ideal for beginners & busy schedules',
    goal: 'general_fitness',
    level: 'Beginner',
    durationWeeks: 6,
    daysPerWeek: 3,
    equipmentRequired: 'Barbell & Dumbbells',
    description: 'Hits every major muscle group 3 times a week for rapid strength acquisition, motor learning, and metabolic fat burn with ample recovery days.',
    badgeColor: 'from-emerald-500 to-teal-600',
    tags: ['Beginner Friendly', 'Full Body', '3 Days/Week', 'Fat Loss'],
    routines: [
      {
        id: 'fb_workout_a',
        title: 'Full Body Session A',
        dayName: 'Monday - Workout A',
        focus: 'Squat & Horizontal Push/Pull',
        estimatedMinutes: 45,
        exercises: [
          { exerciseId: 'barbell_squat', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'barbell_bench_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'bent_over_row', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
          { exerciseId: 'dumbbell_lateral_raise', targetSets: 3, targetReps: '12-15', restSeconds: 45 },
          { exerciseId: 'plank', targetSets: 3, targetReps: '45 sec', restSeconds: 45 }
        ]
      },
      {
        id: 'fb_workout_b',
        title: 'Full Body Session B',
        dayName: 'Wednesday - Workout B',
        focus: 'Hinge & Vertical Push/Pull',
        estimatedMinutes: 45,
        exercises: [
          { exerciseId: 'romanian_deadlift', targetSets: 3, targetReps: '10-12', restSeconds: 75 },
          { exerciseId: 'overhead_press', targetSets: 3, targetReps: '8-10', restSeconds: 90 },
          { exerciseId: 'lat_pulldown', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
          { exerciseId: 'barbell_bicep_curl', targetSets: 3, targetReps: '10-12', restSeconds: 45 },
          { exerciseId: 'tricep_rope_pushdown', targetSets: 3, targetReps: '12-15', restSeconds: 45 }
        ]
      },
      {
        id: 'fb_workout_c',
        title: 'Full Body Session C',
        dayName: 'Friday - Workout C',
        focus: 'Unilateral & Core Conditioning',
        estimatedMinutes: 45,
        exercises: [
          { exerciseId: 'bulgarian_split_squat', targetSets: 3, targetReps: '10-12 / leg', restSeconds: 60 },
          { exerciseId: 'pushups', targetSets: 3, targetReps: '15-20', restSeconds: 60 },
          { exerciseId: 'pull_ups', targetSets: 3, targetReps: '6-8', restSeconds: 90 },
          { exerciseId: 'russian_twists', targetSets: 3, targetReps: '20 total', restSeconds: 45 },
          { exerciseId: 'standing_calf_raise', targetSets: 3, targetReps: '15-20', restSeconds: 45 }
        ]
      }
    ]
  },
  {
    id: 'upper_lower_power',
    title: 'Upper / Lower Power Split (4-Day)',
    subtitle: 'Optimal frequency for strength building and progressive overload',
    goal: 'strength',
    level: 'Intermediate',
    durationWeeks: 8,
    daysPerWeek: 4,
    equipmentRequired: 'Full Gym Equipment',
    description: 'Alternates between upper body power and lower body drive. Balances heavy compound progression with targeted accessory volume.',
    badgeColor: 'from-blue-600 to-indigo-700',
    tags: ['Strength & Power', '4 Days/Week', 'Athleticism'],
    routines: [
      {
        id: 'ul_upper_1',
        title: 'Upper Body Power',
        dayName: 'Day 1 - Upper Power',
        focus: 'Heavy Upper Compound Movements',
        estimatedMinutes: 50,
        exercises: [
          { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '5-6', restSeconds: 120 },
          { exerciseId: 'bent_over_row', targetSets: 4, targetReps: '6-8', restSeconds: 90 },
          { exerciseId: 'overhead_press', targetSets: 3, targetReps: '6-8', restSeconds: 90 },
          { exerciseId: 'pull_ups', targetSets: 3, targetReps: '8-10', restSeconds: 75 },
          { exerciseId: 'skullcrushers', targetSets: 3, targetReps: '10-12', restSeconds: 60 }
        ]
      },
      {
        id: 'ul_lower_1',
        title: 'Lower Body Power',
        dayName: 'Day 2 - Lower Power',
        focus: 'Squats, Deadlifts & Posterior Chain',
        estimatedMinutes: 55,
        exercises: [
          { exerciseId: 'barbell_squat', targetSets: 4, targetReps: '5-6', restSeconds: 120 },
          { exerciseId: 'barbell_deadlift', targetSets: 3, targetReps: '5', restSeconds: 120 },
          { exerciseId: 'bulgarian_split_squat', targetSets: 3, targetReps: '8-10 / leg', restSeconds: 75 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '12-15', restSeconds: 45 },
          { exerciseId: 'hanging_leg_raise', targetSets: 3, targetReps: '12-15', restSeconds: 45 }
        ]
      }
    ]
  },
  {
    id: 'home_bodyweight_warrior',
    title: 'Zero Equipment Home Calisthenics',
    subtitle: 'Build functional muscle and athletic stamina anywhere with no gear',
    goal: 'calisthenics',
    level: 'Beginner',
    durationWeeks: 6,
    daysPerWeek: 4,
    equipmentRequired: 'Bodyweight Only (Floor & Chair/Bed)',
    description: 'Master your bodyweight with intense compound calisthenics, core stability holds, and conditioning intervals.',
    badgeColor: 'from-purple-600 to-pink-600',
    tags: ['No Equipment', 'Home Workout', 'Calisthenics', 'Fat Loss'],
    routines: [
      {
        id: 'home_chest_back',
        title: 'Upper Calisthenics & Core',
        dayName: 'Day 1 - Upper & Core',
        focus: 'Push-up variations & Core endurance',
        estimatedMinutes: 35,
        exercises: [
          { exerciseId: 'pushups', targetSets: 4, targetReps: '15-20', restSeconds: 45 },
          { exerciseId: 'plank', targetSets: 4, targetReps: '60 sec', restSeconds: 45 },
          { exerciseId: 'russian_twists', targetSets: 3, targetReps: '25 total', restSeconds: 30 },
          { exerciseId: 'hiit_burpees', targetSets: 3, targetReps: '12 reps', restSeconds: 60 }
        ]
      },
      {
        id: 'home_legs_burn',
        title: 'Lower Body & Conditioning',
        dayName: 'Day 2 - Legs & Cardio',
        focus: 'Single-leg strength & Explosiveness',
        estimatedMinutes: 35,
        exercises: [
          { exerciseId: 'bulgarian_split_squat', targetSets: 4, targetReps: '15 / leg', restSeconds: 45 },
          { exerciseId: 'standing_calf_raise', targetSets: 4, targetReps: '25', restSeconds: 30 },
          { exerciseId: 'hiit_burpees', targetSets: 4, targetReps: '15 reps', restSeconds: 45 },
          { exerciseId: 'plank', targetSets: 3, targetReps: '45 sec', restSeconds: 30 }
        ]
      }
    ]
  },
  {
    id: 'fat_loss_shred_hiit',
    title: 'Fat Loss Shred & Metabolic Conditioning',
    subtitle: 'High calorie burn, EPOC afterburn, and tone preservation',
    goal: 'fat_loss',
    level: 'Intermediate',
    durationWeeks: 6,
    daysPerWeek: 4,
    equipmentRequired: 'Dumbbells or Bodyweight',
    description: 'Designed to maximize metabolic rate, elevate heart rate in optimal fat burning zones, and preserve lean muscle mass.',
    badgeColor: 'from-rose-500 to-red-600',
    tags: ['Fat Loss', 'HIIT Circuit', 'Cardio & Tone', 'High Calorie Burn'],
    routines: [
      {
        id: 'shred_circuit_1',
        title: 'Metabolic Inferno Circuit',
        dayName: 'Session 1 - Circuit Burn',
        focus: 'Full body intervals & Heart rate spikes',
        estimatedMinutes: 30,
        exercises: [
          { exerciseId: 'hiit_burpees', targetSets: 4, targetReps: '15 reps', restSeconds: 30 },
          { exerciseId: 'pushups', targetSets: 4, targetReps: '15-20', restSeconds: 30 },
          { exerciseId: 'bulgarian_split_squat', targetSets: 3, targetReps: '12 / leg', restSeconds: 30 },
          { exerciseId: 'russian_twists', targetSets: 3, targetReps: '30 total', restSeconds: 30 },
          { exerciseId: 'plank', targetSets: 3, targetReps: '60 sec', restSeconds: 45 }
        ]
      }
    ]
  }
];
