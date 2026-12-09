import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Camera, Send, Check } from 'lucide-react';
import { PLACES } from '../data/mockData';
import { HeartRating } from '../components/HeartRating';
import { StatusBar } from '../components/StatusBar';

const QUICK_TAGS = [
  'Great atmosphere', 'Worth visiting', 'Good for family', 'Great food',
  'Beautiful view', 'Clean & well-maintained', 'Crowded', 'Must visit',
  'Good value', 'Peaceful', 'Great service', 'Overrated',
];

export default function ReviewScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const place = PLACES.find(p => p.id === id);

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!place) return null;

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    if (rating === 0) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const RATING_LABELS = ['', 'Disappointing', 'Could be better', 'It was okay', 'Really good!', 'Absolutely loved it! 🌟'];

  if (submitted) {
    return (
      <div className="flex flex-col min-h-screen items-center justify-center px-8 text-center" style={{ backgroundColor: '#F8F7FF' }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', damping: 15, stiffness: 300 }}
        >
          <div
            className="w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}
          >
            <Check size={40} color="white" strokeWidth={2.5} />
          </div>
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-xl font-bold text-gray-900 mb-2">Thanks for your review! 🎉</h2>
          <p className="text-sm text-gray-500 mb-2">
            Your review of <strong>{place.name}</strong> helps other explorers in Bangalore.
          </p>
          <HeartRating value={rating} readonly size={28} />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="w-full mt-8 space-y-3"
        >
          {/* XP earned badge */}
          <div
            className="flex items-center gap-3 rounded-2xl p-4"
            style={{ background: 'linear-gradient(135deg, #7C3AED15, #A78BFA15)', border: '1px solid #DDD6FE' }}
          >
            <span className="text-3xl">🏆</span>
            <div className="text-left">
              <p className="text-sm font-bold text-violet-800">+50 Explorer Points!</p>
              <p className="text-xs text-violet-600">Keep exploring Bangalore to level up</p>
            </div>
          </div>

          <button
            onClick={() => navigate('/app/home')}
            className="w-full py-4 rounded-2xl text-white font-semibold text-sm"
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
              boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
            }}
          >
            Continue Exploring 🗺️
          </button>

          <button
            onClick={() => navigate('/app/profile')}
            className="w-full py-3 rounded-2xl text-violet-600 font-semibold text-sm border border-violet-200"
          >
            View My Profile
          </button>
        </motion.div>
      </div>
    );
  }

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
            <h1 className="text-white text-lg font-bold">Write a Review</h1>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 pt-5 pb-8 overflow-y-auto">
        {/* Place mini card */}
        <div
          className="flex items-center gap-3 bg-white rounded-2xl p-3 mb-5"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.07)' }}
        >
          <img
            src={place.image}
            alt={place.name}
            className="w-14 h-14 rounded-xl object-cover"
          />
          <div>
            <p className="text-sm font-bold text-gray-900">{place.name}</p>
            <p className="text-xs text-gray-400">{place.category} · {place.distance} km away</p>
          </div>
        </div>

        {/* Heart rating */}
        <div
          className="bg-white rounded-2xl p-5 mb-4 text-center"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
        >
          <p className="text-sm font-bold text-gray-900 mb-4">How was your experience?</p>
          <HeartRating value={rating} onChange={setRating} size={36} />
          <AnimatePresence>
            {rating > 0 && (
              <motion.p
                key={rating}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm font-semibold mt-3"
                style={{ color: '#7C3AED' }}
              >
                {RATING_LABELS[rating]}
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Quick tags */}
        <div className="mb-4">
          <p className="text-sm font-bold text-gray-900 mb-3">What stood out? (Optional)</p>
          <div className="flex flex-wrap gap-2">
            {QUICK_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                className="px-3 py-1.5 rounded-xl text-xs font-medium border-2 transition-all"
                style={{
                  borderColor: selectedTags.includes(tag) ? '#7C3AED' : '#E5E7EB',
                  backgroundColor: selectedTags.includes(tag) ? '#EDE9FE' : 'white',
                  color: selectedTags.includes(tag) ? '#7C3AED' : '#6B7280',
                }}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Written review */}
        <div className="mb-5">
          <p className="text-sm font-bold text-gray-900 mb-2">Add more details (Optional)</p>
          <div
            className="bg-white rounded-2xl p-4"
            style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
          >
            <textarea
              placeholder="Share your experience to help others decide…"
              value={review}
              onChange={e => setReview(e.target.value)}
              className="w-full text-sm text-gray-700 bg-transparent outline-none resize-none placeholder:text-gray-300"
              rows={4}
            />
            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <button className="flex items-center gap-1.5 text-xs text-gray-400">
                <Camera size={14} />
                Add Photo
              </button>
              <span className="text-xs text-gray-300">{review.length}/500</span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0 || loading}
          className="w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
          style={{
            background: rating > 0
              ? 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)'
              : '#D1D5DB',
            boxShadow: rating > 0 ? '0 6px 20px rgba(124,58,237,0.35)' : 'none',
          }}
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Send size={16} />
              Submit Review
            </>
          )}
        </button>

        <p className="text-center text-[11px] text-gray-400 mt-3">
          {rating === 0 ? 'Please select a heart rating first' : 'Your review will help other Bangalore explorers!'}
        </p>
      </div>
    </div>
  );
}
