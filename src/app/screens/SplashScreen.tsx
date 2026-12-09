import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function SplashScreen() {
  const navigate = useNavigate();
  const { isLoggedIn, onboardingComplete } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (isLoggedIn && onboardingComplete) {
        navigate('/app/home');
      } else {
        navigate('/auth');
      }
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #5B21B6 0%, #7C3AED 40%, #A78BFA 80%, #C4B5FD 100%)',
      }}
    >
      {/* Decorative circles */}
      <div
        className="absolute top-[-80px] right-[-60px] w-[260px] h-[260px] rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-100px] left-[-80px] w-[300px] h-[300px] rounded-full opacity-10"
        style={{ background: 'radial-gradient(circle, white 0%, transparent 70%)' }}
      />

      {/* Logo */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
        className="flex flex-col items-center"
      >
        <div
          className="w-24 h-24 rounded-3xl flex items-center justify-center mb-5"
          style={{
            background: 'rgba(255,255,255,0.2)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
          }}
        >
          <Compass size={52} color="white" strokeWidth={1.5} />
        </div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-5xl text-white tracking-widest mb-2"
          style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.2em' }}
        >
          VIHAARA
        </motion.h1>

        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="text-white/70 text-sm tracking-wide text-center px-8"
        >
          Explore your city. Own your time.
        </motion.p>
      </motion.div>

      {/* Loading dots */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="absolute bottom-20 flex items-center gap-2"
      >
        {[0, 1, 2].map(i => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full bg-white"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{
              duration: 1.2,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>

      {/* Tagline at bottom */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 text-white/40 text-[10px] tracking-widest uppercase"
      >
        Bangalore's Exploration Companion
      </motion.p>
    </div>
  );
}
