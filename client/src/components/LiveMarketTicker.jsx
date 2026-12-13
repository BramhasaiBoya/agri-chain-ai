import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const initialFeeds = [
  { crop: '🍅 Tomato (Hybrid)', mandi: 'Azadpur', price: 28.5, change: +4.2, unit: 'kg' },
  { crop: '🧅 Onion (Nashik Red)', mandi: 'Lasalgaon', price: 34.0, change: +2.8, unit: 'kg' },
  { crop: '🌾 Wheat (Sharbati)', mandi: 'Sehore', price: 3180, change: +1.5, unit: 'Q' },
  { crop: '🥔 Potato (Kufri)', mandi: 'Agra APMC', price: 21.0, change: -0.8, unit: 'kg' },
  { crop: '🍚 Basmati 1121', mandi: 'Karnal', price: 4920, change: +5.4, unit: 'Q' },
  { crop: '🚛 Active Reefer Fleets', mandi: 'NH-48 Corridor', price: '148 En Route', change: '99.2% on-time', isStat: true },
  { crop: '🔒 Escrow Locked', mandi: 'Direct P2P', price: '₹14.8M', change: 'Zero Default', isStat: true }
];

export default function LiveMarketTicker() {
  const [feeds, setFeeds] = useState(initialFeeds);

  // Simulate real-time live market fluctuation every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setFeeds(prev => prev.map(item => {
        if (item.isStat) return item;
        const delta = (Math.random() - 0.48) * 0.4;
        const newPrice = Number((item.price + delta).toFixed(item.unit === 'Q' ? 0 : 1));
        const newChange = Number((item.change + (Math.random() - 0.5) * 0.2).toFixed(1));
        return {
          ...item,
          price: Math.max(1, newPrice),
          change: newChange
        };
      }));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full overflow-hidden border-b z-40 relative py-1.5 px-3 flex items-center text-xs"
         style={{ background: 'rgba(6, 11, 20, 0.96)', borderColor: 'rgba(0, 229, 204, 0.15)' }}>
      {/* Live Badge */}
      <div className="flex items-center gap-2 pr-3 border-r mr-3 flex-shrink-0"
           style={{ borderColor: 'rgba(27, 58, 92, 0.6)' }}>
        <div className="pulse-live" />
        <span className="font-mono text-2xs font-bold tracking-wider" style={{ color: '#00e5cc' }}>
          LIVE AGRI-TELEMETRY
        </span>
      </div>

      {/* Marquee ticker */}
      <div className="flex-1 overflow-x-auto no-scrollbar flex items-center gap-6 whitespace-nowrap">
        {feeds.map((f, i) => (
          <div key={i} className="flex items-center gap-2 text-2xs font-mono">
            <span className="text-slate-300 font-bold">{f.crop}</span>
            <span className="text-slate-500">({f.mandi}):</span>
            <span className="font-bold text-white">
              {typeof f.price === 'number' ? `₹${f.price.toLocaleString('en-IN')}/${f.unit}` : f.price}
            </span>
            {f.change !== undefined && (
              <span className={`flex items-center font-bold ${typeof f.change === 'number' ? (f.change >= 0 ? 'text-emerald-400' : 'text-rose-400') : 'text-teal-400'}`}>
                {typeof f.change === 'number' && (f.change >= 0 ? <TrendingUp className="w-2.5 h-2.5 mr-0.5 inline" /> : <TrendingDown className="w-2.5 h-2.5 mr-0.5 inline" />)}
                {typeof f.change === 'number' ? `${f.change >= 0 ? '+' : ''}${f.change}%` : f.change}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Sync time */}
      <div className="hidden md:flex items-center gap-2 pl-3 border-l ml-3 flex-shrink-0 text-2xs text-slate-500 font-mono">
        <span>SYNC: 4s</span>
      </div>
    </div>
  );
}
