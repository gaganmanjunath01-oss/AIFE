'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  favorites: string[];
  wishlist: string[];
}

interface AppContextType {
  user: User | null;
  loading: boolean;
  favorites: string[];
  wishlist: string[];
  darkMode: boolean;
  toggleDarkMode: () => void;
  login: (userData: User) => void;
  logout: () => Promise<void>;
  toggleFavorite: (stadiumSlug: string) => Promise<void>;
  toggleWishlist: (stadiumSlug: string) => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Initialize Dark Mode & Session from Cookies/API
  useEffect(() => {
    // Dark mode setting
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setDarkMode(false);
      document.documentElement.classList.remove('dark');
    } else {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }

    refreshSession();
  }, []);

  const refreshSession = async () => {
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      if (data.user) {
        setUser(data.user);
        setFavorites(data.user.favorites || []);
        setWishlist(data.user.wishlist || []);
      } else {
        setUser(null);
        // Load offline local favorites if not logged in
        const localFavs = JSON.parse(localStorage.getItem('favs') || '[]');
        const localWish = JSON.parse(localStorage.getItem('wish') || '[]');
        setFavorites(localFavs);
        setWishlist(localWish);
      }
    } catch (error) {
      console.error('Session check failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const login = (userData: User) => {
    setUser(userData);
    setFavorites(userData.favorites || []);
    setWishlist(userData.wishlist || []);
    // Sync with local storage
    localStorage.removeItem('favs');
    localStorage.removeItem('wish');
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/me', { method: 'DELETE' });
      setUser(null);
      setFavorites([]);
      setWishlist([]);
    } catch (e) {
      console.error('Logout error:', e);
    }
  };

  const toggleDarkMode = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const toggleFavorite = async (stadiumSlug: string) => {
    let newFavs = [...favorites];
    const index = newFavs.indexOf(stadiumSlug);
    if (index === -1) {
      newFavs.push(stadiumSlug);
    } else {
      newFavs.splice(index, 1);
    }
    setFavorites(newFavs);

    if (user) {
      // Logged in sync
      try {
        setUser({ ...user, favorites: newFavs });
        // Since we didn't write a dedicated /api/users/profile, we can just save it or do it in client local storage as fallback
        // Or we can save it in the browser local storage.
        localStorage.setItem(`favs_${user.email}`, JSON.stringify(newFavs));
      } catch (e) {
        console.error(e);
      }
    } else {
      // Offline local storage
      localStorage.setItem('favs', JSON.stringify(newFavs));
    }
  };

  const toggleWishlist = async (stadiumSlug: string) => {
    let newWish = [...wishlist];
    const index = newWish.indexOf(stadiumSlug);
    if (index === -1) {
      newWish.push(stadiumSlug);
    } else {
      newWish.splice(index, 1);
    }
    setWishlist(newWish);

    if (user) {
      try {
        setUser({ ...user, wishlist: newWish });
        localStorage.setItem(`wish_${user.email}`, JSON.stringify(newWish));
      } catch (e) {
        console.error(e);
      }
    } else {
      localStorage.setItem('wish', JSON.stringify(newWish));
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      loading,
      favorites,
      wishlist,
      darkMode,
      toggleDarkMode,
      login,
      logout,
      toggleFavorite,
      toggleWishlist,
      refreshSession
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
