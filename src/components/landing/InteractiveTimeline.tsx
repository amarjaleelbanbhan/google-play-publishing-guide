import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PHASES, GUIDE_STEPS } from '../../data/guideSteps';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ViewMode } from '../../types/guide';
import { ArrowRight, CheckCircle2, Clock, ChevronRight } from 'lucide-react';

export interface InteractiveTimelineProps {
  onSelectStep: (stepId: string) => void;
  onSelectView: (view: ViewMode) => void;
}

export const InteractiveTimeline: React.FC<InteractiveTimelineProps> = ({
  onSelectStep,
  onSelectView,
}) => {
  const [activePhaseId, setActivePhaseId] = useState<string>('phase-1');

  const selectedPhase = PHASES.find((p) => p.id === activePhaseId) || PHASES[0];
  const phaseSteps = GUIDE_STEPS.filter((s) => s.phaseId === activePhaseId);

  return (
    <section className="py-16 relative bg-zinc-50/50 dark:bg-zinc-900/30 border-y border-zinc-200/60 dark:border-zinc-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="emerald" className="mb-3">
            Interactive Roadmap
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            The 8 Phases of Publishing
          </h2>
          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
            Click any phase below to inspect required actions, estimated time, and direct guide links.
          </p>
        </div>

        {/* Horizontal Phase Tabs Scrollable */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          {PHASES.map((phase) => {
            const isActive = phase.id === activePhaseId;
            return (
              <button
                key={phase.id}
                onClick={() => setActivePhaseId(phase.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl whitespace-nowrap text-xs font-bold transition-all cursor-pointer shrink-0 border ${
                  isActive
                    ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-500/25 scale-[1.02]'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
                }`}
              >
                <span
                  className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-black ${
                    isActive ? 'bg-white/20 text-white' : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400'
                  }`}
                >
                  {phase.phaseNumber}
                </span>
                <span>{phase.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Active Phase Card & Steps List */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="blue">Phase {selectedPhase.phaseNumber}</Badge>
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400">
                  {selectedPhase.stepCount} Steps Total
                </span>
              </div>
              <h3 className="text-2xl font-black text-zinc-900 dark:text-white">{selectedPhase.title}</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-2xl">
                {selectedPhase.description}
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              onClick={() => {
                onSelectView('guide');
                onSelectStep(phaseSteps[0]?.id || 'step-1-1');
              }}
            >
              Start Phase {selectedPhase.phaseNumber}
            </Button>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {phaseSteps.map((step) => (
              <div
                key={step.id}
                onClick={() => {
                  onSelectView('guide');
                  onSelectStep(step.id);
                }}
                className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                      Step {step.stepNumber}
                    </span>
                    <div className="flex items-center gap-1 text-[11px] text-zinc-500 font-medium">
                      <Clock className="w-3 h-3" />
                      <span>{step.estimatedMinutes} mins</span>
                    </div>
                  </div>
                  <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {step.title}
                  </h4>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 line-clamp-2">
                    {step.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-zinc-200/60 dark:border-zinc-700/60 flex items-center justify-between text-xs font-semibold text-zinc-500 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  <span className="text-[11px] font-medium text-zinc-500">{step.badgeText || step.difficulty}</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
