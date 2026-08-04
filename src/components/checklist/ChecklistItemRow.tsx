import React, { useState } from 'react';
import { ChecklistItem } from '../../types/guide';
import { Badge } from '../ui/Badge';
import {
  CheckSquare,
  Square,
  ArrowRight,
  Edit3,
  Check,
  ShieldAlert,
} from 'lucide-react';

export interface ChecklistItemRowProps {
  item: ChecklistItem;
  onToggle: () => void;
  onUpdateNotes: (notes: string) => void;
  onJumpToStep: () => void;
}

export const ChecklistItemRow: React.FC<ChecklistItemRowProps> = ({
  item,
  onToggle,
  onUpdateNotes,
  onJumpToStep,
}) => {
  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState(item.userNotes || '');

  const handleSaveNotes = () => {
    onUpdateNotes(notesValue);
    setIsEditingNotes(false);
  };

  return (
    <div
      className={`p-4 rounded-2xl border transition-all ${
        item.completed
          ? 'bg-emerald-500/5 dark:bg-emerald-500/5 border-emerald-500/30'
          : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        {/* Toggle Checkbox & Title */}
        <div className="flex items-start gap-3 cursor-pointer group flex-1" onClick={onToggle}>
          <button className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400">
            {item.completed ? (
              <CheckSquare className="w-5 h-5 text-emerald-500" />
            ) : (
              <Square className="w-5 h-5 text-zinc-400 group-hover:text-blue-500" />
            )}
          </button>

          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span
                className={`text-sm font-bold transition-colors ${
                  item.completed
                    ? 'line-through text-zinc-400 dark:text-zinc-500'
                    : 'text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400'
                }`}
              >
                {item.title}
              </span>
              <Badge variant="zinc" size="sm">
                {item.category}
              </Badge>
              {item.isCritical && (
                <Badge variant="rose" size="sm" icon={<ShieldAlert className="w-3 h-3" />}>
                  2026 Mandatory Rule
                </Badge>
              )}
            </div>

            {/* Existing user notes preview */}
            {item.userNotes && !isEditingNotes && (
              <div className="text-xs text-zinc-500 dark:text-zinc-400 italic mt-1 bg-zinc-100 dark:bg-zinc-800/60 p-2 rounded-lg inline-block">
                Note: {item.userNotes}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={() => setIsEditingNotes(!isEditingNotes)}
            title="Edit custom note"
            className="p-1.5 rounded-lg text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer text-xs flex items-center gap-1"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Note</span>
          </button>

          <button
            onClick={onJumpToStep}
            className="p-1.5 px-2.5 rounded-lg text-blue-600 dark:text-blue-400 font-bold bg-blue-500/10 hover:bg-blue-500/20 transition-colors cursor-pointer text-xs flex items-center gap-1"
          >
            <span>Guide</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Inline Notes Editor */}
      {isEditingNotes && (
        <div className="mt-3 pt-3 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
          <input
            type="text"
            value={notesValue}
            onChange={(e) => setNotesValue(e.target.value)}
            placeholder="Add note or ticket link (e.g., JIRA-123 ready)..."
            className="flex-1 px-3 py-1.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 text-xs text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleSaveNotes}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Save</span>
          </button>
        </div>
      )}
    </div>
  );
};
