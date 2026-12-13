import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  TrendingUp, AlertTriangle, Activity,
  ArrowUpRight, ArrowDownRight, RefreshCw, Bell, CheckCircle
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import LanguageSelector from '../components/LanguageSelector';

const revenueData = [
  { t: 'Jun', v: 38 }, { t: 'Jul', v: 45 }, { t: 'Aug', v: 42 },
  { t: 'Sep', v: 55 }, { t: 'Oct', v: 61 }, { t: 'Nov', v: 58 },
];

const arrivalData = [
  { d: 'Mon', v: 420 }, { d: 'Tue', v: 380 }, { d: 'Wed', v: 510 },
  { d: 'Thu', v: 460 }, { d: 'Fri', v: 590 }, { d: 'Sat', v: 540 }, { d: 'Sun', v: 310 },
];

const systemAlerts = [
  { type: 'warning', msg: 'Fuel Cost +5% on Northern Corridors', icon: '⚠️' },
  { type: 'info',    msg: 'Tomatoes: High demand surge in Chennai hub', icon: '📈' },
  { type: 'success', msg: '3 new institutional buyer matches confirmed', icon: '✅' },
];

const supplyNodes = [
  { id: 'F1', label: 'Farmer A', x: 15, y: 55, type: 'farmer', color: '#00e5cc' },
  { id: 'F2', label: 'Farmer B', x: 12, y: 70, type: 'farmer', color: '#00e5cc' },
  { id: 'H1', label: 'Hub North', x: 35, y: 30, type: 'hub', color: '#ffbe0b' },
  { id: 'H2', label: 'Hub South', x: 40, y: 65, type: 'hub', color: '#ffbe0b' },
  { id: 'R1', label: 'Retailer X', x: 65, y: 25, type: 'retailer', color: '#00b4d8' },
  { id: 'R2', label: 'Retailer Y', x: 68, y: 55, type: 'retailer', color: '#00b4d8' },
  { id: 'C1', label: 'Consumer', x: 85, y: 40, type: 'consumer', color: '#bf5af2' },
];

const supplyEdges = [
  { from: 'F1', to: 'H1' }, { from: 'F2', to: 'H2' },
  { from: 'H1', to: 'R1' }, { from: 'H2', to: 'R2' },
  { from: 'R1', to: 'C1' }, { from: 'R2', to: 'C1' },
];

function SupplyNetworkSVG() {
  const getNode = (id) => supplyNodes.find(n => n.id === id);
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
      <defs>
        <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
          <path d="M 10 0 L 0 0 0 10" fill="none" stroke="rgba(0,229,204,0.05)" strokeWidth="0.3"/>
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="0.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="100" height="100" fill="url(#grid)" />

      {supplyEdges.map((e, i) => {
        const a = getNode(e.from), b = getNode(e.to);
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke="rgba(0,229,204,0.2)" strokeWidth="0.3" strokeDasharray="2,2"/>
            <circle r="0.8" fill="#00e5cc" opacity="0.6" filter="url(#glow)">
              <animateMotion dur={`${2+i*0.3}s`} repeatCount="indefinite"
                path={`M ${a.x},${a.y} L ${b.x},${b.y}`}/>
            </circle>
          </g>
        );
      })}

      {supplyNodes.map((node) => (
        <g key={node.id} filter="url(#glow)">
          <circle cx={node.x} cy={node.y} r="3.5"
            fill="rgba(6,11,20,0.9)" stroke={node.color} strokeWidth="0.5"/>
          <circle cx={node.x} cy={node.y} r="1.5" fill={node.color} opacity="0.9"/>
          <text x={node.x} y={node.y - 5} textAnchor="middle"
            fontSize="3.5" fill={node.color} fontWeight="bold">{node.label}</text>
        </g>
      ))}
    </svg>
  );
}

export default function FarmerDashboard() {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [time, setTime] = useState(() => new Date());
  const [refreshing, setRefreshing] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setToastMsg('Refreshing live mandi feeds & supply telemetry...');
    setTimeout(() => {
      setRefreshing(false);
      setToastMsg('Telemetry synced with Maharashtra & MP state APMC servers');
      setTimeout(() => setToastMsg(''), 2500);
    }, 1000);
  };

  const handleBell = () => {
    setToastMsg('3 critical market alerts: Fuel +5%, Tomato demand surge, 3 buyer matches pending approval');
    setTimeout(() => setToastMsg(''), 3500);
  };

  const recentOrdersList = [
    { p: 'Tomatoes A', b: 'FreshMart Hub', a: '₹14,500', s: 'Pending', sc: 'badge-amber' },
    { p: 'Wheat (Sharbati)', b: 'ITC Agri Sourcing', a: '₹1,12,000', s: 'Confirmed', sc: 'badge-blue' },
    { p: 'Red Onions', b: 'Metro Wholesale', a: '₹18,200', s: 'In Transit', sc: 'badge-teal' },
    { p: 'Basmati Rice 1121', b: 'Reliance Fresh', a: '₹1,24,000', s: 'Paid Out', sc: 'badge-green' },
  ];

  return (
    <div className="dashboard-wrapper">
      <Sidebar role="FARMER" />

      <div className="dashboard-content">
        {toastMsg && (
          <div className="fixed top-14 right-6 z-50 p-3 px-4 rounded-xl flex items-center gap-2.5 animate-fade-in shadow-2xl"
               style={{ background: 'rgba(10, 22, 40, 0.95)', border: '1px solid #00e5cc', color: '#00e5cc' }}>
            <CheckCircle className="w-4 h-4 flex-shrink-0" />
            <span className="text-xs font-bold">{toastMsg}</span>
          </div>
        )}

        {/* Top Header */}
        <div className="dashboard-header h-12 flex items-center justify-between px-5"
             style={{ borderBottom: '1px solid rgba(0,229,204,0.25)', background: 'rgba(0,229,204,0.03)' }}>
          <div className="flex items-center gap-3">
            <Activity className="w-4 h-4" style={{ color: '#00e5cc' }} />
            <span className="text-xs font-bold text-white uppercase" style={{ letterSpacing: '0.08em' }}>
              {t('farmer.dashboard.title', 'FARMER COMMAND CENTER')}
            </span>
            <span className="badge-teal" style={{ background: 'rgba(0,229,204,0.15)', color: '#00e5cc', border: '1px solid rgba(0,229,204,0.3)' }}>
              {t('farmer.dashboard.subtitle', 'CROP PORTAL')}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector variant="compact" />
            <span className="text-xs font-mono" style={{ color: '#4a6a8a' }}>
              {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })}
            </span>
            <button
              onClick={handleBell}
              className="p-1.5 rounded-lg transition-colors hover:text-teal-400 hover:bg-slate-800 cursor-pointer"
              style={{ color: '#4a6a8a' }}
              title="System Alerts"
            >
              <Bell className="w-4 h-4"/>
            </button>
            <button
              onClick={handleRefresh}
              className={`p-1.5 rounded-lg transition-colors hover:text-teal-400 hover:bg-slate-800 cursor-pointer ${refreshing ? 'animate-spin text-teal-400' : ''}`}
              style={{ color: '#4a6a8a' }}
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4"/>
            </button>
            <div
              onClick={() => navigate('/farmer/profile')}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold text-white cursor-pointer hover:scale-105 transition-transform"
              style={{ background: 'linear-gradient(135deg, #00e5cc, #0d9488)' }}
              title="Farmer Profile"
            >
              RS
            </div>
          </div>
        </div>

        <main className="dashboard-main">
          {/* Top KPI Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {[
              { label: t('farmer.totalRevenue', 'TOTAL REVENUE'), value: '₹61,000', sub: 'This month (P&L)', up: true, color: '#00e5cc', path: '/farmer/analytics' },
              { label: t('farmer.activeListings', 'ACTIVE LISTINGS'), value: '6 Batches', sub: 'Stored in Vault', up: true, color: '#ffbe0b', path: '/farmer/produce' },
              { label: t('farmer.activeBuyers', 'MATCHED BUYERS'), value: '7 Active', sub: '+3 pending orders', up: true, color: '#00ff88', path: '/farmer/orders' },
              { label: t('farmer.cropHealth', 'CROP QUALITY'), value: '94% Grade A+', sub: 'AI Vision Verified', up: null, color: '#00b4d8', path: '/farmer/produce' },
            ].map((s, i) => (
              <div
                key={i}
                className="stat-hud cursor-pointer hover:border-teal-500/40 transition-colors"
                onClick={() => navigate(s.path)}
                title={`Click to view ${s.label}`}
              >
                <div className="stat-label mb-2 flex items-center justify-between">
                  <span>{s.label}</span>
                  <ArrowUpRight className="w-3 h-3 text-slate-500" />
                </div>
                <div className="stat-value" style={{ color: s.color, textShadow: `0 0 15px ${s.color}40` }}>
                  {s.value}
                </div>
                <div className="stat-trend mt-1 flex items-center gap-1" style={{ color: s.up ? '#00ff88' : '#ff3a5c' }}>
                  {s.up !== null && (s.up ? <ArrowUpRight className="w-3 h-3"/> : <ArrowDownRight className="w-3 h-3"/>)}
                  <span style={{ color: '#4a6a8a', fontWeight: 400 }}>{s.sub}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Main Visual Panels Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-4">
            {/* Supply Chain Network Map */}
            <div className="hud-panel" style={{ height: 320 }}>
              <div className="panel-header">
                <h2>{t('farmer.supplyChain', 'MY SUPPLY CHAIN')}</h2>
                <div className="flex gap-2">
                  <span className="badge-teal">Farmers</span>
                  <span className="badge-amber">Hubs</span>
                  <span className="badge-blue">Retailers</span>
                </div>
              </div>
              <div className="p-2 h-[250px] map-hud relative">
                <SupplyNetworkSVG />
              </div>
            </div>

            {/* Revenue Trend Chart */}
            <div className="hud-panel" style={{ height: 320 }}>
              <div className="panel-header">
                <h2><TrendingUp className="w-3.5 h-3.5 text-neon-teal"/> {t('farmer.revenue', 'REVENUE TREND')}</h2>
                <span className="badge-green">+15% vs Last Quarter</span>
              </div>
              <div className="p-3 h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={revenueData}>
                    <defs>
                      <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00e5cc" stopOpacity={0.25}/>
                        <stop offset="95%" stopColor="#00e5cc" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.3)" vertical={false}/>
                    <XAxis dataKey="t" tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false}/>
                    <YAxis tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}k`}/>
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 11 }}/>
                    <Area type="monotone" dataKey="v" stroke="#00e5cc" strokeWidth={2} fill="url(#revGrad)"
                      dot={{ r: 3, fill: '#060b14', stroke: '#00e5cc', strokeWidth: 1.5 }}/>
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* System Alerts & Quick Action Navigation */}
            <div className="hud-panel" style={{ height: 320 }}>
              <div className="panel-header">
                <h2><AlertTriangle className="w-3.5 h-3.5" style={{ color: '#ffbe0b' }}/> {t('farmer.alerts', 'FIELD ALERTS')}</h2>
                <span className="badge-amber">{systemAlerts.length} Active</span>
              </div>
              <div className="p-3 space-y-2 flex flex-col justify-between h-[250px] overflow-y-auto">
                <div className="space-y-1.5">
                  {systemAlerts.map((a, i) => (
                    <div key={i} className="p-2.5 rounded-lg text-xs" style={{
                      background: 'rgba(6,11,20,0.6)',
                      border: `1px solid ${a.type === 'warning' ? 'rgba(255,190,11,0.2)' : a.type === 'success' ? 'rgba(0,255,136,0.2)' : 'rgba(0,180,216,0.2)'}`,
                    }}>
                      <div className="flex gap-2 items-start">
                        <span className="text-sm">{a.icon}</span>
                        <span className="text-2xs" style={{ color: '#8ba3c7', lineHeight: 1.4 }}>{a.msg}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Direct Subpage Navigation Grid */}
                <div className="p-2.5 rounded-lg" style={{ background: 'rgba(0,229,204,0.03)', border: '1px solid rgba(0,229,204,0.15)' }}>
                  <div className="section-title mb-1.5 text-3xs uppercase tracking-wider">{t('farmer.quickActions', 'QUICK ACTIONS')}</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => navigate('/farmer/produce')}
                      className="text-3xs py-1 px-2 rounded text-center font-semibold transition-all hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 cursor-pointer"
                    >
                      📦 My Produce Vault
                    </button>
                    <button
                      onClick={() => navigate('/farmer/orders')}
                      className="text-3xs py-1 px-2 rounded text-center font-semibold transition-all hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 cursor-pointer"
                    >
                      🛒 Orders & Escrow
                    </button>
                    <button
                      onClick={() => navigate('/farmer/prices')}
                      className="text-3xs py-1 px-2 rounded text-center font-semibold transition-all hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 cursor-pointer"
                    >
                      📈 Mandi Spot Rates
                    </button>
                    <button
                      onClick={() => navigate('/farmer/analytics')}
                      className="text-3xs py-1 px-2 rounded text-center font-semibold transition-all hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-pointer"
                    >
                      📊 Farm P&L Analytics
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Market Arrivals */}
            <div className="hud-panel">
              <div className="panel-header flex items-center justify-between">
                <h2><Activity className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/> {t('farmer.arrivals', 'MARKET ARRIVALS (Tons/Day)')}</h2>
                <span className="text-3xs text-slate-400 font-mono">Nashik & Sehore Hubs</span>
              </div>
              <div className="p-3 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={arrivalData} barSize={20}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.3)" vertical={false}/>
                    <XAxis dataKey="d" tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false}/>
                    <YAxis tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false}/>
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 11 }}/>
                    <Bar dataKey="v" fill="rgba(0,229,204,0.6)" radius={[3,3,0,0]}
                      style={{ filter: 'drop-shadow(0 0 4px rgba(0,229,204,0.4))' }}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Recent Orders Stream */}
            <div className="hud-panel">
              <div className="panel-header">
                <div className="flex items-center justify-between w-full">
                  <h2>{t('farmer.orders', 'RECENT ORDERS')}</h2>
                  <button
                    onClick={() => navigate('/farmer/orders')}
                    className="text-3xs text-teal-400 hover:text-teal-200 transition-colors font-bold cursor-pointer"
                  >
                    View All Orders & Settlements →
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="data-table">
                  <thead>
                    <tr><th>Product</th><th>Buyer</th><th>Amount</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {recentOrdersList.map((order, idx) => (
                      <tr
                        key={idx}
                        className="cursor-pointer hover:bg-teal-500/5 transition-colors"
                        onClick={() => navigate('/farmer/orders')}
                      >
                        <td className="font-medium text-slate-200">{order.p}</td>
                        <td className="text-slate-400">{order.b}</td>
                        <td className="font-mono font-bold text-teal-300">{order.a}</td>
                        <td><span className={order.sc}>{order.s}</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
