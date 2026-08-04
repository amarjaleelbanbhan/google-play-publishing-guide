import React from 'react';
import { ViewMode } from '../../types/guide';
import {
  BookOpen,
  CheckSquare,
  Search,
  Moon,
  Sun,
  Github,
  Menu,
  Sparkles,
  ShieldCheck,
  Library,
  HelpCircle,
} from 'lucide-react';
import { Button } from '../ui/Button';

export interface NavbarProps {
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenSearch: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  checklistProgress: number;
  onOpenMobileMenu: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onSelectView,
  onOpenSearch,
  theme,
  onToggleTheme,
  checklistProgress,
  onOpenMobileMenu,
}) => {
  const navItems: { view: ViewMode; label: string; icon: React.ReactNode }[] = [
    { view: 'guide', label: 'Guide', icon: <BookOpen className="w-4 h-4" /> },
    { view: 'checklist', label: 'Checklist', icon: <CheckSquare className="w-4 h-4" /> },
    { view: 'roadmap', label: 'Roadmap', icon: <Sparkles className="w-4 h-4 text-blue-400" /> },
    { view: 'simulator', label: 'Simulator', icon: <ShieldCheck className="w-4 h-4 text-purple-400" /> },
    { view: 'toolkit', label: 'CLI Toolkit', icon: <Library className="w-4 h-4 text-emerald-400" /> },
    { view: 'mistakes', label: 'Rejections', icon: <HelpCircle className="w-4 h-4 text-red-400" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo Branding */}
        <div
          onClick={() => onSelectView('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="flex items-center gap-1.5 p-2 rounded-xl bg-zinc-900 border border-zinc-800 group-hover:border-blue-500/50 transition-colors shadow-sm">
            <div className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-pulse" />
              <span className="w-2 h-2 rounded-full bg-[#EA4335]" />
              <span className="w-2 h-2 rounded-full bg-[#FBBC04]" />
              <span className="w-2 h-2 rounded-full bg-[#34A853]" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-black tracking-tight text-base sm:text-lg text-zinc-900 dark:text-white">
                PlayGuide <span className="font-light text-zinc-500 dark:text-zinc-400">2026</span>
              </span>
              <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded-full">
                Console Edition
              </span>
            </div>
            <p className="hidden sm:block text-[11px] font-medium text-zinc-500 dark:text-zinc-400 -mt-0.5">
              Interactive Play Store Release Handbook
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-zinc-100/80 dark:bg-zinc-900/80 p-1 rounded-xl border border-zinc-200/60 dark:border-zinc-800/60">
          {navItems.map((item) => {
            const isActive = currentView === item.view;
            return (
              <button
                key={item.view}
                onClick={() => onSelectView(item.view)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-zinc-800 text-blue-600 dark:text-blue-400 shadow-sm border border-zinc-200/60 dark:border-zinc-700/60'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.view === 'checklist' && checklistProgress > 0 && (
                  <span className="ml-1 text-[10px] px-1.5 py-0.2 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 font-bold">
                    {checklistProgress}%
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Search Button */}
          <button
            onClick={onOpenSearch}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:border-zinc-300 dark:hover:border-zinc-700 text-xs transition-all cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-blue-500" />
            <span>Search guide...</span>
            <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-zinc-600 dark:text-zinc-400">
              ⌘K
            </kbd>
          </button>

          {/* Theme Switcher */}
          <button
            onClick={onToggleTheme}
            aria-label="Toggle dark mode"
            className="p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* GitHub Repo Button */}
          <a
            href="https://github.com/amarjaleelbanbhan/google-play-publishing-guide"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex"
          >
            <Button variant="outline" size="sm" icon={<Github className="w-4 h-4" />}>
              GitHub
            </Button>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            onClick={onOpenMobileMenu}
            className="md:hidden p-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};
