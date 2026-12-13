import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, PlusCircle, LineChart, BrainCircuit, Users, ShoppingCart, Truck, PieChart, User, Leaf, LogOut, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from './LanguageSelector';

export default function Sidebar({ role = 'FARMER' }) {
  const location = useLocation();
  const navigate = useNavigate();
  const path = location.pathname;
  const { t } = useLanguage();

  const farmerLinks = [
    { name: t('nav.dashboard', 'Main Dashboard'), icon: <LayoutDashboard size={15} />, path: '/farmer/dashboard' },
    { name: t('sidebar.myProduce', 'My Produce'), icon: <Package size={15} />, path: '/farmer/produce' },
    { name: t('sidebar.addProduce', 'Add Produce'), icon: <PlusCircle size={15} />, path: '/farmer/add-produce' },
    { name: t('sidebar.marketPrices', 'Market Prices'), icon: <LineChart size={15} />, path: '/farmer/prices' },
    { name: t('nav.forecast', 'AI Forecast'), icon: <BrainCircuit size={15} />, path: '/farmer/forecast' },
    { name: t('sidebar.buyerMatches', 'Buyer Matches'), icon: <Users size={15} />, path: '/farmer/matches' },
    { name: t('sidebar.orders', 'Orders'), icon: <ShoppingCart size={15} />, path: '/farmer/orders' },
    { name: t('nav.logistics', 'Logistics'), icon: <Truck size={15} />, path: '/farmer/logistics' },
    { name: t('sidebar.analytics', 'Analytics'), icon: <PieChart size={15} />, path: '/farmer/analytics' },
    { name: t('sidebar.profile', 'Profile'), icon: <User size={15} />, path: '/farmer/profile' },
  ];

  const buyerLinks = [
    { name: t('nav.dashboard', 'Main Dashboard'), icon: <LayoutDashboard size={15} />, path: '/buyer/dashboard' },
    { name: t('nav.marketplace', 'Marketplace'), icon: <ShoppingCart size={15} />, path: '/marketplace' },
    { name: t('sidebar.requirements', 'My Requirements'), icon: <PlusCircle size={15} />, path: '/buyer/requirements' },
    { name: t('sidebar.farmerMatches', 'Farmer Matches'), icon: <Users size={15} />, path: '/buyer/matches' },
    { name: t('sidebar.orders', 'Orders'), icon: <Package size={15} />, path: '/buyer/orders' },
    { name: t('sidebar.supplyChain', 'Supply Chain'), icon: <LineChart size={15} />, path: '/buyer/supply-chain' },
    { name: t('nav.logistics', 'Logistics'), icon: <Truck size={15} />, path: '/buyer/logistics' },
    { name: t('sidebar.analytics', 'Intelligence'), icon: <PieChart size={15} />, path: '/buyer/intelligence' },
    { name: t('nav.forecast', 'AI Forecast'), icon: <BrainCircuit size={15} />, path: '/buyer/forecast' },
    { name: t('sidebar.profile', 'Profile'), icon: <User size={15} />, path: '/buyer/profile' },
  ];

  const links = role === 'FARMER' ? farmerLinks : buyerLinks;

  return (
    <div className="w-56 flex flex-col h-full flex-shrink-0"
         style={{ background: 'rgba(10,22,40,0.92)', borderRight: '1px solid rgba(0,229,204,0.1)', backdropFilter: 'blur(12px)' }}>

      {/* Brand */}
      <div className="p-4 flex items-center gap-2.5" style={{ borderBottom: '1px solid rgba(0,229,204,0.1)' }}>
        <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
             style={{ background: 'rgba(0,229,204,0.1)', border: '1px solid rgba(0,229,204,0.3)' }}>
          <Leaf className="w-3.5 h-3.5 text-neon-teal" style={{ color: '#00e5cc' }} />
        </div>
        <div>
          <div className="text-xs font-bold text-white uppercase" style={{ letterSpacing: '0.05em' }}>
            {role === 'FARMER' ? t('sidebar.farmerPortal', 'FARMER PORTAL') : t('sidebar.buyerPortal', 'BUYER PORTAL')}
          </div>
          <div className="text-2xs" style={{ color: '#2d5a7a' }}>AgriChain AI v1.0</div>
        </div>
      </div>

      {/* System status */}
      <div className="px-4 py-2.5 flex items-center gap-2" style={{ borderBottom: '1px solid rgba(27,58,92,0.3)' }}>
        <div className="pulse-live flex-shrink-0" />
        <span className="text-2xs font-bold uppercase" style={{ color: '#00ff88', letterSpacing: '0.1em' }}>
          {t('nav.systemOnline', 'SYSTEM ONLINE')}
        </span>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-3 px-2" style={{ scrollbarWidth: 'none' }}>
        <div className="section-title px-2 mb-2 text-2xs uppercase text-slate-400">Navigation</div>
        <ul className="space-y-0.5">
          {links.map((link) => {
            const isActive = path === link.path || path.startsWith(link.path + '/');
            return (
              <li key={link.path}>
                <Link to={link.path} className={isActive ? 'sidebar-link-active' : 'sidebar-link'}>
                  <span style={{ color: isActive ? '#00e5cc' : '#3b5580' }}>{link.icon}</span>
                  <span style={{ fontSize: '0.75rem', letterSpacing: '0.02em' }}>{link.name}</span>
                  {isActive && <div className="ml-auto w-1 h-3 rounded-full" style={{ background: '#00e5cc', boxShadow: '0 0 6px rgba(0,229,204,0.6)' }} />}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Footer & Language Selector */}
      <div className="p-3 space-y-2" style={{ borderTop: '1px solid rgba(0,229,204,0.08)' }}>
        {/* Language selector in sidebar */}
        <div>
          <div className="text-2xs text-slate-400 font-mono mb-1 px-1 uppercase">{t('nav.language', 'Language')}</div>
          <LanguageSelector variant="sidebar" />
        </div>

        {/* AI Engine status */}
        <div className="hud-panel p-2.5">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap className="w-3.5 h-3.5" style={{ color: '#00e5cc' }} />
            <span className="text-2xs font-bold text-white tracking-wider">AI ENGINE</span>
          </div>
          <div className="progress-hud">
            <div className="progress-hud-fill" style={{ width: '84%' }} />
          </div>
          <div className="flex justify-between mt-1">
            <span className="text-2xs text-slate-400">Inference Load</span>
            <span className="text-2xs font-bold text-teal-400">84%</span>
          </div>
        </div>

        <button 
          onClick={() => navigate('/login')}
          className="sidebar-link w-full text-left cursor-pointer transition-all hover:bg-red-500/10 py-1.5" 
          style={{ color: '#ff3a5c' }}
        >
          <LogOut size={14} />
          <span style={{ fontSize: '0.75rem' }}>{t('sidebar.signOut', 'Sign Out')}</span>
        </button>
      </div>
    </div>
  );
}
