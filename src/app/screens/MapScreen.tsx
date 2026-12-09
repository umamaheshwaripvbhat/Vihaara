import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Search, Layers, Plus, Minus, Navigation, X } from 'lucide-react';
import { PLACES, CATEGORIES, PlaceCategory } from '../data/mockData';
import { StatusBar } from '../components/StatusBar';
import { useApp } from '../context/AppContext';

// Bangalore neighborhood positions for the mock map (relative to a 360x500 canvas)
const NEIGHBORHOODS = [
  { name: 'Koramangala', x: 195, y: 290 },
  { name: 'Indiranagar', x: 240, y: 220 },
  { name: 'MG Road', x: 190, y: 210 },
  { name: 'Whitefield', x: 310, y: 210 },
  { name: 'JP Nagar', x: 165, y: 340 },
  { name: 'Electronic City', x: 200, y: 400 },
  { name: 'Rajajinagar', x: 130, y: 170 },
  { name: 'Yeshwanthpur', x: 120, y: 130 },
  { name: 'Hebbal', x: 170, y: 80 },
  { name: 'Marathahalli', x: 285, y: 255 },
  { name: 'HSR Layout', x: 230, y: 345 },
  { name: 'Jayanagar', x: 175, y: 315 },
];

// Map place coordinates relative to the SVG canvas
const PLACE_PINS = [
  { id: '1',  x: 155, y: 298, cat: 'Park'        },
  { id: '2',  x: 315, y: 210, cat: 'Mall'         },
  { id: '3',  x: 152, y: 305, cat: 'Restaurant'   },
  { id: '4',  x: 133, y: 168, cat: 'Temple'       },
  { id: '5',  x: 80,  y: 415, cat: 'Outing Spot'  },
  { id: '6',  x: 186, y: 205, cat: 'Shopping'     },
  { id: '7',  x: 188, y: 218, cat: 'Park'         },
  { id: '8',  x: 168, y: 80,  cat: 'Play Area'    },
  { id: '9',  x: 248, y: 222, cat: 'Salon'        },
  { id: '10', x: 190, y: 213, cat: 'Mall'         },
  { id: '11', x: 187, y: 208, cat: 'Famous Spot'  },
  { id: '12', x: 174, y: 308, cat: 'Temple'       },
];

export default function MapScreen() {
  const navigate = useNavigate();
  const { selectedTime } = useApp();
  const [activeFilter, setActiveFilter] = useState<PlaceCategory | null>(null);
  const [selectedPin, setSelectedPin] = useState<string | null>(null);
  const [zoom, setZoom] = useState(1);

  const selectedPlace = selectedPin ? PLACES.find(p => p.id === selectedPin) : null;

  const filteredPins = PLACE_PINS.filter(pin => {
    if (activeFilter && pin.cat !== activeFilter) return false;
    const place = PLACES.find(p => p.id === pin.id);
    if (!place) return false;
    const totalTime = place.travelTime * 2 + place.visitTime;
    return totalTime <= selectedTime;
  });

  const getCatColor = (cat: string) => CATEGORIES.find(c => c.id === cat)?.color || '#7C3AED';
  const getCatEmoji = (cat: string) => CATEGORIES.find(c => c.id === cat)?.emoji || '📍';

  return (
    <div className="flex flex-col min-h-screen pb-20 overflow-hidden" style={{ backgroundColor: '#F8F7FF' }}>
      <div style={{ background: 'linear-gradient(160deg, #5B21B6 0%, #7C3AED 100%)' }}>
        <StatusBar light />
        <div className="px-5 pt-2 pb-4">
          <h1 className="text-white text-xl font-bold mb-1">Explore on Map</h1>
          <p className="text-white/60 text-xs">Bangalore's best spots near you</p>
        </div>
      </div>

      {/* Category filter horizontal scroll */}
      <div className="bg-white px-4 py-2.5 flex gap-2 overflow-x-auto border-b border-gray-100" style={{ zIndex: 10 }}>
        <button
          onClick={() => setActiveFilter(null)}
          className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
          style={{
            backgroundColor: !activeFilter ? '#7C3AED' : 'white',
            color: !activeFilter ? 'white' : '#6B7280',
            borderColor: !activeFilter ? '#7C3AED' : '#E5E7EB',
          }}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveFilter(activeFilter === cat.id ? null : cat.id as PlaceCategory)}
            className="shrink-0 flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all"
            style={{
              backgroundColor: activeFilter === cat.id ? cat.color : 'white',
              color: activeFilter === cat.id ? 'white' : '#6B7280',
              borderColor: activeFilter === cat.id ? cat.color : '#E5E7EB',
            }}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {/* Map area */}
      <div className="relative flex-1 overflow-hidden">
        <svg
          viewBox="0 0 360 480"
          className="w-full h-full"
          style={{
            backgroundColor: '#E8EAD3',
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
            transition: 'transform 0.3s ease',
          }}
        >
          {/* Background roads grid */}
          <defs>
            <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#D4D6B9" strokeWidth="0.3" />
            </pattern>
          </defs>
          <rect width="360" height="480" fill="url(#grid)" />

          {/* Green areas (parks) */}
          <ellipse cx="155" cy="295" rx="18" ry="14" fill="#B8E8C8" opacity="0.7" />
          <ellipse cx="188" cy="225" rx="22" ry="16" fill="#B8E8C8" opacity="0.6" />
          <rect x="55" y="70" width="40" height="30" rx="4" fill="#B8E8C8" opacity="0.5" />

          {/* Water bodies */}
          <ellipse cx="270" cy="350" rx="20" ry="12" fill="#A8D5E8" opacity="0.6" />

          {/* Major roads */}
          <line x1="0" y1="240" x2="360" y2="240" stroke="#F5F5DC" strokeWidth="5" />
          <line x1="180" y1="0" x2="180" y2="480" stroke="#F5F5DC" strokeWidth="5" />
          <line x1="0" y1="120" x2="360" y2="360" stroke="#FDECC8" strokeWidth="3" />
          <line x1="0" y1="360" x2="360" y2="120" stroke="#FDECC8" strokeWidth="3" />

          {/* Secondary roads */}
          <line x1="90" y1="0" x2="90" y2="480" stroke="#FFFFF0" strokeWidth="2" opacity="0.8" />
          <line x1="270" y1="0" x2="270" y2="480" stroke="#FFFFF0" strokeWidth="2" opacity="0.8" />
          <line x1="0" y1="160" x2="360" y2="160" stroke="#FFFFF0" strokeWidth="2" opacity="0.8" />
          <line x1="0" y1="320" x2="360" y2="320" stroke="#FFFFF0" strokeWidth="2" opacity="0.8" />
          <line x1="0" y1="400" x2="360" y2="400" stroke="#FFFFF0" strokeWidth="2" opacity="0.8" />

          {/* Minor roads */}
          {[60, 120, 150, 210, 240, 300, 330].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="480" stroke="white" strokeWidth="1" opacity="0.5" />
          ))}
          {[40, 80, 200, 280, 360, 440].map(y => (
            <line key={y} x1="0" y1={y} x2="360" y2={y} stroke="white" strokeWidth="1" opacity="0.5" />
          ))}

          {/* Neighborhood labels */}
          {NEIGHBORHOODS.map(n => (
            <text
              key={n.name}
              x={n.x}
              y={n.y}
              fill="#8B8B6B"
              fontSize="6"
              fontFamily="sans-serif"
              fontWeight="600"
              textAnchor="middle"
              opacity="0.8"
            >
              {n.name}
            </text>
          ))}

          {/* User location pin */}
          <circle cx="195" cy="280" r="8" fill="#7C3AED" opacity="0.2" />
          <circle cx="195" cy="280" r="5" fill="#7C3AED" opacity="0.4" />
          <circle cx="195" cy="280" r="3" fill="#7C3AED" />
          <circle cx="195" cy="280" r="1.5" fill="white" />

          {/* Radius circle */}
          <circle
            cx="195"
            cy="280"
            r="60"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="1"
            strokeDasharray="4 3"
            opacity="0.3"
          />

          {/* Place pins */}
          {filteredPins.map(pin => {
            const color = getCatColor(pin.cat);
            const emoji = getCatEmoji(pin.cat);
            const isSelected = pin.id === selectedPin;
            return (
              <g
                key={pin.id}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedPin(isSelected ? null : pin.id)}
              >
                {isSelected && (
                  <circle cx={pin.x} cy={pin.y - 12} r="14" fill={color} opacity="0.2" />
                )}
                <circle
                  cx={pin.x}
                  cy={pin.y - 12}
                  r={isSelected ? 11 : 9}
                  fill={color}
                  style={{ filter: `drop-shadow(0 2px 4px ${color}66)` }}
                />
                <text
                  x={pin.x}
                  y={pin.y - 9}
                  fontSize={isSelected ? "10" : "8"}
                  textAnchor="middle"
                  dominantBaseline="middle"
                >
                  {emoji}
                </text>
                {/* Pin tail */}
                <polygon
                  points={`${pin.x - 4},${pin.y - 4} ${pin.x + 4},${pin.y - 4} ${pin.x},${pin.y + 2}`}
                  fill={color}
                />
              </g>
            );
          })}
        </svg>

        {/* Zoom controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={() => setZoom(z => Math.min(z + 0.3, 2.5))}
            className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center active:bg-gray-50"
          >
            <Plus size={18} className="text-gray-600" />
          </button>
          <button
            onClick={() => setZoom(z => Math.max(z - 0.3, 0.7))}
            className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center active:bg-gray-50"
          >
            <Minus size={18} className="text-gray-600" />
          </button>
        </div>

        {/* Recenter */}
        <button className="absolute bottom-24 right-4 w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center active:bg-gray-50">
          <Navigation size={18} className="text-violet-600" />
        </button>

        {/* Pin count badge */}
        <div
          className="absolute top-4 left-4 flex items-center gap-1.5 bg-white rounded-2xl px-3 py-2"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}
        >
          <div className="w-2 h-2 rounded-full bg-violet-600" />
          <span className="text-xs font-semibold text-gray-700">{filteredPins.length} places</span>
        </div>
      </div>

      {/* Selected place card */}
      {selectedPlace && (
        <div
          className="absolute bottom-20 left-0 right-0 mx-4 bg-white rounded-3xl p-4 z-30"
          style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.15)' }}
        >
          <div className="flex items-start gap-3">
            <img
              src={selectedPlace.image}
              alt={selectedPlace.name}
              className="w-16 h-16 rounded-2xl object-cover shrink-0"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <h3 className="text-sm font-bold text-gray-900 truncate pr-2">{selectedPlace.name}</h3>
                <button onClick={() => setSelectedPin(null)}>
                  <X size={16} className="text-gray-400" />
                </button>
              </div>
              <p className="text-xs text-gray-500 mb-2">{selectedPlace.distance} km · {selectedPlace.travelTime} min away</p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => navigate(`/place/${selectedPlace.id}`)}
                  className="flex-1 py-2 rounded-xl text-xs font-semibold text-white text-center"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}
                >
                  View Details
                </button>
                <button
                  onClick={() => navigate(`/navigation/${selectedPlace.id}`)}
                  className="flex-1 py-2 rounded-xl text-xs font-semibold border border-violet-300 text-violet-700 text-center"
                >
                  Navigate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
