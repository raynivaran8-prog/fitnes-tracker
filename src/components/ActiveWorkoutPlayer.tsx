import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, Pause, SkipForward, CheckCircle2, RotateCcw, Volume2, VolumeX, 
  Plus, Trash2, ArrowLeft, Flame, Award, Clock, Dumbbell, ShieldCheck, 
  HelpCircle, ChevronRight, X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ActiveWorkoutState, Exercise, SetLog, WorkoutLogItem, PersonalRecord } from '../types';
import { EXERCISES_DATABASE } from '../data/exercises';
import { ExerciseVisualizer } from './ExerciseVisualizer';
import { soundManager } from '../utils/audio';

interface ActiveWorkoutPlayerProps {
  session: ActiveWorkoutState;
  onUpdateSession: (updated: ActiveWorkoutState) => void;
  onFinishWorkout: (log: WorkoutLogItem) => void;
  onCancelWorkout: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  personalRecords: PersonalRecord[];
}

export const ActiveWorkoutPlayer: React.FC<ActiveWorkoutPlayerProps> = ({
  session,
  onUpdateSession,
  onFinishWorkout,
  onCancelWorkout,
  soundEnabled,
  onToggleSound,
  personalRecords
}) => {
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [showSummaryModal, setShowSummaryModal] = useState<boolean>(false);
  const [showExerciseInfoModal, setShowExerciseInfoModal] = useState<boolean>(false);
  const [sessionNotes, setSessionNotes] = useState<string>('');
  const [feeling, setFeeling] = useState<'awesome' | 'good' | 'tired' | 'tough'>('awesome');

  // Find active exercise
  const currentRoutineExercise = session.exerciseList[session.activeExerciseIndex];
  const currentExercise = EXERCISES_DATABASE.find(e => e.id === currentRoutineExercise?.exerciseId) || {
    id: currentRoutineExercise?.exerciseId || 'custom',
    name: currentRoutineExercise?.customName || 'Custom Exercise',
    muscleGroup: 'Full Body',
    secondaryMuscles: [],
    equipment: 'Barbell',
    difficulty: 'Intermediate',
    instructions: ['Perform repetitions with strict form and controlled cadence.'],
    formCues: ['Keep core braced and engage target muscles.'],
    commonMistakes: ['Rushing the negative eccentric portion.'],
    breathingTip: 'Exhale on exertion, inhale on lowering.',
    defaultSets: currentRoutineExercise?.targetSets || 3,
    defaultReps: currentRoutineExercise?.targetReps || '10-12',
    defaultRestSec: currentRoutineExercise?.restSeconds || 60,
    iconType: 'custom'
  } as Exercise;

  // Active exercise sets
  const currentExerciseId = currentExercise.id;
  const currentSets: SetLog[] = session.completedExercises[currentExerciseId] || [];

  // If no sets initialized yet, initialize them
  useEffect(() => {
    if (!session.completedExercises[currentExerciseId] || session.completedExercises[currentExerciseId].length === 0) {
      const initialSets: SetLog[] = [];
      const numSets = currentRoutineExercise?.targetSets || currentExercise.defaultSets || 3;
      
      // Default weight from previous PR or target
      const pr = personalRecords.find(p => p.exerciseId === currentExerciseId);
      const defaultWeight = currentRoutineExercise?.targetWeightKg || (pr ? Math.round(pr.maxWeightKg * 0.75) : 20);
      const targetRepsNum = parseInt(currentRoutineExercise?.targetReps || currentExercise.defaultReps) || 10;

      for (let i = 1; i <= numSets; i++) {
        initialSets.push({
          setNumber: i,
          reps: targetRepsNum,
          weightKg: defaultWeight,
          completed: false,
          isWarmup: i === 1 && numSets >= 4
        });
      }

      onUpdateSession({
        ...session,
        completedExercises: {
          ...session.completedExercises,
          [currentExerciseId]: initialSets
        }
      });
    }
  }, [currentExerciseId]);

  // Overall workout duration timer
  useEffect(() => {
    const timer = setInterval(() => {
      if (!session.isPaused) {
        setElapsedSec(prev => prev + 1);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [session.isPaused]);

  // Rest countdown timer
  useEffect(() => {
    let restTimer: NodeJS.Timeout;
    if (session.isResting && !session.isPaused && session.restSecondsRemaining > 0) {
      restTimer = setInterval(() => {
        const nextRest = session.restSecondsRemaining - 1;
        
        // Sound tick cues
        if (soundEnabled) {
          if (nextRest <= 3 && nextRest > 0) {
            soundManager.playTick();
          } else if (nextRest === 0) {
            soundManager.playRestComplete();
          }
        }

        if (nextRest <= 0) {
          onUpdateSession({
            ...session,
            isResting: false,
            restSecondsRemaining: 0
          });
        } else {
          onUpdateSession({
            ...session,
            restSecondsRemaining: nextRest
          });
        }
      }, 1000);
    }
    return () => clearInterval(restTimer);
  }, [session.isResting, session.isPaused, session.restSecondsRemaining, soundEnabled]);

  // Format MM:SS
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Toggle Set Complete
  const handleToggleSetComplete = (setIndex: number) => {
    const updatedSets = [...currentSets];
    const isNowComplete = !updatedSets[setIndex].completed;
    updatedSets[setIndex] = {
      ...updatedSets[setIndex],
      completed: isNowComplete
    };

    const nextExerciseState = {
      ...session.completedExercises,
      [currentExerciseId]: updatedSets
    };

    // If set is completed, automatically trigger Rest Timer and play sound
    if (isNowComplete) {
      if (soundEnabled) {
        soundManager.playSetSuccess();
      }
      const restDuration = currentRoutineExercise?.restSeconds || currentExercise.defaultRestSec || 60;
      onUpdateSession({
        ...session,
        completedExercises: nextExerciseState,
        isResting: true,
        restSecondsTotal: restDuration,
        restSecondsRemaining: restDuration,
        currentSetIndex: setIndex + 1 < updatedSets.length ? setIndex + 1 : setIndex
      });
    } else {
      onUpdateSession({
        ...session,
        completedExercises: nextExerciseState,
        isResting: false
      });
    }
  };

  // Update Weight or Reps
  const handleUpdateSet = (setIndex: number, field: 'reps' | 'weightKg', val: number) => {
    const updatedSets = [...currentSets];
    updatedSets[setIndex] = {
      ...updatedSets[setIndex],
      [field]: Math.max(0, val)
    };
    onUpdateSession({
      ...session,
      completedExercises: {
        ...session.completedExercises,
        [currentExerciseId]: updatedSets
      }
    });
  };

  // Add Set
  const handleAddSet = () => {
    const lastSet = currentSets[currentSets.length - 1];
    const newSet: SetLog = {
      setNumber: currentSets.length + 1,
      reps: lastSet ? lastSet.reps : 10,
      weightKg: lastSet ? lastSet.weightKg : 20,
      completed: false
    };
    onUpdateSession({
      ...session,
      completedExercises: {
        ...session.completedExercises,
        [currentExerciseId]: [...currentSets, newSet]
      }
    });
  };

  // Remove Set
  const handleRemoveSet = (idx: number) => {
    if (currentSets.length <= 1) return;
    const filtered = currentSets.filter((_, i) => i !== idx).map((s, i) => ({ ...s, setNumber: i + 1 }));
    onUpdateSession({
      ...session,
      completedExercises: {
        ...session.completedExercises,
        [currentExerciseId]: filtered
      }
    });
  };

  // Next Exercise
  const handleNextExercise = () => {
    if (session.activeExerciseIndex < session.exerciseList.length - 1) {
      onUpdateSession({
        ...session,
        activeExerciseIndex: session.activeExerciseIndex + 1,
        currentSetIndex: 0,
        isResting: false,
        restSecondsRemaining: 0
      });
    } else {
      // Last exercise -> Open finish summary
      handleOpenFinishSummary();
    }
  };

  // Prev Exercise
  const handlePrevExercise = () => {
    if (session.activeExerciseIndex > 0) {
      onUpdateSession({
        ...session,
        activeExerciseIndex: session.activeExerciseIndex - 1,
        currentSetIndex: 0,
        isResting: false,
        restSecondsRemaining: 0
      });
    }
  };

  // Rest Timer Adjustments
  const handleAddRest = (seconds: number) => {
    const newRem = Math.max(0, session.restSecondsRemaining + seconds);
    onUpdateSession({
      ...session,
      restSecondsRemaining: newRem,
      restSecondsTotal: Math.max(session.restSecondsTotal, newRem)
    });
  };

  const handleSkipRest = () => {
    if (soundEnabled) soundManager.playGo();
    onUpdateSession({
      ...session,
      isResting: false,
      restSecondsRemaining: 0
    });
  };

  // Open Finish Summary & trigger Confetti
  const handleOpenFinishSummary = () => {
    if (soundEnabled) {
      soundManager.playWorkoutComplete();
    }
    try {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }
    setShowSummaryModal(true);
  };

  // Calculate totals
  let totalWorkoutVolumeKg = 0;
  let totalCompletedSets = 0;
  Object.keys(session.completedExercises).forEach(exId => {
    const sets = session.completedExercises[exId];
    sets.forEach(s => {
      if (s.completed) {
        totalCompletedSets++;
        totalWorkoutVolumeKg += s.weightKg * s.reps;
      }
    });
  });

  const estimatedCaloriesBurned = Math.round((elapsedSec / 60) * 8.5);

  // Submit Final Workout
  const handleConfirmFinish = () => {
    const exercisesLogged = session.exerciseList.map(re => {
      const ex = EXERCISES_DATABASE.find(e => e.id === re.exerciseId);
      const sets = session.completedExercises[re.exerciseId] || [];
      return {
        exerciseId: re.exerciseId,
        name: ex ? ex.name : (re.customName || 'Custom Exercise'),
        muscleGroup: ex ? ex.muscleGroup : 'Full Body',
        sets: sets.filter(s => s.completed)
      };
    }).filter(e => e.sets.length > 0);

    const logItem: WorkoutLogItem = {
      id: 'log_' + Date.now(),
      date: new Date().toISOString(),
      title: session.routineTitle,
      durationSeconds: elapsedSec,
      totalVolumeKg: totalWorkoutVolumeKg,
      totalSets: totalCompletedSets,
      exercises: exercisesLogged,
      feeling,
      notes: sessionNotes.trim() || undefined
    };

    onFinishWorkout(logItem);
  };

  // Rest Timer progress circle percent
  const restPercent = session.restSecondsTotal > 0 
    ? ((session.restSecondsTotal - session.restSecondsRemaining) / session.restSecondsTotal) * 100 
    : 100;

  return (
    <div id="active-workout-player" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col pb-16">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-30 bg-slate-900/90 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between shadow-lg">
        <div className="flex items-center space-x-3">
          <button
            id="btn-workout-back"
            onClick={onCancelWorkout}
            className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Exit Workout"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-sm md:text-base font-bold text-white leading-tight truncate max-w-[200px] md:max-w-xs">
              {session.routineTitle}
            </h1>
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <span className="flex items-center text-amber-400 font-medium">
                <Clock className="w-3.5 h-3.5 mr-1" />
                {formatTime(elapsedSec)}
              </span>
              <span>&bull;</span>
              <span>Ex {session.activeExerciseIndex + 1} of {session.exerciseList.length}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            id="btn-toggle-sound"
            onClick={onToggleSound}
            className={`p-2.5 rounded-2xl transition-all border ${soundEnabled ? 'bg-slate-900 border-orange-500/40 text-orange-400' : 'bg-slate-900 border-slate-800 text-slate-400'}`}
            title={soundEnabled ? 'Mute audio cues' : 'Enable audio cues'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
          
          <button
            id="btn-finish-workout-top"
            onClick={handleOpenFinishSummary}
            className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 text-xs md:text-sm font-black shadow-md shadow-emerald-500/25 transition-all flex items-center space-x-1.5 active:scale-95"
          >
            <CheckCircle2 className="w-4 h-4 mr-0.5 fill-current" />
            <span>Finish</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-3xl w-full mx-auto p-4 space-y-4">
        {/* Exercise Switcher Bar */}
        <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 rounded-3xl p-3.5 shadow-md">
          <button
            id="btn-prev-exercise"
            onClick={handlePrevExercise}
            disabled={session.activeExerciseIndex === 0}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 disabled:opacity-30 disabled:hover:bg-slate-800 text-slate-300 text-xs font-bold transition-colors border border-slate-700/60"
          >
            &larr; Prev
          </button>

          <div className="text-center">
            <h2 className="text-base md:text-lg font-black text-white flex items-center justify-center tracking-tight">
              {currentExercise.name}
              <button 
                onClick={() => setShowExerciseInfoModal(true)}
                className="ml-2 text-slate-400 hover:text-orange-400 transition-colors"
                title="Exercise Form & Instructions"
              >
                <HelpCircle className="w-4 h-4" />
              </button>
            </h2>
            <p className="text-xs text-slate-300 font-medium">
              Target: <span className="text-orange-400 font-bold">{currentRoutineExercise?.targetSets || 3} sets</span> &times; <span className="text-orange-400 font-bold">{currentRoutineExercise?.targetReps || '10-12'} reps</span>
            </p>
          </div>

          <button
            id="btn-next-exercise"
            onClick={handleNextExercise}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 text-xs font-black flex items-center space-x-1 shadow-md shadow-orange-500/20 active:scale-95 transition-all"
          >
            <span>{session.activeExerciseIndex === session.exerciseList.length - 1 ? 'Done' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Animated Exercise Visualizer */}
        <ExerciseVisualizer exercise={currentExercise} size="md" />

        {/* REST TIMER OVERLAY / POPUP WHEN ACTIVE */}
        {session.isResting && (
          <div id="rest-timer-banner" className="bg-gradient-to-r from-orange-950/80 via-slate-900 to-amber-950/80 border-2 border-orange-500/70 rounded-3xl p-5 shadow-2xl shadow-orange-500/20 animate-pulse-slow">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                {/* Circular Progress Ring */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-16 h-16 transform -rotate-90">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="5"
                      className="text-slate-800"
                      fill="transparent"
                    />
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="5"
                      className="text-orange-400 transition-all duration-1000 ease-linear"
                      fill="transparent"
                      strokeDasharray={175.9}
                      strokeDashoffset={175.9 - (175.9 * restPercent) / 100}
                    />
                  </svg>
                  <span className="absolute font-mono font-black text-xl text-orange-400">
                    {session.restSecondsRemaining}s
                  </span>
                </div>

                <div>
                  <h3 className="text-sm font-black text-orange-400 uppercase tracking-wider">
                    Rest Interval Active
                  </h3>
                  <p className="text-xs text-slate-200">
                    Breathe deep, hydrate &amp; prepare for Set {session.currentSetIndex + 1}
                  </p>
                </div>
              </div>

              {/* Quick Rest Adjusters */}
              <div className="flex items-center space-x-2">
                <button
                  id="btn-rest-plus-15"
                  onClick={() => handleAddRest(15)}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold text-slate-200"
                >
                  +15s
                </button>
                <button
                  id="btn-rest-plus-30"
                  onClick={() => handleAddRest(30)}
                  className="px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl text-xs font-bold text-slate-200"
                >
                  +30s
                </button>
                <button
                  id="btn-skip-rest"
                  onClick={handleSkipRest}
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 font-black text-xs rounded-xl shadow-md shadow-orange-500/25 active:scale-95"
                >
                  Skip &rarr;
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SETS & REPS LOGGING TABLE */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
          <div className="bg-slate-850 px-4 py-3 flex items-center justify-between border-b border-slate-800">
            <h3 className="text-sm font-extrabold text-white flex items-center">
              <Dumbbell className="w-4 h-4 mr-2 text-orange-400" />
              Logged Sets
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              Auto-calculates volume (kg)
            </span>
          </div>

          <div className="p-4 space-y-2.5">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 text-xs font-bold text-slate-400 px-2">
              <span className="col-span-2 text-center">SET</span>
              <span className="col-span-4 text-center">WEIGHT (KG)</span>
              <span className="col-span-4 text-center">REPS</span>
              <span className="col-span-2 text-center">DONE</span>
            </div>

            {/* Set Rows */}
            {currentSets.map((set, idx) => (
              <div
                key={idx}
                id={`set-row-${idx}`}
                className={`grid grid-cols-12 gap-2 items-center p-2 rounded-2xl border transition-all ${
                  set.completed
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-100 shadow-sm shadow-emerald-500/10'
                    : 'bg-slate-800/70 border-slate-700/70 text-slate-200'
                }`}
              >
                {/* Set Number */}
                <div className="col-span-2 flex items-center justify-center space-x-1">
                  <span className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-black ${
                    set.completed ? 'bg-emerald-500 text-gray-950' : 'bg-slate-700 text-slate-300'
                  }`}>
                    {set.setNumber}
                  </span>
                </div>

                {/* Weight Input */}
                <div className="col-span-4 flex items-center justify-center space-x-1">
                  <button
                    onClick={() => handleUpdateSet(idx, 'weightKg', set.weightKg - 2.5)}
                    className="w-7 h-7 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center font-bold text-xs"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    step="0.5"
                    value={set.weightKg}
                    onChange={(e) => handleUpdateSet(idx, 'weightKg', parseFloat(e.target.value) || 0)}
                    className="w-16 bg-slate-950 border border-slate-700 rounded-xl py-1 text-center font-mono font-bold text-sm text-white focus:outline-none focus:border-orange-400"
                  />
                  <button
                    onClick={() => handleUpdateSet(idx, 'weightKg', set.weightKg + 2.5)}
                    className="w-7 h-7 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center font-bold text-xs"
                  >
                    +
                  </button>
                </div>

                {/* Reps Input */}
                <div className="col-span-4 flex items-center justify-center space-x-1">
                  <button
                    onClick={() => handleUpdateSet(idx, 'reps', set.reps - 1)}
                    className="w-7 h-7 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center font-bold text-xs"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={set.reps}
                    onChange={(e) => handleUpdateSet(idx, 'reps', parseInt(e.target.value) || 0)}
                    className="w-14 bg-slate-950 border border-slate-700 rounded-xl py-1 text-center font-mono font-bold text-sm text-white focus:outline-none focus:border-orange-400"
                  />
                  <button
                    onClick={() => handleUpdateSet(idx, 'reps', set.reps + 1)}
                    className="w-7 h-7 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 flex items-center justify-center font-bold text-xs"
                  >
                    +
                  </button>
                </div>

                {/* Complete Checkbox */}
                <div className="col-span-2 flex items-center justify-center">
                  <button
                    id={`btn-complete-set-${idx}`}
                    onClick={() => handleToggleSetComplete(idx)}
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center transition-all ${
                      set.completed
                        ? 'bg-gradient-to-tr from-emerald-500 to-teal-400 text-gray-950 shadow-md shadow-emerald-500/30'
                        : 'bg-slate-700 hover:bg-slate-600 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}

            {/* Set Management Actions */}
            <div className="flex items-center justify-between pt-2">
              <button
                id="btn-add-set"
                onClick={handleAddSet}
                className="px-3.5 py-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl text-xs font-bold text-orange-400 flex items-center space-x-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Set</span>
              </button>

              {currentSets.length > 1 && (
                <button
                  id="btn-remove-set"
                  onClick={() => handleRemoveSet(currentSets.length - 1)}
                  className="px-3.5 py-2 bg-slate-800 hover:bg-rose-950/40 border border-slate-700 text-rose-400 hover:text-rose-300 rounded-xl text-xs font-bold flex items-center space-x-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Remove Last Set</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Form Cues & Breathing Quick Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-1.5 shadow-md">
          <h4 className="text-xs font-bold text-orange-400 flex items-center">
            <ShieldCheck className="w-4 h-4 mr-1.5 text-orange-400" />
            Key Form Cue
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed font-medium">
            {currentExercise.formCues[0] || 'Keep core tight and maintain strict control throughout the full range of motion.'}
          </p>
          <p className="text-[11px] text-slate-400">
            🫁 <span className="font-bold text-slate-300">Breathing:</span> {currentExercise.breathingTip}
          </p>
        </div>
      </main>

      {/* EXERCISE FORM INSTRUCTIONS MODAL */}
      {showExerciseInfoModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full max-h-[85vh] overflow-y-auto p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-base font-bold text-white">{currentExercise.name}</h3>
                <span className="text-xs text-amber-400">{currentExercise.muscleGroup} &bull; {currentExercise.equipment}</span>
              </div>
              <button
                onClick={() => setShowExerciseInfoModal(false)}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <h4 className="font-bold text-slate-200 mb-1.5">Step-by-Step Instructions:</h4>
                <ol className="list-decimal list-inside space-y-1 text-slate-300">
                  {currentExercise.instructions.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <div>
                <h4 className="font-bold text-emerald-400 mb-1">Form Cues &amp; Biomechanics:</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {currentExercise.formCues.map((cue, idx) => (
                    <li key={idx}>{cue}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-rose-400 mb-1">Common Mistakes to Avoid:</h4>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {currentExercise.commonMistakes.map((mistake, idx) => (
                    <li key={idx}>{mistake}</li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => setShowExerciseInfoModal(false)}
              className="w-full py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 font-black rounded-xl text-xs shadow-md shadow-orange-500/25"
            >
              Back to Workout
            </button>
          </div>
        </div>
      )}

      {/* FINISH WORKOUT SUMMARY MODAL */}
      {showSummaryModal && (
        <div className="fixed inset-0 z-50 bg-gray-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 sm:p-7 space-y-5 shadow-2xl text-center">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 text-gray-950 mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/30">
              <Award className="w-9 h-9 stroke-[2.5]" />
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">Workout Crushed! 🔥</h2>
              <p className="text-xs text-slate-300 mt-1">
                Outstanding effort! You just leveled up your fitness streak.
              </p>
            </div>

            {/* Metrics Bento */}
            <div className="grid grid-cols-3 gap-2 bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/90 shadow-inner">
              <div className="p-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Time</span>
                <span className="text-base font-black text-orange-400">{formatTime(elapsedSec)}</span>
              </div>
              <div className="p-2 border-x border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Volume</span>
                <span className="text-base font-black text-emerald-400">{totalWorkoutVolumeKg.toLocaleString()} kg</span>
              </div>
              <div className="p-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Sets</span>
                <span className="text-base font-black text-sky-400">{totalCompletedSets}</span>
              </div>
            </div>

            {/* How was the workout? */}
            <div className="text-left space-y-2">
              <label className="text-xs font-bold text-slate-300 block">
                How did this workout feel?
              </label>
              <div className="grid grid-cols-4 gap-1.5">
                {(['awesome', 'good', 'tired', 'tough'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFeeling(f)}
                    className={`py-2 rounded-xl text-xs font-bold capitalize border transition-all ${
                      feeling === f
                        ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 border-orange-400 shadow-md shadow-orange-500/20'
                        : 'bg-slate-800 text-slate-300 border-slate-700'
                    }`}
                  >
                    {f === 'awesome' ? '⚡ Awesome' : f === 'good' ? '👍 Good' : f === 'tired' ? '🥱 Tired' : '🔥 Tough'}
                  </button>
                ))}
              </div>
            </div>

            {/* Workout Notes */}
            <div className="text-left space-y-1">
              <label className="text-xs font-bold text-slate-300 block">
                Workout Notes (Optional):
              </label>
              <textarea
                value={sessionNotes}
                onChange={(e) => setSessionNotes(e.target.value)}
                placeholder="e.g., Felt strong on squats, increased bench press weight by 2.5kg..."
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-orange-400"
              />
            </div>

            {/* Save Button */}
            <div className="space-y-2 pt-2">
              <button
                id="btn-confirm-save-workout"
                onClick={handleConfirmFinish}
                className="w-full py-3.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-400 hover:from-emerald-400 hover:to-teal-300 text-gray-950 font-black rounded-2xl shadow-xl shadow-emerald-500/30 transition-transform active:scale-95 text-sm"
              >
                Save Workout &amp; View Progress
              </button>
              <button
                onClick={() => setShowSummaryModal(false)}
                className="text-xs text-slate-400 hover:text-slate-200 font-bold block mx-auto pt-1"
              >
                Resume Workout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
