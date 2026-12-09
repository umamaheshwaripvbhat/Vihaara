import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AppProvider } from './context/AppContext';

export default function App() {
  return (
    <AppProvider>
      {/* Mobile frame: centered max-width on desktop, full-screen on mobile */}
      <div
        className="relative mx-auto overflow-hidden"
        style={{
          maxWidth: 430,
          minHeight: '100dvh',
          backgroundColor: '#ffffff',
          boxShadow: '0 0 0 1px rgba(0,0,0,0.08), 0 20px 60px rgba(0,0,0,0.25)',
        }}
      >
        <RouterProvider router={router} />
      </div>
      {/* Desktop background */}
      <style>{`
        body {
          background: linear-gradient(135deg, #4C1D95 0%, #5B21B6 30%, #7C3AED 60%, #A78BFA 100%);
          min-height: 100dvh;
        }
        @media (max-width: 430px) {
          body {
            background: white;
          }
        }
        .scrollbar-none::-webkit-scrollbar { display: none; }
        .scrollbar-none { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </AppProvider>
  );
}
