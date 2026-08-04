import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ShieldAlert,
  AlertOctagon,
  CheckCircle2,
  XCircle,
  Code,
  ArrowRight,
  Sparkles,
  HelpCircle,
  ExternalLink,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ViewMode } from '../../types/guide';

interface RejectionItem {
  id: string;
  category: 'Testing' | 'Technical' | 'Data Safety' | 'Permissions' | 'Policy';
  title: string;
  severity: 'Critical' | 'High' | 'Medium';
  reasonSummary: string;
  badPractice: string;
  correctSolution: string;
  codeComparison?: {
    badCode: string;
    goodCode: string;
  };
  policyReference: string;
}

const REJECTION_MISTAKES: RejectionItem[] = [
  {
    id: 'rej-1',
    category: 'Testing',
    title: '14-Day Tester Dropout & Inactive Opt-Ins',
    severity: 'Critical',
    reasonSummary: 'Personal accounts fail production submission because opted-in testers uninstall the app or fall below 20 during the 14-day window.',
    badPractice: 'Recruiting exactly 20 friends who uninstall after day 1. The Play Console automated checker detects <20 active opt-ins and resets the 14-day clock.',
    correctSolution: 'Recruit at least 25-30 testers via Google Groups or internal testing platforms. Push at least 1 app update during testing to trigger engagement.',
    policyReference: 'Play Console Testing Requirements (Nov 2023 Update)',
  },
  {
    id: 'rej-2',
    category: 'Technical',
    title: 'Native Libraries Unaligned to 16 KB (Android 15 Crash)',
    severity: 'Critical',
    reasonSummary: 'C/C++ native shared libraries (.so files) compiled with 4 KB page sizes crash immediately on ARM64 Android 15 devices.',
    badPractice: 'Using outdated third-party native libraries built with NDK r25 or older without -Wl,-z,max-page-size=16384 flags.',
    correctSolution: 'Audit with readelf -l lib.so | grep LOAD. Recompile all native targets with NDK r27+ or add 16 KB linker flags.',
    codeComparison: {
      badCode: `// CMakeLists.txt (OLD 4 KB default):
add_library(native-lib SHARED native-lib.cpp)`,
      goodCode: `// CMakeLists.txt (2026 16 KB Aligned):
add_library(native-lib SHARED native-lib.cpp)
target_link_options(native-lib PRIVATE "-Wl,-z,max-page-size=16384")`,
    },
    policyReference: 'Android 15 Hardware 16 KB Page Alignment Mandate',
  },
  {
    id: 'rej-3',
    category: 'Technical',
    title: 'Target API Level 34 or Older Submission',
    severity: 'Critical',
    reasonSummary: 'Google Play Console automatically rejects app uploads targeting targetSdkVersion 34 or below.',
    badPractice: 'Leaving targetSdkVersion = 34 in build.gradle.kts to avoid updating predictive back gesture APIs.',
    correctSolution: 'Set targetSdkVersion = 35, handle edge-to-edge layouts natively, and replace deprecated BackHandler calls.',
    codeComparison: {
      badCode: `// build.gradle.kts (REJECTED in 2026):
android {
    compileSdk = 34
    defaultConfig {
        targetSdk = 34
    }
}`,
      goodCode: `// build.gradle.kts (2026 MANDATORY):
android {
    compileSdk = 35
    defaultConfig {
        targetSdk = 35
    }
}`,
    },
    policyReference: 'Google Play Target API Level Policy 2026',
  },
  {
    id: 'rej-4',
    category: 'Data Safety',
    title: 'Undisclosed Third-Party SDK Data Collection',
    severity: 'High',
    reasonSummary: 'Reviewers detect analytics, advertising, or crash reporting SDKs (AdMob, Firebase, Unity Analytics) collecting device IDs without Data Safety disclosure.',
    badPractice: 'Selecting "My app does not collect user data" on Data Safety form while embedding AdMob or Adjust SDK.',
    correctSolution: 'Cross-reference SDK documentation (e.g. Google Mobile Ads Data Safety guide) and accurately list Advertising ID, Crash Logs, and Diagnostics.',
    policyReference: 'Google Play Data Safety Declaration Standard',
  },
  {
    id: 'rej-5',
    category: 'Permissions',
    title: 'Missing Reviewer Login Credentials or IP Geoblocking',
    severity: 'High',
    reasonSummary: 'Google Play reviewers cannot log into the app because test credentials expired, require SMS 2FA, or test servers block foreign review IPs.',
    badPractice: 'Providing a test username but forgetting to bypass OTP SMS codes or blocking access outside domestic country IP ranges.',
    correctSolution: 'Provide a permanent test account with static credentials and a universal OTP code (e.g. 123456) in "App Access" within Play Console.',
    policyReference: 'Play Console App Access Guidelines',
  },
  {
    id: 'rej-6',
    category: 'Policy',
    title: 'Missing In-App / Web Account Deletion Link',
    severity: 'High',
    reasonSummary: 'Apps allowing account creation must provide an easily discoverable in-app account deletion path AND a public web deletion URL.',
    badPractice: 'Offering account registration but forcing users to email customer support for account deletion.',
    correctSolution: 'Provide a self-service "Delete Account" button in user settings and submit a public web URL for data deletion requests.',
    policyReference: 'User Data - Account Deletion Policy',
  },
];

interface MistakesPreventionProps {
  onSelectView: (view: ViewMode) => void;
}

export const MistakesPrevention: React.FC<MistakesPreventionProps> = ({ onSelectView }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [verifiedIds, setVerifiedIds] = useState<Record<string, boolean>>({});

  const toggleVerify = (id: string) => {
    setVerifiedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categories = ['All', 'Testing', 'Technical', 'Data Safety', 'Permissions', 'Policy'];

  const filteredMistakes =
    activeCategory === 'All'
      ? REJECTION_MISTAKES
      : REJECTION_MISTAKES.filter((m) => m.category === activeCategory);

  const totalVerified = Object.values(verifiedIds).filter(Boolean).length;

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold mb-4"
        >
          <ShieldAlert className="w-3.5 h-3.5 text-red-400" />
          <span>Top Rejection Prevention Hub 2026</span>
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
          Google Play Rejection Prevention
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
          Learn why 68% of initial Android app submissions get rejected in Play Console—and how to fix them before review.
        </p>
      </div>

      {/* Progress & Category Filter */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-thin max-w-full">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-red-600 text-white shadow-md shadow-red-500/20'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold text-zinc-400">
          <span>Audited Protection:</span>
          <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
            {totalVerified} of {REJECTION_MISTAKES.length} Verified
          </span>
        </div>
      </div>

      {/* Mistakes Card Grid */}
      <div className="space-y-8">
        {filteredMistakes.map((mistake) => {
          const isVerified = !!verifiedIds[mistake.id];
          return (
            <Card
              key={mistake.id}
              className={`p-6 sm:p-8 space-y-6 transition-all duration-300 border ${
                isVerified
                  ? 'border-emerald-500/40 bg-emerald-950/10'
                  : 'border-zinc-200 dark:border-zinc-800'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 shrink-0">
                    <AlertOctagon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                        {mistake.category}
                      </span>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                        {mistake.severity} Severity
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                      {mistake.title}
                    </h2>
                  </div>
                </div>

                <Button
                  variant={isVerified ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => toggleVerify(mistake.id)}
                  className={isVerified ? 'bg-emerald-600 hover:bg-emerald-500 border-0 text-white font-bold' : ''}
                >
                  {isVerified ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-1.5 text-white" />
                      Audited & Safe
                    </>
                  ) : (
                    'Mark as Verified'
                  )}
                </Button>
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-medium">
                {mistake.reasonSummary}
              </p>

              {/* Bad vs Good Breakdown */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-red-400 uppercase tracking-wider">
                    <XCircle className="w-4 h-4" />
                    Common Rejection Trap
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {mistake.badPractice}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    2026 Compliant Solution
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {mistake.correctSolution}
                  </p>
                </div>
              </div>

              {/* Optional Code Snippet comparison */}
              {mistake.codeComparison && (
                <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-zinc-400 uppercase tracking-wider">
                    <Code className="w-4 h-4 text-blue-400" />
                    Code Comparison
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-red-400 font-bold block mb-1">REJECTED CODE:</span>
                      <pre className="text-xs font-mono text-red-300 p-3 rounded-lg bg-zinc-900 border border-red-500/20 overflow-x-auto scrollbar-thin">
                        <code>{mistake.codeComparison.badCode}</code>
                      </pre>
                    </div>

                    <div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold block mb-1">2026 APPROVED CODE:</span>
                      <pre className="text-xs font-mono text-emerald-300 p-3 rounded-lg bg-zinc-900 border border-emerald-500/20 overflow-x-auto scrollbar-thin">
                        <code>{mistake.codeComparison.goodCode}</code>
                      </pre>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-2 flex items-center justify-between text-xs text-zinc-500 font-medium border-t border-zinc-200 dark:border-zinc-800">
                <span>Official Policy Reference: <strong className="text-zinc-400">{mistake.policyReference}</strong></span>
                <Button variant="ghost" size="sm" onClick={() => onSelectView('guide')} className="text-xs text-blue-400">
                  Read Step Guide <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};
