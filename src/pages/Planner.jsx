import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, MapPin, Calendar, Users, Banknote, Compass,
  Sliders, ArrowRight, Check, AlertCircle, Hotel, Train, HelpCircle,
  Trees, Mountain, Waves, Landmark, UtensilsCrossed, Palette, ShoppingBag, Music, Zap
} from 'lucide-react';
import { generateSimulatedItinerary } from '../services/mockAI';
import { useTrips } from '../context/TripContext';
import { TRAVEL_STYLES, ACCOMMODATIONS, TRANSPORTATIONS } from '../data/destinations';

const INTEREST_ICONS = {
  Nature: Trees,
  Mountains: Mountain,
  Beaches: Waves,
  History: Landmark,
  Food: UtensilsCrossed,
  Culture: Palette,
  Shopping: ShoppingBag,
  Nightlife: Music,
  Adventure: Zap
};

const ALL_INTERESTS = [
  "Nature", "Mountains", "Beaches", "History", 
  "Food", "Culture", "Shopping", "Nightlife", "Adventure"
];

export default function Planner() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setCurrentTrip } = useTrips();

  // Form States
  const [startingCity, setStartingCity] = useState('New Delhi');
  const [destination, setDestination] = useState(searchParams.get('destination') || 'Kyoto, Japan');
  const [departureDate, setDepartureDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 14);
    return d.toISOString().split('T')[0];
  });
  const [returnDate, setReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 20);
    return d.toISOString().split('T')[0];
  });
  const [travelers, setTravelers] = useState(2);
  const [currency, setCurrency] = useState('USD');
  const [totalBudget, setTotalBudget] = useState(2400);
  const [travelStyle, setTravelStyle] = useState('Moderate');
  const [selectedInterests, setSelectedInterests] = useState(['Culture', 'Food', 'Nature']);
  const [accommodation, setAccommodation] = useState('Boutique & 4-Star Hotels');
  const [transportation, setTransportation] = useState('Flights + Private Rental / Cabs');
  const [additionalNotes, setAdditionalNotes] = useState('');

  // Loading generation state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationStep, setGenerationStep] = useState(0);

  // Sync destination if query params change
  useEffect(() => {
    const queryDest = searchParams.get('destination');
    if (queryDest) setDestination(queryDest);
  }, [searchParams]);

  // Adjust default budget when currency switches
  const handleCurrencyChange = (newCur) => {
    setCurrency(newCur);
    if (newCur === 'INR') {
      setTotalBudget(180000);
    } else if (newCur === 'EUR') {
      setTotalBudget(2200);
    } else {
      setTotalBudget(2400);
    }
  };

  const toggleInterest = (interest) => {
    if (selectedInterests.includes(interest)) {
      if (selectedInterests.length > 1) {
        setSelectedInterests(selectedInterests.filter(i => i !== interest));
      }
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!destination.trim()) {
      alert("Please specify a destination!");
      return;
    }

    setIsGenerating(true);
    setGenerationStep(1);

    const stepTimer1 = setTimeout(() => setGenerationStep(2), 600);
    const stepTimer2 = setTimeout(() => setGenerationStep(3), 1200);

    try {
      const generatedTrip = await generateSimulatedItinerary({
        startingCity,
        destination,
        departureDate,
        returnDate,
        travelers,
        currency,
        totalBudget,
        travelStyle,
        interests: selectedInterests,
        accommodationPreference: accommodation,
        transportPreference: transportation,
        additionalNotes
      });

      setCurrentTrip(generatedTrip);
      setIsGenerating(false);
      navigate(`/itinerary/${generatedTrip.id}`);
    } catch (err) {
      console.error(err);
      setIsGenerating(false);
      alert("Trip generation failed. Please try again.");
    } finally {
      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8 relative">
      
      {/* Background Glow */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>

      <div className="max-w-4xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-400 border border-sky-400/20 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            AI Expedition Configurator
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">
            Design Your Bespoke Itinerary
          </h1>
          <p className="text-slate-400 text-sm sm:text-base mt-3 max-w-xl mx-auto">
            Answer a few quick details about your travel wishes. Our intelligent model will tailor daily schedules, hidden gems, and costs.
          </p>
        </div>

        {/* The Main Planning Form */}
        <form onSubmit={handleSubmit} className="space-y-10">
          
          {/* SECTION 1: ROUTE & TIMING */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h2 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <MapPin className="w-5 h-5 text-sky-400" />
              1. Where & When
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Starting City / Origin
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={startingCity}
                    onChange={(e) => setStartingCity(e.target.value)}
                    placeholder="e.g. New Delhi, Mumbai, New York"
                    required
                    className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Dream Destination
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Kyoto, Japan or Amalfi Coast, Italy"
                    required
                    className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Departure Date
                </label>
                <input
                  type="date"
                  value={departureDate}
                  onChange={(e) => setDepartureDate(e.target.value)}
                  required
                  className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Return Date
                </label>
                <input
                  type="date"
                  value={returnDate}
                  min={departureDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  required
                  className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400 transition-all"
                />
              </div>
            </div>
          </div>

          {/* SECTION 2: TRAVELERS & BUDGET */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h2 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <Banknote className="w-5 h-5 text-emerald-400" />
              2. Travelers & Financials
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Total Travelers
                </label>
                <div className="flex items-center gap-3 bg-slate-900/90 border border-white/10 rounded-xl p-2">
                  <button
                    type="button"
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                    className="w-9 h-9 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 flex items-center justify-center transition-colors"
                  >
                    -
                  </button>
                  <span className="flex-1 text-center font-bold text-base text-white">
                    {travelers} {travelers === 1 ? 'Solo' : 'People'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setTravelers(Math.min(12, travelers + 1))}
                    className="w-9 h-9 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 flex items-center justify-center transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Currency
                </label>
                <div className="flex rounded-xl bg-slate-900/90 border border-white/10 p-1">
                  {['USD', 'INR', 'EUR'].map((cur) => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => handleCurrencyChange(cur)}
                      className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
                        currency === cur
                          ? 'bg-sky-500 text-white shadow-sm'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {cur}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2 flex justify-between">
                  <span>Total Trip Budget</span>
                  <span className="text-sky-400 font-bold">
                    {currency === 'INR' ? '₹' : currency === 'EUR' ? '€' : '$'}
                    {totalBudget.toLocaleString()}
                  </span>
                </label>
                <input
                  type="range"
                  min={currency === 'INR' ? 30000 : 500}
                  max={currency === 'INR' ? 800000 : 15000}
                  step={currency === 'INR' ? 5000 : 100}
                  value={totalBudget}
                  onChange={(e) => setTotalBudget(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
                <div className="flex justify-between text-[10px] text-slate-500 mt-1">
                  <span>Modest</span>
                  <span>Average</span>
                  <span>Extravagant</span>
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: TRAVEL STYLE */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h2 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <Compass className="w-5 h-5 text-indigo-400" />
              3. Travel Persona & Style
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TRAVEL_STYLES.map((style) => (
                <div
                  key={style.id}
                  onClick={() => setTravelStyle(style.id)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all duration-200 flex flex-col justify-between ${
                    travelStyle === style.id
                      ? 'bg-sky-500/15 border-sky-400 shadow-glow'
                      : 'bg-slate-900/60 border-white/5 hover:border-white/20'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-bold text-white">{style.name}</span>
                      {travelStyle === style.id && (
                        <div className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {style.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: INTERESTS (Multi-select) */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold font-display text-white flex items-center gap-2">
                <Palette className="w-5 h-5 text-pink-400" />
                4. Primary Travel Passions
              </h2>
              <span className="text-xs text-slate-400">Select at least 2</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              {ALL_INTERESTS.map((interest) => {
                const Icon = INTEREST_ICONS[interest] || Compass;
                const isSelected = selectedInterests.includes(interest);
                return (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={`p-3.5 rounded-xl border flex flex-col items-center justify-center gap-2 text-center transition-all ${
                      isSelected
                        ? 'bg-sky-500/20 border-sky-400 text-white shadow-glow'
                        : 'bg-slate-900/60 border-white/5 text-slate-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-sky-400' : 'text-slate-400'}`} />
                    <span className="text-xs font-semibold">{interest}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* SECTION 5: LOGISTICS & PREFERENCES */}
          <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
            <h2 className="text-lg font-bold font-display text-white flex items-center gap-2">
              <Sliders className="w-5 h-5 text-amber-400" />
              5. Stay & Transit Preferences
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                  <Hotel className="w-4 h-4 text-sky-400" />
                  Accommodation Type
                </label>
                <select
                  value={accommodation}
                  onChange={(e) => setAccommodation(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                >
                  {ACCOMMODATIONS.map(acc => (
                    <option key={acc.id} value={acc.label}>{acc.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                  <Train className="w-4 h-4 text-sky-400" />
                  Transit Preference
                </label>
                <select
                  value={transportation}
                  onChange={(e) => setTransportation(e.target.value)}
                  className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                >
                  {TRANSPORTATIONS.map(trans => (
                    <option key={trans.id} value={trans.label}>{trans.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                Special Requests or Dietary Constraints (Optional)
              </label>
              <textarea
                rows={2}
                value={additionalNotes}
                onChange={(e) => setAdditionalNotes(e.target.value)}
                placeholder="e.g. Vegetarian dining preference, avoid steep climbs on day 2, traveling for wedding anniversary..."
                className="w-full bg-slate-900/90 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition-all"
              />
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <div className="pt-4 text-center">
            <button
              type="submit"
              disabled={isGenerating}
              className="w-full sm:w-auto px-12 py-5 rounded-2xl bg-gradient-to-r from-sky-500 via-sky-400 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-lg shadow-glow-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-3 mx-auto disabled:opacity-60"
            >
              <Sparkles className="w-6 h-6 text-sky-100 animate-spin-slow" />
              <span>Generate My AI Itinerary</span>
              <ArrowRight className="w-6 h-6" />
            </button>
            <p className="text-xs text-slate-500 mt-3">
              Takes ~2 seconds • Powered by Atlas Neural Travel Engine
            </p>
          </div>

        </form>

      </div>

      {/* GENERATION MODAL OVERLAY */}
      <AnimatePresence>
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <div className="max-w-md w-full glass-panel p-8 rounded-3xl border border-sky-400/30 text-center shadow-glow-lg">
              <div className="relative w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-sky-500/20 border-t-sky-400 animate-spin"></div>
                <Sparkles className="w-8 h-8 text-sky-400 animate-pulse" />
              </div>

              <h3 className="text-2xl font-bold font-display text-white mb-2">
                Crafting Your Journey
              </h3>
              
              <div className="space-y-3 mt-6 text-xs text-left">
                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${generationStep >= 1 ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className={generationStep >= 1 ? 'text-white font-medium' : 'text-slate-500'}>
                    Synthesizing route logic for {destination}...
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${generationStep >= 2 ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className={generationStep >= 2 ? 'text-white font-medium' : 'text-slate-500'}>
                    Allocating budget for {travelers} travelers ({currency} {totalBudget})...
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center ${generationStep >= 3 ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                    <Check className="w-3 h-3" />
                  </div>
                  <span className={generationStep >= 3 ? 'text-white font-medium' : 'text-slate-500'}>
                    Personalizing daily activities for {selectedInterests.join(', ')}...
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 mt-6 animate-pulse">
                Almost done, preparing visual preview...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
