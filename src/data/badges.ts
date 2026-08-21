import { Badge } from '../types';

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'first_workout',
    title: 'First Step',
    description: 'Complete your first workout session and log your sets.',
    iconName: 'Flame',
    unlocked: false,
    progress: 0,
    maxProgress: 1
  },
  {
    id: 'streak_3',
    title: 'Iron Will (3-Day Streak)',
    description: 'Maintain a 3-day continuous workout streak.',
    iconName: 'Zap',
    unlocked: false,
    progress: 0,
    maxProgress: 3
  },
  {
    id: 'streak_7',
    title: 'Unstoppable (7-Day Streak)',
    description: 'Crush workouts for 7 consecutive days.',
    iconName: 'Trophy',
    unlocked: false,
    progress: 0,
    maxProgress: 7
  },
  {
    id: 'workouts_10',
    title: 'Dedicated Athlete (10 Sessions)',
    description: 'Complete 10 total logged workouts.',
    iconName: 'Medal',
    unlocked: false,
    progress: 0,
    maxProgress: 10
  },
  {
    id: 'volume_10k',
    title: '10-Ton Titan (10,000 kg Volume)',
    description: 'Accumulate 10,000 kg total lifted volume across all sets.',
    iconName: 'Dumbbell',
    unlocked: false,
    progress: 0,
    maxProgress: 10000
  },
  {
    id: 'sets_50',
    title: 'Century Sets (50 Sets Logged)',
    description: 'Execute and complete 50 total individual sets.',
    iconName: 'CheckCircle2',
    unlocked: false,
    progress: 0,
    maxProgress: 50
  },
  {
    id: 'custom_plan_created',
    title: 'Master Architect',
    description: 'Generate an AI workout or build a custom routine.',
    iconName: 'Sparkles',
    unlocked: false,
    progress: 0,
    maxProgress: 1
  }
];
