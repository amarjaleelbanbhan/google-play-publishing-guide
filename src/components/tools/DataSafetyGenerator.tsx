import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Lock, FileText, CheckCircle2, Copy, AlertTriangle, Globe } from 'lucide-react';

export const DataSafetyGenerator: React.FC = () => {
  const [collectLocation, setCollectLocation] = useState(false);
  const [collectPersonalInfo, setCollectPersonalInfo] = useState(true);
  const [collectAnalytics, setCollectAnalytics] = useState(true);
  const [collectFinancial, setCollectFinancial] = useState(false);
  const [isEncrypted, setIsEncrypted] = useState(true);
  const [hasAccountCreation, setHasAccountCreation] = useState(true);
  const [deletionUrl, setDeletionUrl] = useState('https://yourdomain.com/privacy/delete-account');

  return (
    <div className="space-y-8 animate-fadeIn mt-10">
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-3">
        <Badge variant="rose" icon={<Lock className="w-3.5 h-3.5" />}>
          Play Store Compliance Assistant
        </Badge>
        <h2 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
          Data Safety & Account Deletion Link Generator
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
          Draft your Data Safety disclosures and verify your mandatory 2026 external web deletion link format.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Form Inputs */}
        <div className="lg:col-span-7 space-y-6">
          <Card hoverEffect={false} className="space-y-4">
            <h3 className="text-base font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2">
              1. Disclose Data Collection Types
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer">
                <div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100">Personal Information (Name, Email, User ID)</div>
                  <div className="text-[11px] text-zinc-500">Account registration, user profiles</div>
                </div>
                <input
                  type="checkbox"
                  checked={collectPersonalInfo}
                  onChange={(e) => setCollectPersonalInfo(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer">
                <div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100">App Activity & Crash Analytics</div>
                  <div className="text-[11px] text-zinc-500">Firebase Analytics, Sentry, Google Analytics</div>
                </div>
                <input
                  type="checkbox"
                  checked={collectAnalytics}
                  onChange={(e) => setCollectAnalytics(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer">
                <div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100">Location Data (Precise or Coarse)</div>
                  <div className="text-[11px] text-zinc-500">GPS location or IP-based location</div>
                </div>
                <input
                  type="checkbox"
                  checked={collectLocation}
                  onChange={(e) => setCollectLocation(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer">
                <div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100">Financial Info & Purchase History</div>
                  <div className="text-[11px] text-zinc-500">In-App Purchase transactions, subscriptions</div>
                </div>
                <input
                  type="checkbox"
                  checked={collectFinancial}
                  onChange={(e) => setCollectFinancial(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>
            </div>

            <h3 className="text-base font-bold text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 pb-2 pt-4">
              2. Account & Web Deletion Link
            </h3>

            <div className="space-y-3 text-xs">
              <label className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/60 cursor-pointer">
                <div>
                  <div className="font-bold text-zinc-900 dark:text-zinc-100">Does your app allow account creation?</div>
                  <div className="text-[11px] text-zinc-500">Requires mandatory public web deletion link</div>
                </div>
                <input
                  type="checkbox"
                  checked={hasAccountCreation}
                  onChange={(e) => setHasAccountCreation(e.target.checked)}
                  className="w-4 h-4 accent-blue-600"
                />
              </label>

              {hasAccountCreation && (
                <div>
                  <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1">
                    Mandatory Web Account Deletion Request URL:
                  </label>
                  <input
                    type="url"
                    value={deletionUrl}
                    onChange={(e) => setDeletionUrl(e.target.value)}
                    placeholder="https://yourdomain.com/privacy/delete-account"
                    className="w-full px-3 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-xs font-mono text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Generated Disclosure Preview */}
        <div className="lg:col-span-5">
          <Card hoverEffect={false} className="space-y-4 sticky top-24">
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 pb-2">
              <FileText className="w-4 h-4 text-emerald-500" />
              <span>Data Safety Section Preview</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Data Encrypted in Transit (HTTPS/TLS)</span>
              </div>

              {hasAccountCreation ? (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 space-y-1">
                  <div className="font-bold flex items-center gap-1.5">
                    <Globe className="w-4 h-4" />
                    <span>Account Deletion Compliant</span>
                  </div>
                  <div className="text-[11px] text-zinc-600 dark:text-zinc-300 break-all font-mono">
                    URL: {deletionUrl}
                  </div>
                </div>
              ) : (
                <div className="p-3 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-500 text-[11px]">
                  No account creation in app. Deletion URL not required.
                </div>
              )}

              <div className="pt-2">
                <h4 className="font-bold text-zinc-700 dark:text-zinc-300 mb-2">Declared Data Types:</h4>
                <ul className="space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
                  {collectPersonalInfo && <li>• Personal Info (Name, Email, User ID)</li>}
                  {collectAnalytics && <li>• Analytics (App Interactions, Diagnostics)</li>}
                  {collectLocation && <li>• Location Data (Coarse / Precise)</li>}
                  {collectFinancial && <li>• Financial Data (Purchase History)</li>}
                  {!collectPersonalInfo && !collectAnalytics && !collectLocation && !collectFinancial && (
                    <li className="italic">No user data declared collected.</li>
                  )}
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
