import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Bell, MapPin, Clock, SlidersHorizontal, ChevronRight, Flame } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PLACES, CATEGORIES, TIME_OPTIONS, PlaceCategory } from '../data/mockData';
import { PlaceCard } from '../components/PlaceCard';
import { StatusBar } from '../components/StatusBar';

export default function HomeScreen() {
  const navigate = useNavigate();
  const { userLocation, selectedTime, setSelectedTime, selectedCategories, toggleCategory, savedPlaceIds } = useApp();
  const [showTimeSheet, setShowTimeSheet] = useState(false);
  const [activeFilter, setActiveFilter] = useState<PlaceCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Filter places based on time and category
  const filteredPlaces = PLACES.filter(p => {
    const totalTime = p.travelTime * 2 + p.visitTime;
    const withinTime = totalTime <= selectedTime;
    const matchesCategory = activeFilter ? p.category === activeFilter : true;
    const matchesSearch = searchQuery
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      : true;
    return withinTime && matchesCategory && matchesSearch;
  });

  const featuredPlaces = PLACES.filter(p => p.isFeatured).slice(0, 3);

  const timeLabel = TIME_OPTIONS.find(t => t.value === selectedTime)?.label || `${selectedTime} min`;

  return (
    <div className="flex flex-col min-h-screen pb-20" style={{ backgroundColor: '#F8F7FF' }}>
      <div style={{ background: 'linear-gradient(160deg, #5B21B6 0%, #7C3AED 100%)' }}>
        <StatusBar light />

        {/* Header */}
        <div className="px-5 pt-2 pb-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-white/70 text-xs mb-0.5">Good morning 🌤️</p>
              <h1 className="text-white text-lg font-bold">Where to next?</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center relative">
                <Bell size={18} color="white" strokeWidth={1.8} />
                <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-orange-400 rounded-full border border-violet-800" />
              </button>
              <div
                className="w-9 h-9 rounded-xl overflow-hidden border-2 border-white/30"
                onClick={() => navigate('/app/profile')}
              >
                <img
                  src="https://images.unsplash.com/photo-1675526607070-f5cbd71dde92?w=80&q=80"
                  alt="Avatar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Location pill */}
          <div
            className="flex items-center gap-2 bg-white/15 rounded-2xl px-3 py-2 mb-3 cursor-pointer active:bg-white/20 transition-colors"
            onClick={() => navigate('/onboarding/permission')}
          >
            <MapPin size={14} color="white" />
            <span className="text-white text-xs font-medium flex-1">{userLocation}</span>
            <span className="text-white/50 text-xs">Change →</span>
          </div>

          {/* Time selector */}
          <button
            onClick={() => setShowTimeSheet(true)}
            className="w-full flex items-center gap-2 bg-white/15 rounded-2xl px-3 py-2.5 backdrop-blur-sm active:bg-white/20 transition-colors"
          >
            <Clock size={14} color="#F97316" />
            <span className="text-white text-xs font-medium flex-1 text-left">
              Available time: <span className="text-orange-300 font-semibold">{timeLabel}</span>
            </span>
            <SlidersHorizontal size={14} color="white" opacity={0.7} />
          </button>
        </div>
      </div>

      {/* Search bar */}
      <div className="px-5 -mt-4 mb-4 z-10 relative">
        <div
          className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
        >
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search places, categories…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-300"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Category filters */}
        <div className="mb-4">
          <div className="flex items-center px-5 mb-3">
            <h2 className="text-sm font-bold text-gray-900 flex-1">Categories</h2>
            <button
              className="text-xs font-medium"
              style={{ color: '#7C3AED' }}
              onClick={() => navigate('/app/explore')}
            >
              See all
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto px-5 pb-1 scrollbar-none">
            <button
              onClick={() => setActiveFilter(null)}
              className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-semibold transition-all border"
              style={{
                backgroundColor: activeFilter === null ? '#7C3AED' : 'white',
                color: activeFilter === null ? 'white' : '#6B7280',
                borderColor: activeFilter === null ? '#7C3AED' : '#E5E7EB',
              }}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(activeFilter === cat.id ? null : cat.id as PlaceCategory)}
                className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-semibold transition-all border"
                style={{
                  backgroundColor: activeFilter === cat.id ? cat.color : 'white',
                  color: activeFilter === cat.id ? 'white' : '#6B7280',
                  borderColor: activeFilter === cat.id ? cat.color : '#E5E7EB',
                }}
              >
                <span>{cat.emoji}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Featured section */}
        {!searchQuery && !activeFilter && (
          <div className="mb-5">
            <div className="flex items-center px-5 mb-3">
              <Flame size={15} className="text-orange-500 mr-1.5" />
              <h2 className="text-sm font-bold text-gray-900 flex-1">Featured in Bangalore</h2>
              <button
                className="text-xs font-medium"
                style={{ color: '#7C3AED' }}
                onClick={() => navigate('/app/explore')}
              >
                See all
              </button>
            </div>
            <div className="flex gap-3 overflow-x-auto px-5 pb-2 scrollbar-none">
              {featuredPlaces.map(place => (
                <div key={place.id} className="shrink-0 w-[220px]">
                  <PlaceCard place={place} compact />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Nearby section */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-sm font-bold text-gray-900">
                {activeFilter ? `${activeFilter}s` : 'Nearby for You'}
              </h2>
              <p className="text-[11px] text-gray-400 mt-0.5">
                {filteredPlaces.length} places within {timeLabel}
              </p>
            </div>
            <button
              onClick={() => navigate('/app/map')}
              className="text-xs font-medium px-3 py-1.5 rounded-xl border flex items-center gap-1"
              style={{ borderColor: '#7C3AED', color: '#7C3AED' }}
            >
              🗺️ Map
            </button>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 block">🔍</span>
              <p className="text-sm text-gray-500 font-medium">No places found</p>
              <p className="text-xs text-gray-400 mt-1">Try increasing your available time or changing filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredPlaces.map(place => (
                <PlaceCard key={place.id} place={place} />
              ))}
            </div>
          )}
        </div>

        <div className="h-4" />
      </div>

      {/* Time Sheet */}
      <AnimatePresence>
        {showTimeSheet && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-40"
              onClick={() => setShowTimeSheet(false)}
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 350 }}
              className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white rounded-t-3xl z-50 px-5 pt-5 pb-10"
              style={{ boxShadow: '0 -8px 40px rgba(0,0,0,0.15)' }}
            >
              <div className="w-10 h-1 bg-gray-200 rounded-full mx-auto mb-5" />
              <h3 className="text-base font-bold text-gray-900 mb-1">How much time do you have?</h3>
              <p className="text-xs text-gray-400 mb-5">We'll suggest places you can visit and return in time</p>
              <div className="grid grid-cols-3 gap-3 mb-5">
                {TIME_OPTIONS.map(t => (
                  <button
                    key={t.value}
                    onClick={() => setSelectedTime(t.value)}
                    className="py-4 rounded-2xl border-2 text-center transition-all"
                    style={{
                      borderColor: selectedTime === t.value ? '#7C3AED' : '#E5E7EB',
                      backgroundColor: selectedTime === t.value ? '#EDE9FE' : 'white',
                      color: selectedTime === t.value ? '#7C3AED' : '#374151',
                    }}
                  >
                    <Clock
                      size={18}
                      className="mx-auto mb-1"
                      style={{ color: selectedTime === t.value ? '#7C3AED' : '#9CA3AF' }}
                    />
                    <span className="text-xs font-bold block">{t.label}</span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => setShowTimeSheet(false)}
                className="w-full py-4 rounded-2xl text-white font-semibold text-sm"
                style={{
                  background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                  boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
                }}
              >
                Show {filteredPlaces.length} Places
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
