'use client';

import { Rocket, ChevronDown } from 'lucide-react';

export default function Deployment() {
  return (
    <div className="bg-[#0f0f0f] border border-[#1a1a1a] rounded-lg p-6">
      <h2 className="text-white text-lg font-semibold mb-4">Deployment</h2>
      
      <div className="space-y-4">
        <div>
          <label className="text-gray-400 text-sm mb-2 block">Environment</label>
          <div className="relative">
            <select className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500/50 transition-colors appearance-none cursor-pointer">
              <option>Production</option>
              <option>Staging</option>
              <option>Development</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <button 
          type="button"
          suppressHydrationWarning
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-all flex items-center justify-center gap-2"
        >
          <Rocket className="w-5 h-5" />
          Deploy to AWS
        </button>
      </div>
    </div>
  );
}
