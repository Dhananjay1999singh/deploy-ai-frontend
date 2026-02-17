'use client';

import { CheckCircle2, XCircle, RotateCcw, ExternalLink } from 'lucide-react';
import { Deployment } from '@/types';
import { DEPLOYMENT_HISTORY } from '@/lib/constants';

const statusConfig: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string }> = {
  success: { icon: CheckCircle2, color: 'text-green-400' },
  failed: { icon: XCircle, color: 'text-red-400' },
  pending: { icon: CheckCircle2, color: 'text-yellow-400' },
};

export default function DeploymentHistory() {
  return (
    <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6">
      <h2 className="text-white text-lg font-semibold mb-4">Deployment History</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1a1a1a]">
              <th className="text-left text-gray-400 text-sm font-medium py-3 px-4">Version</th>
              <th className="text-left text-gray-400 text-sm font-medium py-3 px-4">Date</th>
              <th className="text-left text-gray-400 text-sm font-medium py-3 px-4">Status</th>
              <th className="text-left text-gray-400 text-sm font-medium py-3 px-4">URL</th>
              <th className="text-left text-gray-400 text-sm font-medium py-3 px-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {DEPLOYMENT_HISTORY.map((deployment) => {
              const StatusIcon = statusConfig[deployment.status].icon;
              const statusColor = statusConfig[deployment.status].color;
              
              return (
                <tr
                  key={deployment.version}
                  className="border-b border-[#1a1a1a] hover:bg-[#1a1a1a]/50 transition-colors"
                >
                  <td className="py-3 px-4">
                    <span className="text-white text-sm font-medium">{deployment.version}</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-gray-400 text-sm">{deployment.date}</span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`w-4 h-4 ${statusColor}`} />
                      <span className={`text-sm capitalize ${statusColor}`}>
                        {deployment.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <a
                      href={deployment.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm transition-colors"
                    >
                      {deployment.url}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                  <td className="py-3 px-4">
                    <button 
                      type="button"
                      suppressHydrationWarning
                      className="flex items-center gap-2 text-gray-400 hover:text-white text-sm transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Rollback
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
