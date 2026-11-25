import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Sparkles, Search, ArrowRight, MapPin, Calendar, Compass, 
  ShieldCheck, Banknote, Heart, Star, ChevronRight, Play, CheckCircle2,
  TrendingUp, Award, Layers, Zap
} from 'lucide-react';
import { POPULAR_DESTINATIONS } from '../data/destinations';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/explore?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/explore');
    }
  };

  const trendingDestinations = POPULAR_DESTINATIONS.slice(0, 6);

  const steps = [
    {
      num: "01",
      title: "Set Your Travel Intent",
      desc: "Tell us your dream destination, budget, duration, companions, and whether you crave serenity, thrill, or culture.",
      icon: Compass,
      tag: "Intelligent Intake"
    },
    {
      num: "02",
      title: "AI Synthesizes Itinerary",
      desc: "Our neural algorithms match historical routes, weather patterns, and local gems into an optimized minute-by-minute plan.",
      icon: Sparkles,
      tag: "Instant Neural Match"
    },
    {
      num: "03",
      title: "Explore & Custom Tune",
      desc: "Swap activities with one click, inspect live budget breakdowns, download PDF guides, and embark with confidence.",
      icon: CheckCircle2,
      tag: "Live Interactive Trip"
    }
  ];

  const features = [
    {
      title: "AI-Powered Itineraries",
      desc: "Every day is dynamically generated with balanced pacing, realistic transit calculations, and morning-to-night flow.",
      icon: Sparkles,
      gradient: "from-sky-500/20 to-blue-600/20",
      border: "border-sky-500/30"
    },
    {
      title: "Smart Budget Allocation",
      desc: "Visual interactive charts categorize flights, boutique stays, gastronomy, and buffer margins without surprises.",
      icon: Banknote,
      gradient: "from-teal-500/20 to-emerald-600/20",
      border: "border-teal-500/30"
    },
    {
      title: "Hyper-Personalized Vibes",
      desc: "Tailored to your bespoke travel persona: foodie, history buff, adrenaline chaser, luxury seeker, or serene nomad.",
      icon: Award,
      gradient: "from-purple-500/20 to-indigo-600/20",
      border: "border-purple-500/30"
    },
    {
      title: "Secret Hidden Gems",
      desc: "Skip typical tourist traps. Discover cliffside sunset nooks, underground speakeasies, and authentic local artisans.",
      icon: Compass,
      gradient: "from-amber-500/20 to-orange-600/20",
      border: "border-amber-500/30"
    }
  ];

  const testimonials = [
    {
      quote: "Atlas AI planned our 8-day trip to Kyoto & Tokyo down to perfection. The pacing between crowded shrines and quiet bamboo gardens was pure magic.",
      name: "Ananya Sharma",
      role: "Product Designer, Bangalore",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "The interactive budget dashboard alone saved us easily $600 in Amalfi. Being able to tweak activities and export the PDF made group travel seamless.",
      name: "Marcus Vance",
      role: "Software Architect, San Francisco",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      quote: "As someone who hates planning spreadsheets, generating a 5-day Leh-Ladakh adventure in under 20 seconds felt like living in the future.",
      name: "Rohan & Priya Kapoor",
      role: "Content Creators, Mumbai",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Ambient Glows & Imagery */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=2000&q=85" 
            alt="Cinematic mountain travel panorama"
            className="w-full h-full object-cover object-center opacity-25 scale-105 transform filter blur-[1px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-slate-950/90"></div>
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-sky-500/15 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-indigo-600/15 rounded-full blur-[120px] pointer-events-none"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/90 border border-sky-400/30 text-sky-400 text-xs sm:text-sm font-medium mb-8 shadow-glow backdrop-blur-md"
          >
            <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
            <span>Atlas AI 2.0 Engine Live • Over 140,000 itineraries generated</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white font-display leading-[1.1] mb-6"
          >
            Your Next Adventure, <br />
            <span className="text-gradient">Planned by AI.</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 font-normal"
          >
            Discover destinations, create personalized itineraries, and travel smarter with an autonomous travel brain designed for real adventurers.
          </motion.p>

          {/* Primary Action & Quick Search */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-2xl mx-auto mb-14"
          >
            <Link
              to="/plan"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-400 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-semibold text-base shadow-glow flex items-center justify-center gap-3 group transition-all duration-200"
            >
              <Sparkles className="w-5 h-5 text-sky-100 group-hover:rotate-12 transition-transform" />
              <span>Plan My Trip With AI</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              to="/explore"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-200 font-medium text-base backdrop-blur-md transition-all flex items-center justify-center gap-2"
            >
              <Compass className="w-5 h-5 text-sky-400" />
              <span>Explore Top Destinations</span>
            </Link>
          </motion.div>

          {/* Quick Search Bar */}
          <motion.div 
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="max-w-2xl mx-auto"
          >
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <div className="absolute left-4 text-slate-400">
                <MapPin className="w-5 h-5 text-sky-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Where do you want to explore? (e.g. Kyoto, Ladakh, Amalfi Coast, Bali...)"
                className="w-full pl-12 pr-28 py-4 rounded-2xl bg-slate-900/90 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-500/20 shadow-2xl backdrop-blur-xl transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs sm:text-sm font-semibold transition-all shadow-glow"
              >
                Search
              </button>
            </form>
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs text-slate-400">
              <span className="text-slate-500">Popular right now:</span>
              {['Kyoto', 'Ladakh', 'Santorini', 'Interlaken', 'Dubai'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => navigate(`/explore?search=${tag}`)}
                  className="px-2.5 py-1 rounded-full bg-slate-900/60 border border-white/5 hover:border-sky-400/40 hover:text-sky-400 transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>

        </div>
      </section>

      {/* POPULAR DESTINATIONS PREVIEW */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-sky-400 text-xs font-semibold uppercase tracking-wider mb-2">
              <TrendingUp className="w-4 h-4" />
              Curated Escapes
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white">
              Trending Global & Indian Wonders
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-2 max-w-xl">
              Hand-picked bucket-list destinations vetted for peak seasonal beauty, rich culture, and thrilling itineraries.
            </p>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 text-sm font-semibold text-sky-400 hover:text-sky-300 group"
          >
            <span>View All Destinations</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingDestinations.map((dest) => (
            <div 
              key={dest.id}
              onClick={() => navigate(`/plan?destination=${encodeURIComponent(dest.name)}`)}
              className="group cursor-pointer rounded-2xl overflow-hidden glass-card glass-card-hover border border-white/10 flex flex-col"
            >
              {/* Image Frame */}
              <div className="relative h-60 w-full overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                
                {/* Category & Badge */}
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

                {/* Bottom title inside cover */}
                <div className="absolute bottom-3 left-4 right-4">
                  <h3 className="text-xl font-bold text-white font-display">
                    {dest.name}
                  </h3>
                  <p className="text-xs text-sky-300 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {dest.country} • {dest.region}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed mb-4">
                  {dest.tagline}
                </p>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-400 block">Est. Daily Budget</span>
                    <span className="text-white font-semibold text-sm">
                      ${dest.avgCostPerDay.USD} / day
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 block">Ideal Stay</span>
                    <span className="text-sky-400 font-semibold text-xs">
                      {dest.recommendedDuration}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sky-400 text-xs font-semibold uppercase tracking-wider">
              Zero Hassle Logistics
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2">
              How Atlas AI Plans In Seconds
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              Say goodbye to juggling 15 open browser tabs, disorganized spreadsheets, and contradictory TripAdvisor reviews.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, idx) => {
              const IconComp = s.icon;
              return (
                <div 
                  key={s.num} 
                  className="relative glass-card p-8 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-sky-500/40 transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-400/20 text-sky-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-sky-500 group-hover:text-white transition-all">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-3xl font-extrabold text-slate-700 font-display">
                      {s.num}
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-semibold text-sky-400 uppercase tracking-wider block mb-1">
                      {s.tag}
                    </span>
                    <h3 className="text-xl font-bold text-white font-display mb-3">
                      {s.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CORE FEATURES SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="features">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sky-400 text-xs font-semibold uppercase tracking-wider">
            Engineered For Travelers
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2">
            Intelligent Features You’ll Love
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-3">
            Every screen is purpose-built to eliminate decision fatigue and give you sheer confidence before you pack your bags.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div 
                key={f.title}
                className={`p-8 rounded-3xl bg-slate-900/60 border ${f.border} backdrop-blur-xl relative overflow-hidden group hover:-translate-y-1 transition-all duration-300`}
              >
                <div className={`absolute top-0 right-0 w-48 h-48 bg-gradient-to-br ${f.gradient} rounded-full blur-3xl pointer-events-none`}></div>
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-sky-400 mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white font-display mb-3">
                  {f.title}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {f.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-900/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-sky-400 text-xs font-semibold uppercase tracking-wider">
              Traveler Stories
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold font-display text-white mt-2">
              Loved by Explorers Worldwide
            </h2>
            <p className="text-slate-400 text-sm sm:text-base mt-3">
              See how modern travelers are exploring further, spending smarter, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className="glass-card p-7 rounded-2xl border border-white/10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-400 mb-4">
                    {[...Array(t.rating)].map((_, r) => (
                      <Star key={r} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-slate-300 text-sm italic leading-relaxed mb-6">
                    "{t.quote}"
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/10">
                  <img 
                    src={t.avatar} 
                    alt={t.name} 
                    className="w-11 h-11 rounded-full object-cover border border-sky-400/30"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white">{t.name}</h4>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden p-8 sm:p-14 bg-gradient-to-r from-sky-950 via-slate-900 to-indigo-950 border border-sky-500/30 text-center shadow-glow-lg">
          <div className="relative z-10 max-w-3xl mx-auto">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-400 border border-sky-400/30 inline-block mb-4">
              Instant Generation • No Account Required
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white font-display mb-4">
              Ready to Craft Your Custom Escape?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto">
              Tell our AI where you want to go. Within 20 seconds, you'll have an end-to-end itinerary with costs, gems, and daily timing.
            </p>
            <Link
              to="/plan"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-base shadow-glow transition-all active:scale-95 group"
            >
              <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              <span>Launch Trip Planner</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
