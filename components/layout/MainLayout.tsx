import Sidebar from './Sidebar';
import Header from './Header';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar />
      <Header />
      <div className="ml-0 lg:ml-64 pt-16">
        <main className="p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
