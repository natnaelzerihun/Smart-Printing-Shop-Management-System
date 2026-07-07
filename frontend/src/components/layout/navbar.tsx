/**
 * Dashboard top navbar with search, notifications, and user menu.
 */

'use client';

import { useRouter } from 'next/navigation';
import { Bell, LogOut, Menu, Search, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuthStore } from '@/stores/auth-store';
import { authApi } from '@/lib/auth-api';

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await authApi.logout();
    } finally {
      logout();
      router.push('/login');
    }
  };

  return (
    <header className="h-16 border-b border-white/5 bg-[#1E293B]/80 backdrop-blur-xl flex items-center justify-between px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <button onClick={onMenuClick} className="lg:hidden text-white/60 hover:text-white">
          <Menu className="w-5 h-5" />
        </button>
        <div className="hidden md:flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2 w-72">
          <Search className="w-4 h-4 text-white/40" />
          <input
            type="text"
            placeholder="Search customers, orders, invoices..."
            className="bg-transparent text-sm text-white placeholder:text-white/40 outline-none flex-1"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="text-white/60 hover:text-white relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
        </Button>

        <div className="flex items-center gap-3 pl-3 border-l border-white/10">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-white">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-white/40 capitalize">{user?.role?.toLowerCase()}</p>
          </div>
          <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
            <User className="w-4 h-4 text-primary" />
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-white/60 hover:text-danger">
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
