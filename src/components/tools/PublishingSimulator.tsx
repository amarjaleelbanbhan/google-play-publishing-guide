import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Sliders,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ShieldAlert,
  HelpCircle,
  PlayCircle,
  FileCheck,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ViewMode } from '../../types/guide';

interface PublishingSimulatorProps {
  onSelectView: (view: ViewMode) => void;
}

export const PublishingSimulator: React.FC<PublishingSimulatorProps> = ({ onSelectView }) => {
  // Form State
  const [appCategory, setAppCategory] = useState<'app' | 'game'>('app');
  const [accountType, setAccountType] = useState<'personal' | 'organization'>('personal');
  const [targetSdk, setTargetSdk] = useState<number>(35);
  const [monetization, setMonetization] = useState<'free' | 'paid' | 'iap'>('free');
  const [hasAuth, setHasAuth] = useState<boolean>(true);
  const [hasLocation, setHasLocation] = useState<boolean>(false);
  const [hasFinancial, setHasFinancial] = useState<boolean>(false);
  const [hasHealth, setHasHealth] = useState<boolean>(false);
  const [nativeCLibs, setNativeCLibs] = useState<boolean>(false);
  const [is16KbAligned, setIs16KbAligned] = useState<boolean>(true);

  // Calculate Results
  const isPersonal14DayRequired = accountType === 'personal';
  const isTargetSdkNonCompliant = targetSdk < 35;
  const isNativeUnaligned = nativeCLibs && !is16KbAligned;

  let rejectionRiskScore = 15; // Base 15%
  if (isTargetSdkNonCompliant) rejectionRiskScore += 45;
  if (isNativeUnaligned) rejectionRiskScore += 35;
  if (hasLocation) rejectionRiskScore += 15;
  if (hasFinancial) rejectionRiskScore += 10;
  if (hasHealth) rejectionRiskScore += 10;
  if (hasAuth) rejectionRiskScore += 5;

  rejectionRiskScore = Math.min(rejectionRiskScore, 99);

  let riskLabel = 'Low Risk';
  let riskColor = 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
  if (rejectionRiskScore >= 70) {
    riskLabel = 'CRITICAL REJECTION RISK';
    riskColor = 'text-red-400 border-red-500/30 bg-red-500/10';
  } else if (rejectionRiskScore >= 40) {
    riskLabel = 'Moderate Review Risk';
    riskColor = 'text-amber-400 border-amber-500/30 bg-amber-500/10';
  }

  const resetForm = () => {
    setAppCategory('app');
    setAccountType('personal');
    setTargetSdk(35);
    setMonetization('free');
    setHasAuth(true);
    setHasLocation(false);
    setHasFinancial(false);
    setHasHealth(false);
    setNativeCLibs(false);
    setIs16KbAligned(true);
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Interactive 2026 Release Simulator</span>
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
          Play Console Release Simulator
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
          Configure your app details to generate your exact Google Play Console requirements, review timeline, required policy forms, and risk assessment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Form Controls */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                <Sliders className="w-5 h-5 text-blue-400" />
                App Configuration
              </h2>
              <Button variant="ghost" size="sm" onClick={resetForm} icon={<RotateCcw className="w-3.5 h-3.5" />}>
                Reset
              </Button>
            </div>

            {/* 1. Account & App Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Developer Account Type
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAccountType('personal')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      accountType === 'personal'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    Personal Account
                  </button>
                  <button
                    type="button"
                    onClick={() => setAccountType('organization')}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      accountType === 'organization'
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    Organization
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                  Target SDK Version
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setTargetSdk(35)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      targetSdk === 35
                        ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    API 35 (2026 Standard)
                  </button>
                  <button
                    type="button"
                    onClick={() => setTargetSdk(34)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      targetSdk === 34
                        ? 'bg-red-600 text-white border-red-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    API 34 or Older
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Monetization */}
            <div>
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider mb-2">
                Monetization Model
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['free', 'iap', 'paid'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setMonetization(mode)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all capitalize cursor-pointer ${
                      monetization === mode
                        ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                        : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-400 border-zinc-300 dark:border-zinc-700'
                    }`}
                  >
                    {mode === 'iap' ? 'In-App Purchases' : mode}
                  </button>
                ))}
              </div>
            </div>

            {/* 3. Sensitive Features Checkboxes */}
            <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <label className="block text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Special App Features & Declarations
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="flex items-center gap-3 p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={hasAuth}
                    onChange={(e) => setHasAuth(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>User Login / Demo Credentials Required</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={hasLocation}
                    onChange={(e) => setHasLocation(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Location Permission (Foreground / Background)</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={hasFinancial}
                    onChange={(e) => setHasFinancial(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Financial or Crypto Features</span>
                </label>

                <label className="flex items-center gap-3 p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer text-xs font-medium text-zinc-700 dark:text-zinc-300">
                  <input
                    type="checkbox"
                    checked={hasHealth}
                    onChange={(e) => setHasHealth(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Health Connect / Medical Data</span>
                </label>
              </div>

              {/* Native C/C++ libraries */}
              <div className="p-4 rounded-xl bg-zinc-900 border border-zinc-800 space-y-3 mt-4">
                <label className="flex items-center gap-3 cursor-pointer text-xs font-bold text-purple-300">
                  <input
                    type="checkbox"
                    checked={nativeCLibs}
                    onChange={(e) => setNativeCLibs(e.target.checked)}
                    className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
                  />
                  <span>App uses C/C++ Native Libraries (.so files, OpenCV, FFmpeg)</span>
                </label>

                {nativeCLibs && (
                  <div className="pl-7 space-y-2">
                    <label className="flex items-center gap-3 text-xs text-zinc-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={is16KbAligned}
                        onChange={(e) => setIs16KbAligned(e.target.checked)}
                        className="w-4 h-4 rounded text-emerald-500"
                      />
                      <span>Confirmed 16 KB ELF Page Alignment (-Wl,-z,max-page-size=16384)</span>
                    </label>
                  </div>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Calculated Results Dashboard */}
        <div className="lg:col-span-5 space-y-6">
          <Card variant="gradient" className="p-6 sm:p-8 space-y-6 border border-blue-500/30">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-blue-400">
                Calculated Rejection Risk
              </span>
              <div className="flex items-center justify-between mt-2">
                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${riskColor}`}>
                  {riskLabel}
                </span>
                <span className="text-2xl font-black text-white">{rejectionRiskScore}%</span>
              </div>

              {/* Progress bar */}
              <div className="w-full h-2 bg-zinc-800 rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 ${
                    rejectionRiskScore >= 70
                      ? 'bg-red-500'
                      : rejectionRiskScore >= 40
                      ? 'bg-amber-500'
                      : 'bg-emerald-500'
                  }`}
                  style={{ width: `${rejectionRiskScore}%` }}
                />
              </div>
            </div>

            {/* 14-Day Mandatory Notice */}
            {isPersonal14DayRequired && (
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-amber-400">
                  <Clock className="w-4 h-4" />
                  Mandatory 14-Day 20-Tester Rule Applies
                </div>
                <p className="text-zinc-300">
                  Personal developer accounts must complete 14 consecutive days of testing with at least 20 opted-in users before submitting to Production.
                </p>
              </div>
            )}

            {/* Target SDK Warning */}
            {isTargetSdkNonCompliant && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-red-400">
                  <ShieldAlert className="w-4 h-4" />
                  Target API Level 34 Rejected
                </div>
                <p className="text-zinc-300">
                  Google Play 2026 guidelines require targetSdkVersion = 35 (Android 15). Uploads with API 34 will fail validation.
                </p>
              </div>
            )}

            {/* Native 16 KB Warning */}
            {isNativeUnaligned && (
              <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs space-y-1">
                <div className="flex items-center gap-2 font-bold text-purple-400">
                  <AlertTriangle className="w-4 h-4" />
                  16 KB Page Alignment Crash Risk
                </div>
                <p className="text-zinc-300">
                  Native libraries unaligned to 16 KB will cause immediate crash reports on Android 15 ARM64 hardware.
                </p>
              </div>
            )}

            {/* Required Forms Checklist */}
            <div className="space-y-3 pt-4 border-t border-zinc-800">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-wider flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-blue-400" />
                Required Play Console Declarations
              </h4>
              <ul className="space-y-2 text-xs text-zinc-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Data Safety Form (First-Party & Third-Party SDKs)</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>Privacy Policy & Account Deletion URL</span>
                </li>
                {hasAuth && (
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>App Access Credentials (Demo login / OTP bypass)</span>
                  </li>
                )}
                {hasLocation && (
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Location Permission Justification Video</span>
                  </li>
                )}
                {hasFinancial && (
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>Financial Features & Licensing Declaration</span>
                  </li>
                )}
              </ul>
            </div>

            <Button
              variant="primary"
              className="w-full justify-center text-xs font-bold"
              onClick={() => onSelectView('checklist')}
            >
              Open Tailored Interactive Checklist
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
