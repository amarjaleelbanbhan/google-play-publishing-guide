export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface CodeSnippet {
  language: string;
  filename: string;
  code: string;
  note?: string;
}

export interface OfficialLink {
  title: string;
  url: string;
  description?: string;
}

export interface GuideStep {
  id: string;
  phaseId: string;
  phaseTitle: string;
  stepNumber: number;
  title: string;
  summary: string;
  estimatedMinutes: number;
  difficulty: Difficulty;
  isRequired: boolean;
  isNew2026Rule?: boolean;
  badgeText?: string;
  description: string;
  keyRequirements: string[];
  bestPractices: string[];
  commonMistakes: string[];
  proTips: string[];
  codeSnippets?: CodeSnippet[];
  officialLinks: OfficialLink[];
}

export interface Phase {
  id: string;
  phaseNumber: number;
  title: string;
  shortTitle: string;
  description: string;
  iconName: string;
  stepCount: number;
}

export interface ChecklistItem {
  id: string;
  stepId: string;
  phaseId: string;
  phaseTitle: string;
  title: string;
  category: string;
  isCritical: boolean;
  completed: boolean;
  userNotes?: string;
}

export interface ResourceItem {
  id: string;
  category: 'Official Policy' | 'Console & Tools' | 'Technical & Build' | 'Design & Marketing' | 'Compliance & Legal';
  title: string;
  description: string;
  url: string;
  badge?: string;
  iconName: string;
}

export interface FaqItem {
  id: string;
  category: 'Account & Verification' | '14-Day Testing Rule' | 'Target SDK & 16KB' | 'Policies & Data Safety' | 'Releases & Vitals';
  question: string;
  answer: string;
  tags: string[];
  relatedStepId?: string;
}

export type ViewMode = 
  | 'landing' 
  | 'guide' 
  | 'checklist' 
  | 'tools' 
  | 'roadmap' 
  | 'toolkit' 
  | 'simulator' 
  | 'mistakes' 
  | 'resources' 
  | 'faq';
