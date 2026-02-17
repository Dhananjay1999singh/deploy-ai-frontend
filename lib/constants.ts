import { BuildStage, LogEntry, ChatMessage, Deployment, NavigationItem } from '@/types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', active: true },
  { id: 'projects', label: 'Projects', icon: 'Rocket' },
  { id: 'deployments', label: 'Deployments', icon: 'List' },
  { id: 'logs', label: 'Logs', icon: 'Terminal' },
  { id: 'ai-assistant', label: 'AI Assistant', icon: 'Bot' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export const BUILD_STAGES: BuildStage[] = [
  { id: 'upload', label: 'Upload', status: 'success' },
  { id: 'install', label: 'Install Dependencies', status: 'success' },
  { id: 'build', label: 'Build', status: 'running', message: 'In progress...' },
  { id: 'test', label: 'Test', status: 'pending' },
  { id: 'ready', label: 'Ready', status: 'pending' },
];

export const LOG_ENTRIES: LogEntry[] = [
  { timestamp: '14:32:01', level: 'info', message: 'Installing dependencies...' },
  { timestamp: '14:32:03', level: 'success', message: 'Dependencies installed successfully' },
  { timestamp: '14:32:04', level: 'info', message: '🔨 Starting build process...' },
  { timestamp: '14:32:05', level: 'info', message: 'Building production bundle...' },
  { timestamp: '14:32:07', level: 'warning', message: 'Warning: Large bundle size detected' },
  { timestamp: '14:32:08', level: 'info', message: 'Optimizing assets...' },
  { timestamp: '14:32:09', level: 'error', message: 'Error: Module not found: ./components/Header' },
  { timestamp: '14:32:09', level: 'error', message: 'Build failed See errors above' },
];

export const CHAT_MESSAGES: ChatMessage[] = [
  {
    id: '1',
    role: 'assistant',
    content: "I've detected an error in your build. The module './components/Header' cannot be found. This is likely because:",
    suggestions: [
      'The file path is incorrect',
      'The file extension is missing',
      "The component hasn't been created yet",
    ],
  },
  {
    id: '2',
    role: 'user',
    content: 'How do I fix this?',
  },
  {
    id: '3',
    role: 'assistant',
    content: "Here's how to fix it...",
  },
];

export const DEPLOYMENT_HISTORY: Deployment[] = [
  {
    version: 'v2.1.4',
    date: '2026-02-17 14:32',
    status: 'success',
    url: 'https://my-app-v214.deployai.app',
  },
  {
    version: 'v2.1.3',
    date: '2026-02-17 10:15',
    status: 'failed',
    url: 'https://my-app-v213.deployai.app',
  },
  {
    version: 'v2.1.2',
    date: '2026-02-16 18:22',
    status: 'success',
    url: 'https://my-app-v212.deployai.app',
  },
  {
    version: 'v2.1.1',
    date: '2026-02-16 09:45',
    status: 'success',
    url: 'https://my-app-v211.deployai.app',
  },
];
