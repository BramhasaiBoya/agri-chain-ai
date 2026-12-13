import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Zap, Play, Target, CheckCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const scenarios = [
  { id: 'A', name: 'Fuel Price Spike', emoji: '⛽', description: 'Global oil prices rise 25%, impacting logistics cost across all routes.', params: { fuel: +25, yield: 0, coldChain: false } },
  { id: 'B', name: 'Yield Loss Event', emoji: '🌩️', description: 'Regional drought causes 19% drop in farm yield and market supply.', params: { fuel: 0, yield: -19, coldChain: false } },
  { id: 'C', name: 'Transport Delay', emoji: '🚛', description: 'Road blockages add 2-day delay on major NH corridors.', params: { fuel: +10, yield: 0, coldChain: true } },
];

const evidenceFactors = [
  { label: 'Price Competitiveness', value: 'High', color: '#00ff88' },
  { label: 'Distance/Logistics Cost', value: 'Optimal', color: '#00e5cc' },
  { label: 'Farmer Reliability', value: '5-Star Rating', color: '#ffbe0b' },
  { label: 'Quality Consistency', value: 'Grade A', color: '#00b4d8' },
];

const SimSlider = ({ label, value, onChange, min, max, unit, color }) => (
  <div className="space-y-1.5">
    <div className="flex justify-between">
      <span className="text-2xs uppercase font-bold" style={{ color: '#4a6a8a', letterSpacing: '0.08em' }}>{label}</span>
      <span className="text-xs font-bold font-mono" style={{ color }}>{value > 0 ? '+' : ''}{value}{unit}</span>
    </div>
    <input type="range" min={min} max={max} value={value} onChange={e => onChange(Number(e.target.value))}
      className="w-full h-1 rounded-lg appearance-none cursor-pointer"
      style={{ accentColor: color, background: `linear-gradient(to right, ${color} 0%, ${color} ${((value - min) / (max - min)) * 100}%, rgba(27,58,92,0.5) ${((value - min) / (max - min)) * 100}%, rgba(27,58,92,0.5) 100%)` }}/>
  </div>
);

export default function Simulator() {
  const { t } = useLanguage();
  const [activeScenarios, setActiveScenarios] = useState(new Set(['A']));
  const [fuelChange, setFuelChange] = useState(25);
  const [yieldDrop, setYieldDrop] = useState(-19);
  const [coldChain, setColdChain] = useState(45);
  const [running, setRunning] = useState(false);
  const [ran, setRan] = useState(true);
  const [showEvidence, setShowEvidence] = useState(false);

  const toggleScenario = (id) => {
    setActiveScenarios(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const execute = () => {
    setRunning(true);
    setTimeout(() => { setRunning(false); setRan(true); setShowEvidence(true); }, 600);
  };

  const fuelImpact = Math.round(fuelChange * 0.12);
  const yieldImpact = Math.round(Math.abs(yieldDrop) * 0.25);
  const coldImpact = Math.round(coldChain * 0.08);

  const simData = [
    {
      label: 'Model A\n(Traditional)',
      farmer: Math.max(20, 35 - Math.round(fuelImpact * 0.5) - Math.round(coldImpact * 0.4)),
      logistics: Math.min(40, 20 + fuelImpact + coldImpact),
      retail: Math.max(25, 45 - Math.round(fuelImpact * 0.5) - Math.round(coldImpact * 0.6)),
    },
    {
      label: 'Model B\n(FPO)',
      farmer: Math.max(30, 48 - Math.round(fuelImpact * 0.3)),
      logistics: Math.min(32, 18 + Math.round(fuelImpact * 0.6)),
      retail: Math.max(22, 34 - Math.round(fuelImpact * 0.3)),
    },
    {
      label: 'Model C\n(Direct B2B)',
      farmer: Math.max(45, 58 - Math.round(fuelImpact * 0.2)),
      logistics: Math.min(25, 14 + Math.round(fuelImpact * 0.4)),
      retail: Math.max(18, 28 - Math.round(fuelImpact * 0.2)),
    },
    {
      label: 'Model D\n(D2C)',
      farmer: Math.max(58, 72 - Math.round(fuelImpact * 0.15) + Math.round(yieldImpact * 0.3)),
      logistics: Math.min(20, 10 + Math.round(fuelImpact * 0.25)),
      retail: Math.max(12, 18 - Math.round(fuelImpact * 0.1)),
    },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#060b14' }}>
      <Navbar />
      <div className="page-content max-w-screen-2xl">

        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Zap className="w-5 h-5" style={{ color: '#ffbe0b' }}/>
              <h1 className="text-lg font-bold text-white uppercase" style={{ letterSpacing: '0.05em' }}>
                {t('sim.title', 'SCENARIO SIMULATION ENGINE')}
              </h1>
              <span className="badge-amber">WHAT-IF ANALYSIS</span>
            </div>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>
              {t('sim.subtitle', 'Simulate supply chain disruptions and compare route models in real time')}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Scenario Selector → Controls */}
          <div className="hud-panel">
            <div className="panel-header"><h2><Zap className="w-3.5 h-3.5" style={{ color: '#ffbe0b' }}/>SCENARIO</h2></div>
            <div className="p-4 space-y-2 mb-4">
              {scenarios.map(s => {
                const active = activeScenarios.has(s.id);
                return (
                  <button key={s.id} onClick={() => toggleScenario(s.id)}
                    className="w-full p-3 rounded-lg text-left transition-all"
                    style={{
                      background: active ? 'rgba(255,190,11,0.08)' : 'rgba(6,11,20,0.6)',
                      border: `1px solid ${active ? 'rgba(255,190,11,0.3)' : 'rgba(27,58,92,0.4)'}`,
                    }}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm">{s.emoji}</span>
                      <span className="text-xs font-bold" style={{ color: active ? '#ffbe0b' : '#8ba3c7' }}>{s.name}</span>
                      {active && <CheckCircle className="w-3.5 h-3.5 ml-auto" style={{ color: '#ffbe0b' }}/>}
                    </div>
                    <p className="text-2xs" style={{ color: '#4a6a8a', lineHeight: 1.5 }}>{s.description}</p>
                  </button>
                );
              })}
            </div>

            {/* Sliders */}
            <div className="px-4 pb-4 space-y-4">
              <div className="hud-divider"/>
              <div className="section-title text-2xs mb-3">REGIONAL PARAMETERS</div>
              <SimSlider label="Fuel Price Change" value={fuelChange} onChange={setFuelChange} min={-30} max={60} unit="%" color="#ff3a5c"/>
              <SimSlider label="Regional Yield Drop" value={yieldDrop} onChange={setYieldDrop} min={-50} max={0} unit="%" color="#ffbe0b"/>
              <SimSlider label="Cold Chain Failure Prob." value={coldChain} onChange={setColdChain} min={0} max={100} unit="%" color="#00b4d8"/>

              <button onClick={execute} disabled={running}
                className="w-full py-2.5 mt-2 rounded-lg font-bold text-xs flex items-center justify-center gap-2 transition-all"
                style={{
                  background: running ? 'rgba(0,229,204,0.05)' : 'linear-gradient(135deg, rgba(0,229,204,0.2), rgba(0,229,204,0.05))',
                  border: '1px solid rgba(0,229,204,0.4)', color: '#00e5cc',
                  boxShadow: running ? 'none' : '0 0 15px rgba(0,229,204,0.15)',
                }}>
                {running ? <div className="loading-spinner"/> : <Play className="w-4 h-4"/>}
                {running ? 'Executing...' : 'Execute Simulation'}
              </button>
            </div>
          </div>

          {/* Regional Map */}
          <div className="hud-panel">
            <div className="panel-header"><h2>REGIONAL MAP</h2><span className="badge-teal">LIVE</span></div>
            <div className="map-hud h-64 relative flex items-center justify-center">
              <div style={{ position: 'absolute', inset: 0, background: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 200 200\'%3E%3Cpath d=\'M20,80 Q40,60 60,70 Q80,80 100,65 Q120,50 140,60 Q160,70 180,55\' fill=\'none\' stroke=\'%2300e5cc\' stroke-opacity=\'0.1\' stroke-width=\'1\'/%3E%3Cpath d=\'M20,100 Q50,85 80,95 Q110,105 140,90 Q165,78 185,85\' fill=\'none\' stroke=\'%2300e5cc\' stroke-opacity=\'0.08\' stroke-width=\'1\'/%3E%3C/svg%3E") no-repeat center/cover' }}/>
              <div className="text-center relative z-10">
                <div className="text-xs font-bold mb-3" style={{ color: '#4a6a8a', letterSpacing: '0.08em' }}>INDIA SUPPLY NETWORK</div>
                <div className="grid grid-cols-3 gap-3">
                  {['Delhi NCR', 'Mumbai', 'Bangalore', 'Kolkata', 'Chennai', 'Hyderabad'].map((city, i) => (
                    <div key={city} className="text-center">
                      <div className="w-2.5 h-2.5 rounded-full mx-auto mb-1"
                           style={{ background: i < 3 ? '#00e5cc' : '#ffbe0b', boxShadow: `0 0 6px ${i < 3 ? '#00e5cc' : '#ffbe0b'}60` }}/>
                      <div className="text-2xs" style={{ color: '#3b5580' }}>{city}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {ran && (
              <div className="p-4" style={{ borderTop: '1px solid rgba(0,229,204,0.08)' }}>
                <div className="section-title text-2xs mb-3">SCENARIO LOG</div>
                <div className="space-y-1.5">
                  {[
                    `Fuel Adjustment: ${fuelChange >= 0 ? '+' : ''}${fuelChange}% (${fuelChange >= 0 ? '+' : ''}₹${Math.round(fuelChange * 12.8)}/Q logistics cost)`,
                    `Regional Yield Shift: ${yieldDrop}% supply modeled (${activeScenarios.size} active scenarios)`,
                    `Cold Chain Risk: ${coldChain}% failure probability · NH-160 route optimal`
                  ].map((log, i) => (
                    <div key={i} className="flex gap-2 text-2xs" style={{ color: '#4a6a8a' }}>
                      <span style={{ color: '#00e5cc' }}>›</span>{log}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Results → Evidence */}
          <div className="space-y-4">
            {/* Simulation results chart */}
            <div className="hud-panel">
              <div className="panel-header">
                <h2><Target className="w-3.5 h-3.5" style={{ color: '#00e5cc' }}/>FARMER SHARE ANALYSIS</h2>
                {ran && <span className="badge-green">D2C Optimal</span>}
              </div>
              <div className="p-3 h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={simData} barSize={14}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.3)" vertical={false}/>
                    <XAxis dataKey="label" tick={{ fill: '#3b5580', fontSize: 8 }} axisLine={false} tickLine={false}/>
                    <YAxis tick={{ fill: '#3b5580', fontSize: 8 }} axisLine={false} tickLine={false} tickFormatter={v => `${v}%`}/>
                    <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 10 }}/>
                    <Bar dataKey="farmer" name="Farmer %" stackId="a" fill="rgba(0,229,204,0.75)" radius={[0,0,0,0]}/>
                    <Bar dataKey="logistics" name="Logistics %" stackId="a" fill="rgba(255,190,11,0.5)"/>
                    <Bar dataKey="retail" name="Retail %" stackId="a" fill="rgba(27,58,92,0.6)" radius={[2,2,0,0]}/>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Evidence panel */}
            {showEvidence && (
              <div className="hud-panel animate-fade-in">
                <div className="panel-header">
                  <h2><CheckCircle className="w-3.5 h-3.5" style={{ color: '#00ff88' }}/>EVIDENCE FACTORS</h2>
                </div>
                <div className="p-4 space-y-2">
                  {evidenceFactors.map((f, i) => (
                    <div key={i} className="evidence-row">
                      <div className="evidence-check">✓</div>
                      <div className="flex-1">
                        <span className="text-xs" style={{ color: '#8ba3c7' }}>{f.label} </span>
                        <span className="text-xs font-bold" style={{ color: f.color }}>({f.value})</span>
                      </div>
                    </div>
                  ))}
                  <div className="mt-3 p-2 rounded-lg text-xs font-bold text-center"
                       style={{ background: 'rgba(0,229,204,0.08)', color: '#00e5cc', border: '1px solid rgba(0,229,204,0.2)' }}>
                    Confidence: 94% based on historical data
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
