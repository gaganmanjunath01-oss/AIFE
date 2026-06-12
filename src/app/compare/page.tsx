'use client';

import React, { useState, useEffect } from 'react';
import { Award, Check, X, ShieldAlert, Scale, ChevronDown } from 'lucide-react';
import Link from 'next/link';

export default function ComparePage() {
  const [stadiums, setStadiums] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedOne, setSelectedOne] = useState<string>('');
  const [selectedTwo, setSelectedTwo] = useState<string>('');

  useEffect(() => {
    const fetchStadiums = async () => {
      try {
        const res = await fetch('/api/stadiums');
        const data = await res.json();
        setStadiums(data.stadiums || []);
        
        // Auto-select Bernabéu and Wembley as defaults
        if (data.stadiums && data.stadiums.length >= 2) {
          setSelectedOne(data.stadiums[0].slug);
          setSelectedTwo(data.stadiums[1].slug);
        }
      } catch (e) {
        console.error('Failed to load stadiums for comparison:', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStadiums();
  }, []);

  const s1 = stadiums.find(s => s.slug === selectedOne);
  const s2 = stadiums.find(s => s.slug === selectedTwo);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-3 text-neutral-500 text-sm">
        <div className="h-6 w-6 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"></div>
        <span>Loading comparison matrices...</span>
      </div>
    );
  }

  interface MetricRow {
    label: string;
    val1: any;
    val2: any;
    isRating?: boolean;
    highlight?: boolean;
  }

  interface SectionRow {
    section: string;
    metrics: MetricRow[];
  }

  const comparisonRows: SectionRow[] = [
    {
      section: "Overview",
      metrics: [
        { label: "City / Country", val1: s1 ? `${s1.location.city}, ${s1.location.country}` : '-', val2: s2 ? `${s2.location.city}, ${s2.location.country}` : '-' },
        { label: "Seating Capacity", val1: s1 ? s1.capacity.toLocaleString() : '-', val2: s2 ? s2.capacity.toLocaleString() : '-' },
        { label: "Year Opened", val1: s1 ? s1.yearOpened : '-', val2: s2 ? s2.yearOpened : '-' },
        { label: "Home Club(s)", val1: s1 ? s1.homeClubs.join(', ') : '-', val2: s2 ? s2.homeClubs.join(', ') : '-' }
      ]
    },
    {
      section: "Seat Quality & Experience Ratings (/10)",
      metrics: [
        { label: "Atmosphere Rating", val1: s1 ? s1.seatQuality.atmosphereRating.toFixed(1) : '-', val2: s2 ? s2.seatQuality.atmosphereRating.toFixed(1) : '-', isRating: true },
        { label: "Sightline & View", val1: s1 ? s1.seatQuality.viewRating.toFixed(1) : '-', val2: s2 ? s2.seatQuality.viewRating.toFixed(1) : '-', isRating: true },
        { label: "Comfort Level", val1: s1 ? s1.seatQuality.comfortRating.toFixed(1) : '-', val2: s2 ? s2.seatQuality.comfortRating.toFixed(1) : '-', isRating: true },
        { label: "Weather Protection", val1: s1 ? s1.seatQuality.weatherProtectionRating.toFixed(1) : '-', val2: s2 ? s2.seatQuality.weatherProtectionRating.toFixed(1) : '-', isRating: true },
        { label: "Accessibility Rating", val1: s1 ? s1.seatQuality.accessibilityRating.toFixed(1) : '-', val2: s2 ? s2.seatQuality.accessibilityRating.toFixed(1) : '-', isRating: true },
        { label: "Overall Match-day Score", val1: s1 ? s1.overallScore.toFixed(1) : '-', val2: s2 ? s2.overallScore.toFixed(1) : '-', isRating: true, highlight: true }
      ]
    },
    {
      section: "Food & Beverage",
      metrics: [
        { label: "Avg. Spending per Head", val1: s1 ? `€${s1.foodBeverage.averageSpending}` : '-', val2: s2 ? `€${s2.foodBeverage.averageSpending}` : '-' },
        { label: "Vegetarian Option", val1: s1 ? (s1.foodBeverage.dietaryOptions.vegetarian ? 'Yes' : 'No') : '-', val2: s2 ? (s2.foodBeverage.dietaryOptions.vegetarian ? 'Yes' : 'No') : '-' },
        { label: "Halal Option", val1: s1 ? (s1.foodBeverage.dietaryOptions.halal ? 'Yes' : 'No') : '-', val2: s2 ? (s2.foodBeverage.dietaryOptions.halal ? 'Yes' : 'No') : '-' },
        { label: "Gluten-Free Option", val1: s1 ? (s1.foodBeverage.dietaryOptions.glutenFree ? 'Yes' : 'No') : '-', val2: s2 ? (s2.foodBeverage.dietaryOptions.glutenFree ? 'Yes' : 'No') : '-' }
      ]
    },
    {
      section: "VIP & Hospitality Pricing",
      metrics: [
        { label: "VIP Range", val1: s1 ? s1.vipExperience.priceRange : '-', val2: s2 ? s2.vipExperience.priceRange : '-' },
        { label: "Hospitality Rating", val1: s1 ? s1.vipExperience.rating.toFixed(1) : '-', val2: s2 ? s2.vipExperience.rating.toFixed(1) : '-', isRating: true }
      ]
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-neutral-900 bg-[#0d0f14] p-8 text-center border-neutral-800/10 light:bg-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-500/5 via-transparent to-transparent opacity-60"></div>
        <div className="relative z-10 space-y-3">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400">
            <Scale className="h-5 w-5" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white md:text-4xl">Compare Stadium Experiences</h1>
          <p className="text-xs text-neutral-400 max-w-md mx-auto light:text-slate-350">Select two football arenas side-by-side to compare seating reviews, atmospheres, prices, and amenities.</p>
        </div>
      </section>

      {/* Selectors panel */}
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Selector One */}
        <div className="flex flex-col gap-2 rounded-2xl border border-neutral-900 bg-neutral-950/45 p-4 light:bg-white light:border-slate-200">
          <label className="text-xs font-semibold text-neutral-400">Select Venue A</label>
          <div className="relative flex items-center rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 light:bg-slate-50 light:border-slate-300">
            <select 
              value={selectedOne} 
              onChange={(e) => setSelectedOne(e.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none cursor-pointer pr-8 light:text-slate-950"
            >
              <option value="" disabled className="bg-[#12131a]">Choose a stadium...</option>
              {stadiums.filter(s => s.slug !== selectedTwo).map(stadium => (
                <option key={stadium.id} value={stadium.slug} className="bg-[#12131a]">{stadium.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 h-4 w-4 text-neutral-500 pointer-events-none" />
          </div>
        </div>

        {/* Selector Two */}
        <div className="flex flex-col gap-2 rounded-2xl border border-neutral-900 bg-neutral-950/45 p-4 light:bg-white light:border-slate-200">
          <label className="text-xs font-semibold text-neutral-400">Select Venue B</label>
          <div className="relative flex items-center rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-2 light:bg-slate-50 light:border-slate-300">
            <select 
              value={selectedTwo} 
              onChange={(e) => setSelectedTwo(e.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none cursor-pointer pr-8 light:text-slate-950"
            >
              <option value="" disabled className="bg-[#12131a]">Choose a stadium...</option>
              {stadiums.filter(s => s.slug !== selectedOne).map(stadium => (
                <option key={stadium.id} value={stadium.slug} className="bg-[#12131a]">{stadium.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 h-4 w-4 text-neutral-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Comparison Grid */}
      {s1 && s2 ? (
        <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 overflow-hidden light:bg-white light:border-slate-200">
          
          {/* Main header row */}
          <div className="grid grid-cols-3 border-b border-neutral-900 bg-neutral-950/80 p-4 text-xs font-bold text-neutral-400 light:bg-slate-50 light:border-slate-200 light:text-slate-500">
            <div>Comparison Metrics</div>
            <div>
              <Link href={`/stadium/${s1.slug}`} className="hover:text-emerald-400 transition-colors block text-white light:text-slate-900 font-extrabold">{s1.name}</Link>
            </div>
            <div>
              <Link href={`/stadium/${s2.slug}`} className="hover:text-emerald-400 transition-colors block text-white light:text-slate-900 font-extrabold">{s2.name}</Link>
            </div>
          </div>

          {/* Metric Groups */}
          <div className="divide-y divide-neutral-900/60 light:divide-slate-200">
            {comparisonRows.map((sectionIdx) => (
              <div key={sectionIdx.section} className="space-y-0.5">
                {/* Section Header */}
                <div className="bg-neutral-900/30 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-emerald-400 light:bg-slate-100">
                  {sectionIdx.section}
                </div>
                
                {/* Rows */}
                <div className="divide-y divide-neutral-900/30 light:divide-slate-100">
                  {sectionIdx.metrics.map((m) => (
                    <div key={m.label} className={`grid grid-cols-3 p-4 text-xs ${m.highlight ? 'bg-emerald-500/5 font-semibold' : ''}`}>
                      <div className="text-neutral-400 light:text-slate-500">{m.label}</div>
                      
                      {/* Metric Val 1 */}
                      <div className={m.isRating ? 'font-bold text-white light:text-slate-900' : 'text-neutral-300 light:text-slate-700'}>
                        {m.val1}
                        {m.isRating && <span className="text-[10px] text-neutral-500 font-normal"> / 10</span>}
                      </div>
                      
                      {/* Metric Val 2 */}
                      <div className={m.isRating ? 'font-bold text-white light:text-slate-900' : 'text-neutral-300 light:text-slate-700'}>
                        {m.val2}
                        {m.isRating && <span className="text-[10px] text-neutral-500 font-normal"> / 10</span>}
                      </div>

                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center border border-dashed border-neutral-800 rounded-2xl py-12 gap-2 text-center text-neutral-500">
          <ShieldAlert className="h-8 w-8 text-neutral-600" />
          <div className="space-y-1">
            <p className="text-sm font-bold text-white">Select Stadiums</p>
            <p className="text-xs text-neutral-600">Please choose two different stadiums above to see comparison charts.</p>
          </div>
        </div>
      )}

    </div>
  );
}
