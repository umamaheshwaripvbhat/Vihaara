import { useState } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Lock, Eye, EyeOff, ArrowRight, Compass } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatusBar } from '../components/StatusBar';

type Tab = 'login' | 'signup';
type Method = 'email' | 'phone';

export default function AuthScreen() {
  const navigate = useNavigate();
  const { setIsLoggedIn } = useApp();
  const [tab, setTab] = useState<Tab>('login');
  const [method, setMethod] = useState<Method>('email');
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ emailOrPhone: '', password: '', name: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      navigate('/onboarding/permission');
    }, 1200);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <StatusBar />

      {/* Header gradient */}
      <div
        className="px-6 pt-4 pb-10"
        style={{ background: 'linear-gradient(160deg, #7C3AED 0%, #A78BFA 100%)' }}
      >
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center">
            <Compass size={18} color="white" strokeWidth={1.8} />
          </div>
          <span className="text-white font-semibold tracking-widest text-sm">VIHAARA</span>
        </div>
        <h2 className="text-2xl text-white mb-1">
          {tab === 'login' ? 'Welcome back 👋' : 'Create account 🌟'}
        </h2>
        <p className="text-white/70 text-sm">
          {tab === 'login'
            ? 'Log in to explore Bangalore with us'
            : 'Join thousands exploring smarter'}
        </p>
      </div>

      {/* Card */}
      <div className="flex-1 rounded-t-3xl bg-white -mt-6 px-5 pt-6 pb-8">
        {/* Tab switcher */}
        <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
          {(['login', 'signup'] as Tab[]).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                backgroundColor: tab === t ? 'white' : 'transparent',
                color: tab === t ? '#7C3AED' : '#6B7280',
                boxShadow: tab === t ? '0 2px 8px rgba(0,0,0,0.08)' : 'none',
              }}
            >
              {t === 'login' ? 'Login' : 'Sign Up'}
            </button>
          ))}
        </div>

        {/* Method toggle */}
        <div className="flex gap-3 mb-5">
          {(['email', 'phone'] as Method[]).map(m => (
            <button
              key={m}
              onClick={() => setMethod(m)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all"
              style={{
                borderColor: method === m ? '#7C3AED' : '#E5E7EB',
                backgroundColor: method === m ? '#EDE9FE' : 'white',
                color: method === m ? '#7C3AED' : '#9CA3AF',
              }}
            >
              {m === 'email' ? <Mail size={13} /> : <Phone size={13} />}
              {m === 'email' ? 'Email' : 'Phone'}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          {/* Name field (signup only) */}
          <AnimatePresence>
            {tab === 'signup' && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
              >
                <label className="text-xs font-medium text-gray-600 mb-1.5 block">Full Name</label>
                <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:border-violet-400 transition-colors">
                  <span className="text-gray-400 text-base">👤</span>
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-300"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Email / Phone */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1.5 block">
              {method === 'email' ? 'Email Address' : 'Mobile Number'}
            </label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:border-violet-400 transition-colors">
              {method === 'email' ? <Mail size={16} className="text-gray-400" /> : <Phone size={16} className="text-gray-400" />}
              <input
                type={method === 'email' ? 'email' : 'tel'}
                placeholder={method === 'email' ? 'you@email.com' : '+91 98765 43210'}
                value={form.emailOrPhone}
                onChange={e => setForm(f => ({ ...f, emailOrPhone: e.target.value }))}
                className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-300"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-xs font-medium text-gray-600 mb-1.5 block">Password</label>
            <div className="flex items-center gap-3 border border-gray-200 rounded-2xl px-4 py-3 focus-within:border-violet-400 transition-colors">
              <Lock size={16} className="text-gray-400" />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="••••••••"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="flex-1 text-sm text-gray-800 bg-transparent outline-none placeholder:text-gray-300"
              />
              <button onClick={() => setShowPass(s => !s)}>
                {showPass ? <EyeOff size={16} className="text-gray-400" /> : <Eye size={16} className="text-gray-400" />}
              </button>
            </div>
          </div>

          {tab === 'login' && (
            <div className="text-right">
              <button className="text-xs text-violet-600 font-medium">Forgot password?</button>
            </div>
          )}

          {/* CTA Button */}
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="mt-2 w-full py-4 rounded-2xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style={{
              background: 'linear-gradient(135deg, #7C3AED 0%, #A78BFA 100%)',
              boxShadow: '0 6px 20px rgba(124,58,237,0.35)',
            }}
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                {tab === 'login' ? 'Login to VIHAARA' : 'Create Account'}
                <ArrowRight size={18} />
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px bg-gray-100" />
            <span className="text-xs text-gray-400">or continue with</span>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          {/* Social buttons */}
          <div className="flex gap-3">
            {['G', 'f'].map((icon, i) => (
              <button
                key={i}
                onClick={handleSubmit}
                className="flex-1 py-3 border border-gray-200 rounded-2xl flex items-center justify-center gap-2 text-sm font-medium text-gray-600 transition-all active:bg-gray-50"
              >
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold"
                  style={{ backgroundColor: i === 0 ? '#EA4335' : '#1877F2' }}
                >
                  {icon}
                </div>
                {i === 0 ? 'Google' : 'Facebook'}
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            onClick={() => setTab(tab === 'login' ? 'signup' : 'login')}
            className="text-violet-600 font-semibold"
          >
            {tab === 'login' ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}
