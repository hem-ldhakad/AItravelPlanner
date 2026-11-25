import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Planner from './pages/Planner';
import Itinerary from './pages/Itinerary';
import Budget from './pages/Budget';
import Explore from './pages/Explore';
import MyTrips from './pages/MyTrips';

export default function App() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950 text-slate-100 font-sans">
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/plan" element={<Planner />} />
          <Route path="/itinerary/:id" element={<Itinerary />} />
          <Route path="/budget/:id" element={<Budget />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/my-trips" element={<MyTrips />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
