import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { ShoppingCart, TrendingUp, Bell, Search, Star, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from '../components/LanguageSelector';

const spendData = [
  { name: 'Wheat',    value: 45000, fill: '#00e5cc' },
  { name: 'Tomatoes', value: 25000, fill: '#ff3a5c' },
  { name: 'Onions',   value: 18000, fill: '#bf5af2' },
  { name: 'Potatoes', value: 12000, fill: '#ffbe0b' },
  { name: 'Rice',     value: 32000, fill: '#00b4d8' },
];

const matches = [
  { farmer: 'Ramesh Singh',  product: 'Wheat (Sharbati)',     match: 98, price: '₹2,400/Q', loc: 'Sehore, MP' },
  { farmer: 'Suresh Patil',  product: 'Onions (Nashik Red)',  match: 92, price: '₹1,800/Q', loc: 'Nashik, MH' },
  { farmer: 'Anand Kumar',   product: 'Tomatoes (Fresh)',     match: 88, price: '₹1,200/Q', loc: 'Kolar, KA' },
];

const orderHistory = [
  { d: 'Jun', v: 28000 }, { d: 'Jul', v: 35000 }, { d: 'Aug', v: 31000 },
  { d: 'Sep', v: 42000 }, { d: 'Oct', v: 48500 },
];

export default function BuyerDashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [alertMsg, setAlertMsg] = useState('');

  const filteredMatches = matches.filter((m) =>
    !search.trim() ||
    m.farmer.toLowerCase().includes(search.toLowerCase()) ||
    m.product.toLowerCase().includes(search.toLowerCase()) ||
    m.loc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-wrapper">
      <Sidebar role="BUYER" />
      <div className="dashboard-content">

        {/* Header */}
        <div className="dashboard-header h-12 flex items-center justify-between px-5" style={{borderBottom:'1px solid rgba(0,180,216,0.25)',background:'rgba(0,180,216,0.03)'}}>
          <div className="flex items-center gap-3">
            <ShoppingCart className="w-4 h-4" style={{ color: '#00b4d8' }} />
            <span className="text-xs font-bold text-white uppercase" style={{ letterSpacing: '0.08em' }}>
              {t('buyer.dashboard.title', 'BUYER PROCUREMENT HUB')}
            </span>
            <span className="badge-blue" style={{ background: 'rgba(0,180,216,0.15)', color: '#00b4d8', border: '1px solid rgba(0,180,216,0.3)' }}>{t('buyer.dashboard.subtitle', 'PROCUREMENT VIEW')}</span>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector variant="compact" />
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: '#3b5580' }} />
              <input type="text" placeholder={t('market.searchPlaceholder', 'Search marketplace...')} className="input-field pl-8 py-1 text-xs w-48"
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button
              onClick={() => {
                setAlertMsg('2 new AI farmer matches available & 1 escrow shipment arriving today.');
                setTimeout(() => setAlertMsg(''), 3000);
              }}
              className="relative p-1.5 cursor-pointer"
              style={{ color: '#4a6a8a' }}
              title="Procurement Alerts"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full" style={{ background: '#ff3a5c' }} />
            </button>
            <div
              onClick={() => navigate('/buyer/profile')}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #00b4d8, #0d9488)' }}
              title="Buyer Profile"
            >FM</div>
          </div>
        </div>

        {alertMsg && (
          <div className="mx-5 mt-3 px-4 py-2 rounded-lg text-xs text-cyan-300 border border-cyan-500/30 bg-cyan-500/10">
            {alertMsg}
          </div>
        )}

        <main className="dashboard-main">
          {/* KPI row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {[
              { label: t('buyer.totalOrders', 'TOTAL ORDERS'),    value: '34',        sub: '4 active',           color: '#00b4d8' },
              { label: t('buyer.farmerNetwork', 'FARMER NETWORK'),  value: '15',        sub: '+3 this month',       color: '#00e5cc' },
              { label: t('buyer.totalSpend', 'TOTAL SPEND'),     value: '₹4.85L',   sub: 'All commodities',     color: '#ffbe0b' },
              { label: t('buyer.supplyHealth', 'SUPPLY HEALTH'),   value: 'GOOD',      sub: 'No shortages',        color: '#00ff88' },
            ].map((s, i) => (
              <div key={i} className="stat-hud cursor-pointer hover:border-teal-500/40 transition-colors" onClick={() => s.path ? navigate(s.path) : navigate('/buyer/orders')}>
                <div className="stat-label mb-2">{s.label}</div>
                <div className="stat-value" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-trend mt-1">
                  <ArrowUpRight className="w-3 h-3" style={{ color: '#00ff88' }} />
                  <span style={{ color: '#4a6a8a', fontWeight: 400 }}>{s.sub}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
            {/* Spend by commodity */}
            <div className="hud-panel lg:col-span-2">
              <div className="panel-header">
                <h2><TrendingUp className="w-3.5 h-3.5" style={{ color: '#00e5cc' }} /> {t('buyer.spendByCommodity', 'SPEND BY COMMODITY')}</h2>
                <span className="badge-teal">This Quarter</span>
              </div>
              <div className="p-3" style={{ height: 260 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={spendData} barSize={32}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.35)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fill: '#3b5580', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 11 }} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {spendData.map((e, i) => (
                        <Cell key={i} fill={e.fill} fillOpacity={0.75} style={{ filter: `drop-shadow(0 0 4px ${e.fill}50)` }} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* AI Matches */}
            <div className="hud-panel">
              <div className="panel-header">
                <h2><Star className="w-3.5 h-3.5" style={{ color: '#ffbe0b' }} /> AI MATCHES</h2>
                <span className="badge-amber">TOP {filteredMatches.length}</span>
              </div>
              <div className="p-4 space-y-3">
                {filteredMatches.map((m, i) => {
                  const scoreColor = m.match >= 95 ? '#00ff88' : m.match >= 88 ? '#00e5cc' : '#ffbe0b';
                  return (
                    <div key={i} className="p-3 rounded-lg cursor-pointer transition-all"
                         style={{ background: 'rgba(6,11,20,0.6)', border: '1px solid rgba(27,58,92,0.4)' }}
                         onClick={() => navigate('/buyer/matches')}
                         onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(0,229,204,0.3)'}
                         onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(27,58,92,0.4)'}>
                      <div className="flex justify-between items-start mb-1.5">
                        <div>
                          <p className="text-xs font-bold text-white">{m.product}</p>
                          <p className="text-2xs mt-0.5" style={{ color: '#4a6a8a' }}>{m.farmer} · {m.loc}</p>
                        </div>
                        <span className="text-xs font-bold" style={{ color: scoreColor }}>{m.match}%</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="score-bar flex-1 mr-3">
                          <div className="score-bar-fill" style={{ width: `${m.match}%`, background: scoreColor }} />
                        </div>
                        <span className="text-xs font-bold" style={{ color: '#ffbe0b' }}>{m.price}</span>
                      </div>
                    </div>
                  );
                })}
                <button 
                  onClick={() => navigate('/marketplace')}
                  className="w-full py-2 text-xs font-bold text-center rounded-lg transition-all hover:bg-teal-400/10 cursor-pointer"
                  style={{ border: '1px solid rgba(0,229,204,0.3)', color: '#00e5cc' }}
                >
                  VIEW MATCHING MATRIX →
                </button>
              </div>
            </div>
          </div>

          {/* Order History Chart */}
          <div className="hud-panel">
            <div className="panel-header">
              <h2><ShoppingCart className="w-3.5 h-3.5" style={{ color: '#00e5cc' }} /> ORDER VALUE HISTORY</h2>
              <span className="badge-teal">Monthly</span>
            </div>
            <div className="p-3" style={{ height: 180 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={orderHistory}>
                  <defs>
                    <linearGradient id="buyerGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00b4d8" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#00b4d8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.35)" vertical={false} />
                  <XAxis dataKey="d" tick={{ fill: '#3b5580', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 11 }} />
                  <Area type="monotone" dataKey="v" stroke="#00b4d8" strokeWidth={2} fill="url(#buyerGrad)"
                    dot={{ r: 3, fill: '#060b14', stroke: '#00b4d8', strokeWidth: 1.5 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
