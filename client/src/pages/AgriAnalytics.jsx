import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  PieChart, TrendingUp, DollarSign,
  BarChart2, Activity, Sparkles,
  Calculator
} from 'lucide-react';
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { useLanguage } from '../context/LanguageContext';

const DEFAULT_CROPS = [
  {
    id: 'wheat',
    name: 'Sharbati Wheat',
    defaultAcres: 8,
    defaultYieldPerAcre: 22, // Qtl/acre
    defaultPricePerQtl: 3450, // ₹/Qtl
    msp: 2425,
    costs: {
      seed: 2800,
      fertilizer: 4200,
      pesticide: 1900,
      machinery: 5500,
      irrigation: 2200,
      labor: 7800,
      transport: 1600,
    },
  },
  {
    id: 'rice',
    name: 'Basmati Rice 1121',
    defaultAcres: 6,
    defaultYieldPerAcre: 18,
    defaultPricePerQtl: 5200,
    msp: 3800,
    costs: {
      seed: 3400,
      fertilizer: 5800,
      pesticide: 3200,
      machinery: 6800,
      irrigation: 4500,
      labor: 11500,
      transport: 2200,
    },
  },
  {
    id: 'tomato',
    name: 'Hybrid Desi Tomatoes',
    defaultAcres: 3,
    defaultYieldPerAcre: 120,
    defaultPricePerQtl: 2800,
    msp: 1200,
    costs: {
      seed: 8500,
      fertilizer: 14000,
      pesticide: 9500,
      machinery: 6000,
      irrigation: 5500,
      labor: 24000,
      transport: 4500,
    },
  },
  {
    id: 'onion',
    name: 'Nashik Red Onions',
    defaultAcres: 5,
    defaultYieldPerAcre: 95,
    defaultPricePerQtl: 3200,
    msp: 1600,
    costs: {
      seed: 7200,
      fertilizer: 11000,
      pesticide: 6800,
      machinery: 5200,
      irrigation: 4800,
      labor: 18500,
      transport: 3800,
    },
  },
  {
    id: 'soybean',
    name: 'Yellow Soybean (JS 335)',
    defaultAcres: 10,
    defaultYieldPerAcre: 14,
    defaultPricePerQtl: 4600,
    msp: 4892,
    costs: {
      seed: 3200,
      fertilizer: 3600,
      pesticide: 2100,
      machinery: 4800,
      irrigation: 1500,
      labor: 6200,
      transport: 1400,
    },
  },
];

// Historical Farm Trends
const historicalCashFlow = [
  { month: 'Oct 25', revenue: 280000, costs: 140000, netProfit: 140000 },
  { month: 'Nov 25', revenue: 320000, costs: 160000, netProfit: 160000 },
  { month: 'Dec 25', revenue: 210000, costs: 110000, netProfit: 100000 },
  { month: 'Jan 26', revenue: 190000, costs: 95000, netProfit: 95000 },
  { month: 'Feb 26', revenue: 410000, costs: 190000, netProfit: 220000 },
  { month: 'Mar 26', revenue: 580000, costs: 240000, netProfit: 340000 },
  { month: 'Apr 26 (Est)', revenue: 640000, costs: 260000, netProfit: 380000 },
];

export default function AgriAnalytics() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [selectedCropId, setSelectedCropId] = useState('wheat');
  const [activeTab, setActiveTab] = useState('economics'); // 'economics' | 'trends' | 'costBreakdown'

  const currentCrop = useMemo(() => {
    return DEFAULT_CROPS.find((c) => c.id === selectedCropId) || DEFAULT_CROPS[0];
  }, [selectedCropId]);

  // Interactive Calculator State
  const [acres, setAcres] = useState(currentCrop.defaultAcres);
  const [yieldPerAcre, setYieldPerAcre] = useState(currentCrop.defaultYieldPerAcre);
  const [pricePerQtl, setPricePerQtl] = useState(currentCrop.defaultPricePerQtl);

  // Cost components per acre
  const [seedCost, setSeedCost] = useState(currentCrop.costs.seed);
  const [fertCost, setFertCost] = useState(currentCrop.costs.fertilizer);
  const [pestCost, setPestCost] = useState(currentCrop.costs.pesticide);
  const [machCost, setMachCost] = useState(currentCrop.costs.machinery);
  const [irriCost, setIrriCost] = useState(currentCrop.costs.irrigation);
  const [laborCost, setLaborCost] = useState(currentCrop.costs.labor);
  const [transCost, setTransCost] = useState(currentCrop.costs.transport);

  // Synchronize when crop changes
  const handleCropChange = (crop) => {
    setSelectedCropId(crop.id);
    setAcres(crop.defaultAcres);
    setYieldPerAcre(crop.defaultYieldPerAcre);
    setPricePerQtl(crop.defaultPricePerQtl);
    setSeedCost(crop.costs.seed);
    setFertCost(crop.costs.fertilizer);
    setPestCost(crop.costs.pesticide);
    setMachCost(crop.costs.machinery);
    setIrriCost(crop.costs.irrigation);
    setLaborCost(crop.costs.labor);
    setTransCost(crop.costs.transport);
  };

  // Comprehensive Mathematical Farm P&L Model
  const farmEconomics = useMemo(() => {
    const totalArea = parseFloat(acres) || 1;
    const ypa = parseFloat(yieldPerAcre) || 0;
    const ppq = parseFloat(pricePerQtl) || 0;

    const totalYieldQuintals = totalArea * ypa;
    const grossHarvestRevenue = totalYieldQuintals * ppq;

    // Cost Per Acre
    const costPerAcre =
      (parseFloat(seedCost) || 0) +
      (parseFloat(fertCost) || 0) +
      (parseFloat(pestCost) || 0) +
      (parseFloat(machCost) || 0) +
      (parseFloat(irriCost) || 0) +
      (parseFloat(laborCost) || 0) +
      (parseFloat(transCost) || 0);

    const totalCultivationCost = costPerAcre * totalArea;
    const netOperatingProfit = grossHarvestRevenue - totalCultivationCost;
    const profitMarginPercent =
      grossHarvestRevenue > 0 ? ((netOperatingProfit / grossHarvestRevenue) * 100).toFixed(1) : 0;

    const costOfProductionPerQtl =
      totalYieldQuintals > 0 ? Math.round(totalCultivationCost / totalYieldQuintals) : 0;
    const breakEvenPricePerQtl = costOfProductionPerQtl;
    const profitPerQtl = ppq - costOfProductionPerQtl;

    const returnOnInvestmentPct =
      totalCultivationCost > 0 ? ((netOperatingProfit / totalCultivationCost) * 100).toFixed(1) : 0;

    const profitPerAcre = totalArea > 0 ? Math.round(netOperatingProfit / totalArea) : 0;

    // Cost Breakdown % for Visualization
    const costComponents = [
      { name: 'Manual Labor', value: laborCost, color: '#00e5cc' },
      { name: 'Fertilizers & NPK', value: fertCost, color: '#00ff88' },
      { name: 'Machinery & Diesel', value: machCost, color: '#ffbe0b' },
      { name: 'Certified Seeds', value: seedCost, color: '#bf5af2' },
      { name: 'Crop Protection', value: pestCost, color: '#ff3a5c' },
      { name: 'Irrigation & Power', value: irriCost, color: '#00b4d8' },
      { name: 'Post-Harvest Transport', value: transCost, color: '#a0aec0' },
    ];

    // Sensitivity Matrix
    const priceScenarios = [-0.2, -0.1, 0, 0.1, 0.2].map((factor) => {
      const scenarioPrice = Math.round(ppq * (1 + factor));
      const scenarioGross = totalYieldQuintals * scenarioPrice;
      const scenarioNet = scenarioGross - totalCultivationCost;
      const scenarioMargin = scenarioGross > 0 ? ((scenarioNet / scenarioGross) * 100).toFixed(1) : 0;
      return {
        label: factor === 0 ? 'Base Case (₹' + ppq + ')' : `${factor > 0 ? '+' : ''}${factor * 100}% (₹${scenarioPrice})`,
        price: scenarioPrice,
        revenue: scenarioGross,
        netProfit: scenarioNet,
        margin: scenarioMargin,
      };
    });

    return {
      totalArea,
      totalYieldQuintals,
      grossHarvestRevenue,
      costPerAcre,
      totalCultivationCost,
      netOperatingProfit,
      profitMarginPercent,
      costOfProductionPerQtl,
      breakEvenPricePerQtl,
      profitPerQtl,
      returnOnInvestmentPct,
      profitPerAcre,
      costComponents,
      priceScenarios,
    };
  }, [
    acres, yieldPerAcre, pricePerQtl,
    seedCost, fertCost, pestCost, machCost, irriCost, laborCost, transCost
  ]);

  // Comparison Bar Chart Data Across Crops
  const cropComparisonData = useMemo(() => {
    return DEFAULT_CROPS.map((c) => {
      const totalYield = c.defaultAcres * c.defaultYieldPerAcre;
      const rev = totalYield * c.defaultPricePerQtl;
      const totalCostPerAcre = Object.values(c.costs).reduce((acc, v) => acc + v, 0);
      const totalCost = totalCostPerAcre * c.defaultAcres;
      const profit = rev - totalCost;
      return {
        crop: c.name.split(' ')[0],
        revenue: Math.round(rev / 1000), // in ₹ Thousands
        cost: Math.round(totalCost / 1000),
        profit: Math.round(profit / 1000),
      };
    });
  }, []);

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#060b14', color: '#c9d1d9' }}>
      <Sidebar role="FARMER" />

      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        {/* Header */}
        <header
          className="px-6 py-3.5 flex items-center justify-between flex-shrink-0"
          style={{ background: 'rgba(10,22,40,0.85)', borderBottom: '1px solid rgba(0,229,204,0.12)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,229,204,0.12)', border: '1px solid rgba(0,229,204,0.3)' }}
            >
              <PieChart className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-wide uppercase">
                  {t('sidebar.analytics', 'Farm Financial Analytics & Economics')}
                </h1>
                <span className="badge-teal text-2xs uppercase">P&L Intelligence</span>
              </div>
              <p className="text-xs text-slate-400">
                Cost of cultivation (C2), ROI modeling, break-even price calculators, and crop margin comparisons
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab(activeTab === 'economics' ? 'trends' : 'economics')}
              className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <BarChart2 size={14} className="text-teal-400" />
              <span>{activeTab === 'economics' ? 'View Farm Trends & Cash Flow' : 'Open Cultivation Calculator'}</span>
            </button>
            <button
              onClick={() => navigate('/farmer/prices')}
              className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <TrendingUp size={14} />
              <span>Check Live Mandi Rates</span>
            </button>
          </div>
        </header>

        {/* Main Body */}
        <main className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* Top KPI Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="kpi-card" style={{ borderLeft: '3px solid #00e5cc' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">TOTAL HARVEST REVENUE</span>
                <DollarSign className="w-4 h-4 text-teal-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{farmEconomics.grossHarvestRevenue.toLocaleString('en-IN')}
              </div>
              <div className="text-2xs text-teal-300 mt-2 font-mono">
                {farmEconomics.totalYieldQuintals} Qtl across {farmEconomics.totalArea} Acres
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #ff3a5c' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">TOTAL CULTIVATION COST</span>
                <Activity className="w-4 h-4 text-red-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{farmEconomics.totalCultivationCost.toLocaleString('en-IN')}
              </div>
              <div className="text-2xs text-slate-400 mt-2 font-mono">
                ₹{farmEconomics.costPerAcre.toLocaleString('en-IN')} / Acre (C2 Cost)
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #00ff88' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">NET OPERATING PROFIT</span>
                <TrendingUp className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{farmEconomics.netOperatingProfit.toLocaleString('en-IN')}
              </div>
              <div className="text-2xs text-emerald-400 mt-2 font-mono flex items-center gap-1">
                <Sparkles size={11} />
                <span>₹{farmEconomics.profitPerAcre.toLocaleString('en-IN')} / Acre net</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #ffbe0b' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">NET MARGIN & ROI</span>
                <PieChart className="w-4 h-4 text-amber-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {farmEconomics.profitMarginPercent}% <span className="text-xs font-normal text-slate-400">Margin</span>
              </div>
              <div className="text-2xs text-amber-300 mt-2 font-mono">
                ROI: +{farmEconomics.returnOnInvestmentPct}% on capital
              </div>
            </div>
          </div>

          {/* Crop Selector Ribbon */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 border-b border-slate-800">
            {DEFAULT_CROPS.map((c) => (
              <button
                key={c.id}
                onClick={() => handleCropChange(c)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCropId === c.id
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                {c.name} ({c.defaultAcres} Acres)
              </button>
            ))}
          </div>

          {/* TAB 1: INTERACTIVE CULTIVATION COST & P&L CALCULATOR */}
          {activeTab === 'economics' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Input Parameters */}
              <div className="lg:col-span-5 hud-panel p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-teal-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Cultivation Inputs ({currentCrop.name})
                    </h2>
                  </div>
                  <span className="badge-teal text-2xs">Real-Time Math</span>
                </div>

                {/* Acreage & Yield */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Cultivated Acres</span>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={acres}
                      onChange={(e) => setAcres(Math.max(1, parseFloat(e.target.value) || 0))}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-teal-300 rounded"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-2xs uppercase text-slate-400 font-bold block">Yield (Qtl/Acre)</span>
                    <input
                      type="number"
                      min="1"
                      max="500"
                      value={yieldPerAcre}
                      onChange={(e) => setYieldPerAcre(Math.max(1, parseFloat(e.target.value) || 0))}
                      className="input-field text-xs py-1.5 px-2.5 w-full font-bold text-emerald-400 rounded"
                    />
                  </div>
                </div>

                {/* Selling Price */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">Expected Farmgate Price:</span>
                    <span className="font-mono font-bold text-white">₹{pricePerQtl}/Qtl</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="50"
                    value={pricePerQtl}
                    onChange={(e) => setPricePerQtl(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-teal-400"
                  />
                  <div className="flex justify-between text-3xs text-slate-500 font-mono">
                    <span>₹1,000/Qtl</span>
                    <span>MSP: ₹{currentCrop.msp}/Qtl</span>
                    <span>₹15,000/Qtl</span>
                  </div>
                </div>

                {/* Itemized Input Costs per Acre */}
                <div className="border-t border-slate-800 pt-3 space-y-3">
                  <div className="text-2xs uppercase tracking-wider text-slate-400 font-bold">
                    Cost of Cultivation per Acre (₹/Acre)
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div>
                      <span className="text-3xs text-slate-400 block">Certified Seeds</span>
                      <input
                        type="number"
                        value={seedCost}
                        onChange={(e) => setSeedCost(parseFloat(e.target.value) || 0)}
                        className="input-field text-xs py-1 px-2 w-full font-mono rounded"
                      />
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block">Fertilizers & NPK</span>
                      <input
                        type="number"
                        value={fertCost}
                        onChange={(e) => setFertCost(parseFloat(e.target.value) || 0)}
                        className="input-field text-xs py-1 px-2 w-full font-mono rounded"
                      />
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block">Pesticides & Sprays</span>
                      <input
                        type="number"
                        value={pestCost}
                        onChange={(e) => setPestCost(parseFloat(e.target.value) || 0)}
                        className="input-field text-xs py-1 px-2 w-full font-mono rounded"
                      />
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block">Tractor & Implements</span>
                      <input
                        type="number"
                        value={machCost}
                        onChange={(e) => setMachCost(parseFloat(e.target.value) || 0)}
                        className="input-field text-xs py-1 px-2 w-full font-mono rounded"
                      />
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block">Tube-well & Irrigation</span>
                      <input
                        type="number"
                        value={irriCost}
                        onChange={(e) => setIrriCost(parseFloat(e.target.value) || 0)}
                        className="input-field text-xs py-1 px-2 w-full font-mono rounded"
                      />
                    </div>
                    <div>
                      <span className="text-3xs text-slate-400 block">Sowing & Harvest Labor</span>
                      <input
                        type="number"
                        value={laborCost}
                        onChange={(e) => setLaborCost(parseFloat(e.target.value) || 0)}
                        className="input-field text-xs py-1 px-2 w-full font-mono rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Calculated Results & Stress Test */}
              <div className="lg:col-span-7 space-y-5">
                {/* Break-Even & Margin Summary Card */}
                <div className="hud-panel p-5 space-y-4" style={{ borderLeft: '4px solid #00ff88' }}>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div>
                      <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                        Unit Economics & Break-Even Analysis
                      </h2>
                      <p className="text-2xs text-slate-400">Real-time calculations for {currentCrop.name}</p>
                    </div>
                    <span className="badge-teal text-2xs">Profitable Operation</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-3xs uppercase text-slate-400 font-bold">Cost of Production</div>
                      <div className="text-lg font-bold text-white font-mono mt-0.5">
                        ₹{farmEconomics.costOfProductionPerQtl} <span className="text-2xs text-slate-400">/Qtl</span>
                      </div>
                      <div className="text-3xs text-slate-500 mt-1">Break-even selling threshold</div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-3xs uppercase text-slate-400 font-bold">Current Net Margin</div>
                      <div className="text-lg font-bold text-emerald-400 font-mono mt-0.5">
                        +₹{farmEconomics.profitPerQtl} <span className="text-2xs text-emerald-300">/Qtl</span>
                      </div>
                      <div className="text-3xs text-emerald-400 mt-1">
                        {farmEconomics.profitMarginPercent}% Operating Margin
                      </div>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-900 border border-slate-800">
                      <div className="text-3xs uppercase text-slate-400 font-bold">MSP Safety Net</div>
                      <div className="text-lg font-bold text-amber-300 font-mono mt-0.5">
                        ₹{currentCrop.msp} <span className="text-2xs text-slate-400">/Qtl</span>
                      </div>
                      <div className="text-3xs text-slate-400 mt-1">
                        {farmEconomics.costOfProductionPerQtl < currentCrop.msp
                          ? '✅ Cost is below MSP'
                          : '⚠️ Cost exceeds MSP'}
                      </div>
                    </div>
                  </div>

                  {/* Sensitivity & Stress Test Matrix */}
                  <div className="space-y-2 pt-2">
                    <div className="text-2xs uppercase tracking-wider text-slate-400 font-bold">
                      Price Volatility & Sensitivity Stress Test:
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-800 text-2xs uppercase text-slate-500">
                            <th className="py-2 px-3">Price Scenario</th>
                            <th className="py-2 px-3 text-right">Selling Price</th>
                            <th className="py-2 px-3 text-right">Gross Revenue</th>
                            <th className="py-2 px-3 text-right">Net Profit</th>
                            <th className="py-2 px-3 text-center">Margin %</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60 font-mono">
                          {farmEconomics.priceScenarios.map((sc, i) => (
                            <tr
                              key={i}
                              className={sc.price === pricePerQtl ? 'bg-teal-500/10 font-bold' : 'hover:bg-slate-900/50'}
                            >
                              <td className="py-2 px-3 text-slate-300">{sc.label}</td>
                              <td className="py-2 px-3 text-right text-white">₹{sc.price}</td>
                              <td className="py-2 px-3 text-right text-slate-300">₹{sc.revenue.toLocaleString('en-IN')}</td>
                              <td
                                className={`py-2 px-3 text-right ${
                                  sc.netProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
                                }`}
                              >
                                {sc.netProfit >= 0 ? '+' : ''}₹{sc.netProfit.toLocaleString('en-IN')}
                              </td>
                              <td className="py-2 px-3 text-center">
                                <span
                                  className={`px-1.5 py-0.5 rounded text-3xs ${
                                    sc.margin >= 0
                                      ? 'bg-emerald-500/10 text-emerald-400'
                                      : 'bg-red-500/10 text-red-400'
                                  }`}
                                >
                                  {sc.margin}%
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Cost Breakdown Visual Bars */}
                <div className="hud-panel p-5 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                      Input Cost Component Distribution (₹{farmEconomics.costPerAcre.toLocaleString('en-IN')}/Acre)
                    </h3>
                  </div>

                  <div className="space-y-2">
                    {farmEconomics.costComponents.map((comp, idx) => {
                      const pct = farmEconomics.costPerAcre > 0
                        ? ((comp.value / farmEconomics.costPerAcre) * 100).toFixed(1)
                        : 0;
                      return (
                        <div key={idx} className="space-y-1 text-2xs">
                          <div className="flex justify-between">
                            <span className="text-slate-300">{comp.name}</span>
                            <span className="font-mono text-white">
                              ₹{comp.value.toLocaleString('en-IN')} ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className="h-full rounded-full transition-all"
                              style={{ width: `${pct}%`, background: comp.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FARM TRENDS & CASH FLOW CHARTS */}
          {activeTab === 'trends' && (
            <div className="space-y-6">
              {/* Cash Flow Timeline Chart */}
              <div className="hud-panel p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Farm Operating Cash Flow & Net Profit Timeline (₹)
                    </h2>
                    <p className="text-2xs text-slate-400">Monthly revenue vs input expenditure</p>
                  </div>
                  <span className="badge-teal text-2xs">Audited Ledger</span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={historicalCashFlow}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00e5cc" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00e5cc" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="month" stroke="#4a6a8a" fontSize={11} />
                      <YAxis stroke="#4a6a8a" fontSize={11} tickFormatter={(v) => `₹${v / 1000}k`} />
                      <Tooltip
                        contentStyle={{ background: '#0a1628', border: '1px solid #1b3a5c', borderRadius: 8, fontSize: 12 }}
                      />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" name="Gross Revenue" stroke="#00e5cc" fill="url(#colorRev)" />
                      <Area type="monotone" dataKey="netProfit" name="Net Farm Profit" stroke="#00ff88" fill="url(#colorProfit)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Crop Comparison Bar Chart */}
              <div className="hud-panel p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Crop Profitability Comparison (₹ in Thousands)
                    </h2>
                    <p className="text-2xs text-slate-400">Revenue vs Cultivation Cost vs Profit per Crop</p>
                  </div>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={cropComparisonData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                      <XAxis dataKey="crop" stroke="#4a6a8a" fontSize={11} />
                      <YAxis stroke="#4a6a8a" fontSize={11} tickFormatter={(v) => `₹${v}k`} />
                      <Tooltip
                        contentStyle={{ background: '#0a1628', border: '1px solid #1b3a5c', borderRadius: 8, fontSize: 12 }}
                      />
                      <Legend />
                      <Bar dataKey="revenue" name="Revenue (₹k)" fill="#00e5cc" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="cost" name="Input Cost (₹k)" fill="#ff3a5c" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="profit" name="Net Profit (₹k)" fill="#00ff88" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
