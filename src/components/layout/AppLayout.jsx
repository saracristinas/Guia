import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import { useScrollProgress } from '@/hooks/useScrollProgress';

export default function AppLayout() {
  useScrollProgress();

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <MobileNav />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
