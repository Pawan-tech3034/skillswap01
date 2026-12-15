import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Star,
  Clock,
  Calendar,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Ban,
  SearchX,
} from 'lucide-react';
import {
  CATEGORIES,
  LEVELS,
  getOfferAverageRating,
  getOpenSlots,
  getRecommendedOffers,
  isOfferFullyBooked,
  queryOffers,
} from '../lib/engine.js';
import { CATEGORY_STYLES, LEVEL_STYLES, formatShortDate } from '../lib/format.js';
import TiltCard from './ui/TiltCard.jsx';
import CreditChip from './ui/CreditChip.jsx';

export default function MarketplaceView({ state, onSelectOffer, onOwnOfferClick }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');
  const [sortBy, setSortBy] = useState('rating-desc');

  const now = Date.now();
  const offers = useMemo(
    () => queryOffers(state, { search, category, level, sortBy }, now),
    [state, search, category, level, sortBy]
  );

  const recommended = useMemo(
    () => getRecommendedOffers(state, state.activeMemberId, now, 3),
    [state]
  );

  const hasFilters = search.trim() !== '' || category !== 'All' || level !== 'All';

  const resetFilters = () => {
    setSearch('');
    setCategory('All');
    setLevel('All');
    setSortBy('rating-desc');
  };

  return (
    <div className="space-y-8">
      {/* Recommended Offers Strip */}
      {recommended.length > 0 && !hasFilters && (
        <section aria-label="Recommended offers">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#FBBF24]" />
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
                Recommended For You
              </h2>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Matched to your interests &amp; top mentor ratings
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {recommended.map((offer) => {
              const { average } = getOfferAverageRating(offer);
              const openSlots = getOpenSlots(offer, now);
              return (
                <button
                  key={offer.id}
                  type="button"
                  onClick={() => onSelectOffer(offer)}
                  className="text-left glass-panel glass-panel-hover rounded-2xl p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <span
                      className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold border mb-1.5 ${
                        (CATEGORY_STYLES[offer.category] || CATEGORY_STYLES.Coding).badge
                      }`}
                    >
                      {offer.category}
                    </span>
                    <p className="font-heading font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {offer.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {offer.mentorName} &bull; {openSlots.length} open
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <CreditChip amount={offer.creditCost} size="sm" />
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#FBBF24]">
                      <Star className="w-3.5 h-3.5 fill-[#FBBF24]" />
                      {average > 0 ? average.toFixed(1) : 'New'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Search, Filter & Sort Toolbar */}
      <section className="glass-panel rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills or mentor name (e.g., React, Priya, Guitar)..."
              aria-label="Search skills or mentor"
              data-testid="marketplace-search"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]/50"
            />
          </div>

          {/* Level Filter + Sort */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
            <div className="flex items-center gap-2 flex-1 sm:flex-initial">
              <SlidersHorizontal className="w-4 h-4 text-slate-400 shrink-0 hidden sm:block" />
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                aria-label="Filter by level"
                data-testid="marketplace-level-filter"
                className="w-full sm:w-40 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]/50"
              >
                <option value="All">All Levels</option>
                {LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort offers"
              data-testid="marketplace-sort"
              className="flex-1 sm:w-48 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-white/90 dark:bg-[#0B1020]/70 text-sm text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#7C5CFF]/50"
            >
              <option value="rating-desc">Sort: Highest Rated</option>
              <option value="cost-asc">Sort: Credits (Low → High)</option>
              <option value="cost-desc">Sort: Credits (High → Low)</option>
              <option value="slots-desc">Sort: Most Open Slots</option>
            </select>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {['All', ...CATEGORIES].map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                data-testid={`category-pill-${cat}`}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                  active
                    ? 'bg-[#7C5CFF] text-white border-[#7C5CFF] shadow-glow-violet'
                    : 'bg-white/60 dark:bg-white/5 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10 hover:border-[#7C5CFF]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto text-xs font-semibold text-[#FB7185] hover:underline"
            >
              Clear Filters
            </button>
          )}
        </div>
      </section>

      {/* Results Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
          Skill Marketplace
          <span className="ml-2 text-sm font-medium text-slate-500 dark:text-slate-400">
            ({offers.length} {offers.length === 1 ? 'offer' : 'offers'})
          </span>
        </h2>
      </div>

      {/* Offer Grid or Friendly Empty State */}
      {offers.length === 0 ? (
        <div
          data-testid="marketplace-empty"
          className="glass-panel rounded-2xl p-10 text-center space-y-3"
        >
          <div className="mx-auto w-12 h-12 rounded-2xl bg-[#7C5CFF]/15 flex items-center justify-center">
            <SearchX className="w-6 h-6 text-[#7C5CFF]" />
          </div>
          <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
            No matching skill offers
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Try clearing your search keyword or switching category/level filters to see more peer
            mentors.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-[#7C5CFF] hover:brightness-110 transition"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {offers.map((offer, idx) => {
            const { average, count } = getOfferAverageRating(offer);
            const openSlots = getOpenSlots(offer, now);
            const fullyBooked = isOfferFullyBooked(offer, now);
            const isOwnOffer = offer.mentorId === state.activeMemberId;
            const catStyle = CATEGORY_STYLES[offer.category] || CATEGORY_STYLES.Coding;
            const levelStyle = LEVEL_STYLES[offer.level] || LEVEL_STYLES.Beginner;
            const nextSlot = openSlots[0];

            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.24) }}
              >
                <TiltCard
                  disabled={fullyBooked}
                  className="h-full glass-panel glass-panel-hover p-5 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    {/* Top Row: Category + Level + Credit Chip */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${catStyle.badge}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${catStyle.dot}`} />
                          {offer.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-medium border ${levelStyle}`}
                        >
                          {offer.level}
                        </span>
                      </div>
                      <CreditChip amount={offer.creditCost} size="sm" />
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="font-heading text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {offer.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300/90 mt-1.5 line-clamp-2">
                        {offer.description}
                      </p>
                    </div>
                  </div>

                  {/* Metadata & Action */}
                  <div className="space-y-3 pt-2 border-t border-slate-200/70 dark:border-white/10">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        Mentor: {offer.mentorName}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 font-semibold text-amber-600 dark:text-[#FBBF24]"
                        data-testid={`offer-rating-${offer.id}`}
                      >
                        <Star className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                        {count > 0 ? `${average.toFixed(1)} (${count})` : 'New'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#22D3EE]" />
                        {offer.duration} min
                      </span>

                      {fullyBooked ? (
                        <span
                          data-testid={`fully-booked-badge-${offer.id}`}
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#FB7185]/15 text-[#FB7185] border border-[#FB7185]/35"
                        >
                          <Ban className="w-3 h-3" />
                          Fully Booked
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-[#34D399] font-medium">
                          <Calendar className="w-3.5 h-3.5" />
                          {openSlots.length} {openSlots.length === 1 ? 'slot' : 'slots'} open
                          {nextSlot ? ` • Next ${formatShortDate(nextSlot.startTime)}` : ''}
                        </span>
                      )}
                    </div>

                    {isOwnOffer ? (
                      <button
                        type="button"
                        onClick={() => onOwnOfferClick(offer)}
                        data-testid={`book-offer-${offer.id}`}
                        className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold border border-[#7C5CFF]/35 bg-[#7C5CFF]/10 text-[#7C5CFF] dark:text-[#C4B5FD] hover:bg-[#7C5CFF]/20 flex items-center justify-center gap-1.5 transition"
                      >
                        <UserCheck className="w-4 h-4" />
                        <span>Your Offer (Cannot Book Own)</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={fullyBooked}
                        onClick={() => onSelectOffer(offer)}
                        data-testid={`book-offer-${offer.id}`}
                        className={`w-full py-2.5 px-4 rounded-xl text-sm font-semibold transition ${
                          fullyBooked
                            ? 'bg-slate-200 dark:bg-white/5 text-slate-400 dark:text-slate-500 cursor-not-allowed'
                            : 'bg-gradient-to-r from-[#7C5CFF] to-[#6344F5] text-white hover:brightness-110 shadow-glow-violet'
                        }`}
                      >
                        {fullyBooked ? 'Fully Booked' : 'Book Session'}
                      </button>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}
