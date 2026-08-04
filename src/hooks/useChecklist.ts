import { useEffect, useState } from 'react';
import { ChecklistItem } from '../types/guide';
import { INITIAL_CHECKLIST_ITEMS } from '../data/checklistData';

const LOCAL_STORAGE_KEY = 'gpg_checklist_state_v1';

export function useChecklist() {
  const [items, setItems] = useState<ChecklistItem[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (err) {
        console.error('Failed to load saved checklist:', err);
      }
    }
    return INITIAL_CHECKLIST_ITEMS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
    } catch (err) {
      console.error('Failed to save checklist:', err);
    }
  }, [items]);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item))
    );
  };

  const updateItemNotes = (id: string, notes: string) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, userNotes: notes } : item))
    );
  };

  const markAllCompleted = () => {
    setItems((prev) => prev.map((item) => ({ ...item, completed: true })));
  };

  const resetChecklist = () => {
    setItems(INITIAL_CHECKLIST_ITEMS);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const exportChecklistJSON = (): string => {
    return JSON.stringify(items, null, 2);
  };

  const importChecklistJSON = (jsonString: string): boolean => {
    try {
      const parsed = JSON.parse(jsonString);
      if (Array.isArray(parsed) && parsed.every((i) => i.id && i.title)) {
        setItems(parsed);
        return true;
      }
    } catch (err) {
      console.error('Invalid checklist JSON:', err);
    }
    return false;
  };

  const completedCount = items.filter((i) => i.completed).length;
  const totalCount = items.length;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const criticalItems = items.filter((i) => i.isCritical);
  const criticalCompletedCount = criticalItems.filter((i) => i.completed).length;
  const criticalPercentage = criticalItems.length > 0 ? Math.round((criticalCompletedCount / criticalItems.length) * 100) : 0;

  return {
    items,
    toggleItem,
    updateItemNotes,
    markAllCompleted,
    resetChecklist,
    exportChecklistJSON,
    importChecklistJSON,
    completedCount,
    totalCount,
    completionPercentage,
    criticalItems,
    criticalCompletedCount,
    criticalPercentage,
  };
}
