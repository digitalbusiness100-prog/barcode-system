import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import logoFallback from './assets/stockflow_logo.svg';
import { Dashboard } from './pages/Dashboard';
import { Receiving } from './pages/Receiving';

const clientLogo = import.meta.env.VITE_CLIENT_LOGO_URL || logoFallback;
const clientName = import.meta.env.VITE_CLIENT_NAME || 'StockFlow WMS';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-xl px-4 py-1.5 text-sm font-semibold transition ${
    isActive
      ? 'bg-blue-600 text-white'
      : 'text-slate-300 hover:text-white hover:bg-white/10'
  }`;

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Branded Navbar */}
      <nav
        style={{ backgroundColor: '#0A0F1E', borderBottom: '1px solid #1E3A8A' }}
        className="sticky top-0 z-50"
      >
        <div className="mx-auto max-w-6xl px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Logo + Brand name */}
            <div className="flex items-center gap-3">
              <img
                src={clientLogo}
                alt={clientName}
                className="h-8 w-auto"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = logoFallback;
                }}
              />
              <span className="text-lg font-semibold tracking-tight text-white">
                {clientName}
              </span>
            </div>

            {/* Nav links */}
            <div className="flex gap-1">
              <NavLink to="/receiving" className={navLinkClass}>
                Receiving
              </NavLink>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <Routes>
            <Route path="/receiving" element={<Receiving />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="*" element={<Navigate to="/receiving" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
