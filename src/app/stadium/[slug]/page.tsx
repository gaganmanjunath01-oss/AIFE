import React from 'react';
import { getStadiumBySlug, getReviews } from '@/lib/resilientDb';
import { notFound } from 'next/navigation';
import StadiumMap from '@/components/StadiumMap';
import ReviewSection from '@/components/ReviewSection';
import DetailsTabs from './DetailsTabs';
import { MapPin, Users, Calendar, Award } from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function StadiumDetailsPage({ params }: Props) {
  const slug = (await params).slug;
  const stadium = await getStadiumBySlug(slug);

  if (!stadium) {
    notFound();
  }

  const reviews = await getReviews(stadium.id || stadium.slug);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* 1. Hero Gallery */}
      <section className="relative h-96 w-full overflow-hidden rounded-3xl border border-neutral-900 shadow-2xl">
        {/* Main image */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img 
          src={stadium.images?.[0] || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80'} 
          alt={stadium.name}
          className="h-full w-full object-cover brightness-50"
        />

        {/* Floating Overview overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent flex flex-col justify-end p-6 md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400 border border-emerald-500/20">
                <Award className="h-3 w-3" />
                Featured Arena
              </span>
              <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-5xl">
                {stadium.name}
              </h1>
              
              {/* Meta indicators */}
              <div className="flex flex-wrap items-center gap-4 text-sm text-neutral-300">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4 text-emerald-400" />
                  {stadium.location.city}, {stadium.location.country}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="h-4 w-4 text-emerald-400" />
                  {stadium.capacity.toLocaleString()} Seats
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4 text-emerald-400" />
                  Opened {stadium.yearOpened}
                </span>
              </div>
            </div>

            {/* Overall score container */}
            <div className="flex flex-col items-center justify-center rounded-2xl bg-neutral-950/80 border border-neutral-800 p-4 min-w-[140px] shadow-xl text-center">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Match-Day Rating</span>
              <span className="text-3xl font-extrabold text-emerald-400 mt-1">
                {(stadium.overallScore || stadium.seatQuality?.overallRating || 9.0).toFixed(1)} <span className="text-xs text-neutral-500">/10</span>
              </span>
              <span className="text-[9px] text-neutral-500 mt-0.5">Based on {reviews.length} reviews</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Content Sections - Managed in client tabs for perfect micro-interactions */}
      <DetailsTabs stadium={stadium} mapComponent={
        <StadiumMap 
          coordinates={stadium.mapCoordinates} 
          address={stadium.location.address} 
          name={stadium.name} 
        />
      } reviewComponent={
        <ReviewSection 
          stadiumId={stadium.id || stadium.slug} 
          initialReviews={reviews} 
        />
      } />

    </div>
  );
}
