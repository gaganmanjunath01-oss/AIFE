'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import { Heart, ClipboardList, MapPin, Users, Calendar, ArrowUpRight } from 'lucide-react';

interface StadiumCardProps {
  stadium: {
    id: string;
    name: string;
    slug: string;
    location: { city: string; country: string; address: string };
    capacity: number;
    homeClubs: string[];
    yearOpened: number;
    images: string[];
    overallScore: number;
    seatQuality: { overallRating: number };
  };
}

export default function StadiumCard({ stadium }: StadiumCardProps) {
  const { favorites, wishlist, toggleFavorite, toggleWishlist } = useApp();

  const isFav = favorites.includes(stadium.slug);
  const isWish = wishlist.includes(stadium.slug);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(stadium.slug);
  };

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(stadium.slug);
  };

  return (
    <Link 
      href={`/stadium/${stadium.slug}`} 
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-950/45 hover:border-emerald-500/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.08)] light:bg-white light:border-slate-200 light:hover:border-emerald-500/40"
    >
      {/* Thumbnail */}
      <div className="relative h-48 w-full overflow-hidden bg-neutral-900">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={stadium.images?.[0] || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80'} 
          alt={stadium.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        {/* Floating Badges */}
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className="flex items-center gap-1 rounded-lg bg-[#0c0d10]/75 backdrop-blur-md border border-neutral-800/20 px-2.5 py-1 text-xs font-bold text-emerald-400">
            {stadium.overallScore > 0 ? stadium.overallScore.toFixed(1) : (stadium.seatQuality?.overallRating || 9.0).toFixed(1)} / 10
          </span>
        </div>

        {/* Favorite/Wishlist Controls */}
        <div className="absolute right-3 top-3 flex gap-2">
          <button
            onClick={handleWishlistClick}
            className={`flex h-8 w-8 items-center justify-center rounded-lg backdrop-blur-md border border-neutral-800/10 transition-all cursor-pointer ${
              isWish 
                ? 'bg-emerald-500 text-black border-emerald-500' 
                : 'bg-[#0c0d10]/70 text-neutral-400 hover:text-emerald-400 hover:bg-neutral-900/90'
            }`}
            title="Wishlist"
          >
            <ClipboardList className="h-4 w-4" />
          </button>
          
          <button
            onClick={handleFavoriteClick}
            className={`flex h-8 w-8 items-center justify-center rounded-lg backdrop-blur-md border border-neutral-800/10 transition-all cursor-pointer ${
              isFav 
                ? 'bg-red-500 text-white border-red-500' 
                : 'bg-[#0c0d10]/70 text-neutral-400 hover:text-red-400 hover:bg-neutral-900/90'
            }`}
            title="Favorite"
          >
            <Heart className="h-4 w-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1 text-base light:text-slate-900">
            {stadium.name}
          </h3>
          <ArrowUpRight className="h-4 w-4 text-neutral-500 group-hover:text-emerald-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0" />
        </div>

        {/* Location */}
        <div className="mt-1 flex items-center gap-1 text-xs text-neutral-400 light:text-slate-500">
          <MapPin className="h-3.5 w-3.5" />
          <span>{stadium.location.city}, {stadium.location.country}</span>
        </div>

        {/* Divider */}
        <hr className="my-4 border-neutral-900/80 light:border-slate-100" />

        {/* Meta Grid */}
        <div className="mt-auto grid grid-cols-2 gap-3 text-xs text-neutral-400 light:text-slate-500">
          <div className="flex items-center gap-1.5">
            <Users className="h-4 w-4 text-neutral-500" />
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-600 light:text-slate-400 font-semibold uppercase tracking-wider">Capacity</span>
              <span className="font-semibold text-neutral-300 light:text-slate-700">{stadium.capacity.toLocaleString()}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-neutral-500" />
            <div className="flex flex-col">
              <span className="text-[10px] text-neutral-600 light:text-slate-400 font-semibold uppercase tracking-wider">Opened</span>
              <span className="font-semibold text-neutral-300 light:text-slate-700">{stadium.yearOpened}</span>
            </div>
          </div>
        </div>

        {/* Clubs Tag */}
        <div className="mt-4 flex flex-wrap gap-1">
          {stadium.homeClubs.map((club) => (
            <span key={club} className="rounded-full bg-neutral-900/50 light:bg-slate-100 border border-neutral-800/10 px-2.5 py-0.5 text-[10px] text-neutral-400 light:text-slate-600 font-medium">
              {club}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
