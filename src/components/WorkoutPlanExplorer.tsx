import React, { useState } from 'react';
import { 
  Dumbbell, Filter, Check, Clock, Calendar, ChevronRight, 
  Sparkles, Plus, Play, Info, Flame, X, CheckCircle2
} from 'lucide-react';
import { WorkoutPlan, GoalType, FitnessLevel, WorkoutRoutine } from '../types';
import { PRESET_WORKOUT_PLANS } from '../data/presetPlans';
import { EXERCISES_DATABASE } from '../data/exercises';

interface WorkoutPlanExplorerProps {
  activePlanId: string;
  onSelectActivePlan: (planId: string) => void;
  onStartRoutine: (plan: WorkoutPlan, routineIndex: number) => void;
  customPlans: WorkoutPlan[];
  onSaveCustomPlan: (plan: WorkoutPlan) => void;
}

export const WorkoutPlanExplorer: React.FC<WorkoutPlanExplorerProps> = ({
  activePlanId,
  onSelectActivePlan,
  onStartRoutine,
  customPlans,
  onSaveCustomPlan
}) => {
  const [selectedGoal, setSelectedGoal] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [inspectingPlan, setInspectingPlan] = useState<WorkoutPlan | null>(null);
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);

  // Custom plan builder state
  const [customTitle, setCustomTitle] = useState<string>('');
  const [customDesc, setCustomDesc] = useState<string>('');
  const [customDays, setCustomDays] = useState<number>(4);
  const [customGoal, setCustomGoal] = useState<GoalType>('muscle_gain');
  const [customLevel, setCustomLevel] = useState<FitnessLevel>('Intermediate');
  const [selectedExerciseIds, setSelectedExerciseIds] = useState<string[]>([
    'barbell_bench_press', 'barbell_squat', 'pull_ups'
  ]);

  const allPlans = [...PRESET_WORKOUT_PLANS, ...customPlans];

  const filteredPlans = allPlans.filter(plan => {
    if (selectedGoal !== 'all' && plan.goal !== selectedGoal) return false;
    if (selectedLevel !== 'all' && plan.level !== selectedLevel) return false;
    return true;
  });

  const handleCreateCustomPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTitle.trim()) return;

    const newPlan: WorkoutPlan = {
      id: 'custom_' + Date.now(),
      title: customTitle.trim(),
      subtitle: customDesc.trim() || 'Custom user crafted workout routine',
      goal: customGoal,
      level: customLevel,
      durationWeeks: 8,
      daysPerWeek: customDays,
      equipmentRequired: 'Mixed Equipment',
      description: customDesc.trim() || 'Personalized custom workout program',
      badgeColor: 'from-amber-600 to-orange-700',
      tags: ['Custom', `${customDays} Days/Week`],
      isCustom: true,
      routines: [
        {
          id: 'custom_routine_1',
          title: customTitle + ' - Day 1',
          dayName: 'Day 1',
          focus: 'Full Body & Core',
          estimatedMinutes: 45,
          exercises: selectedExerciseIds.map(id => ({
            exerciseId: id,
            targetSets: 3,
            targetReps: '10-12',
            restSeconds: 60
          }))
        }
      ]
    };

    onSaveCustomPlan(newPlan);
    setShowCustomModal(false);
    setCustomTitle('');
    setCustomDesc('');
  };

  const toggleExerciseSelection = (id: string) => {
    if (selectedExerciseIds.includes(id)) {
      if (selectedExerciseIds.length > 1) {
        setSelectedExerciseIds(prev => prev.filter(i => i !== id));
      }
    } else {
      setSelectedExerciseIds(prev => [...prev, id]);
    }
  };

  return (
    <div id="workout-plan-explorer" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header with Title & Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Workout Plans &amp; Splits</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Scientifically programmed bodybuilding, strength, HIIT, and calisthenics routines.
          </p>
        </div>

        <button
          id="btn-open-create-plan"
          onClick={() => setShowCustomModal(true)}
          className="px-4 py-2.5 bg-gradient-to-r from-orange-500/20 to-amber-500/20 hover:from-orange-500/30 hover:to-amber-500/30 border border-orange-500/40 text-orange-400 font-black rounded-2xl text-xs flex items-center space-x-2 transition-all shadow-md active:scale-95"
        >
          <Plus className="w-4 h-4" />
          <span>Create Custom Plan</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-2.5 rounded-3xl border border-slate-800 shadow-md">
        <div className="flex items-center space-x-1.5 px-2 text-xs font-bold text-slate-400">
          <Filter className="w-3.5 h-3.5 text-orange-400" />
          <span>Goal:</span>
        </div>

        {[
          { id: 'all', label: 'All Goals' },
          { id: 'muscle_gain', label: 'Muscle Gain' },
          { id: 'fat_loss', label: 'Fat Loss & HIIT' },
          { id: 'strength', label: 'Strength' },
          { id: 'calisthenics', label: 'Calisthenics' },
          { id: 'general_fitness', label: 'General Fitness' }
        ].map(g => (
          <button
            key={g.id}
            onClick={() => setSelectedGoal(g.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedGoal === g.id
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 font-black shadow-md shadow-orange-500/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            {g.label}
          </button>
        ))}

        <div className="h-4 w-px bg-slate-700/80 mx-1 hidden sm:block"></div>

        <div className="flex items-center space-x-1.5 px-2 text-xs font-bold text-slate-400">
          <span>Level:</span>
        </div>

        {[
          { id: 'all', label: 'All Levels' },
          { id: 'Beginner', label: 'Beginner' },
          { id: 'Intermediate', label: 'Intermediate' },
          { id: 'Advanced', label: 'Advanced' }
        ].map(l => (
          <button
            key={l.id}
            onClick={() => setSelectedLevel(l.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedLevel === l.id
                ? 'bg-slate-800 text-white font-extrabold border border-slate-700'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredPlans.map(plan => {
          const isActive = plan.id === activePlanId;
          return (
            <div
              key={plan.id}
              id={`plan-card-${plan.id}`}
              className={`rounded-3xl border transition-all p-5 sm:p-6 flex flex-col justify-between space-y-4 relative overflow-hidden ${
                isActive
                  ? 'bg-gradient-to-b from-slate-900 to-slate-900/95 border-2 border-orange-500 shadow-2xl shadow-orange-500/15'
                  : 'bg-slate-900/80 border-slate-800/90 hover:border-slate-700 shadow-md'
              }`}
            >
              {/* Header tags */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-orange-500/15 text-orange-400 border border-orange-500/30">
                      {plan.level}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">
                      {plan.daysPerWeek} Days / Week
                    </span>
                  </div>

                  {isActive && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center shadow-sm shadow-emerald-500/20">
                      <Check className="w-3 h-3 mr-1" />
                      ACTIVE PROGRAM
                    </span>
                  )}
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">{plan.title}</h3>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{plan.subtitle}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {plan.tags.map(t => (
                    <span key={t} className="px-2.5 py-0.5 rounded-lg text-[10px] font-semibold bg-slate-950 text-slate-300 border border-slate-800">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Routines Summary */}
              <div className="bg-slate-950/80 rounded-2xl p-3.5 border border-slate-800/90 space-y-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                  Routines Schedule ({plan.routines.length} Splits):
                </span>
                <div className="space-y-1.5">
                  {plan.routines.slice(0, 3).map((r) => (
                    <div key={r.id} className="flex items-center justify-between text-xs text-slate-300">
                      <span className="font-bold">{r.dayName}</span>
                      <span className="text-[11px] text-slate-400 font-medium">{r.exercises.length} exercises</span>
                    </div>
                  ))}
                  {plan.routines.length > 3 && (
                    <span className="text-[10px] text-orange-400 font-bold block pt-0.5">
                      + {plan.routines.length - 3} more routines
                    </span>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-2 pt-2">
                <button
                  onClick={() => setInspectingPlan(plan)}
                  className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs font-bold transition-colors border border-slate-700/80"
                >
                  View Details &amp; Schedule
                </button>

                {isActive ? (
                  <button
                    onClick={() => onStartRoutine(plan, 0)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 text-xs font-black flex items-center space-x-1.5 shadow-md shadow-emerald-500/25"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Start Day 1</span>
                  </button>
                ) : (
                  <button
                    onClick={() => onSelectActivePlan(plan.id)}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 text-xs font-black transition-all shadow-md shadow-orange-500/20 active:scale-95"
                  >
                    Set as Active
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* PLAN DETAILS MODAL */}
      {inspectingPlan && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                  {inspectingPlan.level} &bull; {inspectingPlan.daysPerWeek} Days/Week
                </span>
                <h2 className="text-xl font-black text-white mt-1">{inspectingPlan.title}</h2>
                <p className="text-xs text-slate-400">{inspectingPlan.subtitle}</p>
              </div>
              <button
                onClick={() => setInspectingPlan(null)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-slate-800">
              {inspectingPlan.description}
            </p>

            {/* Routines breakdown */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Daily Workout Schedule:</h3>
              <div className="space-y-3">
                {inspectingPlan.routines.map((routine, rIdx) => (
                  <div key={routine.id} className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">{routine.title}</h4>
                        <span className="text-xs text-slate-400">{routine.focus} &bull; ~{routine.estimatedMinutes} min</span>
                      </div>
                      <button
                        onClick={() => {
                          setInspectingPlan(null);
                          onStartRoutine(inspectingPlan, rIdx);
                        }}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-xl flex items-center space-x-1"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Start</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {routine.exercises.map((re, eIdx) => {
                        const ex = EXERCISES_DATABASE.find(e => e.id === re.exerciseId);
                        return (
                          <div key={eIdx} className="p-2 rounded-xl bg-slate-900 border border-slate-800/80 text-xs">
                            <span className="font-bold text-slate-200 block truncate">
                              {ex ? ex.name : (re.customName || 'Exercise')}
                            </span>
                            <span className="text-[10px] text-slate-400">
                              {re.targetSets} sets &times; {re.targetReps} reps ({re.restSeconds}s rest)
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setInspectingPlan(null)}
                className="px-4 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl text-xs"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onSelectActivePlan(inspectingPlan.id);
                  setInspectingPlan(null);
                }}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs"
              >
                Set as Active Program
              </button>
            </div>
          </div>
        </div>
      )}

      {/* CREATE CUSTOM PLAN MODAL */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-black text-white">Create Custom Workout Plan</h2>
                <p className="text-xs text-slate-400">Build your own custom split and pick exercises.</p>
              </div>
              <button
                onClick={() => setShowCustomModal(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateCustomPlan} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Plan Title</label>
                <input
                  type="text"
                  required
                  value={customTitle}
                  onChange={e => setCustomTitle(e.target.value)}
                  placeholder="e.g., My 4-Day Hypertrophy Routine"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-300">Description / Focus</label>
                <input
                  type="text"
                  value={customDesc}
                  onChange={e => setCustomDesc(e.target.value)}
                  placeholder="e.g., Heavy compound movements focusing on chest and legs"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-amber-400"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Goal</label>
                  <select
                    value={customGoal}
                    onChange={e => setCustomGoal(e.target.value as GoalType)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white"
                  >
                    <option value="muscle_gain">Muscle Gain</option>
                    <option value="fat_loss">Fat Loss</option>
                    <option value="strength">Strength</option>
                    <option value="calisthenics">Calisthenics</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Level</label>
                  <select
                    value={customLevel}
                    onChange={e => setCustomLevel(e.target.value as FitnessLevel)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Days / Week</label>
                  <select
                    value={customDays}
                    onChange={e => setCustomDays(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-white"
                  >
                    {[2, 3, 4, 5, 6].map(d => (
                      <option key={d} value={d}>{d} Days</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Exercise Selector */}
              <div className="space-y-2">
                <label className="font-bold text-slate-300 flex items-center justify-between">
                  <span>Select Exercises ({selectedExerciseIds.length} chosen):</span>
                </label>

                <div className="max-h-48 overflow-y-auto space-y-1.5 bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  {EXERCISES_DATABASE.map(ex => {
                    const isSelected = selectedExerciseIds.includes(ex.id);
                    return (
                      <div
                        key={ex.id}
                        onClick={() => toggleExerciseSelection(ex.id)}
                        className={`p-2 rounded-lg cursor-pointer flex items-center justify-between transition-all ${
                          isSelected
                            ? 'bg-amber-500/20 border border-amber-500/40 text-white'
                            : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        <div>
                          <span className="font-bold block">{ex.name}</span>
                          <span className="text-[10px] text-slate-400">{ex.muscleGroup} &bull; {ex.equipment}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setShowCustomModal(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs shadow-md"
                >
                  Save &amp; Create Plan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
