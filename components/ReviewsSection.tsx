'use client';

import React, { useState } from 'react';
import { Star, CheckCircle2, MessageSquarePlus, ThumbsUp, X, Filter } from 'lucide-react';
import { CUSTOMER_REVIEWS, CustomerReview } from '@/lib/coffee-data';

export const ReviewsSection: React.FC = () => {
  const [reviewsList, setReviewsList] = useState<CustomerReview[]>(CUSTOMER_REVIEWS);
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [isWriteModalOpen, setIsWriteModalOpen] = useState(false);

  // Form state for new review submission
  const [newAuthor, setNewAuthor] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newProduct, setNewProduct] = useState('Yirgacheffe Floral Reserve');
  const [newTitle, setNewTitle] = useState('');
  const [newComment, setNewComment] = useState('');
  const [newBrewMethod, setNewBrewMethod] = useState('Pour Over');

  const filteredReviews = reviewsList.filter((rev) => {
    if (filterRating === 'all') return true;
    return rev.rating === filterRating;
  });

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment || !newTitle) return;

    const newRev: CustomerReview = {
      id: `rev-${Date.now()}`,
      author: newAuthor,
      location: newLocation || 'United States',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      rating: newRating,
      date: 'Just now',
      title: newTitle,
      comment: newComment,
      verifiedBuyer: true,
      productName: newProduct,
      brewMethod: newBrewMethod
    };

    setReviewsList([newRev, ...reviewsList]);
    setIsWriteModalOpen(false);

    // Reset form
    setNewAuthor('');
    setNewLocation('');
    setNewTitle('');
    setNewComment('');
  };

  return (
    <section id="reviews" className="py-20 bg-[#FBF8F3] border-t border-[#E6DCCD]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-[#A85B3A] uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A85B3A]"></span>
              <span>Real Coffee Lovers</span>
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#231812]">
              Loved by Morning Ritualists
            </h2>
            <p className="text-sm sm:text-base text-[#6B5B51]">
              Read verified testimonials from daily coffee drinkers, barista champions, and organic roast lovers across the country.
            </p>
          </div>

          <button
            onClick={() => setIsWriteModalOpen(true)}
            className="mt-6 lg:mt-0 inline-flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-[#FAF5ED] border border-[#C89B58] text-[#4A2E1B] text-xs sm:text-sm font-semibold hover:bg-[#F5EEE2] transition-colors shadow-2xs self-start lg:self-auto cursor-pointer"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#C89B58]" />
            <span>Write a Review</span>
          </button>
        </div>

        {/* Rating Summary Banner */}
        <div className="bg-[#FAF5ED] rounded-2xl p-6 border border-[#E6DCCD] mb-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          
          <div className="md:col-span-4 text-center md:text-left border-b md:border-b-0 md:border-r border-[#E6DCCD] pb-6 md:pb-0 md:pr-6 space-y-2">
            <div className="font-serif-display text-5xl font-bold text-[#231812]">4.95</div>
            <div className="flex justify-center md:justify-start items-center text-[#C89B58] space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <p className="text-xs text-[#6B5B51] font-medium">Based on 1,248 verified customer reviews</p>
          </div>

          <div className="md:col-span-8 space-y-1.5 text-xs text-[#6B5B51]">
            {[
              { label: '5 Stars', pct: '96%', count: 1198 },
              { label: '4 Stars', pct: '3.5%', count: 42 },
              { label: '3 Stars', pct: '0.5%', count: 8 },
            ].map((row, idx) => (
              <div key={idx} className="flex items-center space-x-3">
                <span className="w-12 font-medium text-[#231812] shrink-0">{row.label}</span>
                <div className="flex-1 bg-[#F2EBE0] h-2.5 rounded-full overflow-hidden">
                  <div className="bg-[#C89B58] h-full rounded-full" style={{ width: row.pct }}></div>
                </div>
                <span className="w-12 text-right text-[#8E7C70] shrink-0">{row.count}</span>
              </div>
            ))}
          </div>

        </div>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredReviews.map((review) => (
            <div
              key={review.id}
              className="bg-[#FAF5ED] p-6 rounded-2xl border border-[#E6DCCD] space-y-4 flex flex-col justify-between hover:border-[#C89B58]/60 transition-all shadow-2xs"
            >
              <div className="space-y-3">
                
                {/* Rating Stars & Date */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-[#C89B58] space-x-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#8E7C70]">{review.date}</span>
                </div>

                <h4 className="font-serif-display text-lg font-bold text-[#231812]">
                  &quot;{review.title}&quot;
                </h4>

                <p className="text-xs text-[#6B5B51] leading-relaxed italic">
                  &quot;{review.comment}&quot;
                </p>
              </div>

              {/* Reviewer Details */}
              <div className="pt-4 border-t border-[#E6DCCD] flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <img
                    src={review.avatar}
                    alt={review.author}
                    className="w-9 h-9 rounded-full object-cover border border-[#E6DCCD]"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-xs font-bold text-[#231812] block flex items-center gap-1">
                      {review.author}
                      {review.verifiedBuyer && (
                        <span title="Verified Buyer">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#A85B3A]" />
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] text-[#8E7C70]">
                      {review.location} • {review.brewMethod}
                    </span>
                  </div>
                </div>

                <span className="text-[10px] font-medium text-[#7C5335] bg-[#F2EBE0] px-2 py-0.5 rounded border border-[#E6DCCD]">
                  {review.productName.split(' ')[0]}
                </span>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Write a Review Modal */}
      {isWriteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-[#FAF5ED] w-full max-w-lg rounded-2xl border border-[#E6DCCD] shadow-2xl p-6 relative space-y-4">
            
            <div className="flex items-center justify-between border-b border-[#E6DCCD] pb-3">
              <h3 className="font-serif-display text-xl font-bold text-[#231812]">Write Your Review</h3>
              <button
                onClick={() => setIsWriteModalOpen(false)}
                className="text-[#8E7C70] hover:text-[#231812]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddReview} className="space-y-3.5 text-xs text-[#231812]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Maya Lin"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-lg p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Location</label>
                  <input
                    type="text"
                    placeholder="e.g. Seattle, WA"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-lg p-2.5 focus:outline-none focus:border-[#C89B58]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1">Coffee Roast</label>
                  <select
                    value={newProduct}
                    onChange={(e) => setNewProduct(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-lg p-2.5 focus:outline-none focus:border-[#C89B58]"
                  >
                    <option>Yirgacheffe Floral Reserve</option>
                    <option>Sierra Nevada Midnight</option>
                    <option>Aura Solstice Blend</option>
                    <option>Antigua Volcanic Gold</option>
                    <option>Cusco Mountain Decaf</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1">Brewing Method</label>
                  <select
                    value={newBrewMethod}
                    onChange={(e) => setNewBrewMethod(e.target.value)}
                    className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-lg p-2.5 focus:outline-none focus:border-[#C89B58]"
                  >
                    <option>Pour Over / Chemex</option>
                    <option>French Press</option>
                    <option>Espresso Machine</option>
                    <option>Drip / Filter Machine</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Rating</label>
                <div className="flex space-x-2 text-[#C89B58]">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setNewRating(star)}
                      className="p-1"
                    >
                      <Star className={`w-6 h-6 ${star <= newRating ? 'fill-current' : 'text-[#E6DCCD]'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1">Review Headline</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Unbelievable aroma and morning smoothness!"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-lg p-2.5 focus:outline-none focus:border-[#C89B58]"
                />
              </div>

              <div>
                <label className="block font-semibold mb-1">Detailed Feedback</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Tell us about the flavor notes, crema, aroma, or brew experience..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full bg-[#FBF8F3] border border-[#E6DCCD] rounded-lg p-2.5 focus:outline-none focus:border-[#C89B58]"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-[#4A2E1B] text-[#FAF5ED] font-semibold hover:bg-[#362215] transition-colors shadow-md text-sm cursor-pointer"
              >
                Submit Verified Review
              </button>
            </form>

          </div>
        </div>
      )}

    </section>
  );
};
