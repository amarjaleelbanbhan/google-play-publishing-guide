import React, { useState } from 'react';
import { ChecklistItem, ViewMode } from '../../types/guide';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ProgressBar } from '../ui/ProgressBar';
import { ChecklistItemRow } from './ChecklistItemRow';
import { Modal } from '../ui/Modal';
import {
  CheckSquare,
  Download,
  Upload,
  RotateCcw,
  Filter,
  FileText,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

export interface ChecklistDashboardProps {
  items: ChecklistItem[];
  onToggleItem: (id: string) => void;
  onUpdateItemNotes: (id: string, notes: string) => void;
  onResetChecklist: () => void;
  onExportJSON: () => string;
  onImportJSON: (json: string) => boolean;
  completionPercentage: number;
  completedCount: number;
  totalCount: number;
  criticalPercentage: number;
  criticalCompletedCount: number;
  criticalTotalCount: number;
  onSelectStep: (stepId: string) => void;
  onSelectView: (view: ViewMode) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
}

export const ChecklistDashboard: React.FC<ChecklistDashboardProps> = ({
  items,
  onToggleItem,
  onUpdateItemNotes,
  onResetChecklist,
  onExportJSON,
  onImportJSON,
  completionPercentage,
  completedCount,
  totalCount,
  criticalPercentage,
  criticalCompletedCount,
  criticalTotalCount,
  onSelectStep,
  onSelectView,
  showToast,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'pending' | 'completed' | 'critical'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importText, setImportText] = useState('');

  // Extract unique categories
  const categories = Array.from(new Set(items.map((i) => i.category)));

  // Filter items
  const filteredItems = items.filter((item) => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (filterMode === 'pending') return !item.completed;
    if (filterMode === 'completed') return item.completed;
    if (filterMode === 'critical') return item.isCritical;
    return true;
  });

  const handleExportJSON = () => {
    const jsonStr = onExportJSON();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `google-play-publishing-checklist-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Checklist exported to JSON file!');
  };

  const handleExportMarkdown = () => {
    let md = `# Google Play Publishing 2026 Audit Report\n\n`;
    md += `**Overall Progress**: ${completionPercentage}% (${completedCount}/${totalCount} Completed)\n`;
    md += `**Critical 2026 Policy Path**: ${criticalPercentage}% (${criticalCompletedCount}/${criticalTotalCount} Completed)\n\n`;
    md += `## Checklist Details\n\n`;

    categories.forEach((cat) => {
      md += `### ${cat}\n`;
      const catItems = items.filter((i) => i.category === cat);
      catItems.forEach((item) => {
        const mark = item.completed ? '[x]' : '[ ]';
        const crit = item.isCritical ? ' (CRITICAL 2026 RULE)' : '';
        md += `- ${mark} ${item.title}${crit}\n`;
        if (item.userNotes) {
          md += `  *Notes: ${item.userNotes}*\n`;
        }
      });
      md += `\n`;
    });

    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `google-play-publishing-checklist-${new Date().toISOString().split('T')[0]}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Checklist exported to Markdown audit report!');
  };

  const handleImportSubmit = () => {
    if (!importText.trim()) return;
    const success = onImportJSON(importText);
    if (success) {
      showToast('Checklist successfully imported!');
      setIsImportModalOpen(false);
      setImportText('');
    } else {
      showToast('Invalid JSON file format. Please try again.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="blue" icon={<CheckSquare className="w-3.5 h-3.5" />}>
                Pre-Launch Audit Dashboard
              </Badge>
              <Badge variant="emerald">Auto-Saved locally</Badge>
            </div>
            <h1 className="text-3xl font-black text-zinc-900 dark:text-white tracking-tight">
              Play Store Pre-Launch Checklist
            </h1>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              Verify your app against all 26 publishing requirements before submitting to Google Play Console.
            </p>
          </div>

          {/* Top Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" icon={<Download className="w-4 h-4" />} onClick={handleExportJSON}>
              Export JSON
            </Button>
            <Button variant="outline" size="sm" icon={<FileText className="w-4 h-4" />} onClick={handleExportMarkdown}>
              Audit Report (.md)
            </Button>
            <Button variant="secondary" size="sm" icon={<Upload className="w-4 h-4" />} onClick={() => setIsImportModalOpen(true)}>
              Import
            </Button>
            <Button variant="ghost" size="sm" icon={<RotateCcw className="w-4 h-4 text-rose-500" />} onClick={() => setIsResetModalOpen(true)}>
              Reset
            </Button>
          </div>
        </div>

        {/* Meter Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
          {/* Overall Progress */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <span>Overall Completion Rate</span>
              <span className="text-blue-600 dark:text-blue-400 font-extrabold">{completionPercentage}%</span>
            </div>
            <ProgressBar progress={completionPercentage} height="h-3" />
            <div className="text-[11px] text-zinc-500 flex justify-between">
              <span>{completedCount} of {totalCount} Requirements Met</span>
              <span>{totalCount - completedCount} Remaining</span>
            </div>
          </div>

          {/* Critical Path Progress */}
          <div className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/80 dark:border-zinc-700/60 space-y-2">
            <div className="flex justify-between items-center text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <span className="flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                <span>Critical 2026 Policy Path</span>
              </span>
              <span className="text-rose-600 dark:text-rose-400 font-extrabold">{criticalPercentage}%</span>
            </div>
            <ProgressBar progress={criticalPercentage} height="h-3" gradient="from-rose-600 via-amber-500 to-emerald-400" />
            <div className="text-[11px] text-zinc-500 flex justify-between">
              <span>{criticalCompletedCount} of {criticalTotalCount} Mandatory Rules Met</span>
              <span>{criticalTotalCount - criticalCompletedCount} Mandatory Left</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Progress Meters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {categories.map((cat) => {
          const catItems = items.filter((i) => i.category === cat);
          const catDone = catItems.filter((i) => i.completed).length;
          const pct = Math.round((catDone / catItems.length) * 100);
          return (
            <button
              key={cat}
              onClick={() => setCategoryFilter(categoryFilter === cat ? 'all' : cat)}
              className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                categoryFilter === cat
                  ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                  : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700'
              }`}
            >
              <div className="text-[11px] font-bold truncate opacity-90">{cat}</div>
              <div className="text-lg font-black mt-1">{pct}%</div>
              <div className="text-[10px] opacity-75">{catDone}/{catItems.length} Done</div>
            </button>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div className="flex items-center gap-1.5 overflow-x-auto">
          {(['all', 'pending', 'completed', 'critical'] as const).map((mode) => (
            <button
              key={mode}
              onClick={() => setFilterMode(mode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                filterMode === mode
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              {mode === 'critical' ? 'Mandatory 2026 Rules' : mode}
            </button>
          ))}
        </div>

        {categoryFilter !== 'all' && (
          <Button variant="ghost" size="sm" onClick={() => setCategoryFilter('all')}>
            Clear Category Filter ({categoryFilter})
          </Button>
        )}
      </div>

      {/* Checklist Items List */}
      <div className="space-y-3">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-500 text-sm">
            No checklist items found for selected filter.
          </div>
        ) : (
          filteredItems.map((item) => (
            <ChecklistItemRow
              key={item.id}
              item={item}
              onToggle={() => onToggleItem(item.id)}
              onUpdateNotes={(notes) => onUpdateItemNotes(item.id, notes)}
              onJumpToStep={() => {
                onSelectView('guide');
                onSelectStep(item.stepId);
              }}
            />
          ))
        )}
      </div>

      {/* Confirm Reset Modal */}
      <Modal isOpen={isResetModalOpen} onClose={() => setIsResetModalOpen(false)} title="Reset Pre-Launch Checklist?">
        <div className="space-y-4 text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
          <p>
            Are you sure you want to reset all checklist items and user notes back to 0%? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <Button variant="outline" size="sm" onClick={() => setIsResetModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                onResetChecklist();
                setIsResetModalOpen(false);
                showToast('Checklist progress reset successfully.');
              }}
            >
              Confirm Reset
            </Button>
          </div>
        </div>
      </Modal>

      {/* Import JSON Modal */}
      <Modal isOpen={isImportModalOpen} onClose={() => setIsImportModalOpen(false)} title="Import Checklist State JSON">
        <div className="space-y-4">
          <p className="text-xs text-zinc-600 dark:text-zinc-400">
            Paste previously exported JSON checklist state data below to restore your audit progress:
          </p>
          <textarea
            rows={6}
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            placeholder="Paste JSON array here..."
            className="w-full p-3 rounded-xl bg-zinc-950 text-zinc-200 font-mono text-xs border border-zinc-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsImportModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleImportSubmit}>
              Apply Import
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};
