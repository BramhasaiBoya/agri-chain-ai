import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { TrendingUp, TrendingDown, BarChart3, Activity, Zap } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';

const priceForecastData = [
  { d: '01 Sep', actual: 2800, forecast: null },
  { d: '08 Sep', actual: 2950, forecast: null },
  { d: '15 Sep', actual: 3100, forecast: null },
  { d: '22 Sep', actual: 2900, forecast: null },
  { d: '29 Sep', actual: 3050, forecast: null },
  { d: '06 Oct', actual: null, forecast: 3200 },
  { d: '13 Oct', actual: null, forecast: 3350 },
  { d: '20 Oct', actual: null, forecast: 3500 },
  { d: '27 Oct', actual: null, forecast: 3400 },
];

const demandData = [
  { d: 'Jul 12', supply: 4200, demand: 3800 },
  { d: 'Jul 15', supply: 3800, demand: 4100 },
  { d: 'Jul 18', supply: 4500, demand: 4300 },
  { d: 'Jul 21', supply: 4000, demand: 4600 },
  { d: 'Jul 24', supply: 5100, demand: 4400 },
  { d: 'Jul 27', supply: 4800, demand: 4900 },
  { d: 'Jul 30', supply: 5200, demand: 5100 },
];

const marketSignals = [
  { label: 'Azadpur Mandi Arrivals', value: '4,850 MT', trend: -3.2, color: '#ff3a5c' },
  { label: 'Chennai Demand Index', value: 'HIGH', trend: +8.5, color: '#00ff88' },
  { label: 'Nashik Export Qty', value: '2,200 MT', trend: +2.1, color: '#00e5cc' },
  { label: 'Vashi APMC Price', value: '₹3,250/Q', trend: +5.4, color: '#ffbe0b' },
];

export default function MarketIntelligence() {
  const { t } = useLanguage();
  const [hub, setHub] = useState('Azadpur');
  const [commodity, setCommodity] = useState('Tomatoes');

  return (
    <div style={{ minHeight: '100vh', background: '#060b14' }}>
      <Navbar />
      <div className="page-content max-w-screen-2xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <BarChart3 className="w-5 h-5" style={{ color: '#00e5cc' }}/>
              <h1 className="text-lg font-bold text-white" style={{ letterSpacing: '0.05em' }}>
                {t('market.demandTitle', 'DEMAND & PRICE FORECASTING')}
              </h1>
              <span className="badge-teal">AI MODEL v2.3</span>
            </div>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>Price forecasting from 7 days · Demand prediction (Regional)</p>
          </div>
          <div className="flex items-center gap-2">
            <select className="input-field py-1.5 text-xs w-36" value={hub} onChange={e => setHub(e.target.value)}>
              <option>Azadpur</option><option>Vashi</option><option>Koyambedu</option>
            </select>
            <select className="input-field py-1.5 text-xs w-32" value={commodity} onChange={e => setCommodity(e.target.value)}>
              <option>Tomatoes</option><option>Onions</option><option>Wheat</option>
            </select>
          </div>
        </div>

        {/* Market Signal KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {marketSignals.map((s, i) => (
            <div key={i} className="stat-hud">
              <div className="stat-label mb-2">{s.label}</div>
              <div className="stat-value text-xl" style={{ color: s.color }}>{s.value}</div>
              <div className="stat-trend mt-1" style={{ color: s.trend > 0 ? '#00ff88' : '#ff3a5c' }}>
                {s.trend > 0 ? <TrendingUp className="w-3 h-3"/> : <TrendingDown className="w-3 h-3"/>}
                {Math.abs(s.trend)}% {s.trend > 0 ? '↑ vs last week' : '↓ vs last week'}
              </div>
            </div>
          ))}
        </div>

        {/* Two charts side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">

          {/* Price Forecast */}
          <div className="hud-panel">
            <div className="panel-header">
              <h2><TrendingUp className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/> PRICE FORECAST ({commodity}/kg)</h2>
              <div className="flex gap-2">
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.6rem', color: '#00e5cc' }}>
                  <span style={{ width: 20, height: 2, background: '#00e5cc', display: 'inline-block', borderRadius: 1 }}/>Actual
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.6rem', color: '#bf5af2' }}>
                  <span style={{ width: 20, height: 2, background: '#bf5af2', display: 'inline-block', borderRadius: 1, borderTop: '2px dashed #bf5af2' }}/>Forecast
                </span>
              </div>
            </div>
            <div className="p-3" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={priceForecastData}>
                  <defs>
                    <linearGradient id="actGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00e5cc" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#00e5cc" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="fcGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#bf5af2" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#bf5af2" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.35)" vertical={false}/>
                  <XAxis dataKey="d" tick={{ fill: '#3b5580', fontSize: 9 }} axisLine={false} tickLine={false}/>
                  <YAxis tick={{ fill: '#3b5580', fontSize: 9 }} axisLine={false} tickLine={false} tickFormatter={v => `₹${v}`}/>
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 11 }}/>
                  <ReferenceLine x="29 Sep" stroke="rgba(255,190,11,0.4)" strokeDasharray="3 3" label={{ value: 'Today', fill: '#ffbe0b', fontSize: 9 }}/>
                  <Area type="monotone" dataKey="actual" stroke="#00e5cc" strokeWidth={2} fill="url(#actGrad)" connectNulls={false} name="Actual"/>
                  <Area type="monotone" dataKey="forecast" stroke="#bf5af2" strokeWidth={2} strokeDasharray="4 2" fill="url(#fcGrad)" connectNulls={false} name="AI Forecast"/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Demand Prediction */}
          <div className="hud-panel">
            <div className="panel-header">
              <h2><Activity className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/> DEMAND PREDICTION (Regional)</h2>
              <div className="flex items-center gap-2">
                <select className="input-field py-0.5 px-2 text-xs w-20" defaultValue="Daily">
                  <option>Daily</option><option>Weekly</option>
                </select>
              </div>
            </div>
            <div className="p-3" style={{ height: 240 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={demandData} barSize={16} barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.35)" vertical={false}/>
                  <XAxis dataKey="d" tick={{ fill: '#3b5580', fontSize: 9 }} axisLine={false} tickLine={false}/>
                  <YAxis tick={{ fill: '#3b5580', fontSize: 9 }} axisLine={false} tickLine={false}/>
                  <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 11 }}/>
                  <Legend iconSize={8} wrapperStyle={{ fontSize: '10px', color: '#4a6a8a' }}/>
                  <Bar dataKey="supply" name="Supply (MT)" fill="rgba(0,229,204,0.7)" radius={[2,2,0,0]}
                    style={{ filter: 'drop-shadow(0 0 3px rgba(0,229,204,0.3))' }}/>
                  <Bar dataKey="demand" name="Demand (MT)" fill="rgba(191,90,242,0.7)" radius={[2,2,0,0]}
                    style={{ filter: 'drop-shadow(0 0 3px rgba(191,90,242,0.3))' }}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <div className="hud-panel p-4">
          <div className="section-title mb-3"><Zap className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/>AI MARKET INSIGHTS</div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { icon: '📈', title: 'Price Spike Alert', msg: `${commodity} prices projected +15% in next 10 days due to festive demand.`, color: '#ff3a5c' },
              { icon: '🌧️', title: 'Monsoon Impact', msg: 'Nashik onion arrivals may drop 20% due to excess rainfall this week.', color: '#ffbe0b' },
              { icon: '💡', title: 'Sell Window', msg: 'Optimal selling window is Oct 6–12 based on predicted peak demand.', color: '#00ff88' },
              { icon: '🚛', title: 'Route Optimization', msg: 'Azadpur route 40% faster than Vashi for North Karnataka shipments.', color: '#00e5cc' },
            ].map((insight, i) => (
              <div key={i} className="p-3 rounded-lg"
                   style={{ background: 'rgba(6,11,20,0.8)', border: `1px solid ${insight.color}20` }}>
                <div className="flex gap-2 items-start mb-2">
                  <span className="text-base">{insight.icon}</span>
                  <span className="text-xs font-bold" style={{ color: insight.color }}>{insight.title}</span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: '#8ba3c7' }}>{insight.msg}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
