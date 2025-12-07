import React, { useEffect, useRef } from 'react';

interface TerminalProps {
  logs: string[];
}

export const Terminal: React.FC<TerminalProps> = ({ logs }) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  return (
    <div className="bg-black/80 font-mono text-xs p-4 rounded-lg border border-gray-800 h-48 overflow-y-auto shadow-inner text-green-500">
      <div className="mb-2 text-gray-400 border-b border-gray-800 pb-1">
        Rikkey OS Kernel [v4.0.1-web]
      </div>
      {logs.map((log, i) => (
        <div key={i} className="mb-1 break-words">
          <span className="opacity-50 mr-2">[{new Date().toLocaleTimeString()}]</span>
          {log}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  );
};
