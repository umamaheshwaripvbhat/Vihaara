import { useParams, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowLeft, Heart, Share2, MapPin, Clock, Star, ChevronRight, Navigation, Phone, Globe, Tag } from 'lucide-react';
import { PLACES, REVIEWS, CATEGORIES } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { HeartRating } from '../components/HeartRating';

export default function PlaceDetailsScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { savedPlaceIds, toggleSaved, selectedTime } = useApp();

  const place = PLACES.find(p => p.id === id);
  if (!place) return (
    <div className="flex items-center justify-center min-h-screen">
      <p className="text-gray-500">Place not found</p>
    </div>
  );

  const isSaved = savedPlaceIds.includes(place.id);
  const reviews = REVIEWS.filter(r => r.placeId === place.id);
  const cat = CATEGORIES.find(c => c.id === place.category);
  const totalTime = place.travelTime * 2 + place.visitTime;
  const canVisit = totalTime <= selectedTime;

  const infoRows = [
    { icon: MapPin,  label: 'Address',    value: place.address },
    { icon: Clock,   label: 'Hours',      value: place.openHours },
    { icon: Tag,     label: 'Category',   value: place.category },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Hero image */}
      <div className="relative" style={{ height: 280 }}>
        <img src={place.image} alt={place.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 pt-12 pb-4">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
          >
            <ArrowLeft size={20} color="white" />
          </button>
          <div className="flex gap-2">
            <button
              onClick={() => toggleSaved(place.id)}
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
            >
              <Heart
                size={20}
                fill={isSaved ? '#EF4444' : 'none'}
                stroke={isSaved ? '#EF4444' : 'white'}
                strokeWidth={2}
              />
            </button>
            <button
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}
            >
              <Share2 size={20} color="white" />
            </button>
          </div>
        </div>

        {/* Category badge */}
        <div
          className="absolute top-14 left-4 px-3 py-1 rounded-full flex items-center gap-1.5"
          style={{ backgroundColor: cat?.color || '#7C3AED' }}
        >
          <span className="text-sm">{cat?.emoji}</span>
          <span className="text-xs text-white font-semibold">{place.category}</span>
        </div>

        {/* Bottom info */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full mb-2 text-xs font-semibold"
            style={{
              backgroundColor: place.isOpen ? 'rgba(16,185,129,0.9)' : 'rgba(239,68,68,0.9)',
              color: 'white',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            {place.isOpen ? 'Open Now' : 'Closed'}
          </div>
          <h1 className="text-white text-xl font-bold mb-1">{place.name}</h1>
          <div className="flex items-center gap-3 text-white/80 text-xs">
            <span className="flex items-center gap-1"><MapPin size={12} />{place.distance} km away</span>
            <span className="flex items-center gap-1"><Clock size={12} />{place.travelTime} min drive</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pt-5 pb-28 overflow-y-auto" style={{ backgroundColor: '#F8F7FF' }}>
        {/* Rating row */}
        <div
          className="flex items-center gap-4 bg-white rounded-2xl p-4 mb-4"
          style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.07)' }}
        >
          <div className="flex-1">
            <div className="flex items-center gap-1.5 mb-1">
              <Star size={18} fill="#F59E0B" stroke="#F59E0B" />
              <span className="text-xl font-bold text-gray-900">{place.rating}</span>
              <span className="text-sm text-gray-400">/ 5</span>
            </div>
            <p className="text-xs text-gray-400">{place.reviewCount.toLocaleString()} reviews</p>
          </div>
          <div className="w-px h-10 bg-gray-100" />
          <div className="flex-1 flex flex-col items-center">
            <HeartRating value={Math.round(place.rating)} readonly size={18} />
            <p className="text-[10px] text-gray-400 mt-1">Heart Rating</p>
          </div>
          <div className="w-px h-10 bg-gray-100" />
          <div className="flex-1 text-center">
            {place.price ? (
              <>
                <p className="text-sm font-bold text-gray-900">{place.price}</p>
                <p className="text-[10px] text-gray-400">Entry / Cost</p>
              </>
            ) : (
              <>
                <p className="text-sm font-bold text-emerald-500">Free</p>
                <p className="text-[10px] text-gray-400">Entry</p>
              </>
            )}
          </div>
        </div>

        {/* Time insight */}
        <div
          className="flex items-center gap-3 rounded-2xl p-3.5 mb-4"
          style={{
            backgroundColor: canVisit ? '#ECFDF5' : '#FEF2F2',
            border: `1px solid ${canVisit ? '#A7F3D0' : '#FECACA'}`,
          }}
        >
          <span className="text-xl">{canVisit ? '✅' : '⏰'}</span>
          <div>
            <p className="text-sm font-semibold" style={{ color: canVisit ? '#059669' : '#DC2626' }}>
              {canVisit ? 'Fits your time window!' : 'Might be tight'}
            </p>
            <p className="text-xs" style={{ color: canVisit ? '#065F46' : '#991B1B' }}>
              ~{totalTime} min total (travel + visit + return)
            </p>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-2xl p-4 mb-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          <h3 className="text-sm font-bold text-gray-900 mb-2">About this place</h3>
          <p className="text-sm text-gray-600 leading-relaxed">{place.description}</p>
        </div>

        {/* Info rows */}
        <div className="bg-white rounded-2xl overflow-hidden mb-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
          {infoRows.map((row, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-3.5"
              style={{ borderBottom: i < infoRows.length - 1 ? '1px solid #F3F4F6' : 'none' }}
            >
              <div className="w-8 h-8 rounded-xl bg-violet-50 flex items-center justify-center shrink-0">
                <row.icon size={15} className="text-violet-600" />
              </div>
              <div>
                <p className="text-[10px] text-gray-400 font-medium">{row.label}</p>
                <p className="text-xs text-gray-700 font-medium">{row.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Tags */}
        <div className="mb-4">
          <h3 className="text-sm font-bold text-gray-900 mb-2">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {place.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 rounded-xl text-xs font-medium"
                style={{ backgroundColor: cat?.bgColor, color: cat?.color }}
              >
                {tag}
              </span>
            ))}
            {place.isVeg && (
              <span className="px-3 py-1 rounded-xl text-xs font-medium bg-green-50 text-green-600 border border-green-200">
                🟢 Pure Veg
              </span>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-gray-900">Reviews</h3>
            <button
              onClick={() => navigate(`/review/${place.id}`)}
              className="text-xs text-violet-600 font-semibold"
            >
              + Write Review
            </button>
          </div>
          {reviews.length > 0 ? (
            <div className="space-y-3">
              {reviews.map(review => (
                <div
                  key={review.id}
                  className="bg-white rounded-2xl p-4"
                  style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}
                    >
                      {review.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-gray-800">{review.user}</p>
                      <p className="text-[10px] text-gray-400">{review.date}</p>
                    </div>
                    <HeartRating value={review.rating} readonly size={14} />
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">{review.comment}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-6 text-center" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
              <p className="text-sm text-gray-400">Be the first to review!</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom action buttons */}
      <div
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white px-5 py-4 border-t border-gray-100 z-30"
        style={{ boxShadow: '0 -4px 20px rgba(0,0,0,0.08)' }}
      >
        <div className="flex gap-3">
          <button
            onClick={() => navigate(`/transport/${place.id}`)}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl border border-violet-200 text-violet-700 text-sm font-semibold transition-all active:bg-violet-50"
          >
            <Navigation size={18} />
            Transport
          </button>
          <button
            onClick={() => navigate(`/navigation/${place.id}`)}
            className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl text-white text-sm font-semibold transition-all active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
              boxShadow: '0 4px 16px rgba(124,58,237,0.35)',
            }}
          >
            <MapPin size={18} />
            Navigate There
          </button>
        </div>
      </div>
    </div>
  );
}
