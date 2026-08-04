import React, { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  note?: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'bash',
  filename,
  note,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-4 rounded-xl overflow-hidden border border-zinc-700/60 bg-zinc-950 font-mono text-xs text-zinc-200 shadow-xl">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-zinc-900/90 px-4 py-2 border-b border-zinc-800">
        <div className="flex items-center gap-2 text-zinc-400 text-xs">
          <Terminal className="w-3.5 h-3.5 text-blue-400" />
          <span className="font-semibold text-zinc-300">{filename || language}</span>
        </div>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium text-zinc-400 hover:text-white bg-zinc-800/60 hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="p-4 overflow-x-auto leading-relaxed selection:bg-blue-500/30">
        <pre className="text-zinc-200 font-mono text-xs whitespace-pre">
          <code>{code}</code>
        </pre>
      </div>

      {/* Note footer */}
      {note && (
        <div className="px-4 py-2 bg-zinc-900/50 border-t border-zinc-800/60 text-[11px] text-zinc-400">
          <span className="text-blue-400 font-semibold">Note:</span> {note}
        </div>
      )}
    </div>
  );
};
