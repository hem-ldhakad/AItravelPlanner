import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Bookmark, Trash2, Calendar, MapPin, Users, Banknote, 
  ArrowRight, Sparkles, ExternalLink, Compass 
} from 'lucide-react';
import { useTrips } from '../context/TripContext';

export default function MyTrips() {
  const { savedTrips, deleteSavedTrip, setCurrentTrip } = useTrips();
  const navigate = useNavigate();

  const handleOpenTrip = (trip) => {
    setCurrentTrip(trip);
    navigate(`/itinerary/${trip.id}`);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/15 text-sky-400 border border-sky-400/20 mb-2">
              <Bookmark className="w-3.5 h-3.5" />
              Saved Expeditions Vault
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              My Saved Trips
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              Your personalized AI-generated travel itineraries saved locally for easy offline access.
            </p>
          </div>

          <Link
            to="/plan"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs sm:text-sm font-semibold shadow-glow transition-all self-start sm:self-auto"
          >
            <Sparkles className="w-4 h-4" />
            <span>Plan Another Trip</span>
          </Link>
        </div>

        {/* TRIPS LIST OR EMPTY STATE */}
        {savedTrips.length === 0 ? (
          <div className="glass-panel p-12 sm:p-16 rounded-3xl text-center max-w-xl mx-auto border border-white/10 space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-400/20 text-sky-400 flex items-center justify-center mx-auto">
              <Compass className="w-8 h-8 animate-spin-slow" />
            </div>

            <h3 className="text-2xl font-bold font-display text-white">
              No Saved Trips Yet
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
              You haven't bookmarked any generated journeys. Head over to our trip planner or explore trending destinations to craft your first custom itinerary!
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/plan"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs sm:text-sm font-semibold shadow-glow transition-all"
              >
                Create An Itinerary
              </Link>
              <Link
                to="/explore"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 text-slate-300 text-xs sm:text-sm font-semibold transition-all"
              >
                Browse Destinations
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedTrips.map((trip) => {
              const curSymbol = trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$';

              return (
                <div
                  key={trip.id}
                  className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-white/10 flex flex-col justify-between group"
                >
                  {/* Image & Overlay */}
                  <div className="relative h-48 w-full overflow-hidden">
                    <img 
                      src={trip.coverImage} 
                      alt={trip.destination} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

                    {/* Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-sky-500 text-white">
                        {trip.travelStyle} Style
                      </span>
                    </div>

                    {/* Delete action */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Remove ${trip.destination} from saved trips?`)) {
                          deleteSavedTrip(trip.id);
                        }
                      }}
                      className="absolute top-3 right-3 p-2 rounded-xl bg-slate-950/80 text-rose-400 hover:bg-rose-500 hover:text-white backdrop-blur-md border border-white/10 transition-colors"
                      title="Delete trip"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="absolute bottom-3 left-4 right-4">
                      <h3 className="text-xl font-bold text-white font-display">
                        {trip.destination}
                      </h3>
                      <p className="text-xs text-sky-300 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        From {trip.startingCity}
                      </p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2 text-xs text-slate-300">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-slate-500" />
                          Dates:
                        </span>
                        <span className="font-medium text-white">
                          {trip.departureDate} ({trip.durationDays} days)
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Users className="w-3.5 h-3.5 text-slate-500" />
                          Travelers:
                        </span>
                        <span className="font-medium text-white">
                          {trip.travelers} Persons
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Banknote className="w-3.5 h-3.5 text-slate-500" />
                          Est. Budget:
                        </span>
                        <span className="font-bold text-emerald-400">
                          {curSymbol}{trip.totalEstimatedCost.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-white/10 flex items-center gap-2">
                      <button
                        onClick={() => handleOpenTrip(trip)}
                        className="flex-1 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-glow"
                      >
                        <span>View Itinerary</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <Link
                        to={`/budget/${trip.id}`}
                        onClick={() => setCurrentTrip(trip)}
                        className="px-3 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 text-xs font-medium transition-all"
                        title="Budget Dashboard"
                      >
                        Budget
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}
