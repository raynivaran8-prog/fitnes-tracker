import React, { useState } from 'react';
import { User, X, Shield, Volume2, Save, RotateCcw, Flame, Dumbbell } from 'lucide-react';
import { UserProfile, GoalType, FitnessLevel } from '../types';

interface UserProfileModalProps {
  userProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => void;
  onClose: () => void;
  onResetData: () => void;
}

export const UserProfileModal: React.FC<UserProfileModalProps> = ({
  userProfile,
  onSaveProfile,
  onClose,
  onResetData
}) => {
  const [name, setName] = useState<string>(userProfile.name);
  const [age, setAge] = useState<number>(userProfile.age);
  const [weightKg, setWeightKg] = useState<number>(userProfile.weightKg);
  const [heightCm, setHeightCm] = useState<number>(userProfile.heightCm);
  const [goal, setGoal] = useState<GoalType>(userProfile.goal);
  const [fitnessLevel, setFitnessLevel] = useState<FitnessLevel>(userProfile.fitnessLevel);
  const [preferredDays, setPreferredDays] = useState<number>(userProfile.preferredDaysPerWeek || 5);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(userProfile.soundEnabled ?? true);
  const [unit, setUnit] = useState<'kg' | 'lbs'>(userProfile.unit || 'kg');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      ...userProfile,
      name: name.trim() || 'Athlete',
      age: Number(age) || 24,
      weightKg: Number(weightKg) || 70,
      heightCm: Number(heightCm) || 175,
      goal,
      fitnessLevel,
      preferredDaysPerWeek: Number(preferredDays) || 5,
      soundEnabled,
      unit
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-7 space-y-5 shadow-2xl shadow-black/60">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-orange-500/20 text-orange-400 flex items-center justify-center border border-orange-500/30 shadow-sm shadow-orange-500/10">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white">Athlete Profile &amp; Settings</h2>
              <p className="text-xs text-slate-400">Configure fitness goals, physical parameters, and preferences.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Athlete Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Age (Years)</label>
              <input
                type="number"
                value={age}
                onChange={e => setAge(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Body Weight (kg)</label>
              <input
                type="number"
                step="0.5"
                value={weightKg}
                onChange={e => setWeightKg(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Height (cm)</label>
              <input
                type="number"
                value={heightCm}
                onChange={e => setHeightCm(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Primary Goal</label>
              <select
                value={goal}
                onChange={e => setGoal(e.target.value as GoalType)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              >
                <option value="muscle_gain">Muscle Gain / Hypertrophy</option>
                <option value="fat_loss">Fat Loss &amp; Conditioning</option>
                <option value="strength">Raw Strength &amp; Power</option>
                <option value="calisthenics">Calisthenics &amp; Bodyweight</option>
                <option value="general_fitness">General Fitness</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Fitness Level</label>
              <select
                value={fitnessLevel}
                onChange={e => setFitnessLevel(e.target.value as FitnessLevel)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              >
                <option value="Beginner">Beginner (&lt; 1 yr)</option>
                <option value="Intermediate">Intermediate (1-3 yrs)</option>
                <option value="Advanced">Advanced (3+ yrs)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-bold text-slate-300">Target Days / Week</label>
              <select
                value={preferredDays}
                onChange={e => setPreferredDays(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              >
                <option value={3}>3 Days (Full Body)</option>
                <option value={4}>4 Days (Upper / Lower)</option>
                <option value={5}>5 Days (Bro Split / PPL+UL)</option>
                <option value={6}>6 Days (PPL x2)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-slate-300">Weight Unit</label>
              <select
                value={unit}
                onChange={e => setUnit(e.target.value as 'kg' | 'lbs')}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
              >
                <option value="kg">Kilograms (kg)</option>
                <option value="lbs">Pounds (lbs)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between p-3.5 bg-slate-950/80 border border-slate-800 rounded-2xl">
            <div className="flex items-center space-x-2.5">
              <Volume2 className="w-4 h-4 text-orange-400" />
              <div>
                <span className="font-bold text-white block">Workout Audio Beeps</span>
                <span className="text-[10px] text-slate-400">Countdown ticks &amp; rest complete chimes</span>
              </div>
            </div>
            <input
              type="checkbox"
              checked={soundEnabled}
              onChange={e => setSoundEnabled(e.target.checked)}
              className="w-4 h-4 rounded accent-orange-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <button
              type="button"
              onClick={() => {
                if (confirm('Reset workout logs and profile to default?')) {
                  onResetData();
                  onClose();
                }
              }}
              className="text-xs text-rose-400 hover:text-rose-300 hover:underline flex items-center font-semibold"
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              Reset All Data
            </button>

            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-750 text-slate-300 font-semibold rounded-xl text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 font-black rounded-xl text-xs flex items-center space-x-1 shadow-md shadow-orange-500/20 active:scale-95 transition-all"
              >
                <Save className="w-3.5 h-3.5 mr-1" />
                <span>Save Profile</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
