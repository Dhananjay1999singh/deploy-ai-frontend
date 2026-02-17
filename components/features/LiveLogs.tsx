'use client';

import { ChevronDown } from 'lucide-react';
import { LogEntry } from '@/types';
import { LOG_ENTRIES } from '@/lib/constants';

const logColors: Record<string, string> = {
  info: 'text-gray-300',
  success: 'text-green-400',
  warning: 'text-yellow-400',
  error: 'text-red-400',
};

const logIcons: Record<string, string> = {
  success: '✓',
  warning: '⚠',
  error: '✗',
};

export default function LiveLogs() {
  return (
    <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6 flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white text-lg font-semibold">&gt; Live Logs</h2>
        <div className="flex items-center gap-2 cursor-pointer hover:bg-[#1a1a1a] px-3 py-1.5 rounded-lg transition-colors">
          <span className="text-gray-400 text-sm">All Logs</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>
      
      <div className="flex-1 bg-[#0a0a0a] border border-[#1a1a1a] rounded-lg p-4 overflow-y-auto font-mono text-sm min-h-[300px]">
        {LOG_ENTRIES.map((log, index) => (
          <div
            key={index}
            className={`${logColors[log.level]} mb-1 flex items-start gap-2`}
          >
            <span className="text-gray-500 flex-shrink-0">{log.timestamp}</span>
            {logIcons[log.level] && (
              <span className={`${logColors[log.level]} flex-shrink-0`}>{logIcons[log.level]}</span>
            )}
            <span className={logColors[log.level]}>{log.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
