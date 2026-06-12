'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import LoginModal from './LoginModal';
import { 
  Sun, Moon, Menu, X, Heart, ClipboardList, Shield, LogOut, LogIn, Award
} from 'lucide-react';

export default function Navigation() {
  const { user, logout, favorites, wishlist, darkMode, toggleDarkMode } = useApp();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
  };

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Compare Venues', href: '/compare' },
  ];

  return (
    <>
      <nav className="sticky top-0 z-40 w-full border-b border-neutral-900 bg-[#0c0d10]/80 backdrop-blur-md light:bg-white/80 light:border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-8">
              <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-wider text-white light:text-slate-900">
                <Award className="h-6 w-6 text-emerald-400" />
                <span>Footy<span className="text-emerald-400">Venue</span></span>
              </Link>

              {/* Desktop Navigation Links */}
              <div className="hidden md:flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-sm font-medium transition-colors hover:text-emerald-400 ${
                      pathname === link.href ? 'text-emerald-400' : 'text-neutral-400 light:text-slate-600'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right side controls */}
            <div className="hidden md:flex items-center gap-4">
              {/* Favorites Count */}
              <Link href="/favorites" className="relative p-2 text-neutral-400 hover:text-red-400 transition-colors" title="Favorites">
                <Heart className="h-5 w-5" />
                {favorites.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Wishlist Count */}
              <Link href="/favorites?tab=wishlist" className="relative p-2 text-neutral-400 hover:text-emerald-400 transition-colors" title="Wishlist">
                <ClipboardList className="h-5 w-5" />
                {wishlist.length > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-black">
                    {wishlist.length}
                  </span>
                )}
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleDarkMode}
                className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-900 hover:text-white light:hover:bg-slate-100 light:hover:text-slate-900 transition-colors cursor-pointer"
              >
                {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-500" />}
              </button>

              {/* Admin Panel (If Admin) */}
              {user && user.role === 'admin' && (
                <Link
                  href="/admin"
                  className={`flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold border ${
                    pathname === '/admin' 
                      ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400' 
                      : 'border-neutral-800 text-neutral-400 hover:bg-neutral-900 hover:text-white'
                  } transition-all`}
                >
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}

              {/* User Session Handler */}
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="flex flex-col text-right">
                    <span className="text-xs font-semibold text-white light:text-slate-900">{user.name}</span>
                    <span className="text-[10px] text-neutral-500 uppercase tracking-wider">{user.role}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900/50 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/20 text-neutral-400 transition-all cursor-pointer"
                    title="Log Out"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsAuthOpen(true)}
                  className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-black hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-2 md:hidden">
              {/* Theme Toggle Mobile */}
              <button
                onClick={toggleDarkMode}
                className="rounded-lg p-2 text-neutral-400 transition-colors cursor-pointer"
              >
                {darkMode ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-500" />}
              </button>

              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-900 hover:text-white transition-colors cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="border-b border-neutral-900 bg-[#0c0d10] px-4 py-4 md:hidden animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-base font-semibold hover:text-emerald-400 ${
                    pathname === link.href ? 'text-emerald-400' : 'text-neutral-400'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <hr className="border-neutral-900" />

              <div className="flex items-center justify-around py-2">
                <Link
                  href="/favorites"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 text-sm text-neutral-400 hover:text-red-400"
                >
                  <Heart className="h-5 w-5" />
                  Favorites ({favorites.length})
                </Link>
                <Link
                  href="/favorites?tab=wishlist"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-1.5 text-sm text-neutral-400 hover:text-emerald-400"
                >
                  <ClipboardList className="h-5 w-5" />
                  Wishlist ({wishlist.length})
                </Link>
              </div>

              {user && user.role === 'admin' && (
                <Link
                  href="/admin"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-neutral-800 py-2.5 text-sm font-semibold text-emerald-400"
                >
                  <Shield className="h-4 w-4" />
                  Admin Dashboard
                </Link>
              )}

              {user ? (
                <div className="flex items-center justify-between border-t border-neutral-900 pt-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">{user.name}</span>
                    <span className="text-xs text-neutral-500">{user.email}</span>
                  </div>
                  <button
                    onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }}
                    className="flex items-center gap-2 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/20 cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setIsAuthOpen(true); setIsMobileMenuOpen(false); }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-2.5 text-sm font-semibold text-black cursor-pointer"
                >
                  <LogIn className="h-4 w-4" />
                  Sign In
                </button>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Authentication Modal */}
      <LoginModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
    </>
  );
}
