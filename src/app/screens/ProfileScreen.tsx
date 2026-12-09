import { useNavigate } from 'react-router';
import { motion } from 'motion/react';
import {
  Settings, ChevronRight, MapPin, Star, Bookmark, Heart,
  Bell, Shield, HelpCircle, LogOut, Edit3, Clock, Award
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { USER_PROFILE, PLACES } from '../data/mockData';
import { StatusBar } from '../components/StatusBar';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { logout, savedPlaceIds, userLocation } = useApp();

  const recentPlaces = PLACES.slice(0, 3);

  const MENU_ITEMS = [
    {
      section: 'Account',
      items: [
        { icon: Edit3, label: 'Edit Profile', color: '#7C3AED', action: () => {} },
        { icon: MapPin, label: 'Change Location', color: '#0EA5E9', action: () => navigate('/onboarding/permission') },
        { icon: Bell, label: 'Notifications', color: '#F97316', action: () => {} },
      ],
    },
    {
      section: 'Preferences',
      items: [
        { icon: Heart, label: 'My Interests', color: '#EC4899', action: () => navigate('/onboarding/interests') },
        { icon: Clock, label: 'Default Time', color: '#F59E0B', action: () => {} },
      ],
    },
    {
      section: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help & FAQ', color: '#10B981', action: () => {} },
        { icon: Shield, label: 'Privacy Policy', color: '#6366F1', action: () => {} },
      ],
    },
    {
      section: '',
      items: [
        { icon: LogOut, label: 'Logout', color: '#EF4444', action: () => { logout(); navigate('/auth'); } },
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen pb-20" style={{ backgroundColor: '#F8F7FF' }}>
      <div style={{ background: 'linear-gradient(160deg, #5B21B6 0%, #7C3AED 100%)' }}>
        <StatusBar light />
        <div className="px-5 pt-2 pb-8">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-white text-xl font-bold">Profile</h1>
            <button className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
              <Settings size={18} color="white" strokeWidth={1.8} />
            </button>
          </div>

          {/* Profile card */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                src={USER_PROFILE.avatar}
                alt={USER_PROFILE.name}
                className="w-18 h-18 rounded-2xl object-cover border-2 border-white/40"
                style={{ width: 72, height: 72 }}
              />
              <div
                className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #F97316, #FBBF24)' }}
              >
                <Edit3 size={12} color="white" strokeWidth={2.5} />
              </div>
            </div>
            <div>
              <h2 className="text-white text-lg font-bold">{USER_PROFILE.name}</h2>
              <div className="flex items-center gap-1 mb-1">
                <MapPin size={11} color="white" opacity={0.7} />
                <p className="text-white/70 text-xs">{userLocation}</p>
              </div>
              <div
                className="flex items-center gap-1.5 px-2 py-0.5 rounded-full w-fit"
                style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}
              >
                <Award size={11} color="#FBBF24" />
                <span className="text-white text-[10px] font-semibold">Explorer Level 3</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div
        className="mx-4 -mt-5 rounded-2xl bg-white grid grid-cols-3 divide-x divide-gray-100 z-10 relative"
        style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
      >
        {[
          { label: 'Visited', value: USER_PROFILE.placesVisited, emoji: '🗺️' },
          { label: 'Reviews', value: USER_PROFILE.reviewsGiven, emoji: '⭐' },
          { label: 'Saved', value: savedPlaceIds.length, emoji: '❤️' },
        ].map((stat, i) => (
          <div key={i} className="flex flex-col items-center py-4">
            <span className="text-lg mb-0.5">{stat.emoji}</span>
            <span className="text-lg font-bold text-gray-900">{stat.value}</span>
            <span className="text-[10px] text-gray-400 font-medium">{stat.label}</span>
          </div>
        ))}
      </div>

      <div className="flex-1 px-4 pt-4 overflow-y-auto">
        {/* Member since */}
        <div
          className="flex items-center gap-3 bg-white rounded-2xl p-3.5 mb-4"
          style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
        >
          <div className="w-10 h-10 rounded-xl bg-violet-100 flex items-center justify-center">
            <Star size={18} className="text-violet-600" />
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-800">VIHAARA Member</p>
            <p className="text-[11px] text-gray-400">Since {USER_PROFILE.memberSince}</p>
          </div>
          <div className="ml-auto">
            <span className="text-xs font-bold text-violet-600 bg-violet-100 px-2 py-1 rounded-lg">Premium</span>
          </div>
        </div>

        {/* Recent places */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2.5">
            <h3 className="text-sm font-bold text-gray-900">Recently Visited</h3>
            <button className="text-xs text-violet-600 font-medium">See all</button>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {recentPlaces.map(place => (
              <div
                key={place.id}
                className="shrink-0 w-24 cursor-pointer"
                onClick={() => navigate(`/place/${place.id}`)}
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-24 h-24 rounded-2xl object-cover mb-1.5"
                />
                <p className="text-[10px] text-gray-700 font-medium text-center line-clamp-2 leading-tight">
                  {place.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Menu sections */}
        {MENU_ITEMS.map((section, si) => (
          <div key={si} className="mb-3">
            {section.section && (
              <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider mb-2 px-1">
                {section.section}
              </p>
            )}
            <div
              className="bg-white rounded-2xl overflow-hidden"
              style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
            >
              {section.items.map((item, ii) => (
                <button
                  key={ii}
                  onClick={item.action}
                  className="w-full flex items-center gap-3 px-4 py-3.5 active:bg-gray-50 transition-colors"
                  style={{
                    borderBottom: ii < section.items.length - 1 ? '1px solid #F3F4F6' : 'none',
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: `${item.color}15` }}
                  >
                    <item.icon size={17} style={{ color: item.color }} strokeWidth={1.8} />
                  </div>
                  <span
                    className="flex-1 text-sm font-medium text-left"
                    style={{ color: item.label === 'Logout' ? '#EF4444' : '#1F2937' }}
                  >
                    {item.label}
                  </span>
                  {item.label !== 'Logout' && (
                    <ChevronRight size={16} className="text-gray-300" />
                  )}
                </button>
              ))}
            </div>
          </div>
        ))}

        <p className="text-center text-[10px] text-gray-300 py-4">VIHAARA v1.0.0 · Bangalore</p>
      </div>
    </div>
  );
}
