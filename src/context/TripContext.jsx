import React, { createContext, useContext, useState, useEffect } from 'react';

const TripContext = createContext(null);

const STORAGE_KEY = 'atlas_ai_saved_trips_v1';
const CURRENT_TRIP_KEY = 'atlas_ai_current_itinerary';

export function TripProvider({ children }) {
  // Saved trips list in localStorage
  const [savedTrips, setSavedTrips] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error("Failed to load saved trips from localStorage", e);
      return [];
    }
  });

  // Currently generated itinerary
  const [currentTrip, setCurrentTrip] = useState(() => {
    try {
      const active = localStorage.getItem(CURRENT_TRIP_KEY);
      return active ? JSON.parse(active) : null;
    } catch (e) {
      console.error("Failed to load active trip", e);
      return null;
    }
  });

  // Save to localStorage when state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedTrips));
    } catch (e) {
      console.error("Failed to save trips", e);
    }
  }, [savedTrips]);

  useEffect(() => {
    try {
      if (currentTrip) {
        localStorage.setItem(CURRENT_TRIP_KEY, JSON.stringify(currentTrip));
      }
    } catch (e) {
      console.error("Failed to cache current trip", e);
    }
  }, [currentTrip]);

  // Actions
  const saveTrip = (tripToSave) => {
    const trip = tripToSave || currentTrip;
    if (!trip) return false;

    setSavedTrips(prev => {
      const existsIndex = prev.findIndex(t => t.id === trip.id);
      if (existsIndex >= 0) {
        // update existing
        const updated = [...prev];
        updated[existsIndex] = { ...trip, savedAt: new Date().toISOString() };
        return updated;
      } else {
        return [{ ...trip, savedAt: new Date().toISOString() }, ...prev];
      }
    });
    return true;
  };

  const isTripSaved = (tripId) => {
    return savedTrips.some(t => t.id === tripId);
  };

  const deleteSavedTrip = (tripId) => {
    setSavedTrips(prev => prev.filter(t => t.id !== tripId));
  };

  const updateCurrentTrip = (updatedTrip) => {
    setCurrentTrip(updatedTrip);
    // If it's also in saved trips, update that as well
    setSavedTrips(prev => prev.map(t => t.id === updatedTrip.id ? updatedTrip : t));
  };

  const updateActivityInCurrentTrip = (dayNumber, activityId, updatedActivity) => {
    if (!currentTrip) return;
    const newDays = currentTrip.days.map(d => {
      if (d.dayNumber === dayNumber) {
        return {
          ...d,
          activities: d.activities.map(a => a.id === activityId ? { ...a, ...updatedActivity } : a)
        };
      }
      return d;
    });

    const updated = { ...currentTrip, days: newDays };
    updateCurrentTrip(updated);
  };

  return (
    <TripContext.Provider value={{
      currentTrip,
      setCurrentTrip,
      updateCurrentTrip,
      updateActivityInCurrentTrip,
      savedTrips,
      saveTrip,
      isTripSaved,
      deleteSavedTrip
    }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrips() {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrips must be used within a TripProvider');
  }
  return context;
}
