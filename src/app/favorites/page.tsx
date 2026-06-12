'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import StadiumCard from '@/components/StadiumCard';
import { Heart, ClipboardList, AlertCircle } from 'lucide-react';

function FavoritesContent() {
  const { favorites, wishlist } = useApp();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'wishlist' ? 'wishlist' : 'favorites';
  
  const [activeTab, setActiveTab] = useState<'favorites' | 'wishlist'>(initialTab);
  const [stadiums, setStadiums] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Sync tab with URL search parameter shifts
  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'wishlist') {
      setActiveTab('wishlist');
    } else {
      setActiveTab('favorites');
    }
  }, [searchParams]);

  useEffect(() => {
    const fetchStadiums = async () => {
      try {
        const res = await fetch('/api/stadiums');
        const data = await res.json();
        setStadiums(data.stadiums || []);
      } catch (e) {
        console.error('Failed to load stadiums list:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStadiums();
  }, []);

  const selectedSlugs = activeTab === 'favorites' ? favorites : wishlist;
  const filteredStadiums = stadiums.filter(s => selectedSlugs.includes(s.slug) || selectedSlugs.includes(s.id));

  return (
    <div className="space-y-8 animate-in fade-in duration-350">
      
      {/* 1. Header Area */}
      <section className="space-y-2 border-b border-neutral-900 pb-4 light:border-slate-200">
        <h1 className="text-2xl font-bold tracking-tight text-white light:text-slate-900">Your Saved Matchdays</h1>
        <p className="text-xs text-neutral-400">Manage your dream travel destinations and favorite football arenas</p>
      </section>

      {/* 2. Tab Selectors */}
      <div className="flex gap-2 p-1.5 rounded-xl border border-neutral-900 bg-neutral-950/45 w-fit light:bg-white light:border-slate-200">
        <button
          onClick={() => setActiveTab('favorites')}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wider transition-all cursor-pointer ${
            activeTab === 'favorites'
              ? 'bg-red-500 text-white font-bold'
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <Heart className="h-4 w-4" />
          Favorites ({favorites.length})
        </button>

        <button
          onClick={() => setActiveTab('wishlist')}
          className={`flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wider transition-all cursor-pointer ${
            activeTab === 'wishlist'
              ? 'bg-emerald-500 text-black font-bold'
              : 'text-neutral-400 hover:text-white'
          }`}
        >
          <ClipboardList className="h-4 w-4" />
          Wishlist ({wishlist.length})
        </button>
      </div>

      {/* 3. Stadium Cards List */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-neutral-500 text-xs">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"></div>
          <span>Syncing your list...</span>
        </div>
      ) : filteredStadiums.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-neutral-850 rounded-2xl gap-3">
          <AlertCircle className="h-8 w-8 text-neutral-600 animate-pulse" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-white">Your list is currently empty</h3>
            <p className="text-xs text-neutral-500">
              {activeTab === 'favorites' 
                ? 'Click the heart icon on any stadium card on the homepage to save it as a favorite.'
                : 'Save venues to your wishlist to plan future trips and get ticketing updates.'}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredStadiums.map((stadium) => (
            <StadiumCard key={stadium.id} stadium={stadium} />
          ))}
        </div>
      )}

    </div>
  );
}

export default function FavoritesPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center py-20 gap-3 text-neutral-500 text-xs">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"></div>
        <span>Syncing your list...</span>
      </div>
    }>
      <FavoritesContent />
    </Suspense>
  );
}
