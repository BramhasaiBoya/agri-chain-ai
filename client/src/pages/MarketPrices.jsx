import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  LineChart, TrendingUp, MapPin, Search,
  ArrowRight, DollarSign, Scale,
  Sparkles, ArrowUpRight, ArrowDownRight,
  Compass
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const COMMODITIES = [
  { id: 'wheat', name: 'Wheat (Sharbati)', category: 'Grains', msp: 2425, nationalAvg: 3180 },
  { id: 'rice', name: 'Basmati Rice 1121', category: 'Grains', msp: 3800, nationalAvg: 5120 },
  { id: 'tomato', name: 'Hybrid Desi Tomatoes', category: 'Vegetables', msp: 1200, nationalAvg: 2650 },
  { id: 'onion', name: 'Nashik Red Onions', category: 'Vegetables', msp: 1600, nationalAvg: 3050 },
  { id: 'soybean', name: 'Yellow Soybean', category: 'Oilseeds', msp: 4892, nationalAvg: 4620 },
  { id: 'cotton', name: 'Medium Staple Cotton', category: 'Fiber', msp: 7121, nationalAvg: 7450 },
  { id: 'potato', name: 'Jyoti Table Potatoes', category: 'Vegetables', msp: 1100, nationalAvg: 1950 },
  { id: 'mustard', name: 'Mustard Seed (Sarson)', category: 'Oilseeds', msp: 5650, nationalAvg: 5900 },
];

const MANDI_DATA = [
  {
    mandi: 'Azadpur Mandi',
    state: 'Delhi (NCR)',
    district: 'North Delhi',
    commodityId: 'wheat',
    minPrice: 3200,
    maxPrice: 3600,
    modalPrice: 3450,
    arrivalsQtl: 4200,
    trend: +3.8,
    distanceFromFarmgate: 380,
  },
  {
    mandi: 'Vashi APMC',
    state: 'Maharashtra',
    district: 'Navi Mumbai',
    commodityId: 'wheat',
    minPrice: 3250,
    maxPrice: 3650,
    modalPrice: 3500,
    arrivalsQtl: 3100,
    trend: +2.1,
    distanceFromFarmgate: 190,
  },
  {
    mandi: 'Khanna Mandi',
    state: 'Punjab',
    district: 'Ludhiana',
    commodityId: 'wheat',
    minPrice: 3100,
    maxPrice: 3350,
    modalPrice: 3250,
    arrivalsQtl: 6500,
    trend: -1.2,
    distanceFromFarmgate: 420,
  },
  {
    mandi: 'Indore APMC (Choithram)',
    state: 'Madhya Pradesh',
    district: 'Indore',
    commodityId: 'wheat',
    minPrice: 3150,
    maxPrice: 3520,
    modalPrice: 3380,
    arrivalsQtl: 4800,
    trend: +4.2,
    distanceFromFarmgate: 85,
  },
  {
    mandi: 'Pimpalgaon Baswant APMC',
    state: 'Maharashtra',
    district: 'Nashik',
    commodityId: 'onion',
    minPrice: 2800,
    maxPrice: 3400,
    modalPrice: 3150,
    arrivalsQtl: 8900,
    trend: +5.6,
    distanceFromFarmgate: 35,
  },
  {
    mandi: 'Lasalgaon APMC',
    state: 'Maharashtra',
    district: 'Nashik',
    commodityId: 'onion',
    minPrice: 2900,
    maxPrice: 3450,
    modalPrice: 3200,
    arrivalsQtl: 11200,
    trend: +6.1,
    distanceFromFarmgate: 55,
  },
  {
    mandi: 'Vashi APMC',
    state: 'Maharashtra',
    district: 'Navi Mumbai',
    commodityId: 'onion',
    minPrice: 3200,
    maxPrice: 3800,
    modalPrice: 3550,
    arrivalsQtl: 6200,
    trend: +4.9,
    distanceFromFarmgate: 190,
  },
  {
    mandi: 'Kolar APMC Market',
    state: 'Karnataka',
    district: 'Kolar',
    commodityId: 'tomato',
    minPrice: 2200,
    maxPrice: 2800,
    modalPrice: 2550,
    arrivalsQtl: 7800,
    trend: -2.5,
    distanceFromFarmgate: 60,
  },
  {
    mandi: 'Madanapalle APMC',
    state: 'Andhra Pradesh',
    district: 'Annamayya',
    commodityId: 'tomato',
    minPrice: 2400,
    maxPrice: 3100,
    modalPrice: 2850,
    arrivalsQtl: 9200,
    trend: +3.2,
    distanceFromFarmgate: 110,
  },
  {
    mandi: 'Ghazipur Terminal Market',
    state: 'Delhi (NCR)',
    district: 'East Delhi',
    commodityId: 'tomato',
    minPrice: 2600,
    maxPrice: 3300,
    modalPrice: 3000,
    arrivalsQtl: 4500,
    trend: +5.0,
    distanceFromFarmgate: 410,
  },
  {
    mandi: 'Karnal Grain Market',
    state: 'Haryana',
    district: 'Karnal',
    commodityId: 'rice',
    minPrice: 4800,
    maxPrice: 5400,
    modalPrice: 5180,
    arrivalsQtl: 5600,
    trend: +1.8,
    distanceFromFarmgate: 340,
  },
  {
    mandi: 'Kota APMC',
    state: 'Rajasthan',
    district: 'Kota',
    commodityId: 'soybean',
    minPrice: 4400,
    maxPrice: 4850,
    modalPrice: 4680,
    arrivalsQtl: 3900,
    trend: +0.9,
    distanceFromFarmgate: 180,
  },
];

export default function MarketPrices() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [selectedCommodityId, setSelectedCommodityId] = useState('wheat');
  const [selectedState, setSelectedState] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('rates'); // 'rates' | 'arbitrage'

  // Arbitrage Calculator States
  const [arbQty, setArbQty] = useState(60); // Quintals
  const [arbFreightKm, setArbFreightKm] = useState(24); // ₹/km
  const [arbApmcCessPct, setArbApmcCessPct] = useState(1.5); // %
  const [arbArhatiyaCutPct, setArbArhatiyaCutPct] = useState(4.0); // %
  const [arbHandlingPerQtl, setArbHandlingPerQtl] = useState(22); // ₹/Qtl
  const [arbTransitLossPct, setArbTransitLossPct] = useState(1.5); // %

  const activeCommodity = useMemo(() => {
    return COMMODITIES.find((c) => c.id === selectedCommodityId) || COMMODITIES[0];
  }, [selectedCommodityId]);

  // Filtered Mandi List
  const filteredMandis = useMemo(() => {
    return MANDI_DATA.filter((m) => {
      const matchComm = m.commodityId === selectedCommodityId;
      const matchState = selectedState === 'All' || m.state === selectedState;
      const matchSearch =
        m.mandi.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.state.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.district.toLowerCase().includes(searchTerm.toLowerCase());
      return matchComm && matchState && matchSearch;
    });
  }, [selectedCommodityId, selectedState, searchTerm]);

  // Aggregate Market Stats
  const marketStats = useMemo(() => {
    const list = filteredMandis.length > 0 ? filteredMandis : MANDI_DATA.filter((m) => m.commodityId === selectedCommodityId);
    if (list.length === 0) {
      return { highest: 3500, lowest: 3100, avg: 3300, totalArrivals: 15000, topMandi: 'Vashi APMC' };
    }
    const maxP = Math.max(...list.map((m) => m.modalPrice));
    const minP = Math.min(...list.map((m) => m.modalPrice));
    const sumP = list.reduce((acc, m) => acc + m.modalPrice, 0);
    const avgP = Math.round(sumP / list.length);
    const totalArr = list.reduce((acc, m) => acc + m.arrivalsQtl, 0);
    const topM = list.find((m) => m.modalPrice === maxP)?.mandi || list[0].mandi;

    return {
      highest: maxP,
      lowest: minP,
      avg: avgP,
      totalArrivals: totalArr,
      topMandi: topM,
    };
  }, [filteredMandis, selectedCommodityId]);

  // Dynamic 4-Way Mandi Arbitrage Calculation
  const arbitrageChannels = useMemo(() => {
    const qty = parseFloat(arbQty) || 0;
    const baseModal = marketStats.avg || 3400;

    // Channel 1: Local Tehsil Mandi (Short distance, lower rate)
    const ch1Dist = 20;
    const ch1Price = Math.round(baseModal * 0.94); // -6% local discount
    const ch1Gross = qty * ch1Price;
    const ch1Freight = ch1Dist * arbFreightKm;
    const ch1Cess = ch1Gross * (arbApmcCessPct / 100);
    const ch1Comm = ch1Gross * (arbArhatiyaCutPct / 100);
    const ch1Handling = qty * arbHandlingPerQtl;
    const ch1Loss = ch1Gross * 0.005; // 0.5% local loss
    const ch1Net = ch1Gross - (ch1Freight + ch1Cess + ch1Comm + ch1Handling + ch1Loss);

    // Channel 2: District Central APMC (Moderate distance & price)
    const ch2Dist = 75;
    const ch2Price = baseModal;
    const ch2Gross = qty * ch2Price;
    const ch2Freight = ch2Dist * arbFreightKm;
    const ch2Cess = ch2Gross * (arbApmcCessPct / 100);
    const ch2Comm = ch2Gross * (arbArhatiyaCutPct / 100);
    const ch2Handling = qty * arbHandlingPerQtl;
    const ch2Loss = ch2Gross * 0.01;
    const ch2Net = ch2Gross - (ch2Freight + ch2Cess + ch2Comm + ch2Handling + ch2Loss);

    // Channel 3: Metro Terminal Mandi (e.g. Vashi / Azadpur - High price, long haul)
    const ch3Dist = 280;
    const ch3Price = Math.round(baseModal * 1.08); // +8% metro premium
    const ch3Gross = qty * ch3Price;
    const ch3Freight = ch3Dist * arbFreightKm;
    const ch3Cess = ch3Gross * (arbApmcCessPct / 100);
    const ch3Comm = ch3Gross * (arbArhatiyaCutPct / 100);
    const ch3Handling = qty * (arbHandlingPerQtl * 1.3); // higher metro handling
    const ch3Loss = ch3Gross * (arbTransitLossPct / 100);
    const ch3Net = ch3Gross - (ch3Freight + ch3Cess + ch3Comm + ch3Handling + ch3Loss);

    // Channel 4: AgriChain AI Direct Buyer (Direct Farmgate Pick-Up - ZERO Commission!)
    const ch4Price = Math.round(baseModal * 1.06); // +6% Direct buyer rate
    const ch4Gross = qty * ch4Price;
    const ch4PlatformFee = ch4Gross * 0.015; // 1.5% AgriChain platform fee
    const ch4Net = ch4Gross - ch4PlatformFee;

    const highestNet = Math.max(ch1Net, ch2Net, ch3Net, ch4Net);
    const agriChainAdvantageVsLocal = ch4Net - ch1Net;
    const agriChainAdvantageVsMetro = ch4Net - ch3Net;

    return [
      {
        id: 'local',
        title: 'Local Tehsil Mandi',
        tag: 'Local Rural APMC',
        tagColor: 'slate',
        dist: ch1Dist,
        pricePerQtl: ch1Price,
        gross: ch1Gross,
        freight: ch1Freight,
        cess: ch1Cess,
        comm: ch1Comm,
        handling: ch1Handling,
        loss: ch1Loss,
        netCash: ch1Net,
        isBest: ch1Net === highestNet,
      },
      {
        id: 'district',
        title: 'District Central APMC',
        tag: 'District Market Yard',
        tagColor: 'blue',
        dist: ch2Dist,
        pricePerQtl: ch2Price,
        gross: ch2Gross,
        freight: ch2Freight,
        cess: ch2Cess,
        comm: ch2Comm,
        handling: ch2Handling,
        loss: ch2Loss,
        netCash: ch2Net,
        isBest: ch2Net === highestNet,
      },
      {
        id: 'metro',
        title: 'Metro Terminal Mandi',
        tag: 'Vashi / Azadpur Metro',
        tagColor: 'purple',
        dist: ch3Dist,
        pricePerQtl: ch3Price,
        gross: ch3Gross,
        freight: ch3Freight,
        cess: ch3Cess,
        comm: ch3Comm,
        handling: ch3Handling,
        loss: ch3Loss,
        netCash: ch3Net,
        isBest: ch3Net === highestNet,
      },
      {
        id: 'agrichain',
        title: 'AgriChain AI Direct Buyer',
        tag: 'Direct Farmgate Contract',
        tagColor: 'teal',
        dist: 0,
        pricePerQtl: ch4Price,
        gross: ch4Gross,
        freight: 0,
        cess: 0,
        comm: 0,
        handling: 0,
        loss: 0,
        platformFee: ch4PlatformFee,
        netCash: ch4Net,
        isBest: ch4Net === highestNet,
        advantageLocal: agriChainAdvantageVsLocal,
        advantageMetro: agriChainAdvantageVsMetro,
      },
    ];
  }, [arbQty, arbFreightKm, arbApmcCessPct, arbArhatiyaCutPct, arbHandlingPerQtl, arbTransitLossPct, marketStats.avg]);

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#060b14', color: '#c9d1d9' }}>
      <Sidebar role="FARMER" />

      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        {/* Ticker Tape at Top */}
        <div
          className="px-4 py-1.5 flex items-center gap-4 text-2xs overflow-x-auto whitespace-nowrap flex-shrink-0"
          style={{ background: 'rgba(6,11,20,0.98)', borderBottom: '1px solid rgba(0,229,204,0.1)' }}
        >
          <div className="flex items-center gap-1.5 font-bold uppercase text-teal-400">
            <span className="pulse-live" />
            <span>LIVE APMC STREAM</span>
          </div>
          <div className="h-3 w-px bg-slate-800" />
          <div className="flex items-center gap-6 font-mono text-slate-300">
            <span>Azadpur Wheat: <strong className="text-white">₹3,450</strong> <span className="text-emerald-400 text-3xs">(+3.8%)</span></span>
            <span>Vashi Onion: <strong className="text-white">₹3,550</strong> <span className="text-emerald-400 text-3xs">(+4.9%)</span></span>
            <span>Kolar Tomato: <strong className="text-white">₹2,550</strong> <span className="text-red-400 text-3xs">(-2.5%)</span></span>
            <span>Karnal Basmati: <strong className="text-white">₹5,180</strong> <span className="text-emerald-400 text-3xs">(+1.8%)</span></span>
            <span>Indore Soybean: <strong className="text-white">₹4,680</strong> <span className="text-emerald-400 text-3xs">(+0.9%)</span></span>
            <span>Khanna Wheat: <strong className="text-white">₹3,250</strong> <span className="text-red-400 text-3xs">(-1.2%)</span></span>
          </div>
        </div>

        {/* Main Header */}
        <header
          className="px-6 py-3.5 flex items-center justify-between flex-shrink-0"
          style={{ background: 'rgba(10,22,40,0.85)', borderBottom: '1px solid rgba(0,229,204,0.12)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,229,204,0.12)', border: '1px solid rgba(0,229,204,0.3)' }}
            >
              <LineChart className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-wide uppercase">
                  {t('sidebar.marketPrices', 'Live Mandi & Spot Prices')}
                </h1>
                <span className="badge-teal text-2xs uppercase">APMC Feeds</span>
              </div>
              <p className="text-xs text-slate-400">
                Live modal prices, mandi arrival volumes, and real-time take-home arbitrage calculations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab(activeTab === 'rates' ? 'arbitrage' : 'rates')}
              className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Compass size={14} className="text-teal-400" />
              <span>{activeTab === 'rates' ? 'Mandi Arbitrage Calculator' : 'View Mandi Price Matrix'}</span>
            </button>
            <button
              onClick={() => navigate('/farmer/forecast')}
              className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles size={14} />
              <span>AI Price Forecast</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* Top KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="kpi-card" style={{ borderLeft: '3px solid #00e5cc' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">NATIONAL MODAL AVG</span>
                <DollarSign className="w-4 h-4 text-teal-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{marketStats.avg.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-400">/Qtl</span>
              </div>
              <div className="text-2xs text-teal-300 mt-2">
                MSP Benchmark: ₹{activeCommodity.msp.toLocaleString('en-IN')}/Qtl
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #00ff88' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">HIGHEST PAYING MANDI</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{marketStats.highest.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-400">/Qtl</span>
              </div>
              <div className="text-2xs text-emerald-400 mt-2 flex items-center gap-1">
                <MapPin size={11} />
                <span>{marketStats.topMandi}</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #ffbe0b' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">TOTAL DAILY ARRIVALS</span>
                <Scale className="w-4 h-4 text-amber-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {marketStats.totalArrivals.toLocaleString('en-IN')} <span className="text-xs font-normal text-slate-400">Qtl</span>
              </div>
              <div className="text-2xs text-slate-400 mt-2">
                Supply Index: Stable across corridors
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #bf5af2' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">AGRICHAIN DIRECT PREMIUM</span>
                <Sparkles className="w-4 h-4 text-purple-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                +14.8% <span className="text-xs font-normal text-purple-300">Net in Hand</span>
              </div>
              <div className="text-2xs text-purple-300 mt-2">
                Zero Commission & Free Farmgate Pick-Up
              </div>
            </div>
          </div>

          {/* Commodity Selector Ribbon */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-800">
            {COMMODITIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedCommodityId(c.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCommodityId === c.id
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>

          {/* TAB 1: MANDI PRICE MATRIX */}
          {activeTab === 'rates' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Filter State:</span>
                  <select
                    value={selectedState}
                    onChange={(e) => setSelectedState(e.target.value)}
                    className="input-field text-xs py-1.5 px-2.5 rounded-md"
                  >
                    <option value="All">All States</option>
                    <option value="Delhi (NCR)">Delhi (NCR)</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Punjab">Punjab</option>
                    <option value="Madhya Pradesh">Madhya Pradesh</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Haryana">Haryana</option>
                    <option value="Rajasthan">Rajasthan</option>
                  </select>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Mandi or district..."
                    className="input-field text-xs pl-8 pr-3 py-1.5 w-60 rounded-md"
                  />
                </div>
              </div>

              {/* Mandi Table */}
              <div className="hud-panel overflow-hidden">
                <div className="panel-header flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LineChart className="w-4 h-4 text-teal-400" />
                    <h2>Active Mandi Quotes for {activeCommodity.name} ({filteredMandis.length})</h2>
                  </div>
                  <span className="text-2xs text-slate-400 font-mono">
                    Official APMC Agmarknet Integrated Feed
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/60 text-2xs uppercase text-slate-400">
                        <th className="py-3 px-4">Mandi & District</th>
                        <th className="py-3 px-4">State</th>
                        <th className="py-3 px-4 text-right">Distance (km)</th>
                        <th className="py-3 px-4 text-right">Min Rate</th>
                        <th className="py-3 px-4 text-right">Max Rate</th>
                        <th className="py-3 px-4 text-right">Modal Rate</th>
                        <th className="py-3 px-4 text-right">Arrivals (Qtl)</th>
                        <th className="py-3 px-4 text-center">24h Trend</th>
                        <th className="py-3 px-4 text-center">MSP Support</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs">
                      {filteredMandis.map((m, idx) => {
                        const mspDiff = m.modalPrice - activeCommodity.msp;
                        return (
                          <tr key={idx} className="hover:bg-teal-500/5 transition-colors">
                            <td className="py-3 px-4">
                              <div className="font-bold text-white">{m.mandi}</div>
                              <div className="text-2xs text-slate-400 flex items-center gap-1 mt-0.5">
                                <MapPin size={10} className="text-slate-500" />
                                <span>{m.district}</span>
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded text-2xs bg-slate-800 text-slate-300 border border-slate-700">
                                {m.state}
                              </span>
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-slate-400">
                              {m.distanceFromFarmgate} km
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-slate-300">
                              ₹{m.minPrice.toLocaleString('en-IN')}
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-slate-300">
                              ₹{m.maxPrice.toLocaleString('en-IN')}
                            </td>

                            <td className="py-3 px-4 text-right font-mono">
                              <div className="text-white font-bold text-sm">
                                ₹{m.modalPrice.toLocaleString('en-IN')}
                              </div>
                              <div className="text-3xs text-slate-500">per Quintal</div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono text-teal-300">
                              {m.arrivalsQtl.toLocaleString('en-IN')} Qtl
                            </td>

                            <td className="py-3 px-4 text-center font-mono">
                              <span
                                className={`inline-flex items-center text-2xs font-bold ${
                                  m.trend >= 0 ? 'text-emerald-400' : 'text-red-400'
                                }`}
                              >
                                {m.trend >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                {m.trend >= 0 ? '+' : ''}{m.trend}%
                              </span>
                            </td>

                            <td className="py-3 px-4 text-center font-mono">
                              <span
                                className={`text-2xs px-2 py-0.5 rounded ${
                                  mspDiff >= 0
                                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                                    : 'bg-red-500/10 text-red-400 border border-red-500/30'
                                }`}
                              >
                                {mspDiff >= 0 ? `+₹${mspDiff}` : `-₹${Math.abs(mspDiff)}`} vs MSP
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ARBITRAGE & NET FARMGATE TAKE-HOME CALCULATOR */}
          {activeTab === 'arbitrage' && (
            <div className="space-y-6">
              {/* Controls Grid */}
              <div className="hud-panel p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Compass className="w-4 h-4 text-teal-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Mandi Arbitrage Parameters ({activeCommodity.name})
                    </h2>
                  </div>
                  <span className="badge-teal text-2xs">Multi-Market Model</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  {/* Stock Qty */}
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Lot Quantity (Qtl)</span>
                    <input
                      type="number"
                      min="5"
                      max="500"
                      value={arbQty}
                      onChange={(e) => setArbQty(Math.max(1, parseFloat(e.target.value) || 0))}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-teal-300 rounded"
                    />
                  </div>

                  {/* Freight Rate */}
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Diesel/Freight (₹/km)</span>
                    <input
                      type="number"
                      min="10"
                      max="60"
                      value={arbFreightKm}
                      onChange={(e) => setArbFreightKm(parseFloat(e.target.value) || 0)}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-amber-300 rounded"
                    />
                  </div>

                  {/* Middleman Cut */}
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Arhatiya Fee (%)</span>
                    <input
                      type="number"
                      min="1"
                      max="10"
                      step="0.5"
                      value={arbArhatiyaCutPct}
                      onChange={(e) => setArbArhatiyaCutPct(parseFloat(e.target.value) || 0)}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-red-400 rounded"
                    />
                  </div>

                  {/* APMC Cess */}
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Mandi Cess (%)</span>
                    <input
                      type="number"
                      min="0.5"
                      max="5"
                      step="0.1"
                      value={arbApmcCessPct}
                      onChange={(e) => setArbApmcCessPct(parseFloat(e.target.value) || 0)}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-slate-300 rounded"
                    />
                  </div>

                  {/* Handling per Qtl */}
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Loading (₹/Qtl)</span>
                    <input
                      type="number"
                      min="5"
                      max="60"
                      value={arbHandlingPerQtl}
                      onChange={(e) => setArbHandlingPerQtl(parseFloat(e.target.value) || 0)}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-slate-300 rounded"
                    />
                  </div>

                  {/* In-Transit Loss */}
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Transit Loss (%)</span>
                    <input
                      type="number"
                      min="0"
                      max="5"
                      step="0.5"
                      value={arbTransitLossPct}
                      onChange={(e) => setArbTransitLossPct(parseFloat(e.target.value) || 0)}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-slate-300 rounded"
                    />
                  </div>
                </div>
              </div>

              {/* 4-Way Comparison Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {arbitrageChannels.map((ch) => (
                  <div
                    key={ch.id}
                    className={`hud-panel p-4 flex flex-col justify-between relative transition-all ${
                      ch.isBest
                        ? 'border-2 border-emerald-500/80 shadow-lg shadow-emerald-500/10'
                        : 'border border-slate-800'
                    }`}
                  >
                    {ch.isBest && (
                      <div className="absolute -top-3 right-4 px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-bold text-3xs uppercase tracking-wider shadow">
                        HIGHEST TAKE-HOME CASH
                      </div>
                    )}

                    <div className="space-y-3">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-white">{ch.title}</span>
                          <span className="text-3xs px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                            {ch.dist === 0 ? 'Farmgate Pick-up' : `${ch.dist} km haul`}
                          </span>
                        </div>
                        <div className="text-2xs text-slate-400 mt-0.5">{ch.tag}</div>
                      </div>

                      {/* Modal Price */}
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800 font-mono">
                        <div className="text-3xs text-slate-400 uppercase">Gross Quoted Price</div>
                        <div className="text-base font-bold text-white">₹{ch.pricePerQtl}/Qtl</div>
                        <div className="text-3xs text-slate-500">Gross: ₹{Math.round(ch.gross).toLocaleString('en-IN')}</div>
                      </div>

                      {/* Itemized Deductions */}
                      <div className="space-y-1 text-2xs">
                        <div className="flex justify-between text-slate-400">
                          <span>Freight Transport:</span>
                          <span className="font-mono text-red-400">
                            {ch.freight > 0 ? `-₹${Math.round(ch.freight).toLocaleString('en-IN')}` : '₹0 (Buyer pays)'}
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Arhatiya Cut ({arbArhatiyaCutPct}%):</span>
                          <span className="font-mono text-red-400">
                            {ch.comm > 0 ? `-₹${Math.round(ch.comm).toLocaleString('en-IN')}` : '₹0 (Direct)'}
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>APMC Tax & Cess:</span>
                          <span className="font-mono text-red-400">
                            {ch.cess > 0 ? `-₹${Math.round(ch.cess).toLocaleString('en-IN')}` : '₹0 (Exempt)'}
                          </span>
                        </div>
                        <div className="flex justify-between text-slate-400">
                          <span>Weighing / Unloading:</span>
                          <span className="font-mono text-red-400">
                            {ch.handling > 0 ? `-₹${Math.round(ch.handling).toLocaleString('en-IN')}` : '₹0'}
                          </span>
                        </div>
                        {ch.platformFee !== undefined && (
                          <div className="flex justify-between text-teal-400">
                            <span>AgriChain Fee (1.5%):</span>
                            <span className="font-mono">-₹{Math.round(ch.platformFee).toLocaleString('en-IN')}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Final Take-Home Cash */}
                    <div className="mt-4 pt-3 border-t border-slate-800">
                      <div className="text-3xs uppercase font-bold text-slate-400">Net Farmer Cash in Hand</div>
                      <div
                        className={`text-lg font-extrabold font-mono mt-0.5 ${
                          ch.isBest ? 'text-emerald-400' : 'text-slate-200'
                        }`}
                      >
                        ₹{Math.round(ch.netCash).toLocaleString('en-IN')}
                      </div>
                      <div className="text-3xs text-slate-400 mt-1">
                        Effective Net: ₹{Math.round(ch.netCash / arbQty)}/Qtl
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recommendation Banner */}
              <div className="hud-panel p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-l-4 border-emerald-400">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wide">
                      Arbitrage Intelligence Verdict
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Selling {arbQty} Qtl of {activeCommodity.name} via{' '}
                      <strong className="text-teal-300">AgriChain AI Direct Buyer</strong> yields{' '}
                      <strong className="text-emerald-400 font-mono">
                        +₹{Math.round(arbitrageChannels[3].advantageLocal).toLocaleString('en-IN')}
                      </strong>{' '}
                      more take-home profit than your local APMC Mandi!
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/marketplace')}
                  className="btn-primary py-2 px-4 text-xs flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                >
                  <span>Lock Direct Buyer Contract</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
