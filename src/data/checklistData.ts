import { ChecklistItem } from '../types/guide';
import { GUIDE_STEPS } from './guideSteps';

export const INITIAL_CHECKLIST_ITEMS: ChecklistItem[] = GUIDE_STEPS.map((step) => ({
  id: `check-${step.id}`,
  stepId: step.id,
  phaseId: step.phaseId,
  phaseTitle: step.phaseTitle,
  title: step.title,
  category: step.phaseTitle,
  isCritical: step.isRequired || step.isNew2026Rule || false,
  completed: false,
  userNotes: '',
}));
