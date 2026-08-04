import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Terminal,
  Copy,
  Check,
  ShieldCheck,
  Cpu,
  FileCode,
  Smartphone,
  Sparkles,
  ExternalLink,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface CommandCategory {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  commands: {
    label: string;
    code: string;
    explanation: string;
  }[];
}

const TOOLKIT_CATEGORIES: CommandCategory[] = [
  {
    id: '16kb-alignment',
    title: '16 KB Page Alignment Checks',
    icon: <Cpu className="w-5 h-5 text-purple-400" />,
    description: 'Verify C/C++ native shared objects (.so files) comply with Android 15 (API 35) memory alignment.',
    commands: [
      {
        label: 'Check Native .so Alignment with Linux objdump',
        code: `objdump -p app/src/main/jniLibs/arm64-v8a/libexample.so | grep LOAD`,
        explanation: 'Expected output must show ALIGN 2**14 (16384). If ALIGN is 2**12 (4096), recompile with NDK v27+.',
      },
      {
        label: 'Check Alignment inside AAB or APK package',
        code: `unzip -q app-release.apk -d apk_extracted
readelf -l apk_extracted/lib/arm64-v8a/*.so | grep LOAD`,
        explanation: 'Extracts all bundled native shared libraries and verifies segment alignment in one step.',
      },
      {
        label: 'CMake / Android.mk Linker Flag for 16 KB',
        code: `# In CMakeLists.txt:
target_link_options(your_native_target PRIVATE "-Wl,-z,max-page-size=16384")`,
        explanation: 'Forces the C++ linker to align page boundaries to 16 KB (16384 bytes).',
      },
    ],
  },
  {
    id: 'signing-keystore',
    title: 'App Signing & Keystore Tools',
    icon: <ShieldCheck className="w-5 h-5 text-emerald-400" />,
    description: 'Generate production upload keys and verify Play App Signing SHA-256 fingerprints.',
    commands: [
      {
        label: 'Generate Release Keystore (RSA 4096-bit)',
        code: `keytool -genkeypair -v -keystore my-upload-key.jks -keyalg RSA -keysize 4096 -validity 10000 -alias upload`,
        explanation: 'Creates a 4096-bit RSA keystore valid for 10,000 days required for Play Console upload keys.',
      },
      {
        label: 'Extract SHA-256 Fingerprint for Google Play Console',
        code: `keytool -list -v -keystore my-upload-key.jks -alias upload`,
        explanation: 'Displays the SHA-1, SHA-256, and MD5 fingerprints required for Google OAuth & Firebase Console setup.',
      },
      {
        label: 'Verify AAB Alignment & Signature with apksigner',
        code: `apksigner verify --verbose --print-certs app-release.apk`,
        explanation: 'Validates APK Scheme v2/v3 signatures and confirms Play Store verification requirements.',
      },
    ],
  },
  {
    id: 'aapt2-manifest',
    title: 'AAPT2 & Target SDK 35 Audit',
    icon: <FileCode className="w-5 h-5 text-blue-400" />,
    description: 'Inspect AndroidManifest.xml and verify targetSdkVersion 35 compiled outputs without installing.',
    commands: [
      {
        label: 'Dump Badging Details with AAPT2',
        code: `aapt2 dump badging app-release.apk | grep targetSdkVersion`,
        explanation: 'Confirms targetSdkVersion:"35" and verifies required permissions declared in AndroidManifest.',
      },
      {
        label: 'Check Declared Foreground Service Types',
        code: `aapt2 dump xmltree --file AndroidManifest.xml app-release.apk | grep foregroundServiceType`,
        explanation: 'Ensures all foreground services explicitly specify a valid 2026 type (e.g. dataSync, mediaPlayback).',
      },
    ],
  },
  {
    id: 'bundletool-adb',
    title: 'Bundletool & ADB Testing Commands',
    icon: <Smartphone className="w-5 h-5 text-amber-400" />,
    description: 'Test Android App Bundles (.aab) locally before uploading to Play Console.',
    commands: [
      {
        label: 'Convert AAB to APKS Set via Bundletool',
        code: `java -jar bundletool-all.jar build-apks --bundle=app-release.aab --output=app.apks --mode=default`,
        explanation: 'Generates device-specific split APKs to test dynamic delivery on real devices.',
      },
      {
        label: 'Install APKS to Connected Test Device',
        code: `java -jar bundletool-all.jar install-apks --apks=app.apks`,
        explanation: 'Installs the split APK set directly to connected physical phones or emulators via ADB.',
      },
      {
        label: 'Simulate 16 KB Page Size in Android 15 Emulator',
        code: `adb shell getconf PAGE_SIZE`,
        explanation: 'Returns 16384 on 16 KB aligned Android 15 emulators (x86_64 / arm64).',
      },
    ],
  },
];

export const DeveloperToolkit: React.FC = () => {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  return (
    <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold mb-4"
        >
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Android CLI & Terminal Toolkit 2026</span>
        </motion.div>
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-white">
          Developer Command Center
        </h1>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
          Essential command-line snippets for 16 KB page size verification, target SDK 35 auditing, keystore signing, and bundletool testing.
        </p>
      </div>

      {/* Grid of Command Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {TOOLKIT_CATEGORIES.map((category) => (
          <Card key={category.id} className="p-6 sm:p-8 space-y-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-xl bg-zinc-800 border border-zinc-700">
                  {category.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold text-zinc-900 dark:text-white">
                    {category.title}
                  </h2>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-6 font-medium">
                {category.description}
              </p>

              <div className="space-y-4">
                {category.commands.map((cmd, idx) => {
                  const isCopied = copiedCode === cmd.code;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 space-y-2 group relative"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-zinc-300">{cmd.label}</span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleCopy(cmd.code)}
                          className="h-7 text-xs px-2 text-zinc-400 hover:text-white"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                              <span className="text-emerald-400">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 mr-1" />
                              <span>Copy</span>
                            </>
                          )}
                        </Button>
                      </div>

                      <pre className="text-xs font-mono text-blue-300 overflow-x-auto p-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800/80 scrollbar-thin">
                        <code>{cmd.code}</code>
                      </pre>

                      <p className="text-[11px] text-zinc-500 leading-relaxed font-sans">
                        {cmd.explanation}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Pro-Tip Box */}
      <Card variant="gradient" className="p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center sm:text-left">
          <h3 className="text-lg font-bold text-white flex items-center justify-center sm:justify-start gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            Need Automated CI/CD Play Store Publishing Scripts?
          </h3>
          <p className="text-xs sm:text-sm text-zinc-300">
            Combine fastlane or Gradle Publisher Plugin with service account JSON keys for zero-touch uploads.
          </p>
        </div>
        <a
          href="https://developer.android.com/studio/build/building-cmdline"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Button variant="primary" className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs">
            Android CLI Docs <ExternalLink className="w-3.5 h-3.5 ml-1.5" />
          </Button>
        </a>
      </Card>
    </div>
  );
};
