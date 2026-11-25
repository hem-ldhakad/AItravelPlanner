import React, { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { 
  Search, MapPin, Star, Compass, Filter, Sparkles, 
  ArrowRight, Heart, Calendar, DollarSign, ChevronRight 
} from 'lucide-react';
import { POPULAR_DESTINATIONS, CATEGORIES } from '../data/destinations';

export default function Explore() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('cat') || 'All';

  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('popular'); // 'popular' | 'rating' | 'costAsc' | 'costDesc'

  // Filtered and sorted destinations
  const filteredDestinations = useMemo(() => {
    return POPULAR_DESTINATIONS.filter(dest => {
      const matchesSearch = 
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = 
        selectedCategory === 'All' || dest.category === selectedCategory;

      return matchesSearch && matchesCategory;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'costAsc') return a.avgCostPerDay.USD - b.avgCostPerDay.USD;
      if (sortBy === 'costDesc') return b.avgCostPerDay.USD - a.avgCostPerDay.USD;
      return (b.popular ? 1 : 0) - (a.popular ? 1 : 0);
    });
  }, [searchQuery, selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-400 border border-sky-400/20">
            <Compass className="w-3.5 h-3.5" />
            Global & Regional Curations
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            Discover Unforgettable Escapes
          </h1>
          <p className="text-slate-400 text-sm sm:text-base">
            Explore handpicked destinations across India and the globe. Filter by interest, budget, or popularity, and launch an AI itinerary with one tap.
          </p>
        </div>

        {/* SEARCH & FILTERS BAR */}
        <div className="glass-panel p-6 rounded-3xl space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Search Input */}
            <div className="md:col-span-2 relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, country, or vibe (e.g. Kyoto, Ladakh, Italy, Beaches)..."
                className="w-full bg-slate-900 border border-white/10 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400 whitespace-nowrap">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-2xl px-4 py-3.5 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-400"
              >
                <option value="popular">Most Popular & Featured</option>
                <option value="rating">Highest Rated</option>
                <option value="costAsc">Budget: Low to High</option>
                <option value="costDesc">Budget: High to Low</option>
              </select>
            </div>

          </div>

          {/* Category Chips Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-white shadow-glow'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* RESULTS GRID */}
        {filteredDestinations.length === 0 ? (
          <div className="text-center py-20 glass-panel rounded-3xl max-w-md mx-auto p-8 border border-white/10">
            <Compass className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-white mb-1">No Destinations Found</h3>
            <p className="text-xs text-slate-400 mb-4">
              Try searching for different keywords or clear the category filters.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-4 py-2 rounded-xl bg-sky-500 text-white text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col group cursor-pointer"
                onClick={() => navigate(`/plan?destination=${encodeURIComponent(dest.name)}`)}
              >
                {/* Image Section */}
                <div className="relative h-64 w-full overflow-hidden">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>

                  {/* Category Chip & Badges */}
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-950/80 text-white backdrop-blur-md border border-white/10">
                      {dest.category}
                    </span>
                    {dest.trending && (
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-sky-500 text-white">
                        Trending
                      </span>
                    )}
                  </div>

                  {/* Rating */}
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-950/80 text-amber-400 backdrop-blur-md border border-white/10">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{dest.rating}</span>
                  </div>

                  {/* Bottom Image Overlay text */}
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white font-display">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-sky-300 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {dest.country} • {dest.region}
                    </p>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-2">
                    {dest.tagline}
                  </p>

                  {/* Highlights Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {dest.highlights.slice(0, 2).map((h, i) => (
                      <span key={i} className="px-2 py-0.5 rounded-md text-[10px] bg-slate-900 border border-white/5 text-slate-400">
                        {h}
                      </span>
                    ))}
                    {dest.highlights.length > 2 && (
                      <span className="px-2 py-0.5 rounded-md text-[10px] bg-slate-900 border border-white/5 text-sky-400">
                        +{dest.highlights.length - 2} more
                      </span>
                    )}
                  </div>

                  {/* Footer Bar */}
                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] text-slate-400 block">Estimated Cost</span>
                      <span className="text-sm font-bold text-white">
                        ${dest.avgCostPerDay.USD} <span className="text-[11px] text-slate-400 font-normal">/ day</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/15 group-hover:bg-sky-500 text-sky-400 group-hover:text-white border border-sky-400/20 text-xs font-semibold transition-all"
                    >
                      <span>Plan Trip</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
