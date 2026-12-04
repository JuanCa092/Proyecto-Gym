import { Outlet } from 'react-router-dom';

function DashboardLayout() {
  return (
    <main className="p-4">
      <Outlet />
    </main>
  );
}

export default DashboardLayout;