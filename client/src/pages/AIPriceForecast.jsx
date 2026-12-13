import React, { useCallback, useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { BrainCircuit, TrendingUp, TrendingDown, Zap, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useLanguage } from '../context/LanguageContext';
import { aiApi } from '../services/api';

export default function AIPriceForecast() {
  const { t } = useLanguage();

  const [commodity, setCommodity] = useState('Tomatoes');
  const [market, setMarket]       = useState('Azadpur Mandi, Delhi');
  const [horizon, setHorizon]     = useState('15 Days');
  const [loading, setLoading]     = useState(true);
  const [forecast, setForecast]   = useState(null);
  const [error, setError]         = useState('');

  const fetchForecast = useCallback(async () => {
    const [marketName, state] = market.split(',').map(value => value.trim());

    try {
      const { data } = await aiApi.predictPrice({
        commodity,
        market: marketName,
        state,
        forecast_days: Number.parseInt(horizon, 10),
      });
      setForecast({
        current: data.current_price,
        predicted: data.predicted_price,
        change: data.expected_change,
        trend: data.trend,
        confidence: data.confidence_range,
        chartData: [
          { date: 'Current', price: data.current_price, isForecast: false },
          { date: horizon, price: data.predicted_price, isForecast: true },
        ],
      });
      setError('');
    } catch (requestError) {
      setForecast(null);
      setError(requestError.response?.data?.detail || requestError.message || 'Unable to reach the forecast service.');
    } finally {
      setLoading(false);
    }
  }, [commodity, horizon, market]);

  const generate = () => {
    setLoading(true);
    setError('');
    fetchForecast();
  };

  useEffect(() => {
    let active = true;
    const [marketName, state] = market.split(',').map(value => value.trim());
    aiApi.predictPrice({
      commodity,
      market: marketName,
      state,
      forecast_days: Number.parseInt(horizon, 10),
    }).then(({ data }) => {
      if (!active) return;
      setForecast({
        current: data.current_price,
        predicted: data.predicted_price,
        change: data.expected_change,
        trend: data.trend,
        confidence: data.confidence_range,
        chartData: [
          { date: 'Current', price: data.current_price, isForecast: false },
          { date: horizon, price: data.predicted_price, isForecast: true },
        ],
      });
      setError('');
    }).catch((requestError) => {
      if (!active) return;
      setForecast(null);
      setError(requestError.response?.data?.detail || requestError.message || 'Unable to reach the forecast service.');
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => { active = false; };
  }, [commodity, horizon, market]);

  return (
    <div style={{ minHeight: '100vh', background: '#060b14' }}>
      <Navbar />
      <div className="page-content max-w-screen-2xl">

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <BrainCircuit className="w-5 h-5" style={{ color: '#bf5af2' }} />
              <h1 className="text-lg font-bold text-white uppercase" style={{ letterSpacing: '0.05em' }}>
                {t('forecast.title', 'AI PRICE FORECAST')}
              </h1>
              <span className="badge-purple">AI FORECAST</span>
            </div>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>
              {t('forecast.subtitle', 'Predictive price modeling · market arrivals · historical data · seasonality')}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="hud-panel p-4 mb-5 flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1">
            <label className="section-title text-2xs mb-1.5 block">COMMODITY</label>
            <select className="input-field text-xs" value={commodity} onChange={e => { setLoading(true); setError(''); setCommodity(e.target.value); }}>
              <option>Tomatoes</option><option>Onions</option><option>Potatoes</option>
              <option>Wheat</option><option>Rice</option><option>Turmeric</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="section-title text-2xs mb-1.5 block">TARGET MARKET</label>
            <select className="input-field text-xs" value={market} onChange={e => { setLoading(true); setError(''); setMarket(e.target.value); }}>
              <option>Azadpur Mandi, Delhi</option>
              <option>Vashi APMC, Mumbai</option>
              <option>Yeshwanthpur, Bangalore</option>
              <option>Koyambedu, Chennai</option>
            </select>
          </div>
          <div className="flex-1">
            <label className="section-title text-2xs mb-1.5 block">FORECAST HORIZON</label>
            <select className="input-field text-xs" value={horizon} onChange={e => { setLoading(true); setError(''); setHorizon(e.target.value); }}>
              <option>7 Days</option><option>15 Days</option><option>30 Days</option>
            </select>
          </div>
          <button onClick={generate} disabled={loading}
            className="btn-primary py-2 px-6 flex items-center gap-2 flex-shrink-0 text-xs"
            style={{ background: 'linear-gradient(135deg, rgba(191,90,242,0.2), rgba(191,90,242,0.05))', borderColor: 'rgba(191,90,242,0.4)', color: '#bf5af2' }}>
            {loading ? <div className="loading-spinner" /> : <Zap className="w-3.5 h-3.5" />}
            Generate Forecast
          </button>
        </div>

        {error && (
          <div role="alert" className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300">
            Forecast unavailable: {error}
          </div>
        )}

        {/* Results */}
        {forecast && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 animate-fade-in">

            {/* KPI column */}
            <div className="space-y-4">
              <div className="stat-hud" style={{ borderLeft: '3px solid rgba(0,229,204,0.4)' }}>
                <div className="stat-label mb-2">CURRENT PRICE</div>
                <div className="stat-value" style={{ color: '#00e5cc' }}>₹{forecast.current}/kg</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="pulse-live" />
                  <span className="text-2xs" style={{ color: '#4a6a8a' }}>Demo baseline</span>
                </div>
              </div>

              <div className="stat-hud" style={{ borderLeft: `3px solid ${forecast.trend === 'UP' ? 'rgba(0,255,136,0.4)' : 'rgba(255,58,92,0.4)'}` }}>
                <div className="stat-label mb-2">AI PREDICTED ({horizon})</div>
                <div className="flex items-end gap-2">
                  <div className="stat-value" style={{ color: forecast.trend === 'UP' ? '#00ff88' : '#ff3a5c' }}>
                    ₹{forecast.predicted}/kg
                  </div>
                  <span className="text-xs font-bold mb-1" style={{ color: forecast.trend === 'UP' ? '#00ff88' : '#ff3a5c' }}>
                    {forecast.trend === 'UP' ? <TrendingUp className="w-4 h-4 inline" /> : <TrendingDown className="w-4 h-4 inline" />}
                    {' '}{forecast.change >= 0 ? `+₹${forecast.change}` : `-₹${Math.abs(forecast.change)}`}
                  </span>
                </div>
              </div>

              <div className="stat-hud" style={{ borderLeft: '3px solid rgba(191,90,242,0.4)' }}>
                <div className="stat-label mb-2">FORECAST RANGE</div>
                <div className="text-base font-bold" style={{ color: '#bf5af2' }}>
                  ₹{forecast.confidence[0]}–₹{forecast.confidence[1]}
                </div>
              </div>

              <div className="stat-hud">
                <div className="stat-label mb-2">SELL RECOMMENDATION</div>
                <div className="text-xs font-bold" style={{ color: '#ffbe0b' }}>
                  {forecast.trend === 'UP' ? '⏳ Hold — prices rising' : '✅ Sell now — peak passed'}
                </div>
                <p className="text-2xs mt-2" style={{ color: '#4a6a8a', lineHeight: 1.6 }}>
                  {forecast.trend === 'UP'
                    ? `Prices are forecast to rise over the next ${horizon.toLowerCase()}.`
                    : `Prices are forecast to fall over the next ${horizon.toLowerCase()}.`}
                </p>
              </div>
            </div>

            {/* Chart — takes remaining 3 cols */}
            <div className="lg:col-span-3 hud-panel">
              <div className="panel-header">
                <h2>
                  <Activity className="w-3.5 h-3.5" style={{ color: '#bf5af2' }} />
                  PRICE PROJECTION CURVE — {commodity.toUpperCase()} @ {market}
                </h2>
                <span className="badge-purple">SERVICE ESTIMATE</span>
              </div>
              <div className="p-4" style={{ height: 360 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={forecast.chartData}>
                    <defs>
                      <linearGradient id="fcPurple" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#bf5af2" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#bf5af2" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(27,58,92,0.35)" vertical={false} />
                    <XAxis dataKey="date" tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#3b5580', fontSize: 10 }} axisLine={false} tickLine={false}
                      tickFormatter={v => `₹${v}`} domain={['auto', 'auto']} />
                    <Tooltip
                      contentStyle={{ background: '#0a1628', border: '1px solid rgba(191,90,242,0.3)', borderRadius: 8, fontSize: 11 }}
                      formatter={(v, n, p) => [`₹${v}/kg`, p.payload.isForecast ? 'Forecast estimate' : 'Baseline estimate']} />
                    <Area type="monotone" dataKey="price" stroke="#bf5af2" strokeWidth={2.5}
                      fill="url(#fcPurple)"
                      dot={({ cx, cy, payload }) => (
                        <circle key={`dot-${cx}`} cx={cx} cy={cy} r={4}
                          fill={payload.isForecast ? '#bf5af2' : '#060b14'}
                          stroke={payload.isForecast ? '#bf5af2' : '#00e5cc'}
                          strokeWidth={1.5}
                          style={{ filter: payload.isForecast ? 'drop-shadow(0 0 4px #bf5af2)' : 'none' }} />
                      )}
                      activeDot={{ r: 6, fill: '#bf5af2', stroke: '#060b14', strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="px-4 pb-3 flex gap-6">
                {[
                  { color: '#00e5cc', label: 'Current price', dash: false },
                  { color: '#bf5af2', label: 'AI forecast', dash: true },
                ].map((l, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div style={{ width: 24, height: 2, background: l.color, opacity: l.dash ? 0.7 : 1,
                      borderTop: l.dash ? `2px dashed ${l.color}` : 'none', borderBottom: 'none' }} />
                    <span className="text-2xs" style={{ color: '#4a6a8a' }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Empty state */}
        {!forecast && !loading && (
          <div className="hud-panel" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
            <BrainCircuit className="w-12 h-12 mx-auto mb-4" style={{ color: '#1b3a5c' }} />
            <h3 className="text-base font-bold text-white mb-2">No Forecast Generated</h3>
            <p className="text-xs" style={{ color: '#3b5580' }}>
              Select a commodity and click "Generate Forecast" to run the AI price prediction model.
            </p>
          </div>
        )}

        {loading && (
          <div className="hud-panel" style={{ padding: '5rem 2rem', textAlign: 'center' }}>
            <div className="loading-spinner mx-auto mb-4" style={{ width: 32, height: 32, borderWidth: 3 }} />
            <p className="text-xs" style={{ color: '#4a6a8a' }}>Requesting estimate from AI service…</p>
          </div>
        )}
      </div>
    </div>
  );
}
