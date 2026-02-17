'use client';

import { ChevronDown, Search, Bell } from 'lucide-react';

export default function Header() {
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-[#0f0f0f] border-b border-[#1a1a1a] flex items-center justify-between px-4 lg:px-6 z-10">
      {/* Project Selector */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 cursor-pointer hover:bg-[#1a1a1a] px-3 py-2 rounded-lg transition-colors">
          <span className="text-white text-sm font-medium">my-nextjs-app</span>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      {/* Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search projects, deployments..."
            className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 transition-colors"
          />
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4">
        <button 
          type="button"
          suppressHydrationWarning
          className="p-2 hover:bg-[#1a1a1a] rounded-lg transition-colors"
        >
          <Bell className="w-5 h-5 text-gray-400" />
        </button>
        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center cursor-pointer hover:opacity-90 transition-opacity">
          <span className="text-white text-sm font-semibold">JD</span>
        </div>
      </div>
    </header>
  );
}
