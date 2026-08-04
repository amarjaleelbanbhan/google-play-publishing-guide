import React, { useState } from 'react';
import { PHASES, GUIDE_STEPS } from '../../data/guideSteps';
import { ChecklistItem } from '../../types/guide';
import { Badge } from '../ui/Badge';
import { Search, CheckCircle2, Circle, ChevronDown, ChevronRight } from 'lucide-react';

export interface GuideSidebarProps {
  activeStepId: string;
  onSelectStep: (stepId: string) => void;
  checklistItems: ChecklistItem[];
}

export const GuideSidebar: React.FC<GuideSidebarProps> = ({
  activeStepId,
  onSelectStep,
  checklistItems,
}) => {
  const [filterQuery, setFilterQuery] = useState('');
  const [collapsedPhases, setCollapsedPhases] = useState<Record<string, boolean>>({});

  const togglePhase = (phaseId: string) => {
    setCollapsedPhases((prev) => ({ ...prev, [phaseId]: !prev[phaseId] }));
  };

  const isStepCompleted = (stepId: string) => {
    return checklistItems.find((i) => i.stepId === stepId)?.completed || false;
  };

  return (
    <aside className="w-full lg:w-80 shrink-0 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-xl border border-zinc-200/80 dark:border-zinc-800/80 rounded-3xl p-4 shadow-sm flex flex-col h-fit">
      {/* Sidebar Filter Input */}
      <div className="relative mb-4">
        <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-3" />
        <input
          type="text"
          placeholder="Filter steps..."
          value={filterQuery}
          onChange={(e) => setFilterQuery(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* List of Phases & Steps */}
      <div className="space-y-4 max-h-[75vh] overflow-y-auto pr-1 scrollbar-thin">
        {PHASES.map((phase) => {
          const stepsInPhase = GUIDE_STEPS.filter((s) => s.phaseId === phase.id);
          const filteredSteps = stepsInPhase.filter((s) =>
            s.title.toLowerCase().includes(filterQuery.toLowerCase()) ||
            s.summary.toLowerCase().includes(filterQuery.toLowerCase())
          );

          if (filteredSteps.length === 0 && filterQuery) return null;

          const completedInPhase = stepsInPhase.filter((s) => isStepCompleted(s.id)).length;
          const isCollapsed = collapsedPhases[phase.id];

          return (
            <div key={phase.id} className="border-b border-zinc-100 dark:border-zinc-800/60 pb-3 last:border-0">
              {/* Phase Header Toggle */}
              <button
                onClick={() => togglePhase(phase.id)}
                className="w-full flex items-center justify-between py-2 text-left text-xs font-bold text-zinc-800 dark:text-zinc-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center text-[11px] font-extrabold">
                    {phase.phaseNumber}
                  </span>
                  <span className="truncate">{phase.shortTitle}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] text-zinc-400 font-semibold">
                    {completedInPhase}/{stepsInPhase.length}
                  </span>
                  {isCollapsed ? (
                    <ChevronRight className="w-3.5 h-3.5 text-zinc-400" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5 text-zinc-400" />
                  )}
                </div>
              </button>

              {/* Steps in Phase */}
              {!isCollapsed && (
                <div className="mt-1 space-y-1 pl-2">
                  {filteredSteps.map((step) => {
                    const isActive = step.id === activeStepId;
                    const completed = isStepCompleted(step.id);
                    return (
                      <button
                        key={step.id}
                        onClick={() => onSelectStep(step.id)}
                        className={`w-full flex items-start justify-between p-2 rounded-xl text-left text-xs transition-all cursor-pointer ${
                          isActive
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20 font-bold'
                            : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800/60'
                        }`}
                      >
                        <div className="flex items-start gap-2 max-w-[85%]">
                          {completed ? (
                            <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                          ) : (
                            <Circle className={`w-4 h-4 shrink-0 mt-0.5 ${isActive ? 'text-white/70' : 'text-zinc-400'}`} />
                          )}
                          <div>
                            <span className="line-clamp-1">{step.title}</span>
                            <div className="flex items-center gap-2 mt-0.5 text-[10px] opacity-80">
                              <span>Step {step.stepNumber}</span>
                              <span>•</span>
                              <span>{step.estimatedMinutes}m</span>
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
