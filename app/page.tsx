import MainLayout from '@/components/layout/MainLayout';
import UploadProject from '@/components/features/UploadProject';
import BuildPipeline from '@/components/features/BuildPipeline';
import LiveLogs from '@/components/features/LiveLogs';
import AIAssistant from '@/components/features/AIAssistant';
import Deployment from '@/components/features/Deployment';
import DeploymentHistory from '@/components/features/DeploymentHistory';

export default function Dashboard() {
  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-white text-2xl font-bold">Dashboard</h1>
          <p className="text-gray-400 text-sm mt-1">
            Deploy your applications with AI assistance.
          </p>
        </div>

        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <UploadProject />
          <AIAssistant />
        </div>

        {/* Middle Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BuildPipeline />
          <Deployment />
        </div>

        {/* Bottom Row - Live Logs */}
        <LiveLogs />

        {/* Deployment History */}
        <DeploymentHistory />
      </div>
    </MainLayout>
  );
}
