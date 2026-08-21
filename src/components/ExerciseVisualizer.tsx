import React from 'react';
import { Exercise } from '../types';

interface ExerciseVisualizerProps {
  exercise: Exercise;
  size?: 'sm' | 'md' | 'lg';
}

export const ExerciseVisualizer: React.FC<ExerciseVisualizerProps> = ({ exercise, size = 'md' }) => {
  const getMuscleColor = (muscle: string) => {
    switch (muscle) {
      case 'Chest': return 'text-amber-500 fill-amber-500/20 stroke-amber-500';
      case 'Back': return 'text-emerald-500 fill-emerald-500/20 stroke-emerald-500';
      case 'Shoulders': return 'text-sky-500 fill-sky-500/20 stroke-sky-500';
      case 'Quads':
      case 'Hamstrings':
      case 'Glutes':
      case 'Calves': return 'text-rose-500 fill-rose-500/20 stroke-rose-500';
      case 'Biceps':
      case 'Triceps': return 'text-indigo-500 fill-indigo-500/20 stroke-indigo-500';
      case 'Abs & Core': return 'text-purple-500 fill-purple-500/20 stroke-purple-500';
      default: return 'text-cyan-500 fill-cyan-500/20 stroke-cyan-500';
    }
  };

  const getBadgeColor = (muscle: string) => {
    switch (muscle) {
      case 'Chest': return 'bg-amber-500/10 text-amber-600 border-amber-500/30';
      case 'Back': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/30';
      case 'Shoulders': return 'bg-sky-500/10 text-sky-600 border-sky-500/30';
      case 'Quads':
      case 'Hamstrings':
      case 'Glutes':
      case 'Calves': return 'bg-rose-500/10 text-rose-600 border-rose-500/30';
      case 'Biceps':
      case 'Triceps': return 'bg-indigo-500/10 text-indigo-600 border-indigo-500/30';
      case 'Abs & Core': return 'bg-purple-500/10 text-purple-600 border-purple-500/30';
      default: return 'bg-cyan-500/10 text-cyan-600 border-cyan-500/30';
    }
  };

  const heightClass = size === 'sm' ? 'h-32' : size === 'lg' ? 'h-64' : 'h-48';

  return (
    <div id={`visualizer-${exercise.id}`} className={`w-full ${heightClass} bg-slate-900 rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-4 border border-slate-800 shadow-inner`}>
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:16px_16px] opacity-40"></div>

      {/* Muscle target indicator tags */}
      <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getBadgeColor(exercise.muscleGroup)}`}>
          Primary: {exercise.muscleGroup}
        </span>
        {exercise.secondaryMuscles.slice(0, 2).map((m) => (
          <span key={m} className="px-1.5 py-0.5 rounded-full text-[10px] bg-slate-800 text-slate-300 border border-slate-700">
            {m}
          </span>
        ))}
      </div>

      <div className="absolute top-2.5 right-2.5 z-10">
        <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800/90 text-slate-300 border border-slate-700">
          {exercise.equipment}
        </span>
      </div>

      {/* Animated Visual Movement Simulation */}
      <div className="relative z-0 flex items-center justify-center w-full h-full pt-4">
        {exercise.iconType === 'bench_press' && (
          <div className="relative flex flex-col items-center">
            {/* Bench */}
            <div className="w-36 h-3 bg-slate-700 rounded-sm mb-2"></div>
            {/* Lifter Body */}
            <div className="absolute -top-1 w-24 h-5 bg-slate-500/80 rounded-full"></div>
            {/* Barbell moving up and down */}
            <div className="absolute animate-bounce duration-1000 w-32 flex flex-col items-center">
              <div className="w-full h-1.5 bg-amber-400 rounded relative shadow-[0_0_12px_rgba(245,158,11,0.5)]">
                {/* Weight plates */}
                <div className="absolute -left-1 -top-2 w-2 h-5 bg-amber-500 rounded-sm"></div>
                <div className="absolute -right-1 -top-2 w-2 h-5 bg-amber-500 rounded-sm"></div>
              </div>
            </div>
          </div>
        )}

        {exercise.iconType === 'squat' && (
          <div className="relative flex flex-col items-center">
            {/* Floor */}
            <div className="w-40 h-1 bg-slate-700 rounded-full mt-16"></div>
            {/* Squatter figure with barbell */}
            <div className="absolute bottom-1 flex flex-col items-center animate-pulse duration-1000">
              {/* Barbell across shoulders */}
              <div className="w-32 h-1.5 bg-rose-500 rounded relative shadow-[0_0_12px_rgba(244,63,94,0.5)] mb-1">
                <div className="absolute -left-1 -top-2.5 w-2 h-6 bg-rose-600 rounded-sm"></div>
                <div className="absolute -right-1 -top-2.5 w-2 h-6 bg-rose-600 rounded-sm"></div>
              </div>
              <div className="w-4 h-4 bg-slate-300 rounded-full"></div>
              <div className="w-5 h-8 bg-rose-500/60 rounded"></div>
              <div className="flex gap-2">
                <div className="w-2.5 h-7 bg-rose-400 rounded-b"></div>
                <div className="w-2.5 h-7 bg-rose-400 rounded-b"></div>
              </div>
            </div>
          </div>
        )}

        {exercise.iconType === 'deadlift' && (
          <div className="relative flex flex-col items-center">
            <div className="w-44 h-1 bg-slate-700 rounded-full mt-16"></div>
            <div className="absolute bottom-1 flex flex-col items-center">
              <div className="w-4 h-4 bg-slate-300 rounded-full mb-1"></div>
              <div className="w-5 h-7 bg-emerald-500/60 rounded"></div>
              {/* Barbell */}
              <div className="w-36 h-1.5 bg-emerald-400 rounded relative shadow-[0_0_10px_rgba(16,185,129,0.5)] my-1">
                <div className="absolute -left-1 -top-3 w-2.5 h-7 bg-emerald-600 rounded-sm"></div>
                <div className="absolute -right-1 -top-3 w-2.5 h-7 bg-emerald-600 rounded-sm"></div>
              </div>
              <div className="flex gap-2.5">
                <div className="w-2 h-6 bg-emerald-500 rounded-b"></div>
                <div className="w-2 h-6 bg-emerald-500 rounded-b"></div>
              </div>
            </div>
          </div>
        )}

        {exercise.iconType === 'pullup' && (
          <div className="relative flex flex-col items-center">
            {/* Overhead Pull-up Bar */}
            <div className="w-40 h-2 bg-slate-600 rounded-full relative mb-1">
              <div className="absolute -top-4 left-4 w-1.5 h-4 bg-slate-700"></div>
              <div className="absolute -top-4 right-4 w-1.5 h-4 bg-slate-700"></div>
            </div>
            {/* Hanging Athlete */}
            <div className="flex flex-col items-center animate-bounce duration-1000">
              <div className="w-4 h-4 bg-slate-300 rounded-full"></div>
              <div className="w-6 h-8 bg-emerald-500/70 rounded-t-lg shadow-[0_0_10px_rgba(16,185,129,0.4)]"></div>
              <div className="flex gap-1 mt-0.5">
                <div className="w-2 h-7 bg-slate-500 rounded-b"></div>
                <div className="w-2 h-7 bg-slate-500 rounded-b"></div>
              </div>
            </div>
          </div>
        )}

        {exercise.iconType === 'pushup' && (
          <div className="relative flex flex-col items-center">
            <div className="w-40 h-1 bg-slate-700 rounded-full mt-10"></div>
            <div className="absolute bottom-2 flex items-center animate-pulse duration-1000">
              <div className="w-4 h-4 bg-slate-300 rounded-full mr-1"></div>
              <div className="w-20 h-4 bg-amber-500/70 rounded-full transform -rotate-6 shadow-[0_0_10px_rgba(245,158,11,0.4)]"></div>
            </div>
          </div>
        )}

        {exercise.iconType === 'overhead_press' && (
          <div className="relative flex flex-col items-center">
            <div className="w-32 h-1.5 bg-sky-400 rounded relative shadow-[0_0_10px_rgba(56,189,248,0.5)] mb-2 animate-bounce duration-1000">
              <div className="absolute -left-1 -top-2 w-2 h-5 bg-sky-500 rounded-sm"></div>
              <div className="absolute -right-1 -top-2 w-2 h-5 bg-sky-500 rounded-sm"></div>
            </div>
            <div className="w-4 h-4 bg-slate-300 rounded-full"></div>
            <div className="w-5 h-9 bg-sky-500/60 rounded"></div>
            <div className="flex gap-2">
              <div className="w-2 h-8 bg-slate-500 rounded-b"></div>
              <div className="w-2 h-8 bg-slate-500 rounded-b"></div>
            </div>
          </div>
        )}

        {/* Fallback clean icon & wave for other exercises */}
        {!['bench_press', 'squat', 'deadlift', 'pullup', 'pushup', 'overhead_press'].includes(exercise.iconType) && (
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className={`p-3 rounded-full bg-slate-800 border border-slate-700 ${getMuscleColor(exercise.muscleGroup)} animate-pulse`}>
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6.5 6.5h11M6.5 17.5h11M12 2v20M4 10h16M4 14h16" strokeLinecap="round" />
              </svg>
            </div>
            <span className="text-xs text-slate-400 font-medium tracking-wide">
              {exercise.muscleGroup} Focus &bull; {exercise.tempo || '2-0-1-0'} Tempo
            </span>
          </div>
        )}
      </div>

      {/* Bottom breathing / tempo hint */}
      <div className="absolute bottom-2 inset-x-2 text-center">
        <p className="text-[11px] text-slate-400 font-medium truncate px-2">
          💡 <span className="text-slate-300">{exercise.formCues[0] || exercise.breathingTip}</span>
        </p>
      </div>
    </div>
  );
};
