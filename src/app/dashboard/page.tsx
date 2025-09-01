// server component
import dynamic from 'next/dynamic';
const WalletOnlyDashboard = dynamic(() => import('../../components/WalletOnlyDashboard'), { ssr: false });

export default function DashboardPage() {
  return (
    <main className="p-8">
      <h2 className="text-2xl mb-4">My Dashboard</h2>
      <WalletOnlyDashboard />
    </main>
  );
}
