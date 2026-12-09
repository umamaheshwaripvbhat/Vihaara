import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { MapPin, Navigation, ChevronRight, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBar } from '../components/StatusBar';

export default function PermissionScreen() {
  const navigate = useNavigate();
  const { setHasLocationPermission, setUserLocation } = useApp();
  const [denied, setDenied] = useState(false);
  const [manualInput, setManualInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAllow = () => {
    setLoading(true);
    setTimeout(() => {
      setHasLocationPermission(true);
      setUserLocation('Koramangala, Bangalore');
      navigate('/onboarding/interests');
    }, 1500);
  };

  const handleDeny = () => setDenied(true);

  const handleManualSubmit = () => {
    if (manualInput.trim()) {
      setUserLocation(manualInput.trim());
      navigate('/onboarding/interests');
    }
  };

  const BANGALORE_AREAS = [
    'Koramangala', 'Indiranagar', 'HSR Layout', 'Whitefield',
    'JP Nagar', 'Electronic City', 'Marathahalli', 'Jayanagar',
  ];

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F5F3FF' }}>
      <StatusBar />

      <div className="flex-1 flex flex-col px-5 pt-4 pb-10">
        {/* Progress dots */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-6 h-2 rounded-full" style={{ backgroundColor: '#7C3AED' }} />
          <div className="w-2 h-2 rounded-full bg-gray-300" />
          <div className="w-2 h-2 rounded-full bg-gray-300" />
        </div>

        {!denied ? (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center text-center flex-1"
          >
            {/* Illustration */}
            <div
              className="w-52 h-52 rounded-full flex items-center justify-center mb-8 relative"
              style={{ background: 'linear-gradient(145deg, #EDE9FE, #DDD6FE)' }}
            >
              {/* Pulsing rings */}
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border-2"
                  style={{ borderColor: '#7C3AED', opacity: 0.2 - i * 0.05 }}
                  animate={{ scale: [1, 1.5 + i * 0.3], opacity: [0.2, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                  initial={{ width: 60, height: 60 }}
                />
              ))}
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center z-10"
                style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}
              >
                <Navigation size={36} color="white" strokeWidth={1.5} />
              </div>
            </div>

            <h2 className="text-xl font-bold text-gray-900 mb-3">Enable Location Access</h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-8 px-4">
              VIHAARA needs your location to discover nearby places in Bangalore and suggest spots within your available time.
            </p>

            {/* Permission details */}
            <div className="w-full space-y-3 mb-8">
              {[
                { icon: '📍', title: 'Precise Location', desc: 'Find places within walking & driving distance' },
                { icon: '⏱️', title: 'Time-Based Filtering', desc: 'Suggest places you can visit and return in time' },
                { icon: '🔒', title: 'Privacy Protected', desc: 'Location used only while app is active' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 bg-white rounded-2xl p-4" style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
                  <span className="text-xl">{item.icon}</span>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleAllow}
              disabled={loading}
              className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 mb-3 transition-all active:scale-[0.98]"
              style={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
              }}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <MapPin size={18} />
                  Allow Location Access
                </>
              )}
            </button>

            <button
              onClick={handleDeny}
              className="text-sm text-gray-400 font-medium py-2"
            >
              Not now, I'll enter manually
            </button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            <h2 className="text-xl font-bold text-gray-900 mb-2">Enter Your Location</h2>
            <p className="text-sm text-gray-500 mb-6">Type your area in Bangalore to get nearby suggestions</p>

            <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl px-4 py-3 mb-4 focus-within:border-violet-400 transition-colors">
              <MapPin size={18} className="text-violet-500" />
              <input
                type="text"
                placeholder="e.g. Koramangala, Indiranagar…"
                value={manualInput}
                onChange={e => setManualInput(e.target.value)}
                className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-300"
                autoFocus
              />
            </div>

            {/* Quick area chips */}
            <p className="text-xs text-gray-400 mb-3 font-medium">Popular areas in Bangalore</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {BANGALORE_AREAS.map(area => (
                <button
                  key={area}
                  onClick={() => setManualInput(area + ', Bangalore')}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium border border-gray-200 bg-white text-gray-600 active:bg-violet-50 active:border-violet-300 active:text-violet-700 transition-all"
                >
                  {area}
                </button>
              ))}
            </div>

            <button
              onClick={handleManualSubmit}
              disabled={!manualInput.trim()}
              className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
              style={{
                background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
                boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
              }}
            >
              Continue
              <ArrowRight size={18} />
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}
