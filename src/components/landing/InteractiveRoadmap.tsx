import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Terminal,
  Users,
  Layers,
  Sparkles,
  PlayCircle,
  FileText,
  Rocket,
  Activity,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { ViewMode } from '../../types/guide';

interface RoadmapStage {
  id: string;
  stageNumber: number;
  title: string;
  subtitle: string;
  duration: string;
  badge: string;
  badgeColor: string;
  icon: React.ReactNode;
  summary: string;
  keyActionItems: string[];
  consoleTasks: string[];
  criticalRule2026: string;
}

const ROADMAP_STAGES: RoadmapStage[] = [
  {
    id: 'stage-1',
    stageNumber: 1,
    title: 'Architecture & Target API 35',
    subtitle: 'Prepare your Android codebase for August 2026 mandates',
    duration: '1-3 Days',
    badge: 'Mandatory API 35',
    badgeColor: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
    icon: <Layers className="w-5 h-5 text-blue-400" />,
    summary: 'Upgrade targetSdkVersion to 35 (Android 15) in build.gradle.kts and update edge-to-edge layout APIs.',
    keyActionItems: [
      'Set targetSdkVersion = 35 and compileSdkVersion = 35 in app-level build.gradle',
      'Replace deprecated OnBackPressedCallback logic with Predictive Back Gesture API',
      'Adopt enableEdgeToEdge() for full-screen transparent status bar compliance',
    ],
    consoleTasks: ['Ensure D-U-N-S number matches legal developer name in Google Developer Profile'],
    criticalRule2026: 'Google Play rejects new app submissions and updates targeting API Level 34 or below.',
  },
  {
    id: 'stage-2',
    stageNumber: 2,
    title: '16 KB Page Alignment',
    subtitle: 'Verify C/C++ native shared libraries (.so files)',
    duration: '1 Day',
    badge: 'Hardware Memory Standard',
    badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
    icon: <Terminal className="w-5 h-5 text-purple-400" />,
    summary: 'Recompile native binaries with 16 KB ELF alignment to prevent crashes on high-memory ARM64 devices.',
    keyActionItems: [
      'Run objdump -p libexample.so | grep LOAD to verify ALIGN=2**14 (16384)',
      'Update NDK to v27+ or pass -Wl,-z,max-page-size=16384 to C++ linker',
      'Audit third-party native SDKs (OpenCV, FFmpeg, Realm) for 16 KB binaries',
    ],
    consoleTasks: ['Upload test APK to internal testing track to check automated Pre-Launch report diagnostics'],
    criticalRule2026: 'Apps with 4 KB-only native libraries will fail automated Play Console verification.',
  },
  {
    id: 'stage-3',
    stageNumber: 3,
    title: 'Closed Testing Track (14-Day Rule)',
    subtitle: 'Pass the 20-tester continuous opt-in requirement',
    duration: '14 Consecutive Days',
    badge: 'Personal Accounts Mandate',
    badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    icon: <Users className="w-5 h-5 text-amber-400" />,
    summary: 'Personal developer accounts created after Nov 2023 must run a closed test with 20+ testers continuously opted-in for 14 days.',
    keyActionItems: [
      'Invite 25+ real Android users to opt-in via Google Group or opt-in URL link',
      'Collect real user feedback via Play Console internal feedback channel',
      'Publish at least 1 update during the 14-day window to show active maintenance',
    ],
    consoleTasks: ['Monitor the 14-day countdown banner on the Play Console Dashboard daily'],
    criticalRule2026: 'If active opted-in testers fall below 20, the 14-day counter resets automatically!',
  },
  {
    id: 'stage-4',
    stageNumber: 4,
    title: 'Data Safety & Privacy Declarations',
    subtitle: 'Disclose data collection and link privacy policies',
    duration: '1 Day',
    badge: 'Legal & FTC Standard',
    badgeColor: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    summary: 'Complete the Data Safety questionnaire reflecting all first-party and third-party SDK (AdMob, Firebase) data practices.',
    keyActionItems: [
      'Map location, device ID, user info, and financial data fields accurately',
      'Host an accessible HTTPS Privacy Policy detailing data retention and deletion',
      'Provide an in-app OR web URL for account deletion (Delete Account URL mandate)',
    ],
    consoleTasks: ['Complete the Government Apps, Financial Features, and Health Connect declarations if applicable'],
    criticalRule2026: 'Inaccurate Data Safety forms lead to immediate app removal and Play Console strikes.',
  },
  {
    id: 'stage-5',
    stageNumber: 5,
    title: 'Store Listing & Android App Bundle (AAB)',
    subtitle: 'Upload sign-ready release AAB and graphics',
    duration: '1 Day',
    badge: 'Storefront Readiness',
    badgeColor: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    icon: <FileText className="w-5 h-5 text-cyan-400" />,
    summary: 'Build a signed Android App Bundle (.aab) with Play App Signing enabled and upload high-res store assets.',
    keyActionItems: [
      'Generate production keystore and configure Play App Signing upload key',
      'Upload 512x512 PNG app icon, 1024x500 feature graphic, and at least 4 phone screenshots',
      'Write compelling, compliant short (80 char) and full (4000 char) store descriptions',
    ],
    consoleTasks: ['Select content ratings via IARC questionnaire and define target audience age groups'],
    criticalRule2026: 'APK uploads are deprecated for store listings; signed .aab format is mandatory.',
  },
  {
    id: 'stage-6',
    stageNumber: 6,
    title: 'Production Review & Approval',
    subtitle: 'Submit release for Google Play human & automated review',
    duration: '3-7 Business Days',
    badge: 'Automated + Human QA',
    badgeColor: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
    icon: <Rocket className="w-5 h-5 text-indigo-400" />,
    summary: 'Submit your production rollout. Provide reviewer credentials if your app requires login.',
    keyActionItems: [
      'Provide valid active test credentials (username/password/OTP bypass) for reviewers',
      'Ensure test servers remain online 24/7 without IP geoblocking',
      'Check Pre-Launch report for native crashes, layout cutoffs, or ANRs',
    ],
    consoleTasks: ['Click "Send 14 changes for review" to lock in production submission'],
    criticalRule2026: 'Reviewers will reject apps instantly if demo login credentials fail or throw network timeouts.',
  },
  {
    id: 'stage-7',
    stageNumber: 7,
    title: 'Staggered Rollout & Android Vitals',
    subtitle: 'Monitor user metrics and maintain stability',
    duration: 'Ongoing',
    badge: 'Vitals Compliance',
    badgeColor: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    icon: <Activity className="w-5 h-5 text-rose-400" />,
    summary: 'Release via 10% → 25% → 50% → 100% phased rollout while monitoring crash rate and user feedback.',
    keyActionItems: [
      'Keep crash rate below 1.09% and ANR rate below 0.47% (bad behavior threshold)',
      'Respond to user reviews within 48 hours to preserve store ranking',
      'Schedule quarterly updates for compliance with annual Android SDK rollouts',
    ],
    consoleTasks: ['Use Managed Publishing mode for controlled release timing across global markets'],
    criticalRule2026: 'Exceeding Android Vitals bad behavior thresholds reduces search visibility by up to 70%.',
  },
];

interface InteractiveRoadmapProps {
  onSelectView: (view: ViewMode) => void;
}

export const InteractiveRoadmap: React.FC<InteractiveRoadmapProps> = ({ onSelectView }) => {
  const [activeStageId, setActiveStageId] = useState<string>('stage-3');

  const activeStage = ROADMAP_STAGES.find((s) => s.id === activeStageId) || ROADMAP_STAGES[0];

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>Interactive 2026 Publishing Roadmap</span>
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
          The Android Release Journey
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
          From target API Level 35 setup to live Android Vitals monitoring. Follow this 7-stage roadmap to avoid Play Console rejections.
        </p>
      </div>

      {/* Timeline Steps Selector Bar */}
      <div className="relative mb-12 overflow-x-auto pb-4 scrollbar-thin">
        <div className="flex items-center justify-between min-w-[768px] border-b border-zinc-200 dark:border-zinc-800 px-4">
          {ROADMAP_STAGES.map((stage) => {
            const isActive = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`flex flex-col items-center group relative pb-4 px-2 transition-all cursor-pointer ${
                  isActive ? 'text-blue-500' : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-110'
                      : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-400 group-hover:bg-zinc-200 dark:group-hover:bg-zinc-700'
                  }`}
                >
                  {stage.stageNumber}
                </div>
                <span className="mt-2 text-xs font-semibold whitespace-nowrap max-w-[110px] truncate text-center">
                  {stage.title}
                </span>
                <span className="text-[10px] text-zinc-500 font-medium">{stage.duration}</span>

                {/* Active Underline indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeRoadmapTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Stage Detail Card Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          {/* Main Info Box */}
          <div className="lg:col-span-7 space-y-6">
            <Card variant="default" className="p-6 sm:p-8 relative overflow-hidden">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-zinc-800 border border-zinc-700">
                    {activeStage.icon}
                  </div>
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-blue-500">
                      Stage {activeStage.stageNumber} of 7
                    </span>
                    <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                      {activeStage.title}
                    </h2>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${activeStage.badgeColor}`}>
                  {activeStage.badge}
                </span>
              </div>

              <p className="text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed mb-6 font-medium">
                {activeStage.summary}
              </p>

              {/* Action Items List */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  Technical Action Items
                </h3>
                <ul className="space-y-2.5">
                  {activeStage.keyActionItems.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Console Tasks */}
              <div className="mt-6 pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-2">
                  <PlayCircle className="w-4 h-4 text-blue-400" />
                  Google Play Console Action
                </h3>
                {activeStage.consoleTasks.map((task, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
                    {task}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Critical Rule & Quick Actions Box */}
          <div className="lg:col-span-5 space-y-6">
            <Card variant="gradient" className="p-6 border border-amber-500/30">
              <div className="flex items-center gap-3 mb-3 text-amber-400">
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <h3 className="font-bold text-sm uppercase tracking-wide">2026 Enforcement Alert</h3>
              </div>
              <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed">
                {activeStage.criticalRule2026}
              </p>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-sm text-zinc-900 dark:text-white flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                Estimated Timeline
              </h3>
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
                <span className="text-zinc-500">Stage Duration</span>
                <span className="text-blue-500 font-bold">{activeStage.duration}</span>
              </div>

              <div className="pt-2 space-y-2">
                <Button
                  variant="primary"
                  className="w-full justify-center text-xs font-bold"
                  onClick={() => onSelectView('guide')}
                >
                  Explore Detailed Step Guide <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-center text-xs font-semibold"
                  onClick={() => onSelectView('simulator')}
                >
                  Run Launch Readiness Simulator
                </Button>
              </div>
            </Card>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
