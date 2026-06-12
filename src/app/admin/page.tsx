'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import { 
  ShieldAlert, ShieldCheck, Trash, Edit, Plus, Users, LayoutDashboard, MessageSquare, Trash2, Award
} from 'lucide-react';

export default function AdminDashboard() {
  const { user, loading: authLoading } = useApp();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<'stadiums' | 'reviews'>('stadiums');
  const [stadiums, setStadiums] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Form States for Add/Edit
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    city: '',
    country: '',
    address: '',
    capacity: 60000,
    homeClubs: '',
    yearOpened: 2000,
    imageUrl: '',
    lat: 40.0,
    lng: -3.0,
    priceGA: 40,
    priceLower: 60,
    priceUpper: 40,
    pricePremium: 100,
    priceHospitality: 350,
    priceVIP: 1000,
    officialLink: '',
    priceVariationNotes: '',
    availabilityStatus: 'Available',
  });

  // Fetch Admin Data
  const fetchData = async () => {
    setLoading(true);
    try {
      const sRes = await fetch('/api/stadiums');
      const sData = await sRes.json();
      setStadiums(sData.stadiums || []);

      const rRes = await fetch('/api/reviews');
      const rData = await rRes.json();
      setReviews(rData.reviews || []);
    } catch (e) {
      console.error('Failed to load admin dashboard datasets:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.push('/');
    } else if (user && user.role === 'admin') {
      fetchData();
    }
  }, [user, authLoading, router]);

  if (authLoading || !user || user.role !== 'admin') {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-3 text-neutral-500 text-sm">
        <ShieldAlert className="h-8 w-8 text-neutral-600 animate-pulse" />
        <span>Verifying administrative clearance credentials...</span>
      </div>
    );
  }

  // Delete Stadium
  const handleDeleteStadium = async (id: string) => {
    if (!confirm('Are you sure you want to delete this stadium? This action is permanent.')) return;
    try {
      const res = await fetch(`/api/stadiums/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setStadiums(stadiums.filter(s => s.id !== id && s.slug !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Delete Review
  const handleDeleteReview = async (id: string) => {
    if (!confirm('Are you sure you want to delete/moderate this review?')) return;
    try {
      const res = await fetch(`/api/reviews/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setReviews(reviews.filter(r => r.id !== id && r._id !== id));
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Save Stadium Form (Create / Update)
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Map form fields to Stadium schema
    const payload = {
      id: editId,
      name: formData.name,
      slug: formData.slug,
      location: {
        city: formData.city,
        country: formData.country,
        address: formData.address,
      },
      capacity: Number(formData.capacity),
      homeClubs: formData.homeClubs.split(',').map(c => c.trim()),
      yearOpened: Number(formData.yearOpened),
      images: [formData.imageUrl || 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80'],
      mapCoordinates: {
        lat: Number(formData.lat),
        lng: Number(formData.lng)
      },
      ticketInfo: {
        generalAdmission: { priceLocal: Number(formData.priceGA), currency: 'EUR', priceUSD: Number(formData.priceGA) },
        lowerTier: { priceLocal: Number(formData.priceLower), currency: 'EUR', priceUSD: Number(formData.priceLower) },
        upperTier: { priceLocal: Number(formData.priceUpper), currency: 'EUR', priceUSD: Number(formData.priceUpper) },
        premium: { priceLocal: Number(formData.pricePremium), currency: 'EUR', priceUSD: Number(formData.pricePremium) },
        hospitality: { priceLocal: Number(formData.priceHospitality), currency: 'EUR', priceUSD: Number(formData.priceHospitality) },
        vip: { priceLocal: Number(formData.priceVIP), currency: 'EUR', priceUSD: Number(formData.priceVIP) },
        officialLink: formData.officialLink || 'https://www.realmadrid.com/en/tickets',
        priceVariationNotes: formData.priceVariationNotes || 'Prices fluctuate based on the league fixture category.',
        availabilityStatus: formData.availabilityStatus
      },
      // Insert default scores for new venues
      seatQuality: {
        atmosphereRating: 8.0,
        viewRating: 8.0,
        comfortRating: 8.0,
        weatherProtectionRating: 8.0,
        accessibilityRating: 8.0,
        overallRating: 8.0,
        recommendations: {
          bestAtmosphere: 'Lower tier stands.',
          bestValue: 'Upper tier stands.',
          bestView: 'Mid-tier lateral stands.',
          familyFriendly: 'East stand sections.'
        }
      },
      foodBeverage: {
        averageSpending: 12,
        dietaryOptions: { vegetarian: true, vegan: false, halal: false, glutenFree: true },
        popularItems: [{ name: 'Standard Concession Hot Dog', price: 6, tasteRating: 6.0, popularity: 'Medium' }]
      },
      vipExperience: {
        priceRange: '€350 - €1,500+',
        description: 'VIP catering and leather seating.',
        benefits: ['Premium buffet', 'Open bar'],
        verdict: 'Excellent corporate package.',
        rating: 8.0
      },
      overallScore: 8.0
    };

    try {
      const endpoint = editId ? `/api/stadiums/${editId}` : '/api/stadiums';
      const method = editId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setIsFormOpen(false);
        setEditId(null);
        fetchData();
        // Reset form data
        setFormData({
          name: '',
          slug: '',
          city: '',
          country: '',
          address: '',
          capacity: 60000,
          homeClubs: '',
          yearOpened: 2000,
          imageUrl: '',
          lat: 40.0,
          lng: -3.0,
          priceGA: 40,
          priceLower: 60,
          priceUpper: 40,
          pricePremium: 100,
          priceHospitality: 350,
          priceVIP: 1000,
          officialLink: '',
          priceVariationNotes: '',
          availabilityStatus: 'Available',
        });
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Open Edit Form
  const openEdit = (stadium: any) => {
    setEditId(stadium.id || stadium.slug);
    setFormData({
      name: stadium.name,
      slug: stadium.slug,
      city: stadium.location.city,
      country: stadium.location.country,
      address: stadium.location.address,
      capacity: stadium.capacity,
      homeClubs: stadium.homeClubs.join(', '),
      yearOpened: stadium.yearOpened,
      imageUrl: stadium.images?.[0] || '',
      lat: stadium.mapCoordinates.lat,
      lng: stadium.mapCoordinates.lng,
      priceGA: stadium.ticketInfo.generalAdmission.priceLocal,
      priceLower: stadium.ticketInfo.lowerTier.priceLocal,
      priceUpper: stadium.ticketInfo.upperTier.priceLocal,
      pricePremium: stadium.ticketInfo.premium.priceLocal,
      priceHospitality: stadium.ticketInfo.hospitality.priceLocal,
      priceVIP: stadium.ticketInfo.vip.priceLocal,
      officialLink: stadium.ticketInfo.officialLink,
      priceVariationNotes: stadium.ticketInfo.priceVariationNotes,
      availabilityStatus: stadium.ticketInfo.availabilityStatus,
    });
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 1. Page Header */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-900 pb-4 light:border-slate-200">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2 light:text-slate-900">
            <ShieldCheck className="h-6 w-6 text-emerald-400" />
            Admin Operations Panel
          </h1>
          <p className="text-xs text-neutral-400">Manage global stadium catalog data, reviews, and moderators</p>
        </div>
        
        <button
          onClick={() => {
            setEditId(null);
            setIsFormOpen(!isFormOpen);
          }}
          className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-black hover:bg-emerald-400 transition-all cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          {isFormOpen ? 'Collapse Form' : 'Add New Stadium'}
        </button>
      </section>

      {/* 2. Admin Form Modal / Card */}
      {isFormOpen && (
        <form onSubmit={handleFormSubmit} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 space-y-4 animate-in slide-in-from-top duration-300">
          <h3 className="font-bold text-white text-sm border-b border-emerald-500/10 pb-2">
            {editId ? 'Update Stadium Profile' : 'Register New Arena'}
          </h3>
          
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Stadium Name</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Slug ID (Unique)</label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Home Club(s) (Comma separated)</label>
              <input
                type="text"
                required
                value={formData.homeClubs}
                onChange={(e) => setFormData({ ...formData, homeClubs: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">City</label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Country</label>
              <input
                type="text"
                required
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Seating Capacity</label>
              <input
                type="number"
                required
                value={formData.capacity}
                onChange={(e) => setFormData({ ...formData, capacity: Number(e.target.value) })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Year Opened</label>
              <input
                type="number"
                required
                value={formData.yearOpened}
                onChange={(e) => setFormData({ ...formData, yearOpened: Number(e.target.value) })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Full Address</label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Image URL</label>
              <input
                type="text"
                value={formData.imageUrl}
                placeholder="https://..."
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Latitude</label>
              <input
                type="number"
                step="0.000001"
                required
                value={formData.lat}
                onChange={(e) => setFormData({ ...formData, lat: Number(e.target.value) })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Longitude</label>
              <input
                type="number"
                step="0.000001"
                required
                value={formData.lng}
                onChange={(e) => setFormData({ ...formData, lng: Number(e.target.value) })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Ticket Link</label>
              <input
                type="text"
                value={formData.officialLink}
                placeholder="https://..."
                onChange={(e) => setFormData({ ...formData, officialLink: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Status</label>
              <select
                value={formData.availabilityStatus}
                onChange={(e) => setFormData({ ...formData, availabilityStatus: e.target.value })}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900 p-2.5 text-xs text-white"
              >
                <option value="Available">Available</option>
                <option value="Limited">Limited</option>
                <option value="Sold Out">Sold Out</option>
              </select>
            </div>
          </div>

          <div className="grid gap-3 grid-cols-6 text-[10px] text-neutral-400">
            <div className="space-y-1">
              <label className="font-semibold text-neutral-300">GA Price (€)</label>
              <input type="number" value={formData.priceGA} onChange={(e) => setFormData({ ...formData, priceGA: Number(e.target.value) })} className="w-full rounded bg-neutral-900 p-2 border border-neutral-800 text-white text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-neutral-300">Lower Price (€)</label>
              <input type="number" value={formData.priceLower} onChange={(e) => setFormData({ ...formData, priceLower: Number(e.target.value) })} className="w-full rounded bg-neutral-900 p-2 border border-neutral-800 text-white text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-neutral-300">Upper Price (€)</label>
              <input type="number" value={formData.priceUpper} onChange={(e) => setFormData({ ...formData, priceUpper: Number(e.target.value) })} className="w-full rounded bg-neutral-900 p-2 border border-neutral-800 text-white text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-neutral-300">Premium Price (€)</label>
              <input type="number" value={formData.pricePremium} onChange={(e) => setFormData({ ...formData, pricePremium: Number(e.target.value) })} className="w-full rounded bg-neutral-900 p-2 border border-neutral-800 text-white text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-neutral-300">Hospitality (€)</label>
              <input type="number" value={formData.priceHospitality} onChange={(e) => setFormData({ ...formData, priceHospitality: Number(e.target.value) })} className="w-full rounded bg-neutral-900 p-2 border border-neutral-800 text-white text-xs" />
            </div>
            <div className="space-y-1">
              <label className="font-semibold text-neutral-300">VIP Price (€)</label>
              <input type="number" value={formData.priceVIP} onChange={(e) => setFormData({ ...formData, priceVIP: Number(e.target.value) })} className="w-full rounded bg-neutral-900 p-2 border border-neutral-800 text-white text-xs" />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-300">Pricing Variation Notes</label>
            <input
              type="text"
              value={formData.priceVariationNotes}
              placeholder="E.g. Price increases by 50% for derby games."
              onChange={(e) => setFormData({ ...formData, priceVariationNotes: e.target.value })}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-black hover:bg-emerald-400 cursor-pointer"
          >
            {editId ? 'Save Updates' : 'Add Arena to Database'}
          </button>
        </form>
      )}

      {/* 3. Navigation Tabs */}
      <div className="flex gap-2 border-b border-neutral-900/60 pb-3 light:border-slate-200">
        <button
          onClick={() => setActiveTab('stadiums')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'stadiums'
              ? 'border-emerald-500 text-emerald-400 font-bold'
              : 'border-transparent text-neutral-500 hover:text-white'
          }`}
        >
          <Users className="h-4 w-4" />
          Stadium Inventory ({stadiums.length})
        </button>

        <button
          onClick={() => setActiveTab('reviews')}
          className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wider border-b-2 transition-all cursor-pointer ${
            activeTab === 'reviews'
              ? 'border-emerald-500 text-emerald-400 font-bold'
              : 'border-transparent text-neutral-500 hover:text-white'
          }`}
        >
          <MessageSquare className="h-4 w-4" />
          Review Moderation ({reviews.length})
        </button>
      </div>

      {/* 4. Tab Content Panels */}
      {loading ? (
        <div className="text-center py-20 text-xs text-neutral-500">
          Syncing administration panels...
        </div>
      ) : activeTab === 'stadiums' ? (
        <div className="rounded-2xl border border-neutral-900 bg-neutral-950/45 overflow-hidden light:bg-white light:border-slate-200">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-neutral-900 bg-neutral-950/60 p-4 text-neutral-500 font-bold light:bg-slate-50 light:border-slate-200">
                  <th className="p-4">Stadium Name</th>
                  <th className="p-4">Location</th>
                  <th className="p-4">Capacity</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900/40 text-neutral-300 light:divide-slate-100 light:text-slate-700">
                {stadiums.map((stadium) => (
                  <tr key={stadium.id} className="hover:bg-neutral-900/20">
                    <td className="p-4 font-bold text-white light:text-slate-900">{stadium.name}</td>
                    <td className="p-4">{stadium.location.city}, {stadium.location.country}</td>
                    <td className="p-4">{stadium.capacity.toLocaleString()}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => openEdit(stadium)}
                        className="p-1.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500/20 cursor-pointer"
                        title="Edit Profile"
                      >
                        <Edit className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteStadium(stadium.id || stadium.slug)}
                        className="p-1.5 rounded bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 cursor-pointer"
                        title="Delete Stadium"
                      >
                        <Trash className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.length === 0 ? (
            <div className="text-center py-12 border border-neutral-900 text-neutral-500 text-xs">
              No fan reviews currently registered in the moderation queue.
            </div>
          ) : (
            reviews.map((r) => (
              <div 
                key={r.id || r._id} 
                className="flex items-start justify-between rounded-xl border border-neutral-900 bg-neutral-950/45 p-4 light:bg-white light:border-slate-200"
              >
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white light:text-slate-900">{r.title}</span>
                    <span className="rounded bg-emerald-500/10 px-2 py-0.5 text-[9px] font-semibold text-emerald-400">{r.ratings.overall.toFixed(1)} / 10</span>
                  </div>
                  <p className="text-neutral-400 light:text-slate-500 line-clamp-2">{r.content}</p>
                  <div className="text-[10px] text-neutral-500">
                    By <span className="font-semibold text-neutral-400">{r.userName}</span> &bull; Stadium ID: <span className="font-semibold text-neutral-400">{r.stadiumId}</span> &bull; {new Date(r.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <button
                  onClick={() => handleDeleteReview(r.id || r._id)}
                  className="p-2 rounded bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 flex-shrink-0 cursor-pointer"
                  title="Moderate / Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
