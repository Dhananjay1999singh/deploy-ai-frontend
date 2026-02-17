'use client';

import { Check, Loader2, AlertCircle, Clock } from 'lucide-react';
import { BuildStage } from '@/types';
import { BUILD_STAGES } from '@/lib/constants';

const statusIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  success: Check,
  running: Loader2,
  failed: AlertCircle,
  pending: Clock,
};

const statusColors: Record<string, string> = {
  success: 'bg-green-500',
  running: 'bg-blue-500',
  failed: 'bg-red-500',
  pending: 'bg-gray-600',
};

export default function BuildPipeline() {
  return (
    <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6">
      <h2 className="text-white text-lg font-semibold mb-6">Build Pipeline</h2>
      
      <div className="flex items-start justify-between gap-2">
        {BUILD_STAGES.map((stage, index) => {
          const Icon = statusIcons[stage.status];
          const isLast = index === BUILD_STAGES.length - 1;
          const prevStage = index > 0 ? BUILD_STAGES[index - 1] : null;
          const shouldShowConnector = prevStage && prevStage.status === 'success';
          
          return (
            <div key={stage.id} className="flex items-center flex-1">
              {index > 0 && (
                <div
                  className={`h-0.5 flex-1 mx-2 mt-6 ${
                    shouldShowConnector ? 'bg-green-500' : 'bg-gray-600'
                  }`}
                />
              )}
              <div className="flex flex-col items-center flex-1 min-w-0">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    stage.status === 'success'
                      ? 'bg-green-500'
                      : stage.status === 'running'
                      ? 'bg-blue-500'
                      : 'bg-gray-600'
                  }`}
                >
                  {Icon && (
                    <Icon
                      className={`w-6 h-6 ${
                        stage.status === 'running' ? 'text-white animate-spin' : 'text-white'
                      }`}
                    />
                  )}
                </div>
                <p className="text-white text-sm font-medium mt-2 text-center">{stage.label}</p>
                {stage.message && (
                  <p className="text-gray-400 text-xs mt-1 text-center">{stage.message}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
