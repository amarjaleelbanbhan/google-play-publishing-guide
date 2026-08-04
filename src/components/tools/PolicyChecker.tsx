import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { CodeBlock } from '../ui/CodeBlock';
import {
  ShieldCheck,
  Cpu,
  Terminal,
  CheckCircle2,
  AlertTriangle,
  Info,
  Copy,
} from 'lucide-react';

export const PolicyChecker: React.FC = () => {
  const [nativeLibs, setNativeLibs] = useState<string>('libapp.so, libsqlite.so');
  const [ndkVersion, setNdkVersion] = useState<string>('r27');
  const [targetSdk, setTargetSdk] = useState<number>(35);

  const isApi35Pass = targetSdk >= 35;
  const isNdkPass = ndkVersion === 'r27' || ndkVersion === 'r28';

  const cmakeSnippet = `# CMakeLists.txt (Android 15 - 16 KB Page Size Linker Flag)
target_link_libraries(
    your-native-lib
    "-Wl,-z,max-page-size=16384"
)`;

  const readelfSnippet = `# Verify 16 KB ELF Alignment on Linux / Mac Terminal
llvm-readelf -l build/libyourlibrary.so | grep LOAD

# Output MUST show Alignment of 0x4000 (16384 bytes = 16 KB):
# LOAD           0x000000 0x0000000000000000 ... R E  0x4000`;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-3">
        <Badge variant="emerald" icon={<Cpu className="w-3.5 h-3.5" />}>
          Technical Policy Audit Suite
        </Badge>
        <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          16 KB Page Size & Target SDK 35 Validator
        </h1>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Verify C/C++ shared library alignment flags, Target API 35 compliance, and terminal diagnostic commands.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tool Card 1: Target SDK 35 Audit */}
        <Card hoverEffect={false} className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-blue-500" />
              <span>Target SDK Level Checker</span>
            </h2>
            <Badge variant={isApi35Pass ? 'emerald' : 'rose'}>
              {isApi35Pass ? 'Passes 2026 Rule' : 'Fails API 35 Requirement'}
            </Badge>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block font-bold text-zinc-700 dark:text-zinc-300">
              Select App targetSdkVersion:
            </label>
            <input
              type="number"
              value={targetSdk}
              onChange={(e) => setTargetSdk(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-sm font-bold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {isApi35Pass ? (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Target SDK {targetSdk} meets Google Play 2025/2026 policy requirements.</span>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Target SDK {targetSdk} is below API 35. You will be blocked from uploading new App Bundles.</span>
            </div>
          )}

          <div className="text-xs text-zinc-500 leading-relaxed">
            Note: Android 15 (API 35) requires edge-to-edge layout handling and updated foreground service disclosures.
          </div>
        </Card>

        {/* Tool Card 2: 16 KB Page Size Linker Config */}
        <Card hoverEffect={false} className="space-y-4">
          <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-3">
            <h2 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-emerald-500" />
              <span>16 KB Memory Page Alignment</span>
            </h2>
            <Badge variant="purple">Android 15 NDK</Badge>
          </div>

          <div className="space-y-3 text-xs">
            <label className="block font-bold text-zinc-700 dark:text-zinc-300">
              NDK Version:
            </label>
            <select
              value={ndkVersion}
              onChange={(e) => setNdkVersion(e.target.value)}
              className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="r27">NDK r27 / r28 (Default 16 KB Support)</option>
              <option value="r26">NDK r26 (Requires explicit max-page-size flag)</option>
              <option value="legacy">NDK r25 or older (Unsafe 4 KB default)</option>
            </select>
          </div>

          {ndkVersion === 'legacy' ? (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-600 dark:text-rose-400 flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>Legacy NDKs compile 4 KB aligned shared libraries. Upgrade NDK to r27+ to prevent 64-bit device crashes!</span>
            </div>
          ) : (
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-600 dark:text-emerald-400 flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <span>NDK {ndkVersion} supports 16 KB memory page size alignment for Android 15.</span>
            </div>
          )}
        </Card>
      </div>

      {/* Code snippets section */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
          <Terminal className="w-5 h-5 text-blue-500" />
          <span>Copyable Build Configurations & Terminal Commands</span>
        </h3>

        <CodeBlock code={cmakeSnippet} language="cmake" filename="CMakeLists.txt" note="CMake linker flag for 16 KB page size" />
        <CodeBlock code={readelfSnippet} language="bash" filename="Terminal Command" note="Run readelf on Linux/Mac to inspect ELF segment alignment" />
      </div>
    </div>
  );
};
