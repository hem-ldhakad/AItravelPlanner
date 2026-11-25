import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, MapPin, Users, Banknote, Bookmark, BookmarkCheck,
  Download, RefreshCw, Edit3, ChevronDown, ChevronUp, Clock,
  DollarSign, Sparkles, AlertCircle, Share2, ArrowLeft, Check,
  UtensilsCrossed, Compass, Info, PieChart as PieChartIcon
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { jsPDF } from 'jspdf';
import { useTrips } from '../context/TripContext';
import { generateSimulatedItinerary } from '../services/mockAI';

export default function Itinerary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentTrip, saveTrip, isTripSaved, updateActivityInCurrentTrip, setCurrentTrip } = useTrips();

  // Active day tab
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  
  // Collapse state for activity cards (all open by default)
  const [collapsedActivities, setCollapsedActivities] = useState({});

  // Edit Activity Modal state
  const [editingActivity, setEditingActivity] = useState(null);
  const [editFormData, setEditFormData] = useState({ title: '', description: '', location: '', estCost: 0 });

  // Regneration loader state
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Fallback if direct access or refresh without state
  const trip = currentTrip;

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, []);

  if (!trip) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-36 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto glass-panel p-8 rounded-3xl border border-white/10">
          <AlertCircle className="w-12 h-12 text-sky-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold font-display text-white mb-2">No Active Itinerary</h2>
          <p className="text-slate-400 text-sm mb-6">
            You haven't generated an itinerary yet, or the current session expired. Let's design one right now!
          </p>
          <Link
            to="/plan"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-glow"
          >
            <Sparkles className="w-4 h-4" />
            <span>Go to Trip Planner</span>
          </Link>
        </div>
      </div>
    );
  }

  const activeDay = trip.days[activeDayIndex] || trip.days[0];
  const isSaved = isTripSaved(trip.id);

  const handleSaveToggle = () => {
    const success = saveTrip(trip);
    if (success && !isSaved) {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const toggleActivityCollapse = (actId) => {
    setCollapsedActivities(prev => ({
      ...prev,
      [actId]: !prev[actId]
    }));
  };

  const handleOpenEditModal = (act) => {
    setEditingActivity(act);
    setEditFormData({
      title: act.title,
      description: act.description,
      location: act.location,
      estCost: act.estCost
    });
  };

  const handleSaveEditedActivity = (e) => {
    e.preventDefault();
    if (!editingActivity) return;

    updateActivityInCurrentTrip(activeDay.dayNumber, editingActivity.id, {
      title: editFormData.title,
      description: editFormData.description,
      location: editFormData.location,
      estCost: Number(editFormData.estCost) || 0
    });

    setEditingActivity(null);
  };

  const handleRegenerate = async () => {
    setIsRegenerating(true);
    try {
      const refreshedTrip = await generateSimulatedItinerary({
        startingCity: trip.startingCity,
        destination: trip.destination,
        departureDate: trip.departureDate,
        returnDate: trip.returnDate,
        travelers: trip.travelers,
        currency: trip.currency,
        totalBudget: trip.totalBudget,
        travelStyle: trip.travelStyle,
        interests: trip.interests,
        accommodationPreference: trip.accommodationPreference,
        transportPreference: trip.transportPreference,
        additionalNotes: trip.additionalNotes
      });
      setCurrentTrip(refreshedTrip);
      setIsRegenerating(false);
    } catch (err) {
      console.error(err);
      setIsRegenerating(false);
    }
  };

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const curSymbol = trip.currency === 'INR' ? 'Rs.' : trip.currency === 'EUR' ? 'EUR' : '$';

    // Header Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.setTextColor(14, 165, 233);
    doc.text("Atlas AI - Travel Itinerary", 20, 20);

    // Meta details
    doc.setFontSize(14);
    doc.setTextColor(30, 41, 59);
    doc.text(trip.title, 20, 32);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`Destination: ${trip.destination} | Dates: ${trip.departureDate} to ${trip.returnDate}`, 20, 40);
    doc.text(`Duration: ${trip.durationDays} Days | Travelers: ${trip.travelers} | Budget: ${curSymbol} ${trip.totalBudget}`, 20, 46);
    doc.text(`Style: ${trip.travelStyle} | Accommodation: ${trip.accommodationPreference}`, 20, 52);

    doc.setDrawColor(200);
    doc.line(20, 56, 190, 56);

    let yOffset = 66;

    trip.days.forEach((day) => {
      if (yOffset > 250) {
        doc.addPage();
        yOffset = 20;
      }

      doc.setFont("helvetica", "bold");
      doc.setFontSize(12);
      doc.setTextColor(14, 165, 233);
      doc.text(`Day ${day.dayNumber}: ${day.theme} (${day.date})`, 20, yOffset);
      yOffset += 7;

      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(70);

      day.activities.forEach((act) => {
        if (yOffset > 270) {
          doc.addPage();
          yOffset = 20;
        }
        doc.text(`• [${act.period}] ${act.title} - ${curSymbol}${act.estCost}`, 25, yOffset);
        yOffset += 5;
        doc.setFontSize(8);
        doc.setTextColor(120);
        doc.text(`  Location: ${act.location} (${act.duration})`, 25, yOffset);
        yOffset += 6;
        doc.setFontSize(9);
        doc.setTextColor(70);
      });

      yOffset += 4;
    });

    doc.save(`${trip.destination.replace(/[^a-zA-Z0-9]/g, '_')}_Atlas_AI_Itinerary.pdf`);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-24 pb-24 px-4 sm:px-6 lg:px-8">
      
      {/* TOP HERO COVER */}
      <div className="max-w-7xl mx-auto mb-10">
        
        {/* Navigation back and Actions */}
        <div className="flex items-center justify-between mb-4">
          <Link
            to="/plan"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Planner</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleSaveToggle}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                isSaved
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-400/40'
                  : 'bg-slate-900 border border-white/10 text-slate-200 hover:border-sky-400/40'
              }`}
            >
              {isSaved ? <BookmarkCheck className="w-4 h-4 text-emerald-400" /> : <Bookmark className="w-4 h-4" />}
              <span>{isSaved ? 'Saved in My Trips' : 'Save Trip'}</span>
            </button>

            <button
              onClick={handleDownloadPDF}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-900 border border-white/10 text-slate-200 hover:border-sky-400/40 hover:text-white transition-all"
            >
              <Download className="w-4 h-4 text-sky-400" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>

            <button
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-sky-500 hover:bg-sky-400 text-white shadow-glow transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isRegenerating ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Regenerate</span>
            </button>

            <button
              onClick={handleShare}
              className="p-2 rounded-xl bg-slate-900 border border-white/10 text-slate-400 hover:text-white transition-colors"
              title="Copy share link"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* HERO BANNER CARD */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-[380px] sm:h-[420px] flex items-end p-6 sm:p-10">
          <img 
            src={trip.coverImage} 
            alt={trip.destination} 
            className="absolute inset-0 w-full h-full object-cover object-center scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent"></div>

          <div className="relative z-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500 text-white shadow-sm">
                {trip.travelStyle} Style
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 backdrop-blur-md text-slate-200 border border-white/10">
                {trip.durationDays} Days / {trip.durationDays - 1} Nights
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-950/80 backdrop-blur-md text-slate-200 border border-white/10">
                {trip.travelers} Travelers
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight mb-2">
              {trip.destination}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              {trip.overview}
            </p>
          </div>
        </div>

        {/* TRIP SUMMARY PILL STRIP */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Dates</span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {trip.departureDate} - {trip.returnDate}
              </span>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
              <Banknote className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Total Est. Cost</span>
              <span className="text-xs sm:text-sm font-semibold text-emerald-400">
                {trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$'}
                {trip.totalEstimatedCost.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="glass-panel p-4 rounded-2xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/15 text-purple-400 flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[11px] text-slate-400 block">Travelers</span>
              <span className="text-xs sm:text-sm font-semibold text-white">
                {trip.travelers} Persons ({trip.startingCity.split(',')[0]} origin)
              </span>
            </div>
          </div>

          <Link 
            to={`/budget/${trip.id}`}
            className="glass-panel p-4 rounded-2xl flex items-center gap-3 hover:border-sky-400/40 group transition-all"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center group-hover:scale-105 transition-transform">
              <PieChartIcon className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <span className="text-[11px] text-slate-400 block">Budget Breakdown</span>
              <span className="text-xs sm:text-sm font-semibold text-sky-400 flex items-center gap-1">
                View Charts →
              </span>
            </div>
          </Link>
        </div>

      </div>

      {/* MAIN TWO-COLUMN CONTENT */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: DAY SELECTOR & ACTIVITIES (2 COLS) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* DAY SWITCHER TABS */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {trip.days.map((day, idx) => (
              <button
                key={day.dayNumber}
                onClick={() => setActiveDayIndex(idx)}
                className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-2 ${
                  activeDayIndex === idx
                    ? 'bg-sky-500 text-white shadow-glow'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white border border-white/5'
                }`}
              >
                <span>Day {day.dayNumber}</span>
                <span className="text-[10px] opacity-80 hidden sm:inline">({day.date.split(',')[0]})</span>
              </button>
            ))}
          </div>

          {/* ACTIVE DAY HEADER */}
          <div className="glass-panel p-6 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 mb-1">
                <span>{activeDay.date}</span>
                <span>•</span>
                <span>Day {activeDay.dayNumber} of {trip.durationDays}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white">
                {activeDay.theme}
              </h2>
              <p className="text-xs text-slate-300 mt-1">
                {activeDay.summary}
              </p>
            </div>
            
            <div className="text-right sm:border-l sm:border-white/10 sm:pl-6">
              <span className="text-[11px] text-slate-400 block">Est. Day Spend</span>
              <span className="text-base font-bold text-emerald-400">
                {trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$'}
                {activeDay.dailyEstimatedSpend.toLocaleString()}
              </span>
            </div>
          </div>

          {/* ACTIVITIES TIMELINE */}
          <div className="space-y-4">
            {activeDay.activities.map((act) => {
              const isCollapsed = collapsedActivities[act.id];
              return (
                <div 
                  key={act.id}
                  className="glass-card rounded-2xl border border-white/10 overflow-hidden transition-all duration-200"
                >
                  {/* Card Header Bar */}
                  <div className="p-5 flex items-center justify-between bg-slate-900/40">
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        act.period === 'Morning' 
                          ? 'bg-amber-500/20 text-amber-400' 
                          : act.period === 'Afternoon' 
                          ? 'bg-sky-500/20 text-sky-400' 
                          : 'bg-indigo-500/20 text-indigo-400'
                      }`}>
                        {act.period}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span>{act.time}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenEditModal(act)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                        title="Edit activity"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => toggleActivityCollapse(act.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                      >
                        {isCollapsed ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Card Content */}
                  {!isCollapsed && (
                    <div className="p-5 grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <div className="sm:col-span-2 space-y-3">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-bold text-white font-display">
                            {act.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                          {act.description}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 pt-2 border-t border-white/5">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-sky-400" />
                            {act.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {act.duration}
                          </span>
                          <span className="text-emerald-400 font-semibold">
                            Est. {trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$'}{act.estCost}
                          </span>
                        </div>
                      </div>

                      {/* Side Activity Photo */}
                      <div className="rounded-xl overflow-hidden h-28 sm:h-full relative border border-white/10">
                        <img 
                          src={act.image} 
                          alt={act.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-950/80 text-sky-400 backdrop-blur-md">
                          {act.tag}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* RECOMMENDED DINING HIGHLIGHT */}
          {activeDay.recommendedDining && (
            <div className="glass-panel p-6 rounded-2xl border border-teal-500/30 bg-teal-950/15 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-teal-400 text-xs font-bold uppercase tracking-wider">
                  <UtensilsCrossed className="w-4 h-4" />
                  Curated Evening Gastronomy
                </div>
                <span className="text-xs font-semibold text-slate-300">
                  Rating: ★ {activeDay.recommendedDining.rating}
                </span>
              </div>

              <div>
                <h4 className="text-lg font-bold text-white font-display">
                  {activeDay.recommendedDining.name}
                </h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  Cuisine: {activeDay.recommendedDining.cuisine} • Price Tier: {activeDay.recommendedDining.price}
                </p>
              </div>

              <div className="bg-slate-900/80 p-3 rounded-xl text-xs text-slate-300 border border-white/5">
                <span className="text-teal-400 font-semibold">Insider Tip: </span>
                {activeDay.recommendedDining.tip}
              </div>
            </div>
          )}

        </div>

        {/* RIGHT COLUMN: EXPENSES & TRAVEL TIPS (1 COL) */}
        <div className="space-y-6">
          
          {/* QUICK BUDGET WIDGET */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
                <Banknote className="w-4 h-4 text-emerald-400" />
                Budget Overview
              </h3>
              <Link to={`/budget/${trip.id}`} className="text-xs text-sky-400 hover:underline">
                Details →
              </Link>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Total Budget:</span>
                <span className="text-white font-semibold">
                  {trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$'}
                  {trip.totalBudget.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Total Estimated Spend:</span>
                <span className="text-emerald-400 font-bold">
                  {trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$'}
                  {trip.totalEstimatedCost.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-400">Remaining Safety Buffer:</span>
                <span className="text-sky-400 font-semibold">
                  {trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$'}
                  {trip.remainingBudget.toLocaleString()}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden mt-2">
                <div 
                  className="bg-gradient-to-r from-sky-400 to-teal-400 h-full rounded-full"
                  style={{ width: `${Math.min(100, (trip.totalEstimatedCost / trip.totalBudget) * 100)}%` }}
                ></div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to={`/budget/${trip.id}`}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <span>Interactive Budget Analytics</span>
              </Link>
            </div>
          </div>

          {/* LOCAL TRAVEL TIPS & HACKS */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-base font-bold font-display text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-sky-400" />
              AI Traveler Tips
            </h3>

            <ul className="space-y-3">
              {trip.travelTips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-1.5 shrink-0"></span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* NEED ADJUSTMENTS BANNER */}
          <div className="p-6 rounded-3xl bg-gradient-to-br from-indigo-950/40 to-slate-900 border border-white/10 text-center space-y-3">
            <h4 className="text-sm font-bold text-white font-display">
              Want to Change Duration or Budget?
            </h4>
            <p className="text-xs text-slate-400">
              You can tune your dates, travelers, or pace anytime in the planner.
            </p>
            <Link
              to="/plan"
              className="inline-block px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-sky-400 border border-sky-400/20 transition-all"
            >
              Modify Preferences
            </Link>
          </div>

        </div>

      </div>

      {/* EDIT ACTIVITY MODAL */}
      <AnimatePresence>
        {editingActivity && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="max-w-lg w-full glass-panel p-6 rounded-3xl border border-sky-400/30">
              <h3 className="text-lg font-bold font-display text-white mb-4 flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-sky-400" />
                Edit Activity Details
              </h3>

              <form onSubmit={handleSaveEditedActivity} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Activity Title
                  </label>
                  <input
                    type="text"
                    value={editFormData.title}
                    onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                    required
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={editFormData.description}
                    onChange={(e) => setEditFormData({ ...editFormData, description: e.target.value })}
                    required
                    className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Location
                    </label>
                    <input
                      type="text"
                      value={editFormData.location}
                      onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                      required
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">
                      Estimated Cost ({trip.currency})
                    </label>
                    <input
                      type="number"
                      value={editFormData.estCost}
                      onChange={(e) => setEditFormData({ ...editFormData, estCost: e.target.value })}
                      required
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setEditingActivity(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-white shadow-glow"
                  >
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
