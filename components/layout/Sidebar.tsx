'use client';

import { LayoutDashboard, Rocket, List, Terminal, Bot, Settings, User } from 'lucide-react';
import { NAVIGATION_ITEMS } from '@/lib/constants';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  LayoutDashboard,
  Rocket,
  List,
  Terminal,
  Bot,
  Settings,
};

export default function Sidebar() {
  return (
    <div className="fixed left-0 top-0 h-screen w-64 bg-[#0f0f0f] border-r border-[#1a1a1a] flex flex-col z-20">
      {/* Logo Section */}
      <div className="p-6 border-b border-[#1a1a1a]">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">⚡</span>
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg">DeployAI</h1>
            <p className="text-gray-400 text-xs">AI Deployment</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {NAVIGATION_ITEMS.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <a
              key={item.id}
              href="#"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                item.active
                  ? 'bg-purple-500/20 text-purple-400 border-l-2 border-purple-500'
                  : 'text-gray-400 hover:text-white hover:bg-[#1a1a1a]'
              }`}
            >
              {Icon && <Icon className="w-5 h-5" />}
              <span className="text-sm font-medium">{item.label}</span>
              {item.active && (
                <div className="ml-auto w-2 h-2 bg-purple-500 rounded-full" />
              )}
            </a>
          );
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-[#1a1a1a]">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-gray-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-medium truncate">John Doe</p>
            <p className="text-gray-400 text-xs truncate">john@dev.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
