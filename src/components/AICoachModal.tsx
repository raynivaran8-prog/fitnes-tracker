import React, { useState } from 'react';
import { 
  Sparkles, Bot, Send, Dumbbell, Play, CheckCircle2, 
  Clock, ShieldAlert, ArrowRight, RefreshCw, MessageSquare
} from 'lucide-react';
import { WorkoutPlan, UserProfile, FitnessLevel, GoalType } from '../types';

interface AICoachModalProps {
  userProfile: UserProfile;
  onStartCustomWorkout: (plan: WorkoutPlan, routineIndex: number) => void;
  onSavePlanToLibrary: (plan: WorkoutPlan) => void;
}

export const AICoachModal: React.FC<AICoachModalProps> = ({
  userProfile,
  onStartCustomWorkout,
  onSavePlanToLibrary
}) => {
  const [activeMode, setActiveMode] = useState<'generator' | 'chat'>('generator');

  // Generator inputs
  const [goal, setGoal] = useState<string>(userProfile.goal || 'muscle_gain');
  const [level, setLevel] = useState<FitnessLevel>(userProfile.fitnessLevel || 'Intermediate');
  const [duration, setDuration] = useState<number>(35);
  const [equipment, setEquipment] = useState<string>('Dumbbell and Bodyweight');
  const [targetMuscles, setTargetMuscles] = useState<string[]>(['Chest', 'Triceps', 'Core']);
  const [notes, setNotes] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedPlan, setGeneratedPlan] = useState<WorkoutPlan | null>(null);

  // Chat state
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'coach'; text: string }[]>([
    {
      sender: 'coach',
      text: `Hello ${userProfile.name}! I'm PulseCoach, your AI strength & conditioning coach. Ask me anything about workout routines, proper lifting form, progressive overload, recovery, or diet. You can also ask in Hindi / Hinglish!`
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // Muscle toggle
  const toggleMuscle = (muscle: string) => {
    if (targetMuscles.includes(muscle)) {
      if (targetMuscles.length > 1) {
        setTargetMuscles(prev => prev.filter(m => m !== muscle));
      }
    } else {
      setTargetMuscles(prev => [...prev, muscle]);
    }
  };

  // Generate Workout Routine
  const handleGenerateWorkout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setGeneratedPlan(null);

    try {
      const response = await fetch('/api/ai-workout-generator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal,
          fitnessLevel: level,
          durationMinutes: duration,
          equipment,
          targetMuscles,
          notes
        })
      });

      const data = await response.json();
      if (data.success && data.workout) {
        const rawWk = data.workout;
        const plan: WorkoutPlan = {
          id: 'ai_plan_' + Date.now(),
          title: rawWk.title || 'AI Personalized Power Routine',
          subtitle: rawWk.description || `Custom ${duration}-minute session for ${goal}`,
          goal: goal as GoalType,
          level: (rawWk.difficulty as FitnessLevel) || level,
          durationWeeks: 4,
          daysPerWeek: 1,
          equipmentRequired: equipment,
          description: rawWk.description || 'AI-designed scientifically periodized workout.',
          badgeColor: 'from-amber-500 to-orange-600',
          tags: ['AI Generated', `${duration} Min`, equipment],
          isCustom: true,
          routines: [
            {
              id: 'ai_routine_1',
              title: rawWk.title || 'Session 1',
              dayName: 'Today - AI Routine',
              focus: targetMuscles.join(' & '),
              estimatedMinutes: rawWk.estimatedMinutes || duration,
              exercises: (rawWk.exercises || []).map((ex: any, idx: number) => ({
                exerciseId: ex.name?.toLowerCase().includes('push') ? 'pushups' :
                            ex.name?.toLowerCase().includes('bench') ? 'barbell_bench_press' :
                            ex.name?.toLowerCase().includes('squat') ? 'barbell_squat' :
                            ex.name?.toLowerCase().includes('deadlift') ? 'barbell_deadlift' :
                            ex.name?.toLowerCase().includes('pull') ? 'pull_ups' :
                            ex.name?.toLowerCase().includes('row') ? 'bent_over_row' :
                            ex.name?.toLowerCase().includes('press') ? 'overhead_press' :
                            ex.name?.toLowerCase().includes('curl') ? 'barbell_bicep_curl' :
                            ex.name?.toLowerCase().includes('plank') ? 'plank' : 'pushups',
                customName: ex.name,
                targetSets: ex.sets || 3,
                targetReps: String(ex.reps || '10-12'),
                restSeconds: ex.restSeconds || 60,
                notes: ex.tips
              }))
            }
          ]
        };

        setGeneratedPlan(plan);
      } else {
        throw new Error(data.error || 'Generation failed');
      }
    } catch (err: any) {
      console.error(err);
      // Fallback local plan
      const fallbackPlan: WorkoutPlan = {
        id: 'ai_fallback_' + Date.now(),
        title: `${level} ${goal} Rapid Session`,
        subtitle: `${duration}-minute structured workout tailored to ${equipment}`,
        goal: goal as GoalType,
        level,
        durationWeeks: 4,
        daysPerWeek: 1,
        equipmentRequired: equipment,
        description: 'Balanced compound and core workout.',
        badgeColor: 'from-amber-500 to-orange-600',
        tags: ['AI Routine', `${duration} Min`],
        routines: [
          {
            id: 'fallback_r1',
            title: 'Custom Power Split',
            dayName: 'Day 1',
            focus: targetMuscles.join(', '),
            estimatedMinutes: duration,
            exercises: [
              { exerciseId: 'pushups', targetSets: 4, targetReps: '12-15', restSeconds: 60 },
              { exerciseId: 'barbell_squat', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
              { exerciseId: 'bent_over_row', targetSets: 3, targetReps: '10-12', restSeconds: 60 },
              { exerciseId: 'plank', targetSets: 3, targetReps: '45 sec', restSeconds: 45 }
            ]
          }
        ]
      };
      setGeneratedPlan(fallbackPlan);
    } finally {
      setIsGenerating(false);
    }
  };

  // Send message to AI coach
  const handleSendMessage = async (customPrompt?: string) => {
    const textToSend = customPrompt || inputMessage;
    if (!textToSend.trim() || isChatLoading) return;

    const userMsg = { sender: 'user' as const, text: textToSend.trim() };
    setChatMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setIsChatLoading(true);

    try {
      const response = await fetch('/api/ai-coach-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          userProfile
        })
      });

      const data = await response.json();
      if (data.reply) {
        setChatMessages(prev => [...prev, { sender: 'coach', text: data.reply }]);
      } else {
        setChatMessages(prev => [
          ...prev,
          { sender: 'coach', text: "Keep pushing forward! Consistent progressive overload and adequate sleep will yield the best results." }
        ]);
      }
    } catch {
      setChatMessages(prev => [
        ...prev,
        { sender: 'coach', text: "Great question! Make sure to maintain full range of motion, brace your core on every heavy compound lift, and get at least 1.6g of protein per kg bodyweight." }
      ]);
    } finally {
      setIsChatLoading(false);
    }
  };

  return (
    <div id="ai-coach-page" className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-sm shadow-orange-500/20">
              POWERED BY GEMINI AI
            </span>
            <span className="text-xs text-slate-400 font-semibold">Scientific Sports Conditioning</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">PulseCoach &amp; AI Generator</h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Generate custom workout plans based on your gear and time, or ask your coach for form &amp; diet advice.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center space-x-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 self-start shadow-md">
          <button
            onClick={() => setActiveMode('generator')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeMode === 'generator'
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Workout Generator</span>
          </button>

          <button
            onClick={() => setActiveMode('chat')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 ${
              activeMode === 'chat'
                ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Coach Chat</span>
          </button>
        </div>
      </div>

      {/* MODE 1: WORKOUT GENERATOR */}
      {activeMode === 'generator' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Generator Form */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl">
            <h2 className="text-base font-extrabold text-white flex items-center">
              <Dumbbell className="w-4 h-4 mr-2 text-orange-400" />
              Configure Custom Session
            </h2>

            <form onSubmit={handleGenerateWorkout} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Goal</label>
                  <select
                    value={goal}
                    onChange={e => setGoal(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
                  >
                    <option value="Muscle Gain & Hypertrophy">Muscle Gain</option>
                    <option value="Fat Loss & Calorie Burn">Fat Loss</option>
                    <option value="Raw Strength & Power">Strength</option>
                    <option value="Calisthenics & Endurance">Calisthenics</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Fitness Level</label>
                  <select
                    value={level}
                    onChange={e => setLevel(e.target.value as FitnessLevel)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Available Time</label>
                  <select
                    value={duration}
                    onChange={e => setDuration(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
                  >
                    <option value={15}>15 Minutes (Express)</option>
                    <option value={30}>30 Minutes</option>
                    <option value={45}>45 Minutes (Standard)</option>
                    <option value={60}>60 Minutes (Intense)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-slate-300">Equipment</label>
                  <select
                    value={equipment}
                    onChange={e => setEquipment(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400 font-medium"
                  >
                    <option value="Full Gym (Barbell, Dumbbells, Cables)">Full Gym</option>
                    <option value="Dumbbells Only">Dumbbells Only</option>
                    <option value="Bodyweight / No Equipment">Bodyweight / No Equipment</option>
                    <option value="Kettlebell & Bands">Kettlebell &amp; Bands</option>
                  </select>
                </div>
              </div>

              {/* Target Muscles */}
              <div className="space-y-1.5">
                <label className="font-bold text-slate-300 block">
                  Target Muscles ({targetMuscles.join(', ')}):
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {['Chest', 'Back', 'Shoulders', 'Quads', 'Hamstrings', 'Biceps', 'Triceps', 'Core', 'Full Body'].map(m => (
                    <button
                      type="button"
                      key={m}
                      onClick={() => toggleMuscle(m)}
                      className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all ${
                        targetMuscles.includes(m)
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-sm'
                          : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-slate-200'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Notes / Injuries */}
              <div className="space-y-1">
                <label className="font-bold text-slate-300">Injuries / Constraints (Optional)</label>
                <input
                  type="text"
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  placeholder="e.g. Mild lower back sensitivity, avoid deep overhead pressing"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-orange-400"
                />
              </div>

              <button
                type="submit"
                disabled={isGenerating}
                className="w-full py-3.5 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400 hover:from-orange-400 hover:to-amber-300 text-gray-950 font-black rounded-2xl text-xs flex items-center justify-center space-x-2 shadow-xl shadow-orange-500/25 transition-transform active:scale-95 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Analyzing Physiology &amp; Generating Routine...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Workout</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Generated Plan Preview Box */}
          <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl flex flex-col justify-between">
            {generatedPlan ? (
              <div className="space-y-4">
                <div className="flex items-start justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      Generated Plan
                    </span>
                    <h3 className="text-lg font-black text-white mt-1.5">{generatedPlan.title}</h3>
                    <p className="text-xs text-slate-300">{generatedPlan.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-black text-orange-400 block">
                      {generatedPlan.routines[0]?.exercises.length || 0} Exercises
                    </span>
                    <span className="text-[11px] text-slate-400">~{generatedPlan.routines[0]?.estimatedMinutes || 30} mins</span>
                  </div>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {generatedPlan.routines[0]?.exercises.map((re, idx) => (
                    <div
                      key={idx}
                      className="bg-slate-950/80 border border-slate-800 rounded-2xl p-3 flex items-center justify-between text-xs"
                    >
                      <div>
                        <span className="font-extrabold text-white block">{re.customName || 'Exercise ' + (idx + 1)}</span>
                        {re.notes && (
                          <span className="text-[10px] text-slate-400 block">{re.notes}</span>
                        )}
                      </div>
                      <div className="text-right">
                        <span className="font-black text-orange-400 block">{re.targetSets} sets &times; {re.targetReps}</span>
                        <span className="text-[10px] text-slate-500">{re.restSeconds}s rest</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center space-x-2 pt-2 border-t border-slate-800">
                  <button
                    onClick={() => {
                      onSavePlanToLibrary(generatedPlan);
                      alert('Workout saved to your plan library!');
                    }}
                    className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold rounded-xl text-xs"
                  >
                    Save to Library
                  </button>

                  <button
                    onClick={() => onStartCustomWorkout(generatedPlan, 0)}
                    className="flex-1 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 font-black rounded-xl text-xs flex items-center justify-center space-x-1.5 shadow-md shadow-emerald-500/25 active:scale-95"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Workout Now</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-orange-500/10 text-orange-400 flex items-center justify-center border border-orange-500/20">
                  <Sparkles className="w-7 h-7" />
                </div>
                <h3 className="text-sm font-bold text-white">Your Custom Plan will appear here</h3>
                <p className="text-xs text-slate-300 max-w-xs leading-relaxed">
                  Fill out the parameters on the left and click Generate to receive an instant, periodized workout routine.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: COACH CHAT */}
      {activeMode === 'chat' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-6 space-y-4 shadow-xl flex flex-col h-[600px]">
          {/* Quick Prompt Chips */}
          <div className="flex flex-wrap gap-1.5 pb-2 border-b border-slate-800">
            <span className="text-[11px] font-bold text-slate-400 self-center mr-1">Quick Prompts:</span>
            {[
              'How to break my bench press plateau?',
              'Best post-workout meal for muscle gain?',
              'How to fix rounded shoulders?',
              'Dumbbell vs Barbell for chest hypertrophy',
              'Workout ke baad soreness kam karne ka tarika?'
            ].map(p => (
              <button
                key={p}
                onClick={() => handleSendMessage(p)}
                className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-[11px] text-slate-300 border border-slate-800 transition-colors"
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat Messages Log */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-2 text-xs">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xl rounded-2xl p-3.5 leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 font-bold shadow-md shadow-orange-500/15'
                      : 'bg-slate-950 border border-slate-800 text-slate-200'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>
              </div>
            ))}
            {isChatLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-3 text-orange-400 flex items-center space-x-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span className="text-xs font-semibold">PulseCoach is typing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center space-x-2 pt-2 border-t border-slate-800"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              placeholder="Ask coach about form, diet, protein, recovery, or splits..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-400 font-medium"
            />
            <button
              type="submit"
              disabled={isChatLoading || !inputMessage.trim()}
              className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-gray-950 font-black rounded-xl text-xs flex items-center space-x-1 transition-all disabled:opacity-40 shadow-md shadow-orange-500/20 active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
