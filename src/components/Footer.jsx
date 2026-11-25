import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Sparkles, Heart, Globe2, ShieldCheck, Mail, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-white/10 text-slate-400 pt-16 pb-12 overflow-hidden">
      {/* Subtle background ambient light */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-sky-500/10 blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-glow">
                <Compass className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-display">
                Atlas<span className="text-sky-400">.ai</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Next-generation travel orchestration powered by artificial intelligence. Realize unforgettable journeys tailored to your budget, style, and travel dreams.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                AI Engine Operational
              </span>
              <span className="text-xs text-slate-500">v2.4 Live</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4 font-display">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/explore" className="hover:text-sky-400 transition-colors flex items-center gap-1">
                  Trending Destinations
                </Link>
              </li>
              <li>
                <Link to="/explore?cat=Mountains" className="hover:text-sky-400 transition-colors">
                  Himalayan & Alpine Trails
                </Link>
              </li>
              <li>
                <Link to="/explore?cat=Beaches" className="hover:text-sky-400 transition-colors">
                  Coastal & Island Escapes
                </Link>
              </li>
              <li>
                <Link to="/explore?cat=Culture" className="hover:text-sky-400 transition-colors">
                  Heritage & UNESCO Sites
                </Link>
              </li>
            </ul>
          </div>

          {/* Tool Suite */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4 font-display">
              AI Tools
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/plan" className="hover:text-sky-400 transition-colors flex items-center gap-1">
                  <span>Itinerary Builder</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-400">Popular</span>
                </Link>
              </li>
              <li>
                <Link to="/my-trips" className="hover:text-sky-400 transition-colors">
                  Saved Trips Vault
                </Link>
              </li>
              <li>
                <Link to="/plan" className="hover:text-sky-400 transition-colors">
                  Budget Estimator
                </Link>
              </li>
              <li>
                <a href="#features" className="hover:text-sky-400 transition-colors">
                  Smart Recommendations
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4 font-display">
              Stay Inspired
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Get secret flight hacks and offbeat destination drops weekly.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing to Atlas AI Drops!"); }} className="space-y-2">
              <div className="relative">
                <input 
                  type="email" 
                  placeholder="name@wanderlust.com"
                  required
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-2 px-3 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white transition-all shadow-glow"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Atlas AI Technologies Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
