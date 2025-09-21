import { Outlet } from 'react-router-dom';

import Sidebar from '../components/Sidebar';

function MainLayout(): JSX.Element {
  return (
    <div className="flex min-h-screen bg-background text-neutral-100">
      <Sidebar />
      <main className="flex flex-1 flex-col overflow-y-auto bg-surface-900/60 p-panel">
        <Outlet />
      </main>
    </div>
  );
}

export default MainLayout;
