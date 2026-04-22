'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  const { isAuthenticated, user, logout, isLoading } = useAuth();

  return (
    <header className="bg-slate-900 text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="text-xl font-semibold">VidShop</Link>
        <div className="hidden items-center gap-4 md:flex">
          <Link href="/pricing" className="text-sm text-slate-200 hover:text-white">Pricing</Link>
          <Link href="/templates" className="text-sm text-slate-200 hover:text-white">Templates</Link>
          {isLoading ? (
            <div className="text-xs text-slate-400">Loading...</div>
          ) : isAuthenticated ? (
            <>
              <Link href="/dashboard" className="text-sm text-slate-200 hover:text-white">Dashboard</Link>
              <Link href="/videos" className="text-sm text-slate-200 hover:text-white">My Videos</Link>
              <span className="text-xs text-slate-300">{user?.email}</span>
              <Button variant="outline" size="sm" onClick={logout}>Logout</Button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-slate-200 hover:text-white">Login</Link>
              <Link href="/signup"><Button size="sm">Sign Up</Button></Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
