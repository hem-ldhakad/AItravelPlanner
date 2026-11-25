# Atlas AI — Next-Gen AI Travel Planner 🌍✈️

A modern, premium-looking **AI Travel Planner website called "Atlas AI"** built using **React, Vite, JavaScript, and Tailwind CSS**.

---

## 🌟 Key Features

1. **Stunning Landing Page (`/`)**:
   - Hero section with cinematic travel photography and ambient glassmorphism.
   - Live destination quick search and popular tags.
   - Curated global & Indian destinations (Kyoto, Santorini, Leh Ladakh, Amalfi Coast, Kerala, Interlaken, etc.).
   - Interactive "How It Works" 3-step workflow.
   - Feature highlights: AI-powered itineraries, Smart budget planning, Personalized recommendations, and Hidden gems.
   - Traveler testimonials and modern footer.

2. **Interactive Trip Planner (`/plan`)**:
   - Origin city & destination selection.
   - Departure and return date pickers with automatic duration calculation.
   - Dynamic currency selector (USD `$`, INR `₹`, EUR `€`) with auto-adjusting budget sliders.
   - Travelers count stepper with solo / group indicators.
   - Travel style cards: *Budget, Moderate, Luxury, Adventure*.
   - Multi-select interest badges (*Nature, Mountains, Beaches, History, Food, Culture, Shopping, Nightlife, Adventure*).
   - Accommodation & transit preferences.
   - Multi-stage neural synthesis loading animation.

3. **AI Itinerary Results Page (`/itinerary/:id`)**:
   - High-resolution destination cover banner with metadata pills.
   - Day-by-day tabs with full daily themes and dates.
   - Morning, Afternoon, and Evening activity cards with photos, tags, timings, and estimated costs.
   - Interactive activity expansion/collapsing.
   - **In-place Activity Editing modal** to customize activity titles, locations, and costs.
   - **Simulated AI Regenerate** button.
   - **One-click Trip Save** to `localStorage` with celebratory confetti.
   - **Export Itinerary to PDF** directly using client-side `jspdf`.
   - Curated evening dining recommendations with local insider tips.
   - Local AI travel advice & hacks.

4. **Interactive Budget Dashboard (`/budget/:id`)**:
   - Interactive **Donut / Pie Chart** via Recharts for category spending ratios.
   - Comparative **Bar Chart** showing Target Budget vs. Projected Expenditure.
   - Visual progress indicators and safety margin metrics.
   - Granular cost cards for Accommodation, Food, Activities, Transportation, Shopping, and Miscellaneous.

5. **Explore Page (`/explore`)**:
   - Search by name, country, or vibe.
   - Filter chips for all categories (*Mountains, Beaches, Culture, Nature, Food, etc.*).
   - Sorting options: *Most Popular, Highest Rated, Budget: Low to High, Budget: High to Low*.
   - Destination cards with ratings, daily budget estimates, and one-click "Plan Trip" actions.

6. **Saved Trips Vault (`/my-trips`)**:
   - Persistent saved trips across browser refreshes using `localStorage`.
   - Card summaries with dates, duration, travelers, and costs.
   - Quick jump to view itinerary or budget analytics.
   - Individual trip deletion with confirmation.
   - Polished empty state when no trips are saved.

---

## 🚀 Running the App Locally

To start the local development server:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```
