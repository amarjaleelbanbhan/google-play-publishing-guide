import React from 'react';
import { ViewMode } from '../../types/guide';
import { Button } from '../ui/Button';
import { Rocket, BookOpen, CheckSquare } from 'lucide-react';

export interface CallToActionProps {
  onSelectView: (view: ViewMode) => void;
}

export const CallToAction: React.FC<CallToActionProps> = ({ onSelectView }) => {
  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-700 via-indigo-700 to-emerald-600 p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-2xl shadow-blue-500/20 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          {/* Background subtle mesh */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold mb-4 backdrop-blur-md">
              <Rocket className="w-3.5 h-3.5 text-emerald-300" />
              <span>Ready for Google Play Submission</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Start Your Publishing Journey Today.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-blue-100 leading-relaxed font-normal">
              Follow our step-by-step 2026 checklist to pass identity verification, closed testing, and target SDK reviews smoothly.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 relative z-10 shrink-0 w-full sm:w-auto">
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto font-bold text-zinc-900 bg-white hover:bg-zinc-100"
              icon={<BookOpen className="w-4 h-4 text-blue-600" />}
              onClick={() => onSelectView('guide')}
            >
              Start Full Guide
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto font-bold text-white border-white/40 hover:bg-white/10"
              icon={<CheckSquare className="w-4 h-4 text-emerald-300" />}
              onClick={() => onSelectView('checklist')}
            >
              Launch Checklist
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
