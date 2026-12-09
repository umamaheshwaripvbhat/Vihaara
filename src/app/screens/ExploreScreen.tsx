import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, TrendingUp } from 'lucide-react';
import { CATEGORIES, PLACES, PlaceCategory } from '../data/mockData';
import { PlaceCard } from '../components/PlaceCard';
import { StatusBar } from '../components/StatusBar';

export default function ExploreScreen() {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<PlaceCategory | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPlaces = PLACES.filter(p => {
    const matchCat = activeCategory ? p.category === activeCategory : true;
    const matchSearch = searchQuery
      ? p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      : true;
    return matchCat && matchSearch;
  });

  const trending = [...PLACES].sort((a, b) => b.reviewCount - a.reviewCount).slice(0, 3);

  return (
    <div className="flex flex-col min-h-screen pb-20" style={{ backgroundColor: '#F8F7FF' }}>
      <div style={{ background: 'linear-gradient(160deg, #5B21B6 0%, #7C3AED 100%)' }}>
        <StatusBar light />
        <div className="px-5 pt-2 pb-5">
          <h1 className="text-white text-xl font-bold mb-1">Explore Bangalore 🗺️</h1>
          <p className="text-white/60 text-xs">Discover the best of the Garden City</p>
        </div>
      </div>

      {/* Search */}
      <div className="px-5 -mt-4 mb-4 z-10 relative">
        <div
          className="flex items-center gap-3 bg-white rounded-2xl px-4 py-3.5"
          style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
        >
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="Search any place, area, or tag…"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-300"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Category grid */}
        <div className="px-5 mb-5">
          <h2 className="text-sm font-bold text-gray-900 mb-3">Browse by Category</h2>
          <div className="grid grid-cols-3 gap-3">
            {CATEGORIES.map(cat => {
              const count = PLACES.filter(p => p.category === cat.id).length;
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(active ? null : cat.id as PlaceCategory)}
                  className="flex flex-col items-center gap-1.5 rounded-2xl p-3 border-2 transition-all active:scale-[0.96]"
                  style={{
                    backgroundColor: active ? cat.bgColor : 'white',
                    borderColor: active ? cat.color : '#E5E7EB',
                    boxShadow: active ? `0 4px 12px ${cat.color}20` : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  <span className="text-2xl">{cat.emoji}</span>
                  <span
                    className="text-[10px] font-semibold text-center leading-tight"
                    style={{ color: active ? cat.color : '#374151' }}
                  >
                    {cat.label}
                  </span>
                  <span
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: active ? cat.color : '#F3F4F6',
                      color: active ? 'white' : '#9CA3AF',
                    }}
                  >
                    {count} spots
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Trending section */}
        {!searchQuery && !activeCategory && (
          <div className="px-5 mb-5">
            <div className="flex items-center gap-1.5 mb-3">
              <TrendingUp size={15} className="text-orange-500" />
              <h2 className="text-sm font-bold text-gray-900">Trending This Week</h2>
            </div>
            <div className="space-y-3">
              {trending.map((place, i) => (
                <div
                  key={place.id}
                  className="flex items-center gap-3 bg-white rounded-2xl p-3 cursor-pointer active:bg-gray-50"
                  style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                  onClick={() => navigate(`/place/${place.id}`)}
                >
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{ backgroundColor: ['#F97316', '#7C3AED', '#10B981'][i] }}
                  >
                    #{i + 1}
                  </span>
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-12 h-12 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">{place.name}</p>
                    <p className="text-xs text-gray-400">{place.category} · {place.distance} km away</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-semibold text-gray-700">⭐ {place.rating}</p>
                    <p className="text-[10px] text-gray-400">{(place.reviewCount / 1000).toFixed(1)}k reviews</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All places / filtered */}
        <div className="px-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-bold text-gray-900">
              {activeCategory ? `${activeCategory}s in Bangalore` : 'All Places'}
            </h2>
            <span className="text-xs text-gray-400">{filteredPlaces.length} results</span>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 block">😕</span>
              <p className="text-sm text-gray-500 font-medium">No places found</p>
              <p className="text-xs text-gray-400 mt-1">Try a different search or category</p>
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
    </div>
  );
}