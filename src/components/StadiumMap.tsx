'use client';

import React from 'react';
import { MapPin, Navigation, Bus, Train, Compass } from 'lucide-react';

interface MapProps {
  coordinates: { lat: number; lng: number };
  address: string;
  name: string;
}

export default function StadiumMap({ coordinates, address, name }: MapProps) {
  // Generate google maps link
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${coordinates.lat},${coordinates.lng}`;

  return (
    <div className="relative overflow-hidden rounded-2xl border border-neutral-900 bg-[#0d0f14] p-5 border-neutral-800/10 light:bg-slate-100 light:border-slate-200">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <h3 className="font-bold text-white flex items-center gap-1.5 text-sm light:text-slate-900">
            <Compass className="h-4 w-4 text-emerald-400" />
            Interactive Map & Transit
          </h3>
          <p className="text-xs text-neutral-400 light:text-slate-500">
            Located at coordinates: <code className="text-[10px] text-emerald-400">{coordinates.lat.toFixed(6)}, {coordinates.lng.toFixed(6)}</code>
          </p>
        </div>
        
        <a 
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-black hover:bg-emerald-400 transition-colors shadow-lg shadow-emerald-500/5 cursor-pointer"
        >
          <Navigation className="h-3.5 w-3.5" />
          Open in Google Maps
        </a>
      </div>

      {/* Styled Mock Vector Pitch Map Panel */}
      <div className="relative h-64 w-full rounded-xl border border-neutral-800 bg-[#12131a] mt-4 flex items-center justify-center overflow-hidden light:bg-slate-200 light:border-slate-300">
        
        {/* Mock Pitch Lines */}
        <div className="absolute inset-4 border border-emerald-500/10 rounded-lg flex items-center justify-center">
          <div className="h-full w-[2px] bg-emerald-500/5"></div>
          <div className="absolute h-20 w-20 rounded-full border border-emerald-500/5"></div>
        </div>

        {/* Outer Ring representing Stadium Façade */}
        <div className="absolute h-44 w-60 rounded-[50px] border-2 border-dashed border-emerald-500/20 bg-emerald-500/5 animate-pulse duration-3000 flex items-center justify-center">
          <span className="text-[10px] font-bold text-emerald-400/50 uppercase tracking-widest">{name}</span>
        </div>

        {/* Marker */}
        <div className="absolute flex flex-col items-center gap-1.5 animate-bounce z-10">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-black shadow-lg shadow-emerald-500/30">
            <MapPin className="h-5 w-5" />
          </div>
        </div>

        {/* Floating details badge */}
        <div className="absolute bottom-3 left-3 rounded-lg bg-[#0c0d10]/90 border border-neutral-800/20 px-3 py-1.5 text-[10px] text-neutral-400 max-w-xs light:bg-white light:border-slate-300">
          <span className="font-semibold text-white block truncate light:text-slate-800">{name}</span>
          <span className="truncate block mt-0.5">{address}</span>
        </div>
      </div>

      {/* Transit quick reference */}
      <div className="mt-4 grid gap-3 grid-cols-3 text-center text-xs text-neutral-400 light:text-slate-600">
        <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-neutral-950/45 light:bg-white border border-neutral-800/10">
          <Train className="h-4 w-4 text-emerald-400" />
          <span className="font-semibold text-neutral-300 light:text-slate-800">Train Hub</span>
          <span className="text-[10px] text-neutral-500">Nuevos Ministerios</span>
        </div>
        
        <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-neutral-950/45 light:bg-white border border-neutral-800/10">
          <MapPin className="h-4 w-4 text-amber-500" />
          <span className="font-semibold text-neutral-300 light:text-slate-800">Metro Station</span>
          <span className="text-[10px] text-neutral-500">Santiago Bernabéu</span>
        </div>
        
        <div className="flex flex-col items-center gap-1 p-2 rounded-xl bg-neutral-950/45 light:bg-white border border-neutral-800/10">
          <Bus className="h-4 w-4 text-emerald-400" />
          <span className="font-semibold text-neutral-300 light:text-slate-800">Bus Network</span>
          <span className="text-[10px] text-neutral-500">Lines 14, 27, 147</span>
        </div>
      </div>
    </div>
  );
}
