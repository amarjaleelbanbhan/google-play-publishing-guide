import { useEffect } from 'react';

export function useKeyboardShortcut(
  keyCombo: { key: string; metaOrControl?: boolean; alt?: boolean },
  callback: () => void
) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const matchKey = e.key.toLowerCase() === keyCombo.key.toLowerCase();
      const matchMeta = keyCombo.metaOrControl ? (e.metaKey || e.ctrlKey) : true;
      const matchAlt = keyCombo.alt ? e.altKey : true;

      if (matchKey && matchMeta && matchAlt) {
        e.preventDefault();
        callback();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [keyCombo, callback]);
}
