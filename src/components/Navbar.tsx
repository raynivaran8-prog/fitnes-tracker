import React from 'react';
import { 
  Flame, Dumbbell, Calendar, BookOpen, BarChart3, Bot, 
  Volume2, VolumeX, User, Play, Sparkles
} from 'lucide-react';
import { UserProfile, ActiveWorkoutState } from '../types';

interface NavbarProps {
  activeTab: 'dashboard' | 'plans' | 'library' | 'analytics' | 'coach';
  onSelectTab: (tab: 'dashboard' | 'plans' | 'library' | 'analytics' | 'coach') => void;
  userProfile: UserProfile;
  activeSession: ActiveWorkoutState | null;
  onResumeWorkout: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onSelectTab,
  userProfile,
  activeSession,
  onResumeWorkout,
  soundEnabled,
  onToggleSound,
  onOpenProfile
}) => {
  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-gray-950/90 backdrop-blur-xl border-b border-slate-800/80 shadow-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => onSelectTab('dashboard')}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-orange-500 via-amber-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:scale-105 transition-transform">
              <Dumbbell className="w-5 h-5 text-gray-950 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-orange-400 transition-colors">PulseFit</span>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full bg-gradient-to-r from-orange-500/20 to-amber-500/20 text-orange-400 border border-orange-500/30">
                  PRO
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                Smart Workout &amp; Fitness Engine
              </p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1.5 bg-slate-900/80 p-1.5 rounded-2xl border border-slate-800/80">
            <button
              id="nav-tab-dashboard"
              onClick={() => onSelectTab('dashboard')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                activeTab === 'dashboard'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-extrabold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Today</span>
            </button>

            <button
              id="nav-tab-plans"
              onClick={() => onSelectTab('plans')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                activeTab === 'plans'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-extrabold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Dumbbell className="w-4 h-4" />
              <span>Workout Plans</span>
            </button>

            <button
              id="nav-tab-library"
              onClick={() => onSelectTab('library')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                activeTab === 'library'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-extrabold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Exercises</span>
            </button>

            <button
              id="nav-tab-analytics"
              onClick={() => onSelectTab('analytics')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                activeTab === 'analytics'
                  ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-gray-950 shadow-md shadow-orange-500/20 font-extrabold'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Progress &amp; PRs</span>
            </button>

            <button
              id="nav-tab-coach"
              onClick={() => onSelectTab('coach')}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                activeTab === 'coach'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25 font-extrabold'
                  : 'text-blue-400 hover:bg-blue-500/10'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>AI Coach</span>
            </button>
          </nav>

          {/* Right Action Chips */}
          <div className="flex items-center space-x-2">
            {/* Active Session Indicator */}
            {activeSession && (
              <button
                id="btn-resume-banner"
                onClick={onResumeWorkout}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-gray-950 text-xs font-black flex items-center space-x-1.5 animate-pulse shadow-md shadow-emerald-500/30"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span className="hidden sm:inline">Active Workout</span>
              </button>
            )}

            {/* Streak Badge */}
            <div 
              id="badge-streak-header"
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-2xl bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-black shadow-sm"
              title={`${userProfile.streak} Day Workout Streak`}
            >
              <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
              <span>{userProfile.streak}d Streak</span>
            </div>

            {/* Audio Toggle */}
            <button
              id="btn-nav-sound"
              onClick={onToggleSound}
              className={`p-2.5 rounded-2xl border transition-all ${
                soundEnabled
                  ? 'bg-slate-900 border-orange-500/30 text-orange-400 hover:bg-slate-800'
                  : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800'
              }`}
              title={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* User Profile Button */}
            <button
              id="btn-nav-profile"
              onClick={onOpenProfile}
              className="p-2.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 hover:bg-slate-800 text-slate-300 hover:text-white transition-all shadow-sm"
              title="User Profile & Settings"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Mobile Navigation Bar */}
      <div className="md:hidden flex items-center justify-around bg-gray-950/95 border-t border-slate-800 py-2 px-1 backdrop-blur-md">
        <button
          onClick={() => onSelectTab('dashboard')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'dashboard' ? 'text-orange-400' : 'text-slate-400'
          }`}
        >
          <Calendar className="w-4 h-4 mb-0.5" />
          <span>Today</span>
        </button>

        <button
          onClick={() => onSelectTab('plans')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'plans' ? 'text-orange-400' : 'text-slate-400'
          }`}
        >
          <Dumbbell className="w-4 h-4 mb-0.5" />
          <span>Plans</span>
        </button>

        <button
          onClick={() => onSelectTab('library')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'library' ? 'text-orange-400' : 'text-slate-400'
          }`}
        >
          <BookOpen className="w-4 h-4 mb-0.5" />
          <span>Exercises</span>
        </button>

        <button
          onClick={() => onSelectTab('analytics')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'analytics' ? 'text-orange-400' : 'text-slate-400'
          }`}
        >
          <BarChart3 className="w-4 h-4 mb-0.5" />
          <span>Stats</span>
        </button>

        <button
          onClick={() => onSelectTab('coach')}
          className={`flex flex-col items-center p-1.5 rounded-xl text-[10px] font-bold transition-colors ${
            activeTab === 'coach' ? 'text-blue-400' : 'text-blue-500/70'
          }`}
        >
          <Sparkles className="w-4 h-4 mb-0.5" />
          <span>AI Coach</span>
        </button>
      </div>
    </header>
  );
};
