import React, { useState } from 'react';
import { 
  Trophy, Flame, Dumbbell, Calendar, Calculator, Award, 
  ChevronDown, ChevronUp, Trash2, TrendingUp, Zap, Clock, 
  ShieldCheck, CheckCircle2, Lock
} from 'lucide-react';
import { WorkoutLogItem, PersonalRecord, Badge, UserProfile } from '../types';
import { calculate1RM } from '../utils/storage';

interface AnalyticsTrackerProps {
  workoutLogs: WorkoutLogItem[];
  personalRecords: PersonalRecord[];
  badges: Badge[];
  userProfile: UserProfile;
  onClearLogs?: () => void;
  onDeleteLog?: (logId: string) => void;
}

export const AnalyticsTracker: React.FC<AnalyticsTrackerProps> = ({
  workoutLogs,
  personalRecords,
  badges,
  userProfile,
  onClearLogs,
  onDeleteLog
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'history' | 'prs' | 'calculator' | 'badges'>('history');
  const [expandedLogId, setExpandedLogId] = useState<string | null>(null);

  // 1RM Calculator State
  const [calcWeight, setCalcWeight] = useState<number>(80);
  const [calcReps, setCalcReps] = useState<number>(5);

  // BMI Calculator State
  const [calcUserWeight, setCalcUserWeight] = useState<number>(userProfile.weightKg || 72);
  const [calcUserHeight, setCalcUserHeight] = useState<number>(userProfile.heightCm || 175);

  const calculated1RM = calculate1RM(calcWeight, calcReps);

  // Derived 1RM percentages (e.g. 95% = 2 reps, 90% = 4 reps, 85% = 6 reps, 80% = 8 reps, 75% = 10 reps)
  const repEstimates = [
    { reps: 1, percent: 100, weight: calculated1RM.average },
    { reps: 2, percent: 95, weight: Math.round(calculated1RM.average * 0.95) },
    { reps: 4, percent: 90, weight: Math.round(calculated1RM.average * 0.90) },
    { reps: 6, percent: 85, weight: Math.round(calculated1RM.average * 0.85) },
    { reps: 8, percent: 80, weight: Math.round(calculated1RM.average * 0.80) },
    { reps: 10, percent: 75, weight: Math.round(calculated1RM.average * 0.75) },
    { reps: 12, percent: 70, weight: Math.round(calculated1RM.average * 0.70) }
  ];

  // Total Lifetime Stats
  const totalVolumeKg = workoutLogs.reduce((acc, l) => acc + l.totalVolumeKg, 0);
  const totalSetsCompleted = workoutLogs.reduce((acc, l) => acc + l.totalSets, 0);
  const totalMinutesTrained = Math.round(workoutLogs.reduce((acc, l) => acc + (l.durationSeconds / 60), 0));
  const totalCaloriesBurned = workoutLogs.reduce((acc, l) => acc + Math.round((l.durationSeconds / 60) * 8.5), 0);

  // BMI calculation
  const heightMeters = calcUserHeight / 100;
  const bmi = heightMeters > 0 ? (calcUserWeight / (heightMeters * heightMeters)).toFixed(1) : '22.0';
  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { label: 'Underweight', color: 'text-sky-400' };
    if (val < 25) return { label: 'Normal / Athletic', color: 'text-emerald-400' };
    if (val < 30) return { label: 'Overweight', color: 'text-amber-400' };
    return { label: 'Obese', color: 'text-rose-400' };
  };

  const toggleExpand = (id: string) => {
    setExpandedLogId(prev => (prev === id ? null : id));
  };

  return (
    <div id="analytics-tracker" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Progress Tracking &amp; Analytics</h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Lifetime volume, workout logs, 1RM calculators, personal records, and achievements.
        </p>
      </div>

      {/* Top Stats Bento Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-5 space-y-1 shadow-lg shadow-black/20 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Total Workouts</span>
            <Calendar className="w-4 h-4 text-orange-400" />
          </div>
          <span className="text-2xl sm:text-3xl font-black text-white block">
            {workoutLogs.length}
          </span>
          <span className="text-[11px] text-emerald-400 font-bold">
            {userProfile.streak}d active streak
          </span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-5 space-y-1 shadow-lg shadow-black/20 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Total Volume Lifted</span>
            <Dumbbell className="w-4 h-4 text-emerald-400" />
          </div>
          <span className="text-2xl sm:text-3xl font-black text-emerald-400 block">
            {totalVolumeKg.toLocaleString()} <span className="text-sm font-bold text-slate-400">kg</span>
          </span>
          <span className="text-[11px] text-slate-400">Across {totalSetsCompleted} sets</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-5 space-y-1 shadow-lg shadow-black/20 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Time Trained</span>
            <Clock className="w-4 h-4 text-sky-400" />
          </div>
          <span className="text-2xl sm:text-3xl font-black text-sky-400 block">
            {totalMinutesTrained} <span className="text-sm font-bold text-slate-400">mins</span>
          </span>
          <span className="text-[11px] text-slate-400">{(totalMinutesTrained / 60).toFixed(1)} total hours</span>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-5 space-y-1 shadow-lg shadow-black/20 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span>Calories Burned</span>
            <Flame className="w-4 h-4 text-orange-400" />
          </div>
          <span className="text-2xl sm:text-3xl font-black text-orange-400 block">
            {totalCaloriesBurned.toLocaleString()} <span className="text-sm font-bold text-slate-400">kcal</span>
          </span>
          <span className="text-[11px] text-slate-400">Metabolic exertion</span>
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex items-center space-x-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shadow-md overflow-x-auto">
        <button
          onClick={() => setActiveSubTab('history')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSubTab === 'history'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-black'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Workout History ({workoutLogs.length})
        </button>

        <button
          onClick={() => setActiveSubTab('prs')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSubTab === 'prs'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-black'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Personal Records ({personalRecords.length})
        </button>

        <button
          onClick={() => setActiveSubTab('calculator')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSubTab === 'calculator'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-black'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          1RM &amp; BMI Calculator
        </button>

        <button
          onClick={() => setActiveSubTab('badges')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
            activeSubTab === 'badges'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-black'
              : 'text-slate-300 hover:text-white'
          }`}
        >
          Achievements &amp; Badges
        </button>
      </div>

      {/* SUB-TAB 1: WORKOUT HISTORY */}
      {activeSubTab === 'history' && (
        <div className="space-y-4">
          {workoutLogs.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center space-y-2">
              <Dumbbell className="w-8 h-8 text-slate-500 mx-auto" />
              <h3 className="text-sm font-bold text-slate-300">No workout logs yet</h3>
              <p className="text-xs text-slate-500">Complete your first workout to record sets and volume.</p>
            </div>
          ) : (
            workoutLogs.map((log) => {
              const isExpanded = expandedLogId === log.id;
              const dateStr = new Date(log.date).toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              });

              return (
                <div
                  key={log.id}
                  id={`log-item-${log.id}`}
                  className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden transition-all shadow-md hover:border-slate-700"
                >
                  <div
                    onClick={() => toggleExpand(log.id)}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer hover:bg-slate-800/40 transition-colors"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-black text-orange-400">{dateStr}</span>
                        {log.feeling && (
                          <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 capitalize">
                            {log.feeling}
                          </span>
                        )}
                      </div>
                      <h3 className="text-base font-extrabold text-white">{log.title}</h3>
                      {log.planTitle && (
                        <p className="text-xs text-slate-400 font-medium">{log.planTitle}</p>
                      )}
                    </div>

                    <div className="flex items-center justify-between sm:justify-end space-x-4">
                      <div className="text-right">
                        <span className="text-sm font-black text-emerald-400 block">
                          {log.totalVolumeKg.toLocaleString()} kg
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">
                          {log.totalSets} sets &bull; {Math.round(log.durationSeconds / 60)} min
                        </span>
                      </div>

                      <div className="flex items-center space-x-2">
                        {onDeleteLog && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm('Delete this workout log?')) {
                                onDeleteLog(log.id);
                              }
                            }}
                            className="p-2 rounded-xl bg-slate-800 hover:bg-rose-950/40 text-slate-400 hover:text-rose-400 transition-colors"
                            title="Delete log"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                        {isExpanded ? (
                          <ChevronUp className="w-5 h-5 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Breakdown */}
                  {isExpanded && (
                    <div className="px-5 pb-5 pt-3 border-t border-slate-800/80 bg-slate-950/40 space-y-3">
                      {log.notes && (
                        <p className="text-xs text-slate-300 italic bg-slate-900/90 p-3 rounded-2xl border border-slate-800">
                          &ldquo;{log.notes}&rdquo;
                        </p>
                      )}

                      <div className="space-y-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
                          Exercises Logged:
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {log.exercises.map((ex, exIdx) => (
                            <div
                              key={exIdx}
                              className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 space-y-2"
                            >
                              <div className="flex items-center justify-between">
                                <h4 className="text-xs font-bold text-white truncate">{ex.name}</h4>
                                <span className="text-[10px] text-slate-400 font-semibold">{ex.sets.length} sets</span>
                              </div>

                              <div className="flex flex-wrap gap-1.5">
                                {ex.sets.map((s, sIdx) => (
                                  <span
                                    key={sIdx}
                                    className="px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800 text-[10px] font-mono font-bold text-slate-300"
                                  >
                                    Set {s.setNumber}: {s.weightKg}kg &times; {s.reps}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      )}

      {/* SUB-TAB 2: PERSONAL RECORDS (PRS) */}
      {activeSubTab === 'prs' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {personalRecords.map((pr, idx) => (
              <div
                key={idx}
                className="bg-slate-900 border border-slate-800 rounded-3xl p-5 space-y-3.5 shadow-lg relative overflow-hidden"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      Personal Record
                    </span>
                    <h3 className="text-base font-extrabold text-white mt-2">{pr.exerciseName}</h3>
                  </div>
                  <div className="w-10 h-10 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center border border-orange-500/20">
                    <Trophy className="w-5 h-5" />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800 text-center">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Max Weight</span>
                    <span className="text-base font-black text-emerald-400">{pr.maxWeightKg} kg</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Max Reps</span>
                    <span className="text-base font-black text-white">{pr.maxReps}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Est. 1RM</span>
                    <span className="text-base font-black text-orange-400">{pr.estimated1RMKg} kg</span>
                  </div>
                </div>

                <span className="text-[10px] text-slate-500 block font-medium">
                  Logged on {new Date(pr.achievedAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: 1RM & BMI CALCULATOR */}
      {activeSubTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 1RM One Rep Max Calculator */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30">
                <Calculator className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-extrabold text-white">One Rep Max (1RM) Calculator</h2>
            </div>
            <p className="text-xs text-slate-300">
              Calculate your theoretical max lift using certified Epley &amp; Brzycki strength algorithms.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Lifted Weight (kg)</label>
                <input
                  type="number"
                  value={calcWeight}
                  onChange={(e) => setCalcWeight(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono font-bold text-sm focus:border-orange-400"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Reps Performed</label>
                <input
                  type="number"
                  max="30"
                  value={calcReps}
                  onChange={(e) => setCalcReps(parseInt(e.target.value) || 1)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono font-bold text-sm focus:border-orange-400"
                />
              </div>
            </div>

            {/* Result Box */}
            <div className="bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-500/10 border border-orange-500/40 rounded-2xl p-4 text-center">
              <span className="text-xs font-black uppercase text-orange-400 tracking-wider">Estimated 1RM</span>
              <div className="text-3xl font-black text-white mt-1">
                {calculated1RM.average} <span className="text-base font-bold text-slate-400">kg</span>
              </div>
              <span className="text-[10px] text-slate-300 font-medium">
                Epley: {calculated1RM.epley}kg &bull; Brzycki: {calculated1RM.brzycki}kg
              </span>
            </div>

            {/* Rep-Max Table */}
            <div className="space-y-1.5">
              <span className="text-xs font-bold text-slate-300 block">Estimated Rep Percentages:</span>
              <div className="grid grid-cols-4 gap-1.5 text-xs text-center">
                {repEstimates.slice(0, 4).map(r => (
                  <div key={r.reps} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block font-semibold">{r.reps} RM ({r.percent}%)</span>
                    <span className="font-bold text-white font-mono">{r.weight}kg</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* BMI & Body Metrics Calculator */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h2 className="text-lg font-extrabold text-white">Body Mass Index (BMI) &amp; TDEE</h2>
            </div>
            <p className="text-xs text-slate-300">
              Track healthy body composition baselines and daily caloric expenditure.
            </p>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Body Weight (kg)</label>
                <input
                  type="number"
                  value={calcUserWeight}
                  onChange={(e) => setCalcUserWeight(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono font-bold text-sm focus:border-orange-400"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-300">Height (cm)</label>
                <input
                  type="number"
                  value={calcUserHeight}
                  onChange={(e) => setCalcUserHeight(parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-mono font-bold text-sm focus:border-orange-400"
                />
              </div>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 text-center">
              <span className="text-xs font-bold uppercase text-slate-400 tracking-wider">Your BMI Score</span>
              <div className="text-3xl font-black text-white mt-1">{bmi}</div>
              <span className={`text-xs font-extrabold ${getBmiCategory(parseFloat(bmi)).color}`}>
                Category: {getBmiCategory(parseFloat(bmi)).label}
              </span>
            </div>

            <div className="p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl text-xs text-slate-300 space-y-1">
              <span className="font-bold text-white block">💡 Daily Protein Recommendation:</span>
              <p>For {userProfile.goal === 'muscle_gain' ? 'Muscle Hypertrophy' : 'Optimal Health'}: aim for ~{Math.round(calcUserWeight * 1.8)}g – {Math.round(calcUserWeight * 2.2)}g of high quality protein per day.</p>
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 4: BADGES & ACHIEVEMENTS */}
      {activeSubTab === 'badges' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {badges.map((badge) => {
              const percent = Math.min(100, Math.round((badge.progress / badge.maxProgress) * 100));
              return (
                <div
                  key={badge.id}
                  className={`rounded-3xl p-5 border transition-all space-y-3 relative overflow-hidden ${
                    badge.unlocked
                      ? 'bg-slate-900 border-orange-500/50 shadow-xl shadow-orange-500/10'
                      : 'bg-slate-900/60 border-slate-800 opacity-70'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${
                      badge.unlocked
                        ? 'bg-gradient-to-br from-orange-500/25 to-amber-500/25 text-orange-400 border-orange-500/40 shadow-sm'
                        : 'bg-slate-800 text-slate-500 border-slate-700'
                    }`}>
                      {badge.unlocked ? <Trophy className="w-6 h-6" /> : <Lock className="w-5 h-5" />}
                    </div>

                    {badge.unlocked ? (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                        UNLOCKED
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-slate-400">
                        {badge.progress} / {badge.maxProgress}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-white">{badge.title}</h3>
                    <p className="text-xs text-slate-300 mt-1">{badge.description}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all rounded-full ${badge.unlocked ? 'bg-gradient-to-r from-orange-500 to-amber-400 shadow-sm' : 'bg-slate-700'}`}
                      style={{ width: `${percent}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
