import { POPULAR_DESTINATIONS } from '../data/destinations';

// Helper to calculate difference in days
export function getDaysDifference(startDateStr, endDateStr) {
  if (!startDateStr || !endDateStr) return 4;
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  const diffTime = Math.abs(end - start);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(diffDays, 14)); // clamp 1 to 14 days
}

// Activity templates based on interests and style
const ACTIVITY_BANK = {
  Nature: [
    { title: "Botanical Garden & Orchid Pavilion Stroll", type: "Morning", costFactor: 0.05, duration: "2.5 hrs", icon: "Trees", tag: "Nature & Zen" },
    { title: "Scenic Lake Sunset Kayaking & Birdwatching", type: "Afternoon", costFactor: 0.12, duration: "3 hrs", icon: "Sunrise", tag: "Outdoor Experience" },
    { title: "Forest Canopy Walkway & Tea Estate Tasting", type: "Morning", costFactor: 0.08, duration: "3.5 hrs", icon: "Compass", tag: "Hidden Gem" }
  ],
  Mountains: [
    { title: "Sunrise Viewpoint Trek & Mountain Chai", type: "Morning", costFactor: 0.04, duration: "3 hrs", icon: "Mountain", tag: "Adventure & Views" },
    { title: "Alpine Cable Car ride to High Ridge Observatory", type: "Afternoon", costFactor: 0.15, duration: "2.5 hrs", icon: "Camera", tag: "Scenic Panorama" },
    { title: "High-altitude Lake Picnic & Stargazing Prep", type: "Evening", costFactor: 0.06, duration: "2 hrs", icon: "Star", tag: "Unwind" }
  ],
  Beaches: [
    { title: "Coastal Lagoon Paddleboarding & Snorkeling", type: "Morning", costFactor: 0.12, duration: "3 hrs", icon: "Waves", tag: "Marine Exploration" },
    { title: "Secluded Cove Sunbathing & Fresh Coconut Break", type: "Afternoon", costFactor: 0.04, duration: "2 hrs", icon: "Sun", tag: "Relaxation" },
    { title: "Sunset Catamaran Cruise with Tapas & Mocktails", type: "Evening", costFactor: 0.18, duration: "2.5 hrs", icon: "Ship", tag: "Signature Highlight" }
  ],
  History: [
    { title: "UNESCO Heritage Fort & Royal Palace Guided Walk", type: "Morning", costFactor: 0.08, duration: "3 hrs", icon: "Landmark", tag: "Historical Masterpiece" },
    { title: "National Museum & Archaeological Vaults Tour", type: "Afternoon", costFactor: 0.06, duration: "2.5 hrs", icon: "BookOpen", tag: "Cultural Insight" },
    { title: "Illuminated Monuments Night Drive & Heritage Storytelling", type: "Evening", costFactor: 0.07, duration: "2 hrs", icon: "Sparkles", tag: "Night Experience" }
  ],
  Food: [
    { title: "Old City Morning Food Walk & Artisanal Coffee Crawl", type: "Morning", costFactor: 0.09, duration: "2.5 hrs", icon: "Coffee", tag: "Culinary Tasting" },
    { title: "Chef-Led Masterclass & Spice Market Sourcing", type: "Afternoon", costFactor: 0.16, duration: "3 hrs", icon: "UtensilsCrossed", tag: "Hands-on Masterclass" },
    { title: "Rooftop Tasting Menu with Panoramic Skyline View", type: "Evening", costFactor: 0.22, duration: "2.5 hrs", icon: "Wine", tag: "Gastronomic Dinner" }
  ],
  Culture: [
    { title: "Sacred Temple Ceremony & Bell Ritual", type: "Morning", costFactor: 0.03, duration: "2 hrs", icon: "Sparkles", tag: "Spiritual Tradition" },
    { title: "Traditional Pottery & Handloom Weaving Workshop", type: "Afternoon", costFactor: 0.10, duration: "2.5 hrs", icon: "Palette", tag: "Artisan Craft" },
    { title: "Classical Folk Music & Dance Performance in Open Amphitheater", type: "Evening", costFactor: 0.11, duration: "2 hrs", icon: "Music", tag: "Live Performance" }
  ],
  Shopping: [
    { title: "Curated Designer Boutiques & Silk Emblems Crawl", type: "Morning", costFactor: 0.05, duration: "2.5 hrs", icon: "ShoppingBag", tag: "Fashion & Design" },
    { title: "Bustling Artisan Souk & Handcrafted Souvenir Hunting", type: "Afternoon", costFactor: 0.04, duration: "3 hrs", icon: "Store", tag: "Local Craft" },
    { title: "Night Bazaar Street Markets with Live Performers", type: "Evening", costFactor: 0.06, duration: "2 hrs", icon: "Gift", tag: "Vibrant Night Market" }
  ],
  Nightlife: [
    { title: "Slow Brunch at Speakeasy Cafe & Vinyl Lounge", type: "Morning", costFactor: 0.08, duration: "2 hrs", icon: "Coffee", tag: "Vibe Brunch" },
    { title: "Sunset Beach Club Lounging & Electronic Beats", type: "Afternoon", costFactor: 0.15, duration: "3 hrs", icon: "Music", tag: "Golden Hour Club" },
    { title: "Secret Underground Cocktail Bar Tour with Mixologist", type: "Evening", costFactor: 0.20, duration: "3.5 hrs", icon: "GlassWater", tag: "Nightlife Crawl" }
  ],
  Adventure: [
    { title: "White Water River Rafting (Grade III/IV Rapids)", type: "Morning", costFactor: 0.18, duration: "3.5 hrs", icon: "Zap", tag: "Adrenaline Thrill" },
    { title: "Tandem Paragliding Flight over Scenic Valleys", type: "Afternoon", costFactor: 0.24, duration: "2 hrs", icon: "Wind", tag: "Sky Adventure" },
    { title: "Night Jungle Safari or Campfire Under Starlight", type: "Evening", costFactor: 0.14, duration: "3 hrs", icon: "Tent", tag: "Wild Wilderness" }
  ]
};

const RESTAURANT_BANK = [
  { name: "The Emerald Hearth", cuisine: "Locally Sourced Farm-to-Table", price: "$$", rating: 4.8, bestFor: "Lunch", tip: "Order the signature seasonal degustation salad and wild herb tea." },
  { name: "Azure Cliffside Bistro", cuisine: "Mediterranean Seafood & Tapas", price: "$$$", rating: 4.9, bestFor: "Dinner", tip: "Reserve table #4 on the outdoor balcony right before sunset." },
  { name: "Old Quarter Noodle & Spice Co.", cuisine: "Artisanal Traditional Heritage", price: "$", rating: 4.7, bestFor: "Quick Bites", tip: "Arrive 15 minutes before 1 PM to avoid the local rush." },
  { name: "Le Ciel Rooftop & Grill", cuisine: "Modern Fusion & Craft Elixirs", price: "$$$$", rating: 4.9, bestFor: "Celebratory Dinner", tip: "Smart-casual dress code required; stunning 360-degree night vista." },
  { name: "Spice Trail Kitchen", cuisine: "Authentic Regional Curries & Flatbreads", price: "$$", rating: 4.8, bestFor: "Family Dinner", tip: "Try the slow-cooked claypot special with ghee rice." }
];

const TRAVEL_TIPS = [
  "Purchase local contactless transport passes at the airport terminal to save 20-30% on daily city transit.",
  "Early mornings (07:30 - 09:30 AM) offer prime photography light and zero tourist congestion at landmark spots.",
  "Keep offline maps downloaded on Google Maps / Apple Maps before entering remote trails or valleys.",
  "Respect local dress protocols at sacred heritage temples and cultural shrines.",
  "Tipping norms: 8-10% is customary in mid-to-high tier restaurants, while round-up change is welcomed for cabs."
];

export async function generateSimulatedItinerary(formData) {
  // Simulate AI network thinking delay (1.8s)
  await new Promise(resolve => setTimeout(resolve, 1800));

  const destinationQuery = (formData.destination || "Kyoto, Japan").trim();
  const matchedDest = POPULAR_DESTINATIONS.find(d => 
    d.name.toLowerCase().includes(destinationQuery.toLowerCase()) ||
    destinationQuery.toLowerCase().includes(d.name.toLowerCase()) ||
    destinationQuery.toLowerCase().includes(d.country.toLowerCase())
  );

  const destinationName = matchedDest ? `${matchedDest.name}, ${matchedDest.country}` : destinationQuery;
  const coverImage = matchedDest ? matchedDest.image : "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80";
  const numDays = getDaysDifference(formData.departureDate, formData.returnDate);
  const travelers = Number(formData.travelers) || 2;
  const currency = formData.currency || "USD";
  const rawBudget = Number(formData.totalBudget) || (currency === 'INR' ? 120000 : currency === 'EUR' ? 1400 : 1600);
  const travelStyle = formData.travelStyle || "Moderate";
  const interests = formData.interests && formData.interests.length > 0 ? formData.interests : ["Culture", "Food", "Nature"];

  // Budget Breakdown calculation
  let accommodationShare = 0.35;
  let foodShare = 0.24;
  let activitiesShare = 0.20;
  let transportShare = 0.12;
  let shoppingShare = 0.05;
  let miscShare = 0.04;

  if (travelStyle === "Luxury") {
    accommodationShare = 0.42;
    foodShare = 0.26;
    activitiesShare = 0.18;
    transportShare = 0.08;
    shoppingShare = 0.04;
    miscShare = 0.02;
  } else if (travelStyle === "Budget") {
    accommodationShare = 0.25;
    foodShare = 0.25;
    activitiesShare = 0.24;
    transportShare = 0.16;
    shoppingShare = 0.05;
    miscShare = 0.05;
  }

  const budgetBreakdown = [
    { category: "Accommodation", allocated: Math.round(rawBudget * accommodationShare), spent: Math.round(rawBudget * accommodationShare * 0.94), color: "#38bdf8", description: "Boutique stays, local hotels & taxes" },
    { category: "Food & Dining", allocated: Math.round(rawBudget * foodShare), spent: Math.round(rawBudget * foodShare * 0.91), color: "#14b8a6", description: "Cafes, street eats & fine tasting dinners" },
    { category: "Activities & Tours", allocated: Math.round(rawBudget * activitiesShare), spent: Math.round(rawBudget * activitiesShare * 0.88), color: "#818cf8", description: "Entry tickets, guided tours & experiences" },
    { category: "Transportation", allocated: Math.round(rawBudget * transportShare), spent: Math.round(rawBudget * transportShare * 0.95), color: "#fbbf24", description: "Airport transfers, bullet trains & local cabs" },
    { category: "Shopping & Souvenirs", allocated: Math.round(rawBudget * shoppingShare), spent: Math.round(rawBudget * shoppingShare * 0.85), color: "#f472b6", description: "Local handicrafts, spices, tea & gifts" },
    { category: "Miscellaneous & Buffer", allocated: Math.round(rawBudget * miscShare), spent: Math.round(rawBudget * miscShare * 0.50), color: "#94a3b8", description: "Emergency fund, tips & SIM cards" },
  ];

  const totalEstimatedCost = budgetBreakdown.reduce((sum, item) => sum + item.spent, 0);
  const remainingBudget = rawBudget - totalEstimatedCost;

  // Build day-by-day plan
  const days = [];
  const startD = formData.departureDate ? new Date(formData.departureDate) : new Date();

  for (let d = 1; d <= numDays; d++) {
    const curDate = new Date(startD);
    curDate.setDate(curDate.getDate() + (d - 1));
    const formattedDate = curDate.toLocaleDateString("en-US", { weekday: 'short', month: 'short', day: 'numeric' });

    // Pick 2 interests round-robin
    const interestA = interests[(d - 1) % interests.length];
    const interestB = interests[d % interests.length];
    const morningBank = ACTIVITY_BANK[interestA] || ACTIVITY_BANK["Culture"];
    const afternoonBank = ACTIVITY_BANK[interestB] || ACTIVITY_BANK["Nature"];
    const eveningBank = ACTIVITY_BANK["Food"] || ACTIVITY_BANK["Nightlife"];

    const morningAct = morningBank[(d - 1) % morningBank.length];
    const afternoonAct = afternoonBank[d % afternoonBank.length];
    const eveningAct = eveningBank[(d * 2) % eveningBank.length];

    const restaurant = RESTAURANT_BANK[(d - 1) % RESTAURANT_BANK.length];

    days.push({
      dayNumber: d,
      date: formattedDate,
      theme: d === 1 ? "Arrival & Immersion" : d === numDays ? "Farewell & Highlights" : `${interestA} & ${interestB} Discovery`,
      summary: `Day ${d} takes you across ${destinationName.split(',')[0]}'s premier scenic and cultural spots with ample time for relaxation.`,
      activities: [
        {
          id: `d${d}-act1`,
          period: "Morning",
          time: "08:30 AM - 11:30 AM",
          title: morningAct.title,
          description: `Kickstart your day exploring the atmospheric ambiance of ${destinationName.split(',')[0]}. Enjoy scenic vistas, cool morning air, and insightful local anecdotes.`,
          location: `${destinationName.split(',')[0]} Historic Zone`,
          duration: morningAct.duration,
          estCost: Math.round((rawBudget / numDays) * 0.12),
          currency,
          tag: morningAct.tag,
          image: coverImage
        },
        {
          id: `d${d}-act2`,
          period: "Afternoon",
          time: "01:30 PM - 04:30 PM",
          title: afternoonAct.title,
          description: `After a delightful meal, experience hands-on thrills, scenic viewpoints, or immersive artisan exhibits curated for your ${travelStyle.toLowerCase()} travel style.`,
          location: `${destinationName.split(',')[0]} Central Valley / Promontory`,
          duration: afternoonAct.duration,
          estCost: Math.round((rawBudget / numDays) * 0.15),
          currency,
          tag: afternoonAct.tag,
          image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80"
        },
        {
          id: `d${d}-act3`,
          period: "Evening",
          time: "06:30 PM - 09:30 PM",
          title: eveningAct.title,
          description: `Wrap up with vibrant night vistas, tranquil rooftop settings, and an incredible dinner at ${restaurant.name} (${restaurant.cuisine}).`,
          location: `${destinationName.split(',')[0]} Waterfront / Skyline Promenade`,
          duration: eveningAct.duration,
          estCost: Math.round((rawBudget / numDays) * 0.20),
          currency,
          tag: eveningAct.tag,
          image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
        }
      ],
      recommendedDining: restaurant,
      dailyEstimatedSpend: Math.round((rawBudget / numDays) * 0.92)
    });
  }

  return {
    id: `trip_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`,
    title: `${destinationName.split(',')[0]} Curated Expedition`,
    createdAt: new Date().toISOString(),
    destination: destinationName,
    startingCity: formData.startingCity || "New Delhi / International Gateway",
    coverImage,
    departureDate: formData.departureDate || new Date().toISOString().split('T')[0],
    returnDate: formData.returnDate || new Date(Date.now() + numDays * 86400000).toISOString().split('T')[0],
    durationDays: numDays,
    travelers,
    currency,
    totalBudget: rawBudget,
    totalEstimatedCost,
    remainingBudget,
    travelStyle,
    interests,
    accommodationPreference: formData.accommodationPreference || "Boutique & 4-Star Hotels",
    transportPreference: formData.transportPreference || "Flights + Cabs / Metro",
    additionalNotes: formData.additionalNotes || "",
    budgetBreakdown,
    days,
    travelTips: TRAVEL_TIPS,
    overview: `A bespoke ${numDays}-day ${travelStyle.toLowerCase()} journey crafted around your passions for ${interests.join(", ")}. Balanced between unhurried leisure, vibrant gastronomy, and iconic wonders.`
  };
}
