'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { 
  Star, Heart, MessageSquare, Clock, ArrowUpDown, ChevronDown, Check, Send, AlertTriangle 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Review {
  id: string;
  stadiumId: string;
  userId: string;
  userName: string;
  title: string;
  content: string;
  ratings: {
    atmosphere: number;
    seatQuality: number;
    foodQuality: number;
    foodValue: number;
    cleanliness: number;
    security: number;
    accessibility: number;
    vipExperience: number;
    overall: number;
  };
  likes: string[];
  comments: Array<{
    userId: string;
    userName: string;
    content: string;
    createdAt: string;
  }>;
  createdAt: string;
}

interface ReviewSectionProps {
  stadiumId: string;
  initialReviews: Review[];
}

export default function ReviewSection({ stadiumId, initialReviews }: ReviewSectionProps) {
  const { user } = useApp();
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'helpful'>('recent');
  
  // Submit Form States
  const [isOpenForm, setIsOpenForm] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [ratings, setRatings] = useState({
    atmosphere: 8,
    seatQuality: 8,
    foodQuality: 8,
    foodValue: 8,
    cleanliness: 8,
    security: 8,
    accessibility: 8,
    vipExperience: 8,
  });
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Comments State
  const [activeCommentsReviewId, setActiveCommentsReviewId] = useState<string | null>(null);
  const [newCommentText, setNewCommentText] = useState('');

  // Handle Likes
  const handleLike = async (reviewId: string) => {
    if (!user) {
      alert('Please log in to like reviews.');
      return;
    }

    try {
      const res = await fetch(`/api/reviews/${reviewId}/like`, { method: 'POST' });
      if (res.ok) {
        const data = await res.json();
        // Update review likes in state
        setReviews(reviews.map(r => r.id === reviewId ? { ...r, likes: data.review.likes } : r));
      }
    } catch (e) {
      console.error('Failed to like review:', e);
    }
  };

  // Handle comments submit
  const handleCommentSubmit = async (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!user) return;
    if (!newCommentText.trim()) return;

    try {
      const res = await fetch(`/api/reviews/${reviewId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: newCommentText, userName: user.name })
      });
      if (res.ok) {
        const data = await res.json();
        setReviews(reviews.map(r => r.id === reviewId ? { ...r, comments: data.review.comments } : r));
        setNewCommentText('');
      }
    } catch (e) {
      console.error('Failed to add comment:', e);
    }
  };

  // Handle Review Submit
  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');
    setSubmitting(true);

    if (!user) {
      setSubmitError('You must be signed in to submit a review.');
      setSubmitting(false);
      return;
    }

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          stadiumId,
          title,
          content,
          ratings,
          userName: user.name
        })
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit review');
      }

      setReviews([data.review, ...reviews]);
      setIsOpenForm(false);
      setTitle('');
      setContent('');
      
      // Trigger canvas confetti celebration!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err: any) {
      setSubmitError(err.message || 'An error occurred.');
    } finally {
      setSubmitting(false);
    }
  };

  // Sort Reviews
  const sortedReviews = [...reviews].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'highest') {
      return b.ratings.overall - a.ratings.overall;
    }
    if (sortBy === 'helpful') {
      return b.likes.length - a.likes.length;
    }
    return 0;
  });

  // Calculate live overall average for the review form
  const formOverall = Number(
    ((ratings.atmosphere + ratings.seatQuality + ratings.foodQuality + ratings.foodValue + 
      ratings.cleanliness + ratings.security + ratings.accessibility + ratings.vipExperience) / 8).toFixed(1)
  );

  return (
    <div className="space-y-6">
      
      {/* Review Header Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-bold text-white light:text-slate-900">Fan Reviews ({reviews.length})</h2>
          <p className="text-xs text-neutral-400">Share your matchday experiences or read other supporters opinions</p>
        </div>

        <div className="flex items-center gap-2">
          {/* Sorting Select */}
          <div className="relative inline-flex items-center rounded-xl border border-neutral-800 bg-neutral-950 px-3 py-1.5 text-xs text-neutral-300 light:bg-white light:border-slate-200 light:text-slate-700">
            <ArrowUpDown className="mr-1.5 h-3.5 w-3.5 text-neutral-500" />
            <select 
              value={sortBy} 
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent pr-4 outline-none cursor-pointer"
            >
              <option value="recent">Most Recent</option>
              <option value="highest">Highest Rated</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>

          {/* Write a Review Button */}
          {user ? (
            <button
              onClick={() => setIsOpenForm(!isOpenForm)}
              className="rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-black hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              {isOpenForm ? 'Cancel Review' : 'Write a Review'}
            </button>
          ) : (
            <span className="text-xs text-neutral-500">Sign in to write a review.</span>
          )}
        </div>
      </div>

      {/* Review Write Form */}
      {isOpenForm && (
        <form onSubmit={handleReviewSubmit} className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6 space-y-4 animate-in fade-in slide-in-from-top duration-300">
          <div className="flex items-start justify-between border-b border-emerald-500/10 pb-3">
            <div>
              <h3 className="font-bold text-white">Create Stadium Review</h3>
              <p className="text-xs text-neutral-400">Rate your experience honestly across all categories.</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-extrabold text-emerald-400">{formOverall}</span>
              <span className="text-[10px] text-neutral-400 block uppercase font-semibold">Overall Score</span>
            </div>
          </div>

          {submitError && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-400 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              {submitError}
            </div>
          )}

          {/* Fields */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Review Title</label>
              <input
                type="text"
                required
                placeholder="E.g., Phenomenal atmosphere, but high ticket prices"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-emerald-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-neutral-300">Ratings (1 - 10)</label>
              <div className="grid grid-cols-2 gap-2 text-[10px] text-neutral-400">
                {Object.keys(ratings).map((key) => {
                  const val = ratings[key as keyof typeof ratings];
                  return (
                    <div key={key} className="flex items-center justify-between border border-neutral-800 bg-neutral-900/30 p-2 rounded-lg">
                      <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={val}
                        onChange={(e) => setRatings({ ...ratings, [key]: Number(e.target.value) })}
                        className="w-10 bg-neutral-950 border border-neutral-800 text-center rounded text-xs text-white font-bold"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-neutral-300">Review Content</label>
            <textarea
              required
              rows={4}
              placeholder="Describe your overall experience, queues, amenities, security check, food taste..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-900/40 p-2.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="rounded-xl bg-emerald-500 px-6 py-2.5 text-xs font-semibold text-black hover:bg-emerald-400 transition-colors disabled:opacity-50 cursor-pointer"
          >
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      )}

      {/* Review List */}
      <div className="space-y-4">
        {sortedReviews.length === 0 ? (
          <div className="text-center py-10 border border-neutral-900 rounded-2xl text-neutral-500 text-sm">
            No reviews yet. Be the first to share your experience!
          </div>
        ) : (
          sortedReviews.map((review) => {
            const isLiked = user && review.likes.includes(user.id);
            const commentsOpen = activeCommentsReviewId === review.id;

            return (
              <div 
                key={review.id}
                className="rounded-2xl border border-neutral-900 bg-neutral-950/45 p-6 space-y-4 light:bg-white light:border-slate-200"
              >
                {/* Review Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-bold text-white text-sm light:text-slate-900">{review.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-neutral-400">
                      <span className="font-semibold text-neutral-300 light:text-slate-700">{review.userName}</span>
                      <span>&bull;</span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/10">
                      {review.ratings.overall.toFixed(1)}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <p className="text-xs text-neutral-300 leading-relaxed light:text-slate-600">{review.content}</p>

                {/* Sub-ratings Grid */}
                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-neutral-900/60 text-[9px] text-neutral-400 light:border-slate-100">
                  {Object.keys(review.ratings).filter(k => k !== 'overall').map((metric) => (
                    <div key={metric} className="flex flex-col">
                      <span className="capitalize text-neutral-600 light:text-slate-400 font-semibold">{metric.replace(/([A-Z])/g, ' $1')}</span>
                      <span className="font-bold text-white mt-0.5 light:text-slate-800">{review.ratings[metric as keyof typeof review.ratings]}/10</span>
                    </div>
                  ))}
                </div>

                {/* Interactions footer */}
                <div className="flex items-center gap-4 pt-4 border-t border-neutral-900/60 light:border-slate-100">
                  <button
                    onClick={() => handleLike(review.id)}
                    className={`flex items-center gap-1 text-xs transition-colors cursor-pointer ${
                      isLiked ? 'text-red-500' : 'text-neutral-500 hover:text-red-400'
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
                    <span>{review.likes.length} Likes</span>
                  </button>

                  <button
                    onClick={() => setActiveCommentsReviewId(commentsOpen ? null : review.id)}
                    className="flex items-center gap-1 text-xs text-neutral-500 hover:text-emerald-400 cursor-pointer"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>{review.comments.length} Comments</span>
                  </button>
                </div>

                {/* Comments Section */}
                {commentsOpen && (
                  <div className="space-y-3 pl-4 border-l-2 border-neutral-900 pt-3 light:border-slate-100">
                    <h5 className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Comments</h5>
                    
                    {/* Comments List */}
                    <div className="space-y-3">
                      {review.comments.map((comment, cIdx) => (
                        <div key={cIdx} className="text-xs space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-neutral-300 light:text-slate-700">{comment.userName}</span>
                            <span className="text-[10px] text-neutral-500">{new Date(comment.createdAt).toLocaleDateString()}</span>
                          </div>
                          <p className="text-neutral-400 light:text-slate-600">{comment.content}</p>
                        </div>
                      ))}
                    </div>

                    {/* Add Comment Form */}
                    {user ? (
                      <form 
                        onSubmit={(e) => handleCommentSubmit(e, review.id)}
                        className="flex gap-2 pt-2"
                      >
                        <input
                          type="text"
                          placeholder="Write a comment..."
                          value={newCommentText}
                          onChange={(e) => setNewCommentText(e.target.value)}
                          className="flex-1 rounded-xl border border-neutral-850 bg-neutral-900/50 px-3 py-1.5 text-xs text-white placeholder-neutral-500 outline-none focus:border-emerald-500"
                        />
                        <button
                          type="submit"
                          className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500 text-black hover:bg-emerald-400 cursor-pointer"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    ) : (
                      <p className="text-[10px] text-neutral-500 italic">Log in to comment.</p>
                    )}
                  </div>
                )}

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
