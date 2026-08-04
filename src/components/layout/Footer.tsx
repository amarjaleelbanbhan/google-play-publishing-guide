import React from 'react';
import { Sparkles, Github, ShieldCheck, Heart } from 'lucide-react';
import { ViewMode } from '../../types/guide';

export interface FooterProps {
  onSelectView: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectView }) => {
  return (
    <footer className="w-full bg-zinc-900 text-zinc-400 border-t border-zinc-800 text-xs py-12 px-4 sm:px-6 lg:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-zinc-800">
        {/* Brand Column */}
        <div className="space-y-3 md:col-span-1">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-base text-white">Play Publish 2026</span>
          </div>
          <p className="text-zinc-400 leading-relaxed text-xs">
            Open source production guide & interactive developer handbook for navigating Google Play Console policies, API 35+, 16 KB page alignment, and 14-day closed testing.
          </p>
          <div className="flex items-center gap-2 pt-1 text-[11px] text-emerald-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Updated for 2026 Developer Program Policies</span>
          </div>
        </div>

        {/* Navigation Column */}
        <div>
          <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Guide Navigation</h4>
          <ul className="space-y-2">
            <li>
              <button onClick={() => onSelectView('guide')} className="hover:text-white transition-colors cursor-pointer">
                Full 26-Step Publishing Guide
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('checklist')} className="hover:text-white transition-colors cursor-pointer">
                Interactive Pre-Launch Checklist
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('tools')} className="hover:text-white transition-colors cursor-pointer">
                Policy & 16KB Alignment Tools
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('resources')} className="hover:text-white transition-colors cursor-pointer">
                Official Play Console Links
              </button>
            </li>
            <li>
              <button onClick={() => onSelectView('faq')} className="hover:text-white transition-colors cursor-pointer">
                Developer FAQs & Policy Search
              </button>
            </li>
          </ul>
        </div>

        {/* Policy Highlights Column */}
        <div>
          <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Key 2026 Rules</h4>
          <ul className="space-y-2 text-zinc-400">
            <li>Target SDK Level 35 (Android 15)</li>
            <li>16 KB Page Size C/C++ Alignment</li>
            <li>14-Day Closed Testing (20 Testers)</li>
            <li>In-App & Web Account Deletion Link</li>
            <li>Android Vitals Crash Rate &lt; 1.09%</li>
          </ul>
        </div>

        {/* Repository Column */}
        <div>
          <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-wider">Open Source</h4>
          <p className="mb-3 leading-relaxed">
            Maintained on GitHub under MIT License. Contributions and policy updates welcome.
          </p>
          <a
            href="https://github.com/amarjaleelbanbhan/google-play-publishing-guide"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-medium transition-colors border border-zinc-700 text-xs"
          >
            <Github className="w-4 h-4" />
            <span>View on GitHub</span>
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px]">
        <div>
          © 2026 Google Play Publishing Guide. Not affiliated with Google LLC. Built for Android developers worldwide.
        </div>
        <div className="flex items-center gap-1 text-zinc-400">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          <span>for the Android Community</span>
        </div>
      </div>
    </footer>
  );
};
