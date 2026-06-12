'use client';

import React, { useState } from 'react';
import { 
  Info, Ticket, Eye, Shield, MessageSquare, Utensils, Check, Heart, HelpCircle 
} from 'lucide-react';

interface DetailsTabsProps {
  stadium: any;
  mapComponent: React.ReactNode;
  reviewComponent: React.ReactNode;
}

export default function DetailsTabs({ stadium, mapComponent, reviewComponent }: DetailsTabsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'tickets' | 'seats' | 'food' | 'vip' | 'reviews'>('overview');

  const tabs = [
    { id: 'overview', name: 'Overview', icon: Info },
    { id: 'tickets', name: 'Tickets', icon: Ticket },
    { id: 'seats', name: 'Seat Quality', icon: Eye },
    { id: 'food', name: 'Food & Drink', icon: Utensils },
    { id: 'vip', name: 'VIP Experience', icon: Shield },
    { id: 'reviews', name: 'Fan Reviews', icon: MessageSquare },
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-4 items-start">
      {/* Sidebar Navigation Tabs */}
      <div className="flex flex-row overflow-x-auto lg:flex-col gap-2 p-2 rounded-2xl border border-neutral-900 bg-neutral-950/45 scrollbar-none lg:sticky lg:top-20 light:bg-white light:border-slate-200">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-semibold tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                isActive 
                  ? 'bg-emerald-500 text-black font-bold shadow-lg shadow-emerald-500/10' 
                  : 'text-neutral-400 hover:bg-neutral-900 hover:text-white light:hover:bg-slate-100 light:hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {tab.name}
            </button>
          );
        })}
      </div>

      {/* Main Tab Content Panel */}
      <div className="lg:col-span-3 space-y-6">
        
        {/* 1. Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 p-6 space-y-4 light:bg-white light:border-slate-200">
              <h3 className="text-lg font-bold text-white light:text-slate-900">About the Stadium</h3>
              <p className="text-xs text-neutral-400 leading-relaxed light:text-slate-500">
                {stadium.name} is the home ground of {stadium.homeClubs.join(', ')}. Originally opened in {stadium.yearOpened}, the arena features state-of-the-art designs, a total capacity of {stadium.capacity.toLocaleString()} spectators, and is located in {stadium.location.city}, {stadium.location.country}.
              </p>
              
              <div className="grid gap-4 sm:grid-cols-2 text-xs pt-4 border-t border-neutral-900/60 light:border-slate-100">
                <div>
                  <span className="text-neutral-600 font-semibold block light:text-slate-400">Address</span>
                  <span className="text-neutral-300 font-medium light:text-slate-800">{stadium.location.address}</span>
                </div>
                <div>
                  <span className="text-neutral-600 font-semibold block light:text-slate-400">Home Teams</span>
                  <span className="text-neutral-300 font-medium light:text-slate-800">{stadium.homeClubs.join(', ')}</span>
                </div>
              </div>
            </div>
            
            {mapComponent}
          </div>
        )}

        {/* 2. Tickets Tab */}
        {activeTab === 'tickets' && (
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 p-6 space-y-6 animate-in fade-in duration-200 light:bg-white light:border-slate-200">
            <div className="flex items-center justify-between border-b border-neutral-900/60 pb-3 light:border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-white light:text-slate-900">Matchday Ticket Categories</h3>
                <p className="text-xs text-neutral-400">Standard price tiers for high-demand matchdays (USD calculations included)</p>
              </div>
              <span className={`rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                stadium.ticketInfo.availabilityStatus === 'Available' 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/10'
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/10'
              }`}>
                {stadium.ticketInfo.availabilityStatus}
              </span>
            </div>

            {/* Prices Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-neutral-900 text-neutral-500 light:border-slate-100">
                    <th className="py-3 font-semibold">Seat Category</th>
                    <th className="py-3 font-semibold">Local Currency Price</th>
                    <th className="py-3 font-semibold">Price (USD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-900/40 text-neutral-350 light:divide-slate-100 light:text-slate-700">
                  <tr>
                    <td className="py-3 font-medium text-white light:text-slate-900">General Admission</td>
                    <td className="py-3">{stadium.ticketInfo.generalAdmission.priceLocal} {stadium.ticketInfo.generalAdmission.currency}</td>
                    <td className="py-3">${stadium.ticketInfo.generalAdmission.priceUSD}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-white light:text-slate-900">Lower Tier</td>
                    <td className="py-3">{stadium.ticketInfo.lowerTier.priceLocal} {stadium.ticketInfo.lowerTier.currency}</td>
                    <td className="py-3">${stadium.ticketInfo.lowerTier.priceUSD}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-white light:text-slate-900">Upper Tier</td>
                    <td className="py-3">{stadium.ticketInfo.upperTier.priceLocal} {stadium.ticketInfo.upperTier.currency}</td>
                    <td className="py-3">${stadium.ticketInfo.upperTier.priceUSD}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-white light:text-slate-900">Premium Seats</td>
                    <td className="py-3">{stadium.ticketInfo.premium.priceLocal} {stadium.ticketInfo.premium.currency}</td>
                    <td className="py-3">${stadium.ticketInfo.premium.priceUSD}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-white light:text-slate-900">Hospitality Packages</td>
                    <td className="py-3">{stadium.ticketInfo.hospitality.priceLocal} {stadium.ticketInfo.hospitality.currency}</td>
                    <td className="py-3">${stadium.ticketInfo.hospitality.priceUSD}</td>
                  </tr>
                  <tr>
                    <td className="py-3 font-medium text-white light:text-slate-900">VIP Seats</td>
                    <td className="py-3">{stadium.ticketInfo.vip.priceLocal} {stadium.ticketInfo.vip.currency}</td>
                    <td className="py-3">${stadium.ticketInfo.vip.priceUSD}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Variation Notes */}
            <div className="rounded-xl bg-neutral-900/50 p-4 space-y-2 text-xs border border-neutral-850 light:bg-slate-50 light:border-slate-200">
              <span className="font-bold text-white flex items-center gap-1.5 light:text-slate-800">
                <HelpCircle className="h-4 w-4 text-emerald-400" />
                Matchday Booking Advice
              </span>
              <p className="text-neutral-400 leading-relaxed light:text-slate-600">{stadium.ticketInfo.priceVariationNotes}</p>
            </div>

            {/* Official Button */}
            <a 
              href={stadium.ticketInfo.officialLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-500 py-3 text-xs font-bold text-black hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/10 cursor-pointer"
            >
              Access Official Ticketing Portal
            </a>
          </div>
        )}

        {/* 3. Seat Quality Tab */}
        {activeTab === 'seats' && (
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 p-6 space-y-6 animate-in fade-in duration-200 light:bg-white light:border-slate-200">
            <div>
              <h3 className="text-lg font-bold text-white light:text-slate-900">Seat Infrastructure Review</h3>
              <p className="text-xs text-neutral-400">Detailed metric scores out of 10 representing overall spectator comfort</p>
            </div>

            {/* Metrics grid */}
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {[
                { name: 'Atmosphere', score: stadium.seatQuality.atmosphereRating },
                { name: 'Pitch View Quality', score: stadium.seatQuality.viewRating },
                { name: 'Comfort Level', score: stadium.seatQuality.comfortRating },
                { name: 'Weather Protection', score: stadium.seatQuality.weatherProtectionRating },
                { name: 'Accessibility Flow', score: stadium.seatQuality.accessibilityRating },
                { name: 'Overall Seating Score', score: stadium.seatQuality.overallRating },
              ].map((m) => (
                <div key={m.name} className="border border-neutral-900 bg-neutral-950 p-4 rounded-xl space-y-1 light:bg-slate-50 light:border-slate-200">
                  <span className="text-[10px] text-neutral-600 uppercase tracking-widest font-semibold light:text-slate-400">{m.name}</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-xl font-bold text-white light:text-slate-900">{m.score.toFixed(1)}</span>
                    <span className="text-[9px] text-neutral-500">/ 10</span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1 w-full bg-neutral-800 rounded-full overflow-hidden light:bg-slate-200">
                    <div 
                      className="h-full bg-emerald-500" 
                      style={{ width: `${m.score * 10}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recommendations */}
            <div className="border-t border-neutral-900/60 pt-4 space-y-4 light:border-slate-100">
              <h4 className="font-bold text-white text-sm light:text-slate-900">Spectator Seating Recommendations</h4>
              <div className="grid gap-4 sm:grid-cols-2 text-xs">
                <div className="space-y-1">
                  <span className="font-bold text-emerald-400 block">Best Atmosphere</span>
                  <p className="text-neutral-400 light:text-slate-600">{stadium.seatQuality.recommendations.bestAtmosphere}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-emerald-400 block">Best Value</span>
                  <p className="text-neutral-400 light:text-slate-600">{stadium.seatQuality.recommendations.bestValue}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-emerald-400 block">Best Overall View</span>
                  <p className="text-neutral-400 light:text-slate-600">{stadium.seatQuality.recommendations.bestView}</p>
                </div>
                <div className="space-y-1">
                  <span className="font-bold text-emerald-400 block">Family-Friendly Section</span>
                  <p className="text-neutral-400 light:text-slate-600">{stadium.seatQuality.recommendations.familyFriendly}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. Food & Drink Tab */}
        {activeTab === 'food' && (
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 p-6 space-y-6 animate-in fade-in duration-200 light:bg-white light:border-slate-200">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-900/60 pb-3 light:border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-white light:text-slate-900">Food & Beverage Guide</h3>
                <p className="text-xs text-neutral-400">Evaluate matchday concessions and culinary ratings</p>
              </div>
              <div className="text-xs text-neutral-400">
                Average Food Spending: <span className="font-bold text-emerald-400">€{stadium.foodBeverage.averageSpending}</span> / person
              </div>
            </div>

            {/* Dietary Badges */}
            <div className="flex flex-wrap gap-2">
              {Object.keys(stadium.foodBeverage.dietaryOptions).map((option) => {
                const available = stadium.foodBeverage.dietaryOptions[option];
                return (
                  <span 
                    key={option}
                    className={`rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      available 
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        : 'bg-neutral-900/50 border-neutral-800/20 text-neutral-500 line-through light:bg-slate-100 light:border-slate-200'
                    }`}
                  >
                    {option.replace(/([A-Z])/g, ' $1')}
                  </span>
                );
              })}
            </div>

            {/* Popular Items Table */}
            <div className="overflow-x-auto pt-4">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-neutral-900 text-neutral-500 light:border-slate-100">
                    <th className="py-3 font-semibold">Food Item</th>
                    <th className="py-3 font-semibold">Local Price</th>
                    <th className="py-3 font-semibold">Taste Rating</th>
                    <th className="py-3 font-semibold">Popularity</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-900/40 text-neutral-350 light:divide-slate-100 light:text-slate-700">
                  {stadium.foodBeverage.popularItems.map((item: any, idx: number) => (
                    <tr key={idx}>
                      <td className="py-3 font-medium text-white light:text-slate-900">{item.name}</td>
                      <td className="py-3">€{item.price.toFixed(2)}</td>
                      <td className="py-3 font-bold text-emerald-400">{item.tasteRating.toFixed(1)} / 10</td>
                      <td className="py-3">
                        <span className={`inline-block rounded px-2 py-0.5 text-[9px] font-semibold ${
                          item.popularity === 'High' 
                            ? 'bg-red-500/10 text-red-400 border border-red-500/10'
                            : 'bg-neutral-900 text-neutral-500 light:bg-slate-100'
                        }`}>
                          {item.popularity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. VIP Experience Tab */}
        {activeTab === 'vip' && (
          <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 p-6 space-y-6 animate-in fade-in duration-200 light:bg-white light:border-slate-200">
            <div className="flex items-center justify-between border-b border-neutral-900/60 pb-3 light:border-slate-100">
              <div>
                <h3 className="text-lg font-bold text-white light:text-slate-900">VIP & Hospitality Experience</h3>
                <p className="text-xs text-neutral-400">Exclusive matchday boxes, lounges, and corporate packages</p>
              </div>
              <div className="text-right">
                <span className="text-xl font-extrabold text-emerald-400">{stadium.vipExperience.rating.toFixed(1)}</span>
                <span className="text-[10px] text-neutral-500 block uppercase font-bold">VIP Rating</span>
              </div>
            </div>

            {/* Details */}
            <div className="grid gap-6 md:grid-cols-2 text-xs">
              <div className="space-y-3">
                <div>
                  <span className="text-neutral-600 font-bold block light:text-slate-400 uppercase tracking-widest text-[9px]">Price Range</span>
                  <span className="text-lg font-extrabold text-white light:text-slate-900">{stadium.vipExperience.priceRange}</span>
                </div>
                <div>
                  <span className="text-neutral-600 font-bold block light:text-slate-400 uppercase tracking-widest text-[9px] mb-1">Package Benefits</span>
                  <ul className="space-y-1.5 text-neutral-355 light:text-slate-700">
                    {stadium.vipExperience.benefits.map((b: string) => (
                      <li key={b} className="flex items-start gap-1.5">
                        <Check className="h-4 w-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-3 p-4 rounded-xl bg-neutral-900/50 border border-neutral-850 light:bg-slate-50 light:border-slate-200">
                <span className="text-neutral-600 font-bold block uppercase tracking-widest text-[9px] light:text-slate-400">Is it worth the money?</span>
                <p className="text-neutral-300 leading-relaxed light:text-slate-700">{stadium.vipExperience.description}</p>
                <div className="pt-2 border-t border-neutral-800/80 light:border-slate-200">
                  <span className="font-bold text-emerald-400 block mb-0.5">Final Verdict</span>
                  <p className="text-neutral-450 italic light:text-slate-500">{stadium.vipExperience.verdict}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 6. Fan Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="rounded-2xl border border-neutral-900 bg-[#0d0f14]/50 p-6 animate-in fade-in duration-200 light:bg-slate-50 light:border-slate-200">
            {reviewComponent}
          </div>
        )}

      </div>
    </div>
  );
}
