import { useNavigate, useLocation } from 'react-router';
import { Home, Compass, Map, Bookmark, User } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home',    icon: Home,    path: '/app/home'    },
  { label: 'Explore', icon: Compass, path: '/app/explore' },
  { label: 'Map',     icon: Map,     path: '/app/map'     },
  { label: 'Saved',   icon: Bookmark,path: '/app/saved'   },
  { label: 'Profile', icon: User,    path: '/app/profile' },
];

export function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-gray-100 z-50"
      style={{ boxShadow: '0 -4px 24px rgba(0,0,0,0.07)' }}
    >
      <div className="flex items-center justify-around px-2 py-2 pb-safe">
        {NAV_ITEMS.map(({ label, icon: Icon, path }) => {
          const active = pathname === path;
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition-all duration-200"
              style={{ minWidth: 56 }}
            >
              <div
                className="flex items-center justify-center w-8 h-8 rounded-xl transition-all duration-200"
                style={{
                  backgroundColor: active ? '#EDE9FE' : 'transparent',
                }}
              >
                <Icon
                  size={20}
                  strokeWidth={active ? 2.5 : 1.8}
                  style={{ color: active ? '#7C3AED' : '#9CA3AF' }}
                />
              </div>
              <span
                className="text-[10px] font-medium transition-colors duration-200"
                style={{ color: active ? '#7C3AED' : '#9CA3AF' }}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
