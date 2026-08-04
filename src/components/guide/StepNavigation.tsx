import React from 'react';
import { GUIDE_STEPS } from '../../data/guideSteps';
import { Button } from '../ui/Button';
import { ArrowLeft, ArrowRight, CheckSquare } from 'lucide-react';

export interface StepNavigationProps {
  currentStepId: string;
  onSelectStep: (stepId: string) => void;
  isCompleted: boolean;
  onToggleComplete: (stepId: string) => void;
}

export const StepNavigation: React.FC<StepNavigationProps> = ({
  currentStepId,
  onSelectStep,
  isCompleted,
  onToggleComplete,
}) => {
  const currentIndex = GUIDE_STEPS.findIndex((s) => s.id === currentStepId);
  const prevStep = currentIndex > 0 ? GUIDE_STEPS[currentIndex - 1] : null;
  const nextStep = currentIndex < GUIDE_STEPS.length - 1 ? GUIDE_STEPS[currentIndex + 1] : null;

  return (
    <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      {/* Prev Step */}
      {prevStep ? (
        <Button
          variant="outline"
          size="md"
          icon={<ArrowLeft className="w-4 h-4" />}
          onClick={() => {
            onSelectStep(prevStep.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full sm:w-auto text-xs"
        >
          Previous: Step {prevStep.stepNumber} ({prevStep.title})
        </Button>
      ) : (
        <div />
      )}

      {/* Toggle Complete */}
      <Button
        variant={isCompleted ? 'secondary' : 'gradient'}
        size="md"
        icon={<CheckSquare className="w-4 h-4" />}
        onClick={() => onToggleComplete(currentStepId)}
        className="text-xs shrink-0"
      >
        {isCompleted ? 'Completed ✓' : 'Mark Complete'}
      </Button>

      {/* Next Step */}
      {nextStep ? (
        <Button
          variant="primary"
          size="md"
          icon={<ArrowRight className="w-4 h-4" />}
          iconPosition="right"
          onClick={() => {
            onSelectStep(nextStep.id);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-full sm:w-auto text-xs font-bold"
        >
          Next: Step {nextStep.stepNumber} ({nextStep.title})
        </Button>
      ) : (
        <div />
      )}
    </div>
  );
};
