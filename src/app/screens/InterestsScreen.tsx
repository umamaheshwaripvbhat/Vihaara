import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CATEGORIES, PlaceCategory } from '../data/mockData';
import { StatusBar } from '../components/StatusBar';

export default function InterestsScreen() {
  const navigate = useNavigate();
  const { selectedCategories, toggleCategory, setOnboardingComplete } = useApp();

  const handleContinue = () => {
    setOnboardingComplete(true);
    navigate('/app/home');
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ backgroundColor: '#F5F3FF' }}>
      <StatusBar />
      <div className="flex-1 flex flex-col px-5 pt-4 pb-10">
        {/* Progress dots */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-6 h-2 rounded-full" style={{ backgroundColor: '#7C3AED' }} />
          <div className="w-6 h-2 rounded-full" style={{ backgroundColor: '#7C3AED' }} />
          <div className="w-6 h-2 rounded-full" style={{ backgroundColor: '#7C3AED' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col"
        >
          <div className="mb-2">
            <span className="text-xs font-semibold text-violet-600 uppercase tracking-widest">Step 3 of 3</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            What do you love? 🌟
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Select your interests so VIHAARA can personalize your experience. Choose as many as you like.
          </p>

          {/* Category grid */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {CATEGORIES.map((cat, i) => {
              const selected = selectedCategories.includes(cat.id as PlaceCategory);
              return (
                <motion.button
                  key={cat.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => toggleCategory(cat.id as PlaceCategory)}
                  className="relative flex flex-col items-center gap-2 rounded-2xl p-4 border-2 transition-all duration-200 active:scale-[0.96]"
                  style={{
                    backgroundColor: selected ? cat.bgColor : 'white',
                    borderColor: selected ? cat.color : '#E5E7EB',
                    boxShadow: selected
                      ? `0 4px 16px ${cat.color}25`
                      : '0 2px 8px rgba(0,0,0,0.04)',
                  }}
                >
                  {/* Check badge */}
                  {selected && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: cat.color }}
                    >
                      <Check size={11} color="white" strokeWidth={3} />
                    </motion.div>
                  )}

                  <span className="text-3xl">{cat.emoji}</span>
                  <span
                    className="text-xs font-semibold text-center"
                    style={{ color: selected ? cat.color : '#374151' }}
                  >
                    {cat.label}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Selected count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-gray-400">
              {selectedCategories.length > 0
                ? `${selectedCategories.length} interest${selectedCategories.length > 1 ? 's' : ''} selected`
                : 'Select at least one interest'}
            </p>
            {selectedCategories.length > 0 && (
              <button
                onClick={() => CATEGORIES.forEach(c => {
                  if (!selectedCategories.includes(c.id as PlaceCategory)) {
                    // already have some
                  }
                })}
                className="text-xs text-violet-600 font-medium"
              >
                Select all
              </button>
            )}
          </div>

          <button
            onClick={handleContinue}
            className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style={{
              background: selectedCategories.length > 0
                ? 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)'
                : '#D1D5DB',
              boxShadow: selectedCategories.length > 0
                ? '0 6px 20px rgba(124,58,237,0.35)'
                : 'none',
            }}
          >
            Start Exploring Bangalore
            <ArrowRight size={18} />
          </button>

          <button
            onClick={handleContinue}
            className="text-sm text-gray-400 font-medium py-3 text-center"
          >
            Skip for now
          </button>
        </motion.div>
      </div>
    </div>
  );
}
