import { useNavigate } from 'react-router';
import { Heart, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PLACES } from '../data/mockData';
import { PlaceCard } from '../components/PlaceCard';
import { StatusBar } from '../components/StatusBar';

export default function SavedScreen() {
  const navigate = useNavigate();
  const { savedPlaceIds, toggleSaved } = useApp();

  const savedPlaces = PLACES.filter(p => savedPlaceIds.includes(p.id));

  return (
    <div className="flex flex-col min-h-screen pb-20" style={{ backgroundColor: '#F8F7FF' }}>
      <div style={{ background: 'linear-gradient(160deg, #5B21B6 0%, #7C3AED 100%)' }}>
        <StatusBar light />
        <div className="px-5 pt-2 pb-5">
          <h1 className="text-white text-xl font-bold mb-1">Saved Places 🔖</h1>
          <p className="text-white/60 text-xs">{savedPlaces.length} places saved for later</p>
        </div>
      </div>

      <div className="flex-1 px-5 pt-4">
        {savedPlaces.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div
              className="w-24 h-24 rounded-3xl flex items-center justify-center mb-5"
              style={{ background: 'linear-gradient(145deg, #EDE9FE, #DDD6FE)' }}
            >
              <Heart size={40} className="text-violet-400" strokeWidth={1.5} />
            </div>
            <h3 className="text-base font-bold text-gray-800 mb-2">No saved places yet</h3>
            <p className="text-sm text-gray-400 text-center mb-6">
              Tap the heart icon on any place to save it for later
            </p>
            <button
              onClick={() => navigate('/app/explore')}
              className="px-6 py-3 rounded-2xl text-white text-sm font-semibold"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}
            >
              Explore Places
            </button>
          </div>
        ) : (
          <>
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3 mb-5">
              {[
                { label: 'Total Saved', value: savedPlaces.length },
                { label: 'Avg Rating', value: (savedPlaces.reduce((sum, p) => sum + p.rating, 0) / savedPlaces.length).toFixed(1) },
                { label: 'Categories', value: new Set(savedPlaces.map(p => p.category)).size },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-3 text-center"
                  style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                >
                  <p className="text-lg font-bold" style={{ color: '#7C3AED' }}>{stat.value}</p>
                  <p className="text-[10px] text-gray-400 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Saved list */}
            <div className="space-y-4">
              {savedPlaces.map(place => (
                <div key={place.id} className="relative">
                  <PlaceCard place={place} />
                  <button
                    onClick={() => toggleSaved(place.id)}
                    className="absolute top-3 right-14 w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
                  >
                    <Trash2 size={14} className="text-red-400" />
                  </button>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
