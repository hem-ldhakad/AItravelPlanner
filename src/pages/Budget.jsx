import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend 
} from 'recharts';
import { 
  Banknote, ArrowLeft, TrendingDown, ShieldAlert, CheckCircle, 
  Wallet, Sparkles, Building, Car, Utensils, Compass, ShoppingBag, MoreHorizontal 
} from 'lucide-react';
import { useTrips } from '../context/TripContext';

const CATEGORY_ICONS = {
  "Accommodation": Building,
  "Transportation": Car,
  "Food & Dining": Utensils,
  "Activities & Tours": Compass,
  "Shopping & Souvenirs": ShoppingBag,
  "Miscellaneous & Buffer": MoreHorizontal,
};

export default function Budget() {
  const { id } = useParams();
  const { currentTrip, savedTrips } = useTrips();

  const trip = currentTrip || savedTrips.find(t => t.id === id);

  if (!trip) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 pt-36 pb-20 px-4 text-center">
        <div className="max-w-md mx-auto glass-panel p-8 rounded-3xl border border-white/10">
          <Banknote className="w-12 h-12 text-sky-400 mx-auto mb-4" />
          <h2 className="text-2xl font-bold font-display text-white mb-2">No Trip Selected</h2>
          <p className="text-slate-400 text-sm mb-6">
            Generate or open an itinerary first to see its intelligent financial analytics.
          </p>
          <Link
            to="/plan"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-semibold text-sm transition-all shadow-glow"
          >
            Go to Trip Planner
          </Link>
        </div>
      </div>
    );
  }

  const curSymbol = trip.currency === 'INR' ? '₹' : trip.currency === 'EUR' ? '€' : '$';

  // Format data for Recharts Pie
  const pieData = trip.budgetBreakdown.map(item => ({
    name: item.category,
    value: item.spent,
    allocated: item.allocated,
    color: item.color
  }));

  // Format data for Comparison Bar Chart
  const barData = trip.budgetBreakdown.map(item => ({
    name: item.category.split(' ')[0], // short label
    Allocated: item.allocated,
    Estimated: item.spent,
  }));

  const percentSpent = Math.min(100, Math.round((trip.totalEstimatedCost / trip.totalBudget) * 100));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-24 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link
              to={`/itinerary/${trip.id}`}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Itinerary</span>
            </Link>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">
              Budget Analytics & Breakdown
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {trip.destination} • {trip.durationDays} Days • {trip.travelers} Travelers ({trip.travelStyle} Style)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4" />
              Within Budget Target
            </span>
          </div>
        </div>

        {/* TOP KPI CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-2">
            <span className="text-xs text-slate-400">Total Planned Budget</span>
            <div className="text-3xl font-extrabold text-white font-display">
              {curSymbol}{trip.totalBudget.toLocaleString()}
            </div>
            <p className="text-[11px] text-slate-500">Cap set in planner for entire duration</p>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-white/10 space-y-2">
            <span className="text-xs text-slate-400">Estimated Total Expenditure</span>
            <div className="text-3xl font-extrabold text-sky-400 font-display">
              {curSymbol}{trip.totalEstimatedCost.toLocaleString()}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium">
              <span>{percentSpent}% of total allowance</span>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-3xl border border-emerald-500/30 bg-emerald-950/10 space-y-2">
            <span className="text-xs text-emerald-400 font-semibold">Remaining Safety Reserve</span>
            <div className="text-3xl font-extrabold text-emerald-400 font-display">
              {curSymbol}{trip.remainingBudget.toLocaleString()}
            </div>
            <p className="text-[11px] text-slate-400">Ideal for unscheduled splurges & buffers</p>
          </div>
        </div>

        {/* PROGRESS BAR STRIP */}
        <div className="glass-panel p-6 rounded-2xl space-y-3">
          <div className="flex justify-between items-center text-xs font-semibold">
            <span className="text-slate-300">Total Consumption Ratio</span>
            <span className="text-sky-400">{percentSpent}% Committed</span>
          </div>
          <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden">
            <div 
              className="bg-gradient-to-r from-sky-400 via-teal-400 to-emerald-400 h-full rounded-full transition-all duration-700"
              style={{ width: `${percentSpent}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-[11px] text-slate-500">
            <span>0</span>
            <span>Target: {curSymbol}{trip.totalBudget.toLocaleString()}</span>
          </div>
        </div>

        {/* CHARTS ROW (PIE + BAR) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* PIE / DONUT BREAKDOWN */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-lg font-bold font-display text-white">
              Category Distribution
            </h3>
            <p className="text-xs text-slate-400">
              Interactive allocation across primary expense verticals.
            </p>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="#0f172a" strokeWidth={2} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#ffffff' }}
                    formatter={(val) => [`${curSymbol}${val.toLocaleString()}`, 'Estimated']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-2 text-[11px] text-slate-300">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: d.color }}></span>
                  <span className="truncate">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* BAR CHART: ALLOCATED VS ESTIMATED */}
          <div className="glass-panel p-6 rounded-3xl space-y-4">
            <h3 className="text-lg font-bold font-display text-white">
              Budget Target vs. Projected Spend
            </h3>
            <p className="text-xs text-slate-400">
              Comparing your configured limits against expected activity costs.
            </p>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                  <XAxis dataKey="name" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                    itemStyle={{ color: '#ffffff' }}
                    formatter={(val) => `${curSymbol}${val.toLocaleString()}`}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
                  <Bar dataKey="Allocated" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Estimated" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* DETAILED EXPENSE CARDS LIST */}
        <div className="glass-panel p-6 sm:p-8 rounded-3xl space-y-6">
          <h3 className="text-lg font-bold font-display text-white">
            Granular Breakdown by Category
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {trip.budgetBreakdown.map((item) => {
              const IconComp = CATEGORY_ICONS[item.category] || Banknote;
              const ratio = Math.round((item.spent / trip.totalEstimatedCost) * 100);

              return (
                <div 
                  key={item.category}
                  className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white shrink-0"
                      style={{ backgroundColor: `${item.color}25`, border: `1px solid ${item.color}50`, color: item.color }}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {item.category}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {item.description}
                      </p>
                      <span className="text-[10px] text-slate-500 block mt-1">
                        Represents {ratio}% of total spend
                      </span>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-sm font-bold text-white block">
                      {curSymbol}{item.spent.toLocaleString()}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Target: {curSymbol}{item.allocated.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
