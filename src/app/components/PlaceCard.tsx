import { Heart, Clock, MapPin, Star } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Place } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { CATEGORIES } from '../data/mockData';

interface PlaceCardProps {
  place: Place;
  compact?: boolean;
}

export function PlaceCard({ place, compact = false }: PlaceCardProps) {
  const navigate = useNavigate();
  const { savedPlaceIds, toggleSaved } = useApp();
  const isSaved = savedPlaceIds.includes(place.id);

  const cat = CATEGORIES.find(c => c.id === place.category);

  const canVisit = (place.travelTime * 2 + place.visitTime) <= 180; // for display logic

  return (
    <div
      className="bg-white rounded-2xl overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
      style={{ boxShadow: '0 2px 16px rgba(0,0,0,0.08)' }}
      onClick={() => navigate(`/place/${place.id}`)}
    >
      {/* Image */}
      <div className="relative" style={{ height: compact ? 130 : 160 }}>
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

        {/* Save button */}
        <button
          className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 active:scale-90"
          style={{ backgroundColor: 'rgba(255,255,255,0.9)' }}
          onClick={e => {
            e.stopPropagation();
            toggleSaved(place.id);
          }}
        >
          <Heart
            size={16}
            fill={isSaved ? '#EF4444' : 'none'}
            stroke={isSaved ? '#EF4444' : '#6B7280'}
            strokeWidth={2}
          />
        </button>

        {/* Category badge */}
        <div
          className="absolute top-3 left-3 px-2 py-0.5 rounded-full flex items-center gap-1"
          style={{ backgroundColor: cat?.color || '#7C3AED' }}
        >
          <span className="text-[10px]">{cat?.emoji}</span>
          <span className="text-[10px] text-white font-medium">{place.category}</span>
        </div>

        {/* Open/Closed */}
        <div
          className="absolute bottom-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-medium"
          style={{
            backgroundColor: place.isOpen ? 'rgba(16,185,129,0.9)' : 'rgba(239,68,68,0.9)',
            color: 'white',
          }}
        >
          {place.isOpen ? 'Open' : 'Closed'}
        </div>
      </div>

      {/* Content */}
      <div className="p-3">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="flex-1 text-sm font-semibold text-gray-900 leading-snug line-clamp-1">
            {place.name}
          </h3>
          <div className="flex items-center gap-0.5 shrink-0">
            <Star size={12} fill="#F59E0B" stroke="#F59E0B" />
            <span className="text-xs font-semibold text-gray-700">{place.rating}</span>
            <span className="text-[10px] text-gray-400">({(place.reviewCount / 1000).toFixed(1)}k)</span>
          </div>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-gray-500">
          <span className="flex items-center gap-1">
            <MapPin size={11} />
            {place.distance} km
          </span>
          <span className="flex items-center gap-1">
            <Clock size={11} />
            {place.travelTime} min away
          </span>
          {place.price && (
            <span className="text-[10px] text-gray-400 ml-auto">{place.price}</span>
          )}
        </div>

        {/* Veg / Non-Veg indicator */}
        {place.category === 'Restaurant' && (
          <div className="flex gap-1.5 mt-2">
            {place.isVeg && (
              <span className="text-[10px] px-1.5 py-0.5 rounded border border-green-500 text-green-600 font-medium">
                🟢 Veg
              </span>
            )}
            {place.isNonVeg && (
              <span className="text-[10px] px-1.5 py-0.5 rounded border border-red-400 text-red-500 font-medium">
                🔴 Non-Veg
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
