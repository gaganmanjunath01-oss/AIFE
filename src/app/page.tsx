'use client';

import React, { useState, useEffect } from 'react';
import StadiumCard from '@/components/StadiumCard';
import { Search, Loader2, ArrowRight, Star, Compass, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [stadiums, setStadiums] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [debouncedSearch, setDebouncedSearch] = useState('');

  // Fetch Stadiums
  useEffect(() => {
    const fetchStadiums = async () => {
      setLoading(true);
      try {
        const url = debouncedSearch 
          ? `/api/stadiums?search=${encodeURIComponent(debouncedSearch)}`
          : '/api/stadiums';
        const res = await fetch(url);
        const data = await res.json();
        setStadiums(data.stadiums || []);
      } catch (error) {
        console.error('Error loading stadiums:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStadiums();
  }, [debouncedSearch]);

  // Debounce Search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Sort stadiums by rating
  const topRated = [...stadiums]
    .sort((a, b) => (b.overallScore || 0) - (a.overallScore || 0))
    .slice(0, 3);

  // Mock trending matches
  const trendingMatches = [
    {
      id: "m-1",
      teamHome: "Real Madrid",
      teamAway: "Barcelona",
      stadiumName: "Santiago Bernabéu",
      slug: "santiago-bernabeu",
      date: "Oct 26, 2025",
      logo: "🇪🇸"
    },
    {
      id: "m-2",
      teamHome: "England",
      teamAway: "Germany",
      stadiumName: "Wembley Stadium",
      slug: "wembley-stadium",
      date: "Nov 14, 2026",
      logo: "🇬🇧"
    }
  ];

  return (
    <div className="space-y-12">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-[#0d0f14] px-6 py-16 text-center md:px-12 md:py-24 shadow-2xl glow-green border-neutral-800/10 light:bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/10 via-transparent to-transparent opacity-60"></div>
        <div className="relative z-10 mx-auto max-w-3xl space-y-6">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
            <Star className="h-3 w-3 fill-current" />
            Ranked & Reviewed by Supporters
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white md:text-6xl bg-clip-text">
            Discover the Ultimate <br className="hidden sm:inline" />
            Football <span className="text-emerald-400">Match-Day</span> Experience
          </h1>
          <p className="text-base text-neutral-400 max-w-xl mx-auto light:text-slate-300">
            Compare ticket prices, explore food options, find the best seats for atmosphere, and access verified fan guides for top stadiums.
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-lg pt-4">
            <div className="relative flex items-center rounded-2xl border border-neutral-800 bg-[#12131a]/80 backdrop-blur-md px-3.5 py-1.5 focus-within:border-emerald-500/50 shadow-xl transition-all">
              <Search className="h-5 w-5 text-neutral-500 flex-shrink-0" />
              <input
                type="text"
                placeholder="Search stadium, club, competition, or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent px-3 py-2 text-sm text-white placeholder-neutral-500 outline-none"
              />
              {loading && <Loader2 className="h-4 w-4 animate-spin text-emerald-500" />}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Trending Matches */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2 light:text-slate-900">
          <Compass className="h-5 w-5 text-emerald-400" />
          Trending Fixtures & Venues
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {trendingMatches.map((match) => (
            <Link 
              key={match.id}
              href={`/stadium/${match.slug}`}
              className="flex items-center justify-between rounded-2xl border border-neutral-900 bg-neutral-950/45 p-4 hover:border-emerald-500/30 transition-all light:bg-white light:border-slate-200"
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{match.logo}</span>
                <div>
                  <div className="font-bold text-sm text-white light:text-slate-900">
                    {match.teamHome} vs {match.teamAway}
                  </div>
                  <div className="text-xs text-neutral-500 mt-0.5">
                    {match.stadiumName} &bull; {match.date}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold group">
                Venue Details
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Stadiums */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-white light:text-slate-900">Stadium Directory</h2>
          <span className="text-xs text-neutral-500 font-medium">Showing {stadiums.length} venues</span>
        </div>

        {loading && stadiums.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-3">
            <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
            <span className="text-sm text-neutral-500 font-semibold">Loading football arenas...</span>
          </div>
        ) : stadiums.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-neutral-800 rounded-2xl gap-3">
            <AlertCircle className="h-8 w-8 text-neutral-600" />
            <div className="space-y-1">
              <p className="text-sm font-bold text-white light:text-slate-800">No venues found</p>
              <p className="text-xs text-neutral-500">Try refining your search query or check spelling.</p>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {stadiums.map((stadium) => (
              <StadiumCard key={stadium.id} stadium={stadium} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Top-Rated Venues Highlight */}
      {topRated.length > 0 && (
        <section className="space-y-4 rounded-3xl border border-neutral-900/60 bg-[#0d0f14]/50 p-6 md:p-8 light:bg-slate-100/50">
          <div className="flex flex-col gap-1">
            <h2 className="text-xl font-bold text-white light:text-slate-900">Top-Rated Matchday Cauldrons</h2>
            <p className="text-xs text-neutral-500">Based on fan reviews and overall seating/atmosphere ratings</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {topRated.map((s, idx) => (
              <Link
                key={s.id}
                href={`/stadium/${s.slug}`}
                className="relative overflow-hidden rounded-2xl border border-neutral-900 bg-neutral-950/80 p-4 hover:border-emerald-500/20 transition-all flex items-center justify-between group light:bg-white light:border-slate-200"
              >
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 rounded bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                    Rank #{idx + 1}
                  </span>
                  <div className="font-bold text-sm text-white group-hover:text-emerald-400 transition-colors line-clamp-1 light:text-slate-900">
                    {s.name}
                  </div>
                  <div className="text-xs text-neutral-500">{s.location.city}, {s.location.country}</div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-extrabold text-emerald-400">
                    {(s.overallScore || s.seatQuality?.overallRating || 9.0).toFixed(1)}
                  </div>
                  <div className="text-[9px] text-neutral-600 uppercase tracking-widest font-bold">Score</div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
