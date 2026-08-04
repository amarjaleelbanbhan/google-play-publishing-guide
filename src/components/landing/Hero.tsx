import React from 'react';
import { motion } from 'motion/react';
import { ViewMode } from '../../types/guide';
import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Map,
  Terminal,
  Sliders,
  AlertTriangle,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Hero3DCanvas } from '../3d/Hero3DCanvas';

export interface HeroProps {
  onSelectView: (view: ViewMode) => void;
  completionPercentage: number;
}

export const Hero: React.FC<HeroProps> = ({ onSelectView, completionPercentage }) => {
  return (
    <div className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-20">
      {/* Background Subtle Ambient Blobs (Elegant Dark Theme) */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-[500px] h-[500px] bg-[#4285F4]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 translate-x-1/2 w-[500px] h-[500px] bg-[#34A853]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Top 2026 Announcement Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#4285F4]/10 border border-[#4285F4]/25 text-[#60a5fa] text-xs font-bold tracking-wider uppercase mb-6 shadow-sm backdrop-blur-md"
        >
          <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-ping shrink-0" />
          <span>Google Play Console 2026 Standard</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-zinc-900 dark:text-white max-w-5xl mx-auto leading-[1.05]"
        >
          Deploy to Google Play with{' '}
          <span className="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
            Total Confidence.
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed font-normal"
        >
          The ultimate interactive companion for Android developers. Master target API 35, 16 KB page alignment, the 14-day 20-tester rule, and mandatory data safety disclosures.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
        >
          <Button
            variant="primary"
            size="lg"
            className="w-full sm:w-auto font-bold text-sm bg-[#4285F4] hover:bg-blue-600 text-white shadow-lg shadow-[#4285F4]/30 border-0"
            icon={<BookOpen className="w-4 h-4" />}
            onClick={() => onSelectView('guide')}
          >
            Start the Guide
          </Button>

          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto font-semibold text-sm border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            icon={<CheckSquare className="w-4 h-4 text-[#34A853]" />}
            onClick={() => onSelectView('checklist')}
          >
            Checklist ({completionPercentage}%)
          </Button>
        </motion.div>

        {/* Interactive 3D Smartphone Canvas Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 relative max-w-4xl mx-auto"
        >
          {/* Floating Glass Badge 1 (Left) */}
          <div className="hidden lg:flex absolute left-0 top-1/4 -translate-x-12 p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-xl backdrop-blur-md items-center gap-3 text-left z-20">
            <div className="p-2 rounded-xl bg-blue-500/20 text-blue-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">Target SDK 35</div>
              <div className="text-[10px] text-zinc-400">Android 15 Mandate</div>
            </div>
          </div>

          {/* Floating Glass Badge 2 (Right) */}
          <div className="hidden lg:flex absolute right-0 top-1/3 translate-x-12 p-3.5 rounded-2xl bg-zinc-900/90 border border-zinc-800 shadow-xl backdrop-blur-md items-center gap-3 text-left z-20">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">16 KB Page Aligned</div>
              <div className="text-[10px] text-zinc-400">C/C++ Shared Libs</div>
            </div>
          </div>

          <Hero3DCanvas />
        </motion.div>

        {/* Quick Tools & Features Launcher */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-4xl mx-auto"
        >
          <button
            onClick={() => onSelectView('roadmap')}
            className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-blue-500/40 transition-all flex items-center justify-center gap-2 text-xs font-bold text-zinc-200 group cursor-pointer"
          >
            <Map className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
            <span>Interactive Roadmap</span>
          </button>

          <button
            onClick={() => onSelectView('simulator')}
            className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-purple-500/40 transition-all flex items-center justify-center gap-2 text-xs font-bold text-zinc-200 group cursor-pointer"
          >
            <Sliders className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
            <span>Release Simulator</span>
          </button>

          <button
            onClick={() => onSelectView('toolkit')}
            className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-emerald-500/40 transition-all flex items-center justify-center gap-2 text-xs font-bold text-zinc-200 group cursor-pointer"
          >
            <Terminal className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            <span>Developer CLI Toolkit</span>
          </button>

          <button
            onClick={() => onSelectView('mistakes')}
            className="p-3.5 rounded-2xl bg-zinc-900/80 hover:bg-zinc-800/90 border border-zinc-800 hover:border-red-500/40 transition-all flex items-center justify-center gap-2 text-xs font-bold text-zinc-200 group cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-red-400 group-hover:scale-110 transition-transform" />
            <span>Rejection Prevention</span>
          </button>
        </motion.div>

        {/* Feature Highlights Pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-600 dark:text-zinc-400 font-medium"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Target SDK 35 (Android 15)</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>16 KB Memory Page Size Rules</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>14-Day 20-Tester Rule</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            <span>Account Deletion Links</span>
          </div>
        </motion.div>

        {/* Statistics Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto p-6 rounded-3xl bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xl shadow-black/5"
        >
          <div className="p-4 text-center border-r border-zinc-200/60 dark:border-zinc-800/60 last:border-0">
            <div className="text-3xl sm:text-4xl font-black text-blue-600 dark:text-blue-400">26</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Detailed Steps</div>
          </div>
          <div className="p-4 text-center md:border-r border-zinc-200/60 dark:border-zinc-800/60">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400">8</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Publishing Phases</div>
          </div>
          <div className="p-4 text-center border-r border-zinc-200/60 dark:border-zinc-800/60">
            <div className="text-3xl sm:text-4xl font-black text-indigo-600 dark:text-indigo-400">100%</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">2026 Policy Compliant</div>
          </div>
          <div className="p-4 text-center">
            <div className="text-3xl sm:text-4xl font-black text-amber-500">14 Days</div>
            <div className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1">Closed Test Blueprint</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

