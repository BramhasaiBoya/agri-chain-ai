import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Truck, MapPin, Navigation, Clock, IndianRupee, ThermometerSnowflake, AlertTriangle } from 'lucide-react';

const hubNodes = [
  { id: 'FA', label: 'Farmer A', x: 12, y: 35, type: 'farmer' },
  { id: 'FB', label: 'Farmer B', x: 12, y: 65, type: 'farmer' },
  { id: 'HC', label: 'Hub C', x: 42, y: 50, type: 'hub' },
  { id: 'RC', label: 'Retailer C', x: 78, y: 30, type: 'retailer' },
  { id: 'RD', label: 'Retailer D', x: 78, y: 70, type: 'retailer' },
];

const routeEdges = [
  { from: 'FA', to: 'HC', active: true },
  { from: 'FB', to: 'HC', active: false },
  { from: 'HC', to: 'RC', active: true },
  { from: 'HC', to: 'RD', active: false },
];

function RouteMapSVG({ highlight }) {
  const get = id => hubNodes.find(n => n.id === id);
  const colors = { farmer: '#00e5cc', hub: '#ffbe0b', retailer: '#00b4d8' };
  return (
    <svg viewBox="0 0 100 100" className="w-full h-full">
      <defs>
        <pattern id="mapgrid" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(0,229,204,0.04)" strokeWidth="0.3"/>
        </pattern>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="0.8" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="100" height="100" fill="url(#mapgrid)"/>

      {/* Roads (background) */}
      <path d="M 12 50 Q 42 35 78 30" fill="none" stroke="rgba(27,58,92,0.4)" strokeWidth="0.8" strokeDasharray="2,2"/>
      <path d="M 12 65 Q 42 55 78 70" fill="none" stroke="rgba(27,58,92,0.4)" strokeWidth="0.8" strokeDasharray="2,2"/>

      {/* Active route */}
      {routeEdges.map((e, i) => {
        const a = get(e.from), b = get(e.to);
        const color = highlight ? '#00e5cc' : e.active ? '#00e5cc' : 'rgba(27,58,92,0.3)';
        return (
          <g key={i}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y}
              stroke={color} strokeWidth={e.active ? '0.8' : '0.4'}
              style={{ filter: e.active ? 'drop-shadow(0 0 2px rgba(0,229,204,0.5))' : 'none' }}/>
            {e.active && (
              <circle r="1" fill="#ffbe0b" filter="url(#glow2)">
                <animateMotion dur="3s" repeatCount="indefinite" path={`M ${a.x},${a.y} L ${b.x},${b.y}`}/>
              </circle>
            )}
          </g>
        );
      })}

      {/* Nodes */}
      {hubNodes.map(n => (
        <g key={n.id} filter="url(#glow2)">
          <circle cx={n.x} cy={n.y} r="4" fill="rgba(6,11,20,0.95)" stroke={colors[n.type]} strokeWidth="0.6"/>
          <circle cx={n.x} cy={n.y} r="1.5" fill={colors[n.type]}/>
          <text x={n.x} y={n.y + 7} textAnchor="middle" fontSize="3.5" fill={colors[n.type]} fontWeight="bold">{n.label}</text>
        </g>
      ))}

      {/* Route label */}
      <text x="42" y="15" textAnchor="middle" fontSize="4" fill="rgba(0,229,204,0.4)" fontFamily="monospace">Route X</text>
    </svg>
  );
}

export default function Logistics() {
  const [pickup, setPickup] = useState('Nashik, MH');
  const [delivery, setDelivery] = useState('Mumbai, MH');
  const [product, setProduct] = useState('Tomatoes');
  const [qty, setQty] = useState('50');
  const [loading, setLoading] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [result, setResult] = useState({
    vehicle: 'QuickMove Logistics', vehicleType: 'Refrigerated Truck (Temp: 7°C)',
    estTime: '5.5 hrs', cost: '₹1,200', spoilage: 'Low (1.2%)',
    distance: 165, route: 'NH-160 via Hub C',
  });

  const alternativeRoutes = [
    { vehicle: 'QuickMove Logistics', vehicleType: 'Refrigerated Truck (Temp: 7°C)', estTime: '5.5 hrs', cost: '₹1,200', spoilage: 'Low (1.2%)', distance: 165, route: 'NH-160 via Hub C' },
    { vehicle: 'ColdChain Express', vehicleType: 'Solar Reefer Van (Temp: 5°C)', estTime: '4.8 hrs', cost: '₹1,450', spoilage: 'Minimal (0.5%)', distance: 158, route: 'Samruddhi Expressway Direct' },
    { vehicle: 'AgroFreight Ltd', vehicleType: 'Ventilated 10-Tonne Carrier', estTime: '6.4 hrs', cost: '₹920', spoilage: 'Moderate (2.8%)', distance: 182, route: 'State Highway SH-27' },
  ];

  const optimise = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const q = parseFloat(qty) || 50;
      setResult({
        vehicle: q > 100 ? 'AgroFreight Ltd' : 'QuickMove Logistics',
        vehicleType: product.includes('Tomato') ? 'Refrigerated Truck (Temp: 7°C)' : '10-Tonne Cargo Truck',
        estTime: `${(Math.random() * 4 + 3).toFixed(1)} hrs`,
        cost: `₹${Math.floor(Math.random() * 1500 + 800)}`,
        spoilage: product.includes('Tomato') ? 'Low (1.2%)' : 'Minimal (0.3%)',
        distance: Math.floor(Math.random() * 300 + 80),
        route: 'NH-160 via Hub C',
      });
      setLoading(false);
    }, 900);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#060b14' }}>
      <Navbar />
      <div className="page-content max-w-screen-2xl">

        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Truck className="w-5 h-5" style={{ color: '#00e5cc' }}/>
              <h1 className="text-lg font-bold text-white" style={{ letterSpacing: '0.05em' }}>LOGISTICS & ROUTE OPTIMIZATION</h1>
              <span className="badge-blue">HUB: {pickup.split(',')[0].toUpperCase()}</span>
            </div>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>AI-optimized routing based on vehicle availability, cold chain requirements, and cost</p>
          </div>
          <button className="btn-primary text-xs flex items-center gap-1.5" onClick={() => setShowAlternatives(v => !v)}>
            <Navigation className="w-3.5 h-3.5"/>{showAlternatives ? 'Hide Alternatives' : 'Display Alternatives'}
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Input form */}
          <div className="hud-panel">
            <div className="panel-header"><h2><MapPin className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/>ROUTE PARAMETERS</h2></div>
            <form onSubmit={optimise} className="p-4 space-y-4">
              <div>
                <label className="section-title text-2xs mb-1.5 block">TRANSPORTER</label>
                <select className="input-field text-xs">
                  <option>Hub C</option><option>Hub A</option><option>Hub B</option>
                </select>
              </div>
              <div>
                <label className="section-title text-2xs mb-1.5 block">PICKUP LOCATION</label>
                <div className="relative">
                  <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: '#00e5cc' }}/>
                  <input className="input-field text-xs pl-8" value={pickup} onChange={e => setPickup(e.target.value)} placeholder="Origin"/>
                </div>
              </div>
              <div>
                <label className="section-title text-2xs mb-1.5 block">DELIVERY DESTINATION</label>
                <div className="relative">
                  <MapPin className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: '#ff3a5c' }}/>
                  <input className="input-field text-xs pl-8" value={delivery} onChange={e => setDelivery(e.target.value)} placeholder="Destination"/>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="section-title text-2xs mb-1.5 block">COMMODITY</label>
                  <select className="input-field text-xs" value={product} onChange={e => setProduct(e.target.value)}>
                    <option>Tomatoes</option><option>Onions</option><option>Wheat</option>
                  </select>
                </div>
                <div>
                  <label className="section-title text-2xs mb-1.5 block">QTY (Q)</label>
                  <input type="number" className="input-field text-xs" value={qty} onChange={e => setQty(e.target.value)}/>
                </div>
              </div>
              <button type="submit" disabled={loading} className="w-full btn-primary py-2 flex items-center justify-center gap-2 text-xs">
                {loading ? <div className="loading-spinner"/> : <Navigation className="w-3.5 h-3.5"/>}
                {loading ? 'Optimizing Route...' : 'Analyze & Optimize'}
              </button>
            </form>
          </div>

          {/* Route map */}
          <div className="hud-panel">
            <div className="panel-header">
              <h2>ROUTE VISUALIZATION</h2>
              <span className="badge-green">OPTIMAL</span>
            </div>
            <div className="map-hud h-64 relative">
              <RouteMapSVG highlight={!!result} />
            </div>
            {result && (
              <div className="p-3" style={{ borderTop: '1px solid rgba(0,229,204,0.1)' }}>
                <div className="text-2xs mb-1 uppercase" style={{ color: '#3b5580', letterSpacing: '0.08em' }}>Active Route</div>
                <div className="text-xs font-bold" style={{ color: '#00e5cc' }}>{result.route} · {result.distance} km</div>
              </div>
            )}
          </div>

          {/* Result panel */}
          <div className="hud-panel">
            <div className="panel-header"><h2><Truck className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/>OPTIMIZED RESULT</h2></div>
            {result ? (
              <div className="p-4 space-y-3">
                {[
                  { icon: <Truck className="w-4 h-4" style={{ color: '#00e5cc' }}/>, label: 'Transporter', value: result.vehicle, sub: result.vehicleType },
                  { icon: <ThermometerSnowflake className="w-4 h-4" style={{ color: '#00b4d8' }}/>, label: 'Vehicle Type', value: result.vehicleType },
                  { icon: <Clock className="w-4 h-4" style={{ color: '#ffbe0b' }}/>, label: 'Est. Transit Time', value: result.estTime },
                  { icon: <IndianRupee className="w-4 h-4" style={{ color: '#00ff88' }}/>, label: 'Logistics Cost', value: result.cost },
                  { icon: <AlertTriangle className="w-4 h-4" style={{ color: '#ff3a5c' }}/>, label: 'Spoilage Risk', value: result.spoilage },
                ].map((r, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg"
                       style={{ background: 'rgba(6,11,20,0.6)', border: '1px solid rgba(27,58,92,0.3)' }}>
                    <div className="flex-shrink-0">{r.icon}</div>
                    <div>
                      <div className="text-2xs uppercase" style={{ color: '#3b5580', letterSpacing: '0.08em' }}>{r.label}</div>
                      <div className="text-xs font-bold text-white">{r.value}</div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => setShowAlternatives(v => !v)}
                  className="w-full btn-primary py-2 text-xs mt-2"
                >
                  {showAlternatives ? 'Hide Alternative Routes' : 'Analyze Alternatives +'}
                </button>
              </div>
            ) : (
              <div className="empty-state">
                <Navigation className="w-8 h-8 mb-3" style={{ color: '#1b3a5c' }}/>
                <p className="text-xs" style={{ color: '#3b5580' }}>Run optimization to see results</p>
              </div>
            )}
          </div>
        </div>

        {showAlternatives && (
          <div className="hud-panel mt-4 p-4 animate-fade-in">
            <div className="panel-header mb-3">
              <h2><Navigation className="w-3.5 h-3.5" style={{ color: '#00e5cc' }} /> ALTERNATIVE CORRIDORS ({pickup} → {delivery})</h2>
              <span className="badge-teal">3 OPTIONS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {alternativeRoutes.map((alt, idx) => (
                <div
                  key={idx}
                  onClick={() => setResult(alt)}
                  className={`p-3 rounded-lg cursor-pointer transition-all border ${
                    result.route === alt.route ? 'border-teal-400 bg-teal-500/10' : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs font-bold text-white">{alt.vehicle}</span>
                    <span className="text-2xs font-mono text-teal-400">{alt.cost}</span>
                  </div>
                  <div className="text-2xs text-slate-400">{alt.route} ({alt.distance} km)</div>
                  <div className="text-2xs text-slate-300 mt-1">{alt.estTime} · Spoilage: {alt.spoilage}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
