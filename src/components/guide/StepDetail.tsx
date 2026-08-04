import React from 'react';
import { GuideStep } from '../../types/guide';
import { Badge } from '../ui/Badge';
import { Card } from '../ui/Card';
import { CodeBlock } from '../ui/CodeBlock';
import {
  Clock,
  Sparkles,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ShieldAlert,
  BookOpen,
  CheckSquare,
} from 'lucide-react';
import { Button } from '../ui/Button';

export interface StepDetailProps {
  step: GuideStep;
  isCompleted: boolean;
  onToggleComplete: (stepId: string) => void;
}

export const StepDetail: React.FC<StepDetailProps> = ({
  step,
  isCompleted,
  onToggleComplete,
}) => {
  const difficultyVariants = {
    Beginner: 'emerald' as const,
    Intermediate: 'blue' as const,
    Advanced: 'purple' as const,
  };

  return (
    <article className="space-y-8 animate-fadeIn">
      {/* Header Info */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">Step {step.stepNumber} of 26</Badge>
            <Badge variant="zinc">{step.phaseTitle}</Badge>
            <Badge variant={difficultyVariants[step.difficulty]}>{step.difficulty}</Badge>
            {step.isNew2026Rule && (
              <Badge variant="rose" icon={<Sparkles className="w-3 h-3" />}>
                2026 Policy Enforced
              </Badge>
            )}
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-500 dark:text-zinc-400">
            <Clock className="w-4 h-4 text-blue-500" />
            <span>Estimated ~{step.estimatedMinutes} Mins</span>
          </div>
        </div>

        <h1 className="text-2xl sm:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
          {step.title}
        </h1>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal">
          {step.summary}
        </p>

        {/* Completion Bar Action */}
        <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <Button
            variant={isCompleted ? 'secondary' : 'gradient'}
            size="md"
            icon={<CheckSquare className="w-4 h-4" />}
            onClick={() => onToggleComplete(step.id)}
          >
            {isCompleted ? 'Marked as Completed ✓' : 'Mark Step as Completed'}
          </Button>
          {isCompleted && (
            <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Completed & Saved
            </span>
          )}
        </div>
      </div>

      {/* Main Detailed Explanation */}
      <Card hoverEffect={false} className="space-y-6">
        <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-blue-500" />
          <span>Detailed Overview & Policy Context</span>
        </h2>
        <div className="prose prose-zinc dark:prose-invert max-w-none text-xs sm:text-sm leading-relaxed space-y-4 text-zinc-700 dark:text-zinc-300 whitespace-pre-line">
          {step.description}
        </div>
      </Card>

      {/* Key Requirements */}
      {step.keyRequirements && step.keyRequirements.length > 0 && (
        <Card hoverEffect={false} className="space-y-4">
          <h3 className="text-base font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>Key Requirements & Prerequisites</span>
          </h3>
          <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
            {step.keyRequirements.map((req, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                  ✓
                </span>
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Code Snippets */}
      {step.codeSnippets && step.codeSnippets.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-base font-bold text-zinc-900 dark:text-white">Configuration & Commands</h3>
          {step.codeSnippets.map((snippet, idx) => (
            <CodeBlock
              key={idx}
              code={snippet.code}
              language={snippet.language}
              filename={snippet.filename}
              note={snippet.note}
            />
          ))}
        </div>
      )}

      {/* Best Practices vs Common Mistakes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Best Practices */}
        {step.bestPractices && step.bestPractices.length > 0 && (
          <Card hoverEffect={false} className="border-emerald-500/20 bg-emerald-500/5 dark:bg-emerald-500/5 space-y-3">
            <h3 className="text-sm font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Recommended Best Practices</span>
            </h3>
            <ul className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
              {step.bestPractices.map((bp, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{bp}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}

        {/* Common Mistakes */}
        {step.commonMistakes && step.commonMistakes.length > 0 && (
          <Card hoverEffect={false} className="border-rose-500/20 bg-rose-500/5 dark:bg-rose-500/5 space-y-3">
            <h3 className="text-sm font-bold text-rose-700 dark:text-rose-400 flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" />
              <span>Common Pitfalls & Warning Flags</span>
            </h3>
            <ul className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
              {step.commonMistakes.map((cm, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-rose-500 font-bold">•</span>
                  <span>{cm}</span>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      {/* Pro Tips */}
      {step.proTips && step.proTips.length > 0 && (
        <Card hoverEffect={false} className="border-amber-500/20 bg-amber-500/5 dark:bg-amber-500/5 space-y-3">
          <h3 className="text-sm font-bold text-amber-700 dark:text-amber-400 flex items-center gap-2">
            <Lightbulb className="w-4 h-4" />
            <span>Senior Engineer Pro Tip</span>
          </h3>
          <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
            {step.proTips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">💡</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* Official Documentation Links */}
      {step.officialLinks && step.officialLinks.length > 0 && (
        <Card hoverEffect={false} className="space-y-3">
          <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <ExternalLink className="w-4 h-4 text-blue-500" />
            <span>Official Google Play Documentation</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {step.officialLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/80 dark:border-zinc-700/60 hover:border-blue-500 dark:hover:border-blue-500 transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {link.title}
                  </div>
                  {link.description && (
                    <div className="text-[11px] text-zinc-500 mt-0.5">{link.description}</div>
                  )}
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-blue-500 shrink-0 ml-2" />
              </a>
            ))}
          </div>
        </Card>
      )}
    </article>
  );
};
