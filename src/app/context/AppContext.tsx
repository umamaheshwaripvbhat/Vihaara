import React, { createContext, useContext, useState, ReactNode } from 'react';
import { PlaceCategory } from '../data/mockData';

interface AppState {
  isLoggedIn: boolean;
  onboardingComplete: boolean;
  hasLocationPermission: boolean;
  userLocation: string;
  selectedTime: number; // minutes
  selectedCategories: PlaceCategory[];
  savedPlaceIds: string[];
  radiusKm: number;
  viewMode: 'card' | 'map';
}

interface AppContextType extends AppState {
  setIsLoggedIn: (v: boolean) => void;
  setOnboardingComplete: (v: boolean) => void;
  setHasLocationPermission: (v: boolean) => void;
  setUserLocation: (v: string) => void;
  setSelectedTime: (v: number) => void;
  setSelectedCategories: (v: PlaceCategory[]) => void;
  toggleCategory: (c: PlaceCategory) => void;
  toggleSaved: (id: string) => void;
  setRadiusKm: (v: number) => void;
  setViewMode: (v: 'card' | 'map') => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onboardingComplete, setOnboardingComplete] = useState(false);
  const [hasLocationPermission, setHasLocationPermission] = useState(false);
  const [userLocation, setUserLocation] = useState('Koramangala, Bangalore');
  const [selectedTime, setSelectedTime] = useState(60);
  const [selectedCategories, setSelectedCategories] = useState<PlaceCategory[]>([]);
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>(['1', '3', '10']);
  const [radiusKm, setRadiusKm] = useState(5);
  const [viewMode, setViewMode] = useState<'card' | 'map'>('card');

  const toggleCategory = (c: PlaceCategory) => {
    setSelectedCategories(prev =>
      prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]
    );
  };

  const toggleSaved = (id: string) => {
    setSavedPlaceIds(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const logout = () => {
    setIsLoggedIn(false);
    setOnboardingComplete(false);
  };

  return (
    <AppContext.Provider value={{
      isLoggedIn, setIsLoggedIn,
      onboardingComplete, setOnboardingComplete,
      hasLocationPermission, setHasLocationPermission,
      userLocation, setUserLocation,
      selectedTime, setSelectedTime,
      selectedCategories, setSelectedCategories,
      toggleCategory,
      savedPlaceIds,
      toggleSaved,
      radiusKm, setRadiusKm,
      viewMode, setViewMode,
      logout,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
