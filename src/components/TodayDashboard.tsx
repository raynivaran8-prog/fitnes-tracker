import React, { useState } from 'react';
import { 
  Play, Flame, Calendar, Dumbbell, Clock, Trophy, ChevronRight, 
  Sparkles, CheckCircle2, Zap, Target, ArrowUpRight, Plus, Timer
} from 'lucide-react';
import { UserProfile, WorkoutPlan, WorkoutLogItem, PersonalRecord } from '../types';
import { EXERCISES_DATABASE } from '../data/exercises';

interface TodayDashboardProps {
  userProfile: UserProfile;
  activePlan: WorkoutPlan;
  workoutLogs: WorkoutLogItem[];
  personalRecords: PersonalRecord[];
  onStartRoutine: (plan: WorkoutPlan, routineIndex: number) => void;
  onNavigateToTab: (tab: 'dashboard' | 'plans' | 'library' | 'analytics' | 'coach') => void;
  onQuickStartFreeWorkout: () => void;
}

export const TodayDashboard: React.FC<TodayDashboardProps> = ({
  userProfile,
  activePlan,
  workoutLogs,
  personalRecords,
  onStartRoutine,
  onNavigateToTab,
  onQuickStartFreeWorkout
}) => {
  // Simple quick rest timer state inside dashboard
  const [quickTimerSec, setQuickTimerSec] = useState<number>(60);
  const [quickTimerRunning, setQuickTimerRunning] = useState<boolean>(false);
  const [timerLeft, setTimerLeft] = useState<number>(60);

  // Determine current day of week and routine index
  const dayOfWeek = new Date().getDay(); // 0 = Sunday, 1 = Monday, etc.
  const routineIndex = activePlan.routines.length > 0 ? (dayOfWeek - 1 + activePlan.routines.length) % activePlan.routines.length : 0;
  const todaysRoutine = activePlan.routines[routineIndex] || activePlan.routines[0];

  // Days of week active status (last 7 days)
  const today = new Date();
  const weekDays = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(today.getDate() - (6 - i));
    const dateStr = d.toISOString().split('T')[0];
    const hasWorkout = workoutLogs.some(log => log.date.startsWith(dateStr));
    const isToday = i === 6;
    return {
      dayName: d.toLocaleDateString('en-US', { weekday: 'narrow' }),
      dateNumber: d.getDate(),
      hasWorkout,
      isToday
    };
  });

  // Calculate week stats
  const oneWeekAgo = new Date(Date.now() - 7 * 86400000);
  const thisWeekLogs = workoutLogs.filter(l => new Date(l.date) >= oneWeekAgo);
  const weeklyVolume = thisWeekLogs.reduce((acc, l) => acc + l.totalVolumeKg, 0);
  const weeklyWorkouts = thisWeekLogs.length;

  // Recent 2 PRs
  const recentPRs = personalRecords.slice(0, 2);

  // Quick timer handler
  const handleStartTimer = (sec: number) => {
    setQuickTimerSec(sec);
    setTimerLeft(sec);
    setQuickTimerRunning(true);
  };

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (quickTimerRunning && timerLeft > 0) {
      interval = setInterval(() => {
        setTimerLeft(prev => {
          if (prev <= 1) {
            setQuickTimerRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [quickTimerRunning, timerLeft]);

  return (
    <div id="today-dashboard" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Greeting & Streak Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-slate-900 to-orange-950/30 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-gradient-to-tr from-orange-500/15 to-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="space-y-1.5 z-10">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-black uppercase tracking-wider text-orange-400">
              Welcome back, {userProfile.name}
            </span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-xs text-slate-300 font-semibold capitalize px-2 py-0.5 rounded-md bg-slate-800 border border-slate-700/60">{userProfile.fitnessLevel} Level</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Ready to crush today&apos;s workout?
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            Following <span className="font-bold text-orange-400">{activePlan.title}</span>. Consistent progressive overload builds lifelong athletic strength.
          </p>
        </div>

        {/* Streak & Consistency Pill */}
        <div className="flex items-center space-x-3.5 bg-slate-950/80 border border-orange-500/30 rounded-3xl p-4 shadow-lg shadow-orange-500/5 z-10">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-gray-950 flex items-center justify-center shadow-md shadow-orange-500/30">
            <Flame className="w-7 h-7 text-gray-950 fill-gray-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-2xl sm:text-3xl font-black text-white">{userProfile.streak}</span>
              <span className="text-xs font-black text-orange-400 uppercase tracking-wide">DAYS</span>
            </div>
            <p className="text-[11px] text-slate-400 font-semibold">Daily Workout Streak</p>
          </div>
        </div>
      </div>

      {/* 7-DAY CONSISTENCY CALENDAR BAR */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-orange-500/10 text-orange-400">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Weekly Consistency</span>
            <span className="text-[10px] text-slate-400">Last 7 days activity</span>
          </div>
        </div>

        <div className="flex items-center space-x-2 sm:space-x-3">
          {weekDays.map((day, idx) => (
            <div
              key={idx}
              className={`flex flex-col items-center justify-center w-10 h-14 rounded-2xl border text-center transition-all ${
                day.hasWorkout
                  ? 'bg-emerald-950/50 border-emerald-500/60 text-emerald-400 shadow-sm shadow-emerald-500/25'
                  : day.isToday
                  ? 'bg-gradient-to-b from-orange-500/20 to-amber-500/10 border-orange-500 text-white font-extrabold shadow-sm shadow-orange-500/20'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-500'
              }`}
            >
              <span className="text-[10px] uppercase font-bold tracking-tight">{day.dayName}</span>
              <div className="mt-1 flex items-center justify-center">
                {day.hasWorkout ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
                ) : (
                  <span className="text-xs font-bold">{day.dateNumber}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-xs text-slate-300 flex items-center space-x-2 bg-slate-950/60 px-3 py-1.5 rounded-xl border border-slate-800">
          <span className="font-semibold">{weeklyWorkouts} of {userProfile.preferredDaysPerWeek || 5} days completed</span>
        </div>
      </div>

      {/* MAIN TODAY'S WORKOUT CARD */}
      {todaysRoutine ? (
        <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/20 border-2 border-orange-500/50 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-sm">
                  TODAY&apos;S FOCUS
                </span>
                <span className="text-xs font-bold text-orange-400">{todaysRoutine.dayName}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">{todaysRoutine.title}</h2>
              <p className="text-xs sm:text-sm text-slate-300">{todaysRoutine.focus}</p>
            </div>

            <button
              id="btn-start-today-workout"
              onClick={() => onStartRoutine(activePlan, routineIndex)}
              className="px-6 py-3.5 bg-gradient-to-r from-orange-500 via-amber-500 to-rose-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 font-black rounded-2xl shadow-xl shadow-orange-500/25 flex items-center justify-center space-x-2 transition-all active:scale-95 hover:scale-[1.02]"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>START WORKOUT</span>
            </button>
          </div>

          {/* Routine Exercises Preview */}
          <div className="space-y-2.5 pt-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Exercises Included ({todaysRoutine.exercises.length}):
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {todaysRoutine.exercises.map((re, idx) => {
                const ex = EXERCISES_DATABASE.find(e => e.id === re.exerciseId);
                return (
                  <div
                    key={idx}
                    className="bg-slate-950/70 border border-slate-800/90 hover:border-slate-700 rounded-2xl p-3.5 flex items-center justify-between transition-colors shadow-sm"
                  >
                    <div className="flex items-center space-x-3">
                      <span className="w-7 h-7 rounded-xl bg-orange-500/15 text-orange-400 border border-orange-500/30 flex items-center justify-center text-xs font-bold">
                        {idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white truncate max-w-[150px]">
                          {ex ? ex.name : (re.customName || 'Exercise')}
                        </h4>
                        <span className="text-[10px] text-slate-400 font-medium">
                          {re.targetSets} sets &bull; {re.targetReps} reps
                        </span>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700/60">
                      {ex?.muscleGroup || 'Full Body'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Metadata */}
          <div className="flex flex-wrap items-center justify-between pt-3 border-t border-slate-800 text-xs text-slate-400">
            <div className="flex items-center space-x-4">
              <span className="flex items-center text-slate-300 font-medium">
                <Clock className="w-4 h-4 mr-1 text-orange-400" />
                ~{todaysRoutine.estimatedMinutes || 45} mins
              </span>
              <span className="flex items-center text-slate-300 font-medium">
                <Dumbbell className="w-4 h-4 mr-1 text-orange-400" />
                {activePlan.equipmentRequired}
              </span>
            </div>

            <button
              onClick={() => onNavigateToTab('plans')}
              className="text-orange-400 hover:text-orange-300 font-bold flex items-center space-x-1"
            >
              <span>Change Plan</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-3">
          <p className="text-sm text-slate-300">No active workout selected for today.</p>
          <button
            onClick={() => onNavigateToTab('plans')}
            className="px-4 py-2 bg-orange-500 text-gray-950 font-bold rounded-xl text-xs"
          >
            Select a Workout Plan
          </button>
        </div>
      )}

      {/* 3-COLUMN METRIC & UTILITY TILES */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Quick Launch & AI Generator */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3.5 shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center">
              <Zap className="w-4 h-4 mr-1.5 text-orange-400" />
              Quick Launch
            </h3>
          </div>

          <div className="space-y-2.5">
            <button
              id="btn-quick-custom-workout"
              onClick={onQuickStartFreeWorkout}
              className="w-full p-3 rounded-2xl bg-slate-800 hover:bg-slate-750 border border-slate-700/80 text-left flex items-center justify-between transition-colors shadow-sm"
            >
              <div>
                <span className="text-xs font-bold text-white block">Empty / Free Workout</span>
                <span className="text-[10px] text-slate-400">Log custom exercises on the fly</span>
              </div>
              <Plus className="w-4 h-4 text-orange-400" />
            </button>

            <button
              id="btn-quick-ai-coach"
              onClick={() => onNavigateToTab('coach')}
              className="w-full p-3 rounded-2xl bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/15 hover:from-blue-600/25 hover:to-indigo-600/25 border border-blue-500/30 text-left flex items-center justify-between transition-colors shadow-sm"
            >
              <div>
                <span className="text-xs font-bold text-blue-400 block flex items-center">
                  <Sparkles className="w-3.5 h-3.5 mr-1" />
                  AI Workout Generator
                </span>
                <span className="text-[10px] text-slate-300">Custom routine for your equipment</span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-blue-400" />
            </button>
          </div>
        </div>

        {/* Quick Rest Stopwatch */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3.5 shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center">
              <Timer className="w-4 h-4 mr-1.5 text-sky-400" />
              Gym Rest Stopwatch
            </h3>
            {quickTimerRunning && (
              <span className="text-xs font-mono font-black text-sky-400 animate-pulse px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30">
                {timerLeft}s
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-1.5">
            {[30, 45, 60, 90, 120].map(s => (
              <button
                key={s}
                onClick={() => handleStartTimer(s)}
                className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                  quickTimerRunning && quickTimerSec === s
                    ? 'bg-sky-500 text-gray-950 shadow-md shadow-sky-500/25 font-black'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700/80'
                }`}
              >
                {s}s
              </button>
            ))}
          </div>

          {quickTimerRunning && (
            <div className="flex items-center justify-between pt-1">
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mr-2.5">
                <div
                  className="bg-gradient-to-r from-sky-400 to-blue-500 h-full transition-all duration-1000"
                  style={{ width: `${(timerLeft / quickTimerSec) * 100}%` }}
                ></div>
              </div>
              <button
                onClick={() => setQuickTimerRunning(false)}
                className="text-[11px] text-rose-400 font-bold hover:underline"
              >
                Stop
              </button>
            </div>
          )}
        </div>

        {/* Recent Personal Records (PRs) */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3.5 shadow-md">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center">
              <Trophy className="w-4 h-4 mr-1.5 text-orange-400" />
              Personal Records
            </h3>
            <button
              onClick={() => onNavigateToTab('analytics')}
              className="text-[11px] text-orange-400 hover:underline font-bold"
            >
              View All
            </button>
          </div>

          <div className="space-y-2">
            {recentPRs.length > 0 ? (
              recentPRs.map((pr, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/70 border border-slate-800 rounded-2xl p-2.5 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[130px]">
                      {pr.exerciseName}
                    </h4>
                    <span className="text-[10px] text-slate-400 font-medium">{pr.maxReps} reps</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-emerald-400">{pr.maxWeightKg} kg</span>
                    <span className="text-[10px] text-slate-400 block font-medium">1RM: {pr.estimated1RMKg}kg</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400">Log workouts to unlock your first PR badges.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
