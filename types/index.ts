export type BuildStageStatus = 'pending' | 'running' | 'success' | 'failed';

export interface BuildStage {
  id: string;
  label: string;
  status: BuildStageStatus;
  message?: string;
}

export type LogLevel = 'info' | 'success' | 'warning' | 'error';

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  suggestions?: string[];
}

export type DeploymentStatus = 'success' | 'failed' | 'pending';

export interface Deployment {
  version: string;
  date: string;
  status: DeploymentStatus;
  url: string;
}

export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  active?: boolean;
}
