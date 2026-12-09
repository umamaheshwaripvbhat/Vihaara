import { Outlet } from 'react-router';
import { BottomNav } from '../components/BottomNav';

export default function AppLayout() {
  return (
    <div className="relative min-h-screen">
      <Outlet />
      <BottomNav />
    </div>
  );
}
