import React from 'react';
import { motion } from 'motion/react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import {
  ShieldCheck,
  Cpu,
  Users,
  Activity,
  FileCheck2,
  Lock,
  Layers,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { ViewMode } from '../../types/guide';

export interface FeatureGridProps {
  onSelectView: (view: ViewMode) => void;
}

export const FeatureGrid: React.FC<FeatureGridProps> = ({ onSelectView }) => {
  const features = [
    {
      title: 'Target SDK Level 35 (Android 15)',
      description: 'Mandatory target API level enforcement for 2025/2026 submissions. Complete migration steps for edge-to-edge rendering and system insets.',
      icon: <ShieldCheck className="w-6 h-6 text-blue-500" />,
      badge: 'API 35',
      badgeColor: 'blue' as const,
      glow: 'blue' as const,
    },
    {
      title: '16 KB Memory Page Size Alignment',
      description: 'Native C/C++ libraries (.so) must support 16 KB page alignment for 64-bit devices. Includes CMake flags, NDK r27, and objdump verification commands.',
      icon: <Cpu className="w-6 h-6 text-emerald-500" />,
      badge: '16 KB Page Rule',
      badgeColor: 'emerald' as const,
      glow: 'emerald' as const,
    },
    {
      title: '14-Day 20-Tester Mandatory Requirement',
      description: 'For personal developer accounts created after Nov 2023. Step-by-step strategy to recruit 20 testers, manage opt-ins, and apply for production access.',
      icon: <Users className="w-6 h-6 text-amber-500" />,
      badge: 'Personal Accounts',
      badgeColor: 'amber' as const,
      glow: 'amber' as const,
    },
    {
      title: 'Data Safety & External Account Deletion',
      description: 'Avoid store suspensions. Step-by-step questionnaire guide and mandatory public web link setup for user account and data deletion requests.',
      icon: <Lock className="w-6 h-6 text-rose-500" />,
      badge: 'Mandatory Policy',
      badgeColor: 'rose' as const,
      glow: 'rose' as const,
    },
    {
      title: 'Android Vitals Threshold Enforcement',
      description: 'Monitor core user-perceived crash rates (<1.09%) and ANR rates (<0.47%) to protect Play Store search positioning and recommendation rankings.',
      icon: <Activity className="w-6 h-6 text-purple-500" />,
      badge: 'Vitals & Quality',
      badgeColor: 'purple' as const,
      glow: 'purple' as const,
    },
    {
      title: 'Interactive Pre-Launch Checklist',
      description: 'Track progress locally across 26 steps. Export audit reports to JSON or Markdown, set custom notes, and jump directly to guide instructions.',
      icon: <FileCheck2 className="w-6 h-6 text-cyan-500" />,
      badge: 'Local State & Export',
      badgeColor: 'cyan' as const,
      glow: 'cyan' as const,
    },
  ];

  return (
    <section className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="blue" className="mb-3">
            Core Publishing Architecture
          </Badge>
          <h2 className="text-3xl sm:text-5xl font-black text-zinc-900 dark:text-white tracking-tight">
            Designed for Modern Google Play Console Standards
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
            Everything you need to navigate Google Play Developer policies, technical builds, age ratings, and staged rollouts in one interactive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <Card glowColor={item.glow} className="h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800/80 border border-zinc-200/80 dark:border-zinc-700/60 group-hover:scale-110 transition-transform">
                      {item.icon}
                    </div>
                    <Badge variant={item.badgeColor}>{item.badge}</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectView('guide')}
                  className="w-full mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/60 flex items-center justify-between text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
                >
                  <span>Read step guidelines</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
