import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ViewMode } from '../../types/guide';
import {
  X,
  BookOpen,
  CheckSquare,
  ShieldCheck,
  Library,
  HelpCircle,
  Search,
  Github,
  Home,
  Sun,
  Moon,
} from 'lucide-react';
import { Button } from '../ui/Button';

export interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentView: ViewMode;
  onSelectView: (view: ViewMode) => void;
  onOpenSearch: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  checklistProgress: number;
}

export const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  currentView,
  onSelectView,
  onOpenSearch,
  theme,
  onToggleTheme,
  checklistProgress,
}) => {
  const navItems: { view: ViewMode; label: string; icon: React.ReactNode }[] = [
    { view: 'landing', label: 'Home Overview', icon: <Home className="w-5 h-5" /> },
    { view: 'guide', label: 'Full Publishing Guide', icon: <BookOpen className="w-5 h-5" /> },
    { view: 'checklist', label: 'Interactive Checklist', icon: <CheckSquare className="w-5 h-5" /> },
    { view: 'roadmap', label: 'Publishing Roadmap', icon: <BookOpen className="w-5 h-5 text-blue-400" /> },
    { view: 'simulator', label: 'Release Simulator', icon: <ShieldCheck className="w-5 h-5 text-purple-400" /> },
    { view: 'toolkit', label: 'Developer CLI Toolkit', icon: <Library className="w-5 h-5 text-emerald-400" /> },
    { view: 'mistakes', label: 'Rejection Prevention', icon: <HelpCircle className="w-5 h-5 text-red-400" /> },
    { view: 'tools', label: 'Policy & 16KB Tools', icon: <ShieldCheck className="w-5 h-5" /> },
    { view: 'resources', label: 'Official Resources', icon: <Library className="w-5 h-5" /> },
    { view: 'faq', label: 'Developer FAQs', icon: <HelpCircle className="w-5 h-5" /> },
  ];

  const handleItemClick = (view: ViewMode) => {
    onSelectView(view);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Slide Content */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-4/5 max-w-xs bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between z-10 shadow-2xl"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-zinc-200 dark:border-zinc-800">
                <span className="font-bold text-base text-zinc-900 dark:text-zinc-100">Menu</span>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 bg-zinc-100 dark:bg-zinc-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search Trigger */}
              <button
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                className="w-full mb-6 flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 text-xs font-medium cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-blue-500" />
                  <span>Search guide & FAQs...</span>
                </div>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-zinc-200 dark:bg-zinc-800 text-zinc-500">
                  ⌘K
                </kbd>
              </button>

              {/* Nav Items */}
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = currentView === item.view;
                  return (
                    <button
                      key={item.view}
                      onClick={() => handleItemClick(item.view)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {item.icon}
                        <span>{item.label}</span>
                      </div>
                      {item.view === 'checklist' && (
                        <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${isActive ? 'bg-white/20 text-white' : 'bg-blue-500/10 text-blue-500'}`}>
                          {checklistProgress}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
              <button
                onClick={onToggleTheme}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-semibold cursor-pointer"
              >
                <span>Theme</span>
                <div className="flex items-center gap-1.5 text-xs">
                  {theme === 'dark' ? (
                    <>
                      <Sun className="w-4 h-4 text-amber-400" />
                      <span>Dark Mode</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-4 h-4 text-indigo-600" />
                      <span>Light Mode</span>
                    </>
                  )}
                </div>
              </button>

              <a
                href="https://github.com/amarjaleelbanbhan/google-play-publishing-guide"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full"
              >
                <Button variant="outline" size="sm" className="w-full" icon={<Github className="w-4 h-4" />}>
                  View Repository
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
