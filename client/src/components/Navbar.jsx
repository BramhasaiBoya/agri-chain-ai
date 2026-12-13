import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, Wifi } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

  const links = [
    { to: '/farmer/dashboard', label: t('nav.dashboard', 'Main Dashboard') },
    { to: '/marketplace', label: t('nav.marketplace', 'Matching Matrix') },
    { to: '/intelligence', label: t('nav.intelligence', 'Demand & Prices') },
    { to: '/supply-chain', label: t('nav.simulation', 'Simulation') },
    { to: '/logistics', label: t('nav.logistics', 'Logistics') },
    { to: '/forecast', label: t('nav.forecast', 'AI Forecast') },
  ];

  return (
    <nav style={{ background: 'rgba(10,22,40,0.95)', borderBottom: '1px solid rgba(0,229,204,0.12)' }}
         className="sticky top-0 z-50 backdrop-blur-lg">
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="flex justify-between items-center h-14">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                 style={{ background: 'linear-gradient(135deg, rgba(0,229,204,0.2), rgba(0,229,204,0.05))', border: '1px solid rgba(0,229,204,0.4)' }}>
              <Leaf className="w-4 h-4 text-neon-teal" style={{ color: '#00e5cc' }} />
            </div>
            <div>
              <div className="text-sm font-bold tracking-wider text-white" style={{ letterSpacing: '0.06em' }}>
                AGRI<span style={{ color: '#00e5cc' }}>CHAIN</span> AI
              </div>
              <div className="text-2xs" style={{ color: '#2d5a7a', letterSpacing: '0.1em' }}>SUPPLY CHAIN INTELLIGENCE</div>
            </div>
          </Link>

          {/* Nav links */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const isActive = location.pathname === l.to || location.pathname.startsWith(l.to + '/');
              return (
                <Link key={l.to} to={l.to}
                  className="nav-link px-3 py-1.5 rounded-md text-xs font-semibold transition-all"
                  style={{
                    color: isActive ? '#00e5cc' : '#8ba3c7',
                    background: isActive ? 'rgba(0,229,204,0.08)' : 'transparent',
                    textShadow: isActive ? '0 0 10px rgba(0,229,204,0.4)' : 'none',
                    border: isActive ? '1px solid rgba(0,229,204,0.2)' : '1px solid transparent',
                    letterSpacing: '0.04em',
                  }}>
                  {l.label}
                </Link>
              );
            })}
          </div>

          {/* Right side */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Language Selector */}
            <LanguageSelector />

            {/* Live indicator */}
            <div className="flex items-center gap-2 pl-2">
              <div className="pulse-live" />
              <span className="text-2xs font-bold" style={{ color: '#00ff88', letterSpacing: '0.08em' }}>{t('nav.live', 'LIVE')}</span>
            </div>

            {/* System time */}
            <div className="text-xs font-mono" style={{ color: '#4a6a8a' }}>{timeStr}</div>

            {/* Status dots */}
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3.5 h-3.5" style={{ color: '#00e5cc' }} />
              <span className="text-2xs" style={{ color: '#4a6a8a' }}>{t('nav.connected', 'CONNECTED')}</span>
            </div>

            <Link to="/login" className="btn-secondary text-xs py-1.5 px-3">{t('nav.signIn', 'Sign In')}</Link>
            <Link to="/register" className="btn-primary text-xs py-1.5 px-3">{t('nav.getAccess', 'Get Access')}</Link>
          </div>

          {/* Mobile Right */}
          <div className="lg:hidden flex items-center gap-2">
            <LanguageSelector variant="compact" />
            <button className="p-2 text-slate-300" onClick={() => setOpen(!open)}>
              {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t" style={{ background: 'rgba(10,22,40,0.98)', borderColor: 'rgba(0,229,204,0.1)' }}>
          <div className="px-4 py-4 space-y-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-xs font-semibold"
                style={{ color: '#8ba3c7', letterSpacing: '0.05em' }}>
                {l.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-slate-800 flex gap-2">
              <Link to="/login" className="btn-secondary text-xs py-2 px-3 flex-1 text-center">{t('nav.signIn', 'Sign In')}</Link>
              <Link to="/register" className="btn-primary text-xs py-2 px-3 flex-1 text-center">{t('nav.getAccess', 'Get Access')}</Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
