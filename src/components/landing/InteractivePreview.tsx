import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { ViewMode } from '../../types/guide';
import { ShieldCheck, AlertTriangle, CheckCircle2, RotateCcw, ArrowRight } from 'lucide-react';

export interface InteractivePreviewProps {
  onSelectView: (view: ViewMode) => void;
}

export const InteractivePreview: React.FC<InteractivePreviewProps> = ({ onSelectView }) => {
  const [accountType, setAccountType] = useState<'personal' | 'organization'>('personal');
  const [targetSdk, setTargetSdk] = useState<number>(35);
  const [has16kb, setHas16kb] = useState<boolean>(true);
  const [hasAccountDeletion, setHasAccountDeletion] = useState<boolean>(true);
  const [closedTestDays, setClosedTestDays] = useState<number>(14);
  const [has20Testers, setHas20Testers] = useState<boolean>(true);

  // Compute readiness score
  let score = 100;
  const issues: string[] = [];
  const passes: string[] = [];

  if (targetSdk < 35) {
    score -= 35;
    issues.push('Target SDK is below API 35 (Android 15). Google Play will reject submission.');
  } else {
    passes.push('Target API 35 (Android 15) compliant.');
  }

  if (!has16kb) {
    score -= 25;
    issues.push('Native C/C++ libraries are not aligned to 16 KB memory page size.');
  } else {
    passes.push('16 KB memory page alignment verified.');
  }

  if (!hasAccountDeletion) {
    score -= 20;
    issues.push('Missing mandatory web link for account and data deletion requests.');
  } else {
    passes.push('Account deletion URL provided.');
  }

  if (accountType === 'personal') {
    if (closedTestDays < 14 || !has20Testers) {
      score -= 25;
      issues.push('Personal accounts mandate 20 opted-in testers for 14 continuous days prior to production access.');
    } else {
      passes.push('14-day continuous 20-tester requirement fulfilled.');
    }
  }

  score = Math.max(0, score);

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <Badge variant="purple" className="mb-3">
            Interactive Tool Preview
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            Play Console Readiness Simulator
          </h2>
          <p className="mt-4 text-base text-zinc-600 dark:text-zinc-400">
            Configure your app parameters below to test whether your app meets 2026 Google Play submission rules.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Inputs Column */}
          <div className="lg:col-span-7 space-y-6">
            <Card hoverEffect={false} className="space-y-6">
              <h3 className="text-lg font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-3">
                1. Select Developer Configuration
              </h3>

              {/* Account Type */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
                  Developer Account Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setAccountType('personal')}
                    className={`px-4 py-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      accountType === 'personal'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                    }`}
                  >
                    Personal Account (Created Post-2023)
                  </button>
                  <button
                    onClick={() => setAccountType('organization')}
                    className={`px-4 py-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      accountType === 'organization'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
                    }`}
                  >
                    Organization Account (DUNS Verified)
                  </button>
                </div>
              </div>

              {/* Target SDK */}
              <div>
                <label className="block text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider mb-2">
                  Target SDK Version
                </label>
                <select
                  value={targetSdk}
                  onChange={(e) => setTargetSdk(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={35}>API 35 (Android 15) - Required 2026</option>
                  <option value={34}>API 34 (Android 14) - Deprecated</option>
                  <option value={33}>API 33 (Android 13) - Legacy (Rejected)</option>
                </select>
              </div>

              {/* Toggles */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60">
                  <div>
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">16 KB Page Alignment</div>
                    <div className="text-[11px] text-zinc-500">Shared .so libraries compiled with max-page-size=16384</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={has16kb}
                    onChange={(e) => setHas16kb(e.target.checked)}
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60">
                  <div>
                    <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100">Hosted Account Deletion Web Link</div>
                    <div className="text-[11px] text-zinc-500">Public web page for requesting data deletion</div>
                  </div>
                  <input
                    type="checkbox"
                    checked={hasAccountDeletion}
                    onChange={(e) => setHasAccountDeletion(e.target.checked)}
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                  />
                </div>

                {accountType === 'personal' && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 space-y-3">
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                      Personal Account Testing Tracker
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span>Closed Testers (Opted In):</span>
                      <button
                        onClick={() => setHas20Testers(!has20Testers)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-bold ${
                          has20Testers ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                        }`}
                      >
                        {has20Testers ? '20+ Opted-In Testers' : 'Less than 20 Testers'}
                      </button>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span>Testing Days Passed:</span>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min={1}
                          max={14}
                          value={closedTestDays}
                          onChange={(e) => setClosedTestDays(Number(e.target.value))}
                          className="w-24 accent-amber-500"
                        />
                        <span className="font-bold">{closedTestDays} / 14 Days</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Result Card */}
          <div className="lg:col-span-5">
            <Card hoverEffect={false} className="space-y-6 sticky top-24">
              <div className="text-center pb-4 border-b border-zinc-200 dark:border-zinc-800">
                <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">Estimated Readiness Score</span>
                <div className="mt-2 text-5xl font-black tracking-tight">
                  <span
                    className={
                      score === 100
                        ? 'text-emerald-500'
                        : score >= 70
                        ? 'text-amber-500'
                        : 'text-rose-500'
                    }
                  >
                    {score}%
                  </span>
                </div>
                <div className="mt-2 inline-flex items-center gap-1 text-xs font-bold">
                  {score === 100 ? (
                    <span className="text-emerald-500 flex items-center gap-1">
                      <CheckCircle2 className="w-4 h-4" /> Ready for Production Review
                    </span>
                  ) : (
                    <span className="text-rose-500 flex items-center gap-1">
                      <AlertTriangle className="w-4 h-4" /> Action Required Before Submit
                    </span>
                  )}
                </div>
              </div>

              {/* List of Passes */}
              {passes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Compliant Items</h4>
                  <ul className="space-y-1.5 text-xs text-emerald-600 dark:text-emerald-400">
                    {passes.map((p, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* List of Blocking Issues */}
              {issues.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Blocking Issues</h4>
                  <ul className="space-y-2 text-xs text-rose-600 dark:text-rose-400">
                    {issues.map((issue, i) => (
                      <li key={i} className="flex items-start gap-2 p-2 rounded-lg bg-rose-500/10 border border-rose-500/20">
                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                        <span>{issue}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <Button
                variant="primary"
                size="md"
                className="w-full font-bold text-xs"
                icon={<ArrowRight className="w-4 h-4" />}
                onClick={() => onSelectView('tools')}
              >
                Open Policy & 16KB Checker Tool
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
