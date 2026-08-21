import React, { useState } from 'react';
import { 
  Search, Filter, Dumbbell, ShieldCheck, AlertCircle, 
  Wind, Layers, BookOpen, X, Play, ChevronRight 
} from 'lucide-react';
import { Exercise, MuscleGroup, EquipmentType } from '../types';
import { EXERCISES_DATABASE, MUSCLE_GROUPS_LIST } from '../data/exercises';
import { ExerciseVisualizer } from './ExerciseVisualizer';

interface ExerciseLibraryProps {
  onStartSingleExerciseWorkout?: (exercise: Exercise) => void;
}

export const ExerciseLibrary: React.FC<ExerciseLibraryProps> = ({
  onStartSingleExerciseWorkout
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedMuscle, setSelectedMuscle] = useState<string>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('All');
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const filteredExercises = EXERCISES_DATABASE.filter(ex => {
    // Search query match
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = ex.name.toLowerCase().includes(q);
      const matchMuscle = ex.muscleGroup.toLowerCase().includes(q);
      const matchEquip = ex.equipment.toLowerCase().includes(q);
      const matchHindi = ex.hindiName ? ex.hindiName.toLowerCase().includes(q) : false;
      if (!matchName && !matchMuscle && !matchEquip && !matchHindi) return false;
    }

    // Muscle filter
    if (selectedMuscle !== 'All' && ex.muscleGroup !== selectedMuscle && !ex.secondaryMuscles.includes(selectedMuscle as MuscleGroup)) {
      return false;
    }

    // Equipment filter
    if (selectedEquipment !== 'All' && ex.equipment !== selectedEquipment) {
      return false;
    }

    return true;
  });

  return (
    <div id="exercise-library" className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Exercise Directory &amp; Demonstrations</h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Biomechanical instructions, muscle targeting, proper form cues, and common mistakes.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 sm:p-6 space-y-4 shadow-xl">
        {/* Search Input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            id="input-search-exercise"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exercises by name, equipment (e.g., 'Bench Press', 'Dumbbell', 'Squat')..."
            className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-12 pr-10 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-400/50 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3.5 text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Muscle Anatomy Selector Chips */}
        <div className="space-y-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Target Muscle Group:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {['All', ...MUSCLE_GROUPS_LIST].map(muscle => (
              <button
                key={muscle}
                onClick={() => setSelectedMuscle(muscle)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedMuscle === muscle
                    ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/25'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-750 hover:text-white'
                }`}
              >
                {muscle}
              </button>
            ))}
          </div>
        </div>

        {/* Equipment Selector Chips */}
        <div className="space-y-1.5 pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Equipment:
          </span>
          {['All', 'Barbell', 'Dumbbell', 'Machine / Cable', 'Bodyweight'].map(eq => (
            <button
              key={eq}
              onClick={() => setSelectedEquipment(eq)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                selectedEquipment === eq
                  ? 'bg-slate-750 text-white border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {eq}
            </button>
          ))}
        </div>
      </div>

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExercises.map(exercise => (
          <div
            key={exercise.id}
            id={`exercise-card-${exercise.id}`}
            onClick={() => setSelectedExercise(exercise)}
            className="bg-slate-900 border border-slate-800 hover:border-orange-500/50 rounded-3xl p-5 flex flex-col justify-between space-y-3 cursor-pointer transition-all hover:shadow-xl group"
          >
            {/* Visualizer Header */}
            <div className="rounded-2xl overflow-hidden pointer-events-none">
              <ExerciseVisualizer exercise={exercise} size="sm" />
            </div>

            <div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-400 border border-orange-500/30">
                  {exercise.difficulty}
                </span>
                <span className="text-[11px] font-mono text-slate-400">{exercise.tempo || '2-0-1-0'} Tempo</span>
              </div>

              <h3 className="text-sm sm:text-base font-extrabold text-white mt-1.5 group-hover:text-orange-400 transition-colors">
                {exercise.name}
              </h3>
              {exercise.hindiName && (
                <span className="text-[11px] text-slate-400 font-medium">{exercise.hindiName}</span>
              )}
            </div>

            <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-medium">
              {exercise.instructions[0]}
            </p>

            <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">
                {exercise.defaultSets} sets &times; {exercise.defaultReps}
              </span>
              <span className="text-orange-400 font-bold group-hover:translate-x-1 transition-transform flex items-center">
                Learn Form &rarr;
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredExercises.length === 0 && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-10 text-center space-y-2">
          <Dumbbell className="w-8 h-8 text-slate-500 mx-auto" />
          <h3 className="text-sm font-bold text-slate-300">No exercises found</h3>
          <p className="text-xs text-slate-500">Try adjusting your search query or filter tags.</p>
        </div>
      )}

      {/* EXERCISE DETAIL & FORM GUIDE MODAL */}
      {selectedExercise && (
        <div className="fixed inset-0 z-50 bg-gray-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-orange-500/20 text-orange-400 border border-orange-500/30">
                    {selectedExercise.muscleGroup}
                  </span>
                  <span className="text-xs text-slate-300 font-semibold">{selectedExercise.equipment}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-black text-white mt-1.5 tracking-tight">{selectedExercise.name}</h2>
                {selectedExercise.hindiName && (
                  <span className="text-xs text-slate-400 font-medium">{selectedExercise.hindiName}</span>
                )}
              </div>
              <button
                onClick={() => setSelectedExercise(null)}
                className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Visualizer */}
            <ExerciseVisualizer exercise={selectedExercise} size="md" />

            {/* Biomechanics & Instructions */}
            <div className="space-y-4 text-xs">
              <div className="space-y-1.5">
                <h4 className="font-bold text-white flex items-center">
                  <BookOpen className="w-4 h-4 mr-1.5 text-orange-400" />
                  Execution Steps:
                </h4>
                <ol className="list-decimal list-inside space-y-1.5 text-slate-300 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                  {selectedExercise.instructions.map((step, idx) => (
                    <li key={idx} className="leading-relaxed">{step}</li>
                  ))}
                </ol>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-emerald-400 flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-400" />
                  Key Form Cues &amp; Biomechanics:
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-300 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                  {selectedExercise.formCues.map((cue, idx) => (
                    <li key={idx} className="leading-relaxed">{cue}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5">
                <h4 className="font-bold text-rose-400 flex items-center">
                  <AlertCircle className="w-4 h-4 mr-1.5 text-rose-400" />
                  Common Mistakes to Avoid:
                </h4>
                <ul className="list-disc list-inside space-y-1 text-slate-300 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                  {selectedExercise.commonMistakes.map((mistake, idx) => (
                    <li key={idx} className="leading-relaxed">{mistake}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 bg-sky-950/40 border border-sky-500/30 rounded-2xl space-y-1">
                <h4 className="font-bold text-sky-400 flex items-center">
                  <Wind className="w-4 h-4 mr-1.5 text-sky-400" />
                  Breathing Cadence:
                </h4>
                <p className="text-slate-300 font-medium">{selectedExercise.breathingTip}</p>
              </div>
            </div>

            {/* Footer Action */}
            <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-800">
              <button
                onClick={() => setSelectedExercise(null)}
                className="px-4 py-2.5 bg-slate-800 text-slate-300 font-bold rounded-xl text-xs hover:bg-slate-750"
              >
                Close
              </button>
              {onStartSingleExerciseWorkout && (
                <button
                  onClick={() => {
                    const ex = selectedExercise;
                    setSelectedExercise(null);
                    onStartSingleExerciseWorkout(ex);
                  }}
                  className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 font-black rounded-xl text-xs flex items-center space-x-1.5 shadow-md shadow-orange-500/25 active:scale-95"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Start Single Exercise Session</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
