import React, { useState, useEffect } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { 
  UserProfile, WorkoutPlan, WorkoutLogItem, PersonalRecord, 
  Badge, ActiveWorkoutState, Exercise 
} from './types';
import { 
  getUserProfile, saveUserProfile, getWorkoutLogs, saveWorkoutLogs, 
  getPersonalRecords, savePersonalRecords, getBadges, saveBadges, 
  getCustomPlans, saveCustomPlans, updateStreak, evaluateBadges, 
  calculate1RM, DEFAULT_USER_PROFILE, SAMPLE_INITIAL_LOGS, INITIAL_PRS 
} from './utils/storage';
import { PRESET_WORKOUT_PLANS } from './data/presetPlans';
import { EXERCISES_DATABASE } from './data/exercises';
import { soundManager } from './utils/audio';

import { Navbar } from './components/Navbar';
import { TodayDashboard } from './components/TodayDashboard';
import { WorkoutPlanExplorer } from './components/WorkoutPlanExplorer';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { AnalyticsTracker } from './components/AnalyticsTracker';
import { AICoachModal } from './components/AICoachModal';
import { UserProfileModal } from './components/UserProfileModal';
import { ActiveWorkoutPlayer } from './components/ActiveWorkoutPlayer';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'plans' | 'library' | 'analytics' | 'coach'>('dashboard');
  const [userProfile, setUserProfile] = useState<UserProfile>(() => getUserProfile());
  const [workoutLogs, setWorkoutLogs] = useState<WorkoutLogItem[]>(() => getWorkoutLogs());
  const [personalRecords, setPersonalRecords] = useState<PersonalRecord[]>(() => getPersonalRecords());
  const [badges, setBadges] = useState<Badge[]>(() => getBadges());
  const [customPlans, setCustomPlans] = useState<WorkoutPlan[]>(() => getCustomPlans());
  const [activeSession, setActiveSession] = useState<ActiveWorkoutState | null>(null);
  const [showProfileModal, setShowProfileModal] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Sync sound manager
  useEffect(() => {
    soundManager.setMuted(!soundEnabled);
  }, [soundEnabled]);

  // Find active workout plan
  const allPlans = [...PRESET_WORKOUT_PLANS, ...customPlans];
  const activePlan = allPlans.find(p => p.id === userProfile.activePlanId) || PRESET_WORKOUT_PLANS[0];

  // Save profile changes
  const handleSaveProfile = (newProfile: UserProfile) => {
    setUserProfile(newProfile);
    saveUserProfile(newProfile);
    setSoundEnabled(newProfile.soundEnabled);
  };

  // Toggle Sound
  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    handleSaveProfile({ ...userProfile, soundEnabled: next });
  };

  // Select Active Plan
  const handleSelectActivePlan = (planId: string) => {
    const updated = { ...userProfile, activePlanId: planId };
    setUserProfile(updated);
    saveUserProfile(updated);
  };

  // Save Custom Plan
  const handleSaveCustomPlan = (plan: WorkoutPlan) => {
    const updated = [...customPlans, plan];
    setCustomPlans(updated);
    saveCustomPlans(updated);
  };

  // Start a routine into live active workout mode
  const handleStartRoutine = (plan: WorkoutPlan, routineIndex: number) => {
    const routine = plan.routines[routineIndex] || plan.routines[0];
    if (!routine) return;

    const newSession: ActiveWorkoutState = {
      planId: plan.id,
      routineId: routine.id,
      routineTitle: `${plan.title} - ${routine.dayName}`,
      startedAt: Date.now(),
      activeExerciseIndex: 0,
      currentSetIndex: 0,
      isResting: false,
      restSecondsTotal: 60,
      restSecondsRemaining: 0,
      isPaused: false,
      completedExercises: {},
      exerciseList: routine.exercises
    };

    setActiveSession(newSession);
    if (soundEnabled) soundManager.playGo();
  };

  // Quick Start Free / Blank Workout
  const handleQuickStartFreeWorkout = () => {
    const newSession: ActiveWorkoutState = {
      routineTitle: 'Quick Free Workout',
      startedAt: Date.now(),
      activeExerciseIndex: 0,
      currentSetIndex: 0,
      isResting: false,
      restSecondsTotal: 60,
      restSecondsRemaining: 0,
      isPaused: false,
      completedExercises: {},
      exerciseList: [
        { exerciseId: 'barbell_bench_press', targetSets: 4, targetReps: '8-10', restSeconds: 90 },
        { exerciseId: 'barbell_squat', targetSets: 4, targetReps: '8-10', restSeconds: 120 },
        { exerciseId: 'pull_ups', targetSets: 3, targetReps: '8-10', restSeconds: 75 },
        { exerciseId: 'plank', targetSets: 3, targetReps: '45 sec', restSeconds: 45 }
      ]
    };

    setActiveSession(newSession);
    if (soundEnabled) soundManager.playGo();
  };

  // Start single exercise session
  const handleStartSingleExerciseWorkout = (ex: Exercise) => {
    const newSession: ActiveWorkoutState = {
      routineTitle: `${ex.name} Session`,
      startedAt: Date.now(),
      activeExerciseIndex: 0,
      currentSetIndex: 0,
      isResting: false,
      restSecondsTotal: ex.defaultRestSec,
      restSecondsRemaining: 0,
      isPaused: false,
      completedExercises: {},
      exerciseList: [
        { exerciseId: ex.id, targetSets: ex.defaultSets, targetReps: ex.defaultReps, restSeconds: ex.defaultRestSec }
      ]
    };

    setActiveSession(newSession);
    if (soundEnabled) soundManager.playGo();
  };

  // Finish and log workout
  const handleFinishWorkout = (logItem: WorkoutLogItem) => {
    // 1. Add log
    const updatedLogs = [logItem, ...workoutLogs];
    setWorkoutLogs(updatedLogs);
    saveWorkoutLogs(updatedLogs);

    // 2. Update streak
    const streakResult = updateStreak(userProfile);
    const updatedProfile: UserProfile = {
      ...userProfile,
      streak: streakResult.streak,
      lastWorkoutDate: streakResult.lastWorkoutDate
    };
    setUserProfile(updatedProfile);
    saveUserProfile(updatedProfile);

    // 3. Update Personal Records (PRs)
    let updatedPRs = [...personalRecords];
    logItem.exercises.forEach(exItem => {
      exItem.sets.forEach(s => {
        if (s.completed && s.weightKg > 0) {
          const { average: est1RM } = calculate1RM(s.weightKg, s.reps);
          const existingPrIdx = updatedPRs.findIndex(p => p.exerciseId === exItem.exerciseId);

          if (existingPrIdx >= 0) {
            const currentPr = updatedPRs[existingPrIdx];
            if (s.weightKg > currentPr.maxWeightKg || (s.weightKg === currentPr.maxWeightKg && s.reps > currentPr.maxReps)) {
              updatedPRs[existingPrIdx] = {
                exerciseId: exItem.exerciseId,
                exerciseName: exItem.name,
                maxWeightKg: s.weightKg,
                maxReps: s.reps,
                estimated1RMKg: Math.max(est1RM, currentPr.estimated1RMKg),
                achievedAt: new Date().toISOString()
              };
            }
          } else {
            updatedPRs.push({
              exerciseId: exItem.exerciseId,
              exerciseName: exItem.name,
              maxWeightKg: s.weightKg,
              maxReps: s.reps,
              estimated1RMKg: est1RM,
              achievedAt: new Date().toISOString()
            });
          }
        }
      });
    });
    setPersonalRecords(updatedPRs);
    savePersonalRecords(updatedPRs);

    // 4. Update Badges
    const { updatedBadges } = evaluateBadges(updatedLogs, updatedProfile, badges);
    setBadges(updatedBadges);
    saveBadges(updatedBadges);

    // 5. Close session and redirect to analytics
    setActiveSession(null);
    setActiveTab('analytics');
  };

  // Cancel workout
  const handleCancelWorkout = () => {
    if (confirm('Are you sure you want to exit this workout session? Unsaved progress will be discarded.')) {
      setActiveSession(null);
    }
  };

  // Delete single log
  const handleDeleteLog = (logId: string) => {
    const updated = workoutLogs.filter(l => l.id !== logId);
    setWorkoutLogs(updated);
    saveWorkoutLogs(updated);
  };

  // Reset all app data
  const handleResetData = () => {
    localStorage.clear();
    setUserProfile(DEFAULT_USER_PROFILE);
    setWorkoutLogs(SAMPLE_INITIAL_LOGS);
    setPersonalRecords(INITIAL_PRS);
    setCustomPlans([]);
    setActiveSession(null);
  };

  // If in live active workout session, render full screen player
  if (activeSession) {
    return (
      <>
        <ActiveWorkoutPlayer
          session={activeSession}
          onUpdateSession={setActiveSession}
          onFinishWorkout={handleFinishWorkout}
          onCancelWorkout={handleCancelWorkout}
          soundEnabled={soundEnabled}
          onToggleSound={handleToggleSound}
          personalRecords={personalRecords}
        />
        <Analytics />
      </>
    );
  }

  return (
    <div id="workout-app-root" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-amber-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        userProfile={userProfile}
        activeSession={activeSession}
        onResumeWorkout={() => {}}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenProfile={() => setShowProfileModal(true)}
      />

      {/* Main Tab View */}
      <main className="flex-1 pb-20 md:pb-12">
        {activeTab === 'dashboard' && (
          <TodayDashboard
            userProfile={userProfile}
            activePlan={activePlan}
            workoutLogs={workoutLogs}
            personalRecords={personalRecords}
            onStartRoutine={handleStartRoutine}
            onNavigateToTab={setActiveTab}
            onQuickStartFreeWorkout={handleQuickStartFreeWorkout}
          />
        )}

        {activeTab === 'plans' && (
          <WorkoutPlanExplorer
            activePlanId={userProfile.activePlanId}
            onSelectActivePlan={handleSelectActivePlan}
            onStartRoutine={handleStartRoutine}
            customPlans={customPlans}
            onSaveCustomPlan={handleSaveCustomPlan}
          />
        )}

        {activeTab === 'library' && (
          <ExerciseLibrary
            onStartSingleExerciseWorkout={handleStartSingleExerciseWorkout}
          />
        )}

        {activeTab === 'analytics' && (
          <AnalyticsTracker
            workoutLogs={workoutLogs}
            personalRecords={personalRecords}
            badges={badges}
            userProfile={userProfile}
            onDeleteLog={handleDeleteLog}
          />
        )}

        {activeTab === 'coach' && (
          <AICoachModal
            userProfile={userProfile}
            onStartCustomWorkout={handleStartRoutine}
            onSavePlanToLibrary={handleSaveCustomPlan}
          />
        )}
      </main>

      {/* User Profile & Settings Modal */}
      {showProfileModal && (
        <UserProfileModal
          userProfile={userProfile}
          onSaveProfile={handleSaveProfile}
          onClose={() => setShowProfileModal(false)}
          onResetData={handleResetData}
        />
      )}
      
      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
