import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Car, Bike, Train, Bus, MapPin, Clock, ChevronRight, ExternalLink } from 'lucide-react';
import { PLACES } from '../data/mockData';
import { StatusBar } from '../components/StatusBar';

const RIDE_OPTIONS = [
  {
    id: 'ola',
    name: 'Ola Auto',
    icon: '🛺',
    eta: '3 min',
    price: '₹45–65',
    color: '#22C55E',
    bg: '#F0FDF4',
    type: 'ride',
  },
  {
    id: 'uber',
    name: 'Uber Go',
    icon: '🚗',
    eta: '5 min',
    price: '₹85–120',
    color: '#000000',
    bg: '#F9FAFB',
    type: 'ride',
  },
  {
    id: 'rapido',
    name: 'Rapido Bike',
    icon: '🏍️',
    eta: '2 min',
    price: '₹25–40',
    color: '#FBBF24',
    bg: '#FFFBEB',
    type: 'ride',
  },
  {
    id: 'ola-cab',
    name: 'Ola Prime',
    icon: '🚕',
    eta: '7 min',
    price: '₹130–160',
    color: '#22C55E',
    bg: '#F0FDF4',
    type: 'ride',
  },
];

const TRANSIT_OPTIONS = [
  {
    id: 'metro',
    name: 'Namma Metro',
    icon: '🚇',
    station: 'Cubbon Park Metro',
    stops: 3,
    time: '12 min',
    walk: '5 min walk to station',
    color: '#7C3AED',
    bg: '#EDE9FE',
  },
  {
    id: 'bus',
    name: 'BMTC Bus',
    icon: '🚌',
    station: 'Majestic Bus Stand',
    stops: 8,
    time: '25 min',
    walk: '3 min walk to stop',
    color: '#F97316',
    bg: '#FFF7ED',
  },
];

export default function TransportScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = PLACES.find(p => p.id === id);

  if (!place) return null;

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F8F7FF' }}>
      <div style={{ background: 'linear-gradient(160deg, #5B21B6 0%, #7C3AED 100%)' }}>
        <StatusBar light />
        <div className="px-5 pt-2 pb-5">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => navigate(-1)}
              className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center"
            >
              <ArrowLeft size={20} color="white" />
            </button>
            <h1 className="text-white text-lg font-bold">Transport Options</h1>
          </div>

          {/* Route info */}
          <div className="bg-white/15 rounded-2xl p-3.5">
            <div className="flex items-center gap-3">
              <div className="flex flex-col items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-full bg-violet-300 border-2 border-white" />
                <div className="w-px h-8 bg-white/40" />
                <div className="w-2.5 h-2.5 rounded-full bg-orange-300 border-2 border-white" />
              </div>
              <div className="flex-1">
                <p className="text-white/70 text-[10px] mb-0.5">FROM</p>
                <p className="text-white text-xs font-semibold mb-2">Your Current Location</p>
                <p className="text-white/70 text-[10px] mb-0.5">TO</p>
                <p className="text-white text-xs font-semibold">{place.name}</p>
              </div>
              <div className="text-right">
                <p className="text-white text-lg font-bold">{place.distance} km</p>
                <p className="text-white/60 text-[10px]">~{place.travelTime} min</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 pt-4 pb-8 overflow-y-auto">
        {/* Private transport */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Car size={16} className="text-gray-600" />
            <h2 className="text-sm font-bold text-gray-900">Private Transport</h2>
          </div>

          {/* Drive yourself */}
          <button
            onClick={() => navigate(`/navigation/${place.id}`)}
            className="w-full flex items-center gap-3 bg-white rounded-2xl p-4 mb-3 active:bg-gray-50 transition-colors"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
          >
            <div className="w-12 h-12 rounded-2xl bg-violet-50 flex items-center justify-center text-2xl shrink-0">
              🚗
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-bold text-gray-900">Drive Yourself</p>
              <p className="text-xs text-gray-500">Via fastest route · {place.travelTime} min</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full font-medium">Parking Available</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-violet-600 font-semibold">Navigate →</p>
            </div>
          </button>

          {/* Two-wheeler */}
          <button
            onClick={() => navigate(`/navigation/${place.id}`)}
            className="w-full flex items-center gap-3 bg-white rounded-2xl p-4 mb-3 active:bg-gray-50 transition-colors"
            style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.08)' }}
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl shrink-0">
              🏍️
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-bold text-gray-900">Two-Wheeler</p>
              <p className="text-xs text-gray-500">Faster in traffic · {Math.round(place.travelTime * 0.8)} min</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-violet-600 font-semibold">Navigate →</p>
            </div>
          </button>
        </div>

        {/* Ride hailing */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-base">🤙</span>
            <h2 className="text-sm font-bold text-gray-900">Ride Hailing</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {RIDE_OPTIONS.map(opt => (
              <button
                key={opt.id}
                className="flex flex-col items-start p-4 rounded-2xl border border-gray-100 active:scale-[0.97] transition-all"
                style={{
                  backgroundColor: opt.bg,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                }}
              >
                <div className="flex items-center justify-between w-full mb-2">
                  <span className="text-2xl">{opt.icon}</span>
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold"
                    style={{ backgroundColor: opt.color + '20', color: opt.color }}
                  >
                    {opt.eta}
                  </span>
                </div>
                <p className="text-xs font-bold text-gray-900 mb-0.5">{opt.name}</p>
                <p className="text-xs text-gray-500">{opt.price}</p>
                <div className="flex items-center gap-1 mt-2">
                  <ExternalLink size={10} style={{ color: opt.color }} />
                  <span className="text-[10px]" style={{ color: opt.color }}>Open App</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Public transit */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-3">
            <Train size={16} className="text-gray-600" />
            <h2 className="text-sm font-bold text-gray-900">Public Transport</h2>
          </div>
          <div className="space-y-3">
            {TRANSIT_OPTIONS.map(opt => (
              <div
                key={opt.id}
                className="bg-white rounded-2xl p-4"
                style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                    style={{ backgroundColor: opt.bg }}
                  >
                    {opt.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-bold text-gray-900">{opt.name}</p>
                      <p className="text-sm font-bold" style={{ color: opt.color }}>{opt.time}</p>
                    </div>
                    <p className="text-xs text-gray-500">{opt.station}</p>
                  </div>
                </div>

                {/* Journey visualization */}
                <div className="bg-gray-50 rounded-xl p-3 flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-gray-400" />
                  <div className="flex-1 flex items-center gap-1">
                    <div className="flex-1 h-px bg-gray-300" />
                    <span className="text-[10px] text-gray-400 whitespace-nowrap">{opt.stops} stops</span>
                    <div className="flex-1 h-px bg-gray-300" />
                  </div>
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: opt.color }}
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-gray-400">{opt.walk}</span>
                  <span className="ml-auto text-[10px] px-2 py-0.5 rounded-lg font-medium" style={{ backgroundColor: opt.bg, color: opt.color }}>
                    Free / ₹10–30
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigate button */}
        <button
          onClick={() => navigate(`/navigation/${place.id}`)}
          className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
            boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
          }}
        >
          <MapPin size={18} />
          Start Navigation
        </button>
      </div>
    </div>
  );
}
