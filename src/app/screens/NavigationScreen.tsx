import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, Navigation, Clock, MapPin, ChevronUp, ChevronDown, RotateCcw, Volume2 } from 'lucide-react';
import { PLACES } from '../data/mockData';
import { useApp } from '../context/AppContext';

const TURN_INSTRUCTIONS = [
  { icon: '⬆️', text: 'Head north on Residency Rd', dist: '200 m' },
  { icon: '↗️', text: 'Turn right onto MG Road', dist: '800 m' },
  { icon: '↙️', text: 'Turn left onto Cubbon Rd', dist: '400 m' },
  { icon: '⬆️', text: 'Continue straight on Ambedkar Veedhi', dist: '600 m' },
  { icon: '↖️', text: 'Turn left – Destination on your right', dist: '100 m' },
];

export default function NavigationScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedTime, userLocation } = useApp();
  const [stepIndex, setStepIndex] = useState(0);
  const [showSteps, setShowSteps] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  const place = PLACES.find(p => p.id === id);
  if (!place) return null;

  useEffect(() => {
    const timer = setInterval(() => setElapsed(e => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const remaining = Math.max(0, place.travelTime * 60 - elapsed);
  const remainingMin = Math.floor(remaining / 60);
  const remainingSec = remaining % 60;
  const progress = Math.min(1, elapsed / (place.travelTime * 60));
  const distRemaining = ((1 - progress) * place.distance).toFixed(1);

  const returnTime = selectedTime - place.travelTime - place.visitTime;

  return (
    <div className="flex flex-col min-h-screen overflow-hidden" style={{ backgroundColor: '#1A1A2E' }}>
      {/* Map area */}
      <div className="relative flex-1 overflow-hidden">
        {/* SVG Mock Map */}
        <svg viewBox="0 0 360 500" className="w-full h-full absolute inset-0">
          {/* Night map background */}
          <rect width="360" height="500" fill="#1A1A2E" />

          {/* Grid */}
          <defs>
            <pattern id="nightgrid" width="30" height="30" patternUnits="userSpaceOnUse">
              <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#252545" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="360" height="500" fill="url(#nightgrid)" />

          {/* Building blocks */}
          {[
            [20, 50, 60, 40], [100, 50, 50, 35], [180, 30, 70, 45],
            [270, 60, 65, 40], [20, 150, 55, 40], [100, 140, 45, 50],
            [270, 150, 60, 40], [20, 250, 50, 45], [290, 250, 55, 40],
            [20, 370, 60, 40], [100, 380, 45, 35], [260, 360, 65, 50],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="#252545" />
          ))}

          {/* Green areas */}
          <ellipse cx="160" cy="230" rx="25" ry="18" fill="#1A3320" />
          <ellipse cx="220" cy="390" rx="20" ry="15" fill="#1A3320" />

          {/* Major roads */}
          <line x1="0" y1="250" x2="360" y2="250" stroke="#2D3748" strokeWidth="14" />
          <line x1="180" y1="0" x2="180" y2="500" stroke="#2D3748" strokeWidth="14" />

          {/* Road markings */}
          <line x1="0" y1="250" x2="360" y2="250" stroke="#374151" strokeWidth="10" />
          <line x1="180" y1="0" x2="180" y2="500" stroke="#374151" strokeWidth="10" />

          {/* Road center lines */}
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(x => (
            <line key={x} x1={x} y1="250" x2={x + 20} y2="250" stroke="#4B5563" strokeWidth="1.5" strokeDasharray="12 8" />
          ))}

          {/* Route path (highlighted) */}
          <path
            d="M 180 420 L 180 250 L 120 250 L 120 180 L 155 155"
            fill="none"
            stroke="#7C3AED"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.9"
            style={{ filter: 'drop-shadow(0 0 8px #7C3AED)' }}
          />

          {/* Animated pulse on route */}
          <circle cx="180" cy="380" r="4" fill="#A78BFA" opacity="0.8">
            <animateMotion
              dur="3s"
              repeatCount="indefinite"
              path="M 0 0 L 0 -170 L -60 -170 L -60 -240 L -25 -265"
            />
          </circle>

          {/* Secondary roads */}
          <line x1="90" y1="0" x2="90" y2="500" stroke="#252545" strokeWidth="6" />
          <line x1="270" y1="0" x2="270" y2="500" stroke="#252545" strokeWidth="6" />
          <line x1="0" y1="160" x2="360" y2="160" stroke="#252545" strokeWidth="6" />
          <line x1="0" y1="380" x2="360" y2="380" stroke="#252545" strokeWidth="6" />

          {/* Labels */}
          <text x="95" y="245" fill="#6B7280" fontSize="7" fontFamily="sans-serif" transform="rotate(-90, 95, 245)">Cubbon Rd</text>
          <text x="10" y="248" fill="#6B7280" fontSize="7" fontFamily="sans-serif">MG Road</text>
          <text x="185" y="130" fill="#6B7280" fontSize="7" fontFamily="sans-serif">Ambedkar Veedhi</text>

          {/* Metro line */}
          <line x1="0" y1="160" x2="360" y2="160" stroke="#7C3AED" strokeWidth="3" strokeDasharray="8 4" opacity="0.6" />
          <circle cx="90" cy="160" r="5" fill="#7C3AED" opacity="0.8" />
          <text x="95" y="158" fill="#A78BFA" fontSize="6" fontFamily="sans-serif">Metro</text>

          {/* Destination marker */}
          <g>
            <circle cx="155" cy="155" r="14" fill="#F97316" opacity="0.3" />
            <circle cx="155" cy="155" r="10" fill="#F97316" />
            <text x="155" y="159" fontSize="10" textAnchor="middle" fill="white">📍</text>
          </g>

          {/* User location */}
          <circle cx="180" cy="420" r="10" fill="#7C3AED" opacity="0.3" />
          <circle cx="180" cy="420" r="7" fill="#7C3AED" />
          <circle cx="180" cy="420" r="3" fill="white" />

          {/* Progress on route */}
          <circle
            cx={180 + (155 - 180) * progress}
            cy={420 + (155 - 420) * progress}
            r="6"
            fill="#A78BFA"
            style={{ filter: 'drop-shadow(0 0 6px #7C3AED)' }}
          />
        </svg>

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 px-4 pt-12 flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'rgba(30,30,60,0.8)', backdropFilter: 'blur(8px)' }}
          >
            <ArrowLeft size={20} color="white" />
          </button>
          <div
            className="flex-1 rounded-2xl px-4 py-2.5 flex items-center gap-2"
            style={{ backgroundColor: 'rgba(30,30,60,0.85)', backdropFilter: 'blur(8px)' }}
          >
            <span className="text-lg">{TURN_INSTRUCTIONS[stepIndex].icon}</span>
            <div>
              <p className="text-white text-xs font-semibold">{TURN_INSTRUCTIONS[stepIndex].text}</p>
              <p className="text-purple-300 text-[10px]">in {TURN_INSTRUCTIONS[stepIndex].dist}</p>
            </div>
          </div>
          <button
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: 'rgba(30,30,60,0.8)', backdropFilter: 'blur(8px)' }}
          >
            <Volume2 size={18} color="white" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="absolute top-28 left-4 right-4 h-1 bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width: `${progress * 100}%`,
              background: 'linear-gradient(90deg, #7C3AED, #A78BFA)',
            }}
          />
        </div>
      </div>

      {/* Bottom panel */}
      <div
        className="relative"
        style={{ backgroundColor: '#0F0F23', borderTop: '1px solid #252545' }}
      >
        {/* Step list toggle */}
        <button
          onClick={() => setShowSteps(s => !s)}
          className="absolute -top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: '#7C3AED' }}
        >
          {showSteps ? <ChevronDown size={16} color="white" /> : <ChevronUp size={16} color="white" />}
        </button>

        {/* Steps list */}
        {showSteps && (
          <div className="px-4 pt-4 pb-2">
            <p className="text-gray-400 text-xs font-semibold mb-2">Turn-by-Turn</p>
            {TURN_INSTRUCTIONS.map((step, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-2 border-b border-gray-800 last:border-0"
              >
                <span className="text-base w-6 text-center">{step.icon}</span>
                <p className="flex-1 text-xs" style={{ color: i === stepIndex ? 'white' : '#9CA3AF' }}>
                  {step.text}
                </p>
                <span className="text-[10px] text-gray-500">{step.dist}</span>
              </div>
            ))}
          </div>
        )}

        {/* Stats */}
        <div className="px-5 py-4">
          <div className="grid grid-cols-3 gap-4 mb-4">
            {[
              { label: 'ETA', value: `${remainingMin}:${remainingSec.toString().padStart(2, '0')}`, sub: 'min remaining', icon: Clock },
              { label: 'Distance', value: `${distRemaining} km`, sub: 'remaining', icon: MapPin },
              { label: 'Return Time', value: `${returnTime > 0 ? returnTime : '~0'} min`, sub: 'to return in time', icon: RotateCcw },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-white text-sm font-bold">{stat.value}</p>
                <p className="text-gray-500 text-[10px]">{stat.sub}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-400 text-[10px] mb-0.5">DESTINATION</p>
              <p className="text-white text-sm font-semibold">{place.name}</p>
            </div>
            <button
              onClick={() => navigate(`/review/${place.id}`)}
              className="px-4 py-2 rounded-xl text-white text-xs font-semibold"
              style={{ background: 'linear-gradient(135deg, #F97316, #FBBF24)' }}
            >
              Arrived? Review ⭐
            </button>
          </div>

          {/* Prev / Next step buttons */}
          <div className="flex gap-3">
            <button
              onClick={() => setStepIndex(s => Math.max(0, s - 1))}
              disabled={stepIndex === 0}
              className="flex-1 py-3 rounded-2xl border border-gray-700 text-gray-400 text-xs font-semibold disabled:opacity-40"
            >
              ← Previous Step
            </button>
            <button
              onClick={() => setStepIndex(s => Math.min(TURN_INSTRUCTIONS.length - 1, s + 1))}
              disabled={stepIndex === TURN_INSTRUCTIONS.length - 1}
              className="flex-1 py-3 rounded-2xl text-white text-xs font-semibold"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}
            >
              Next Step →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
