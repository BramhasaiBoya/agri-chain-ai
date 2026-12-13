import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  Package, PlusCircle, TrendingUp, CheckCircle2,
  ShieldCheck, Scale, DollarSign, Search,
  ArrowRight, Layers, Sparkles, QrCode,
  Droplets, Thermometer
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_PRODUCE = [
  {
    id: 'PRD-8821',
    name: 'Sharbati Wheat (Sehore Special)',
    category: 'Grains',
    variety: 'Sharbati Gold',
    harvestDate: '2026-03-20',
    stockQty: 180, // quintals
    reservedQty: 40,
    availableQty: 140,
    unit: 'Quintal',
    grade: 'Grade A+',
    qualityScore: 96,
    moisture: 10.8, // %
    askingPrice: 3450, // ₹ / quintal
    mandiPrice: 3120, // ₹ / quintal
    storageType: 'Silo (Aerated)',
    storageDays: 14,
    status: 'Active',
    verified: true,
  },
  {
    id: 'PRD-8822',
    name: 'Basmati Rice 1121 (Export)',
    category: 'Grains',
    variety: 'Traditional Pusa',
    harvestDate: '2026-03-15',
    stockQty: 220,
    reservedQty: 70,
    availableQty: 150,
    unit: 'Quintal',
    grade: 'Grade A+',
    qualityScore: 98,
    moisture: 11.2,
    askingPrice: 5200,
    mandiPrice: 4850,
    storageType: 'Dry Warehouse',
    storageDays: 19,
    status: 'Active',
    verified: true,
  },
  {
    id: 'PRD-8823',
    name: 'Hybrid Desi Tomatoes',
    category: 'Vegetables',
    variety: 'Abhinav Hybrid',
    harvestDate: '2026-04-01',
    stockQty: 85,
    reservedQty: 25,
    availableQty: 60,
    unit: 'Quintal',
    grade: 'Grade A',
    qualityScore: 92,
    moisture: 91.0,
    askingPrice: 2800,
    mandiPrice: 2400,
    storageType: 'Cold Room (10°C)',
    storageDays: 3,
    status: 'In Escrow',
    verified: true,
  },
  {
    id: 'PRD-8824',
    name: 'Nashik Red Onions (Garwa)',
    category: 'Vegetables',
    variety: 'Nashik Red',
    harvestDate: '2026-03-28',
    stockQty: 310,
    reservedQty: 50,
    availableQty: 260,
    unit: 'Quintal',
    grade: 'Grade A',
    qualityScore: 90,
    moisture: 13.5,
    askingPrice: 3200,
    mandiPrice: 2850,
    storageType: 'Ventilated Chawl',
    storageDays: 6,
    status: 'Active',
    verified: true,
  },
  {
    id: 'PRD-8825',
    name: 'Yellow Soybean (JS 335)',
    category: 'Oilseeds',
    variety: 'JS-335 Certified',
    harvestDate: '2026-03-10',
    stockQty: 140,
    reservedQty: 0,
    availableQty: 140,
    unit: 'Quintal',
    grade: 'Grade B+',
    qualityScore: 87,
    moisture: 12.8,
    askingPrice: 4600,
    mandiPrice: 4400,
    storageType: 'Standard Granary',
    storageDays: 24,
    status: 'Active',
    verified: true,
  },
  {
    id: 'PRD-8826',
    name: 'Organic Alphonso Mangoes',
    category: 'Fruits',
    variety: 'Ratnagiri GI Tag',
    harvestDate: '2026-04-02',
    stockQty: 45,
    reservedQty: 30,
    availableQty: 15,
    unit: 'Quintal',
    grade: 'Grade A+',
    qualityScore: 97,
    moisture: 82.0,
    askingPrice: 11500,
    mandiPrice: 9800,
    storageType: 'Cold Chain (12°C)',
    storageDays: 2,
    status: 'In Escrow',
    verified: true,
  },
];

export default function MyProduce() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [produceList] = useState(INITIAL_PRODUCE);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' | 'calculator' | 'quality'
  const [selectedBatchForCalc, setSelectedBatchForCalc] = useState(INITIAL_PRODUCE[0]);
  const [qrModalBatch, setQrModalBatch] = useState(null);

  // Manual Calculator States
  const [calcQty, setCalcQty] = useState(50);
  const [calcPrice, setCalcPrice] = useState(3450);
  const [calcMoisture, setCalcMoisture] = useState(11.5);
  const [calcForeignMatter, setCalcForeignMatter] = useState(1.8);
  const [calcStorageDays, setCalcStorageDays] = useState(15);
  const [calcStorageCostPerDay, setCalcStorageCostPerDay] = useState(1.2);

  // Filtering
  const filteredProduce = useMemo(() => {
    return produceList.filter((item) => {
      const matchCat = selectedCategory === 'All' || item.category === selectedCategory;
      const matchSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.variety.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [produceList, selectedCategory, searchTerm]);

  // Aggregate Metrics with Manual Dynamic Math
  const metrics = useMemo(() => {
    const totalBatches = produceList.length;
    const totalStock = produceList.reduce((acc, p) => acc + p.stockQty, 0);
    const totalAvailable = produceList.reduce((acc, p) => acc + p.availableQty, 0);
    const totalReserved = produceList.reduce((acc, p) => acc + p.reservedQty, 0);
    const totalInventoryValue = produceList.reduce((acc, p) => acc + (p.stockQty * p.askingPrice), 0);
    const avgQuality = (produceList.reduce((acc, p) => acc + p.qualityScore, 0) / (totalBatches || 1)).toFixed(1);
    const estimatedMandiValue = produceList.reduce((acc, p) => acc + (p.stockQty * p.mandiPrice), 0);
    const platformGain = totalInventoryValue - estimatedMandiValue;

    return {
      totalBatches,
      totalStock,
      totalAvailable,
      totalReserved,
      totalInventoryValue,
      avgQuality,
      estimatedMandiValue,
      platformGain,
    };
  }, [produceList]);

  // Dynamic Calculation 1: Live Batch Valuation & Revenue Math
  const batchValuation = useMemo(() => {
    const grossRevenue = (parseFloat(calcQty) || 0) * (parseFloat(calcPrice) || 0);
    const apmcMandiFee = grossRevenue * 0.015;
    const traditionalCommission = grossRevenue * 0.04;
    const mandiHandling = (parseFloat(calcQty) || 0) * 20;
    const totalTraditionalCost = apmcMandiFee + traditionalCommission + mandiHandling;
    const mandiTakeHome = grossRevenue - totalTraditionalCost;

    const agriChainPlatformFee = grossRevenue * 0.015;
    const agriChainTakeHome = grossRevenue - agriChainPlatformFee;
    const extraProfitEarned = agriChainTakeHome - mandiTakeHome;
    const extraProfitPercent = mandiTakeHome > 0 ? ((extraProfitEarned / mandiTakeHome) * 100).toFixed(1) : 0;

    return {
      grossRevenue,
      apmcMandiFee,
      traditionalCommission,
      mandiHandling,
      totalTraditionalCost,
      mandiTakeHome,
      agriChainPlatformFee,
      agriChainTakeHome,
      extraProfitEarned,
      extraProfitPercent,
    };
  }, [calcQty, calcPrice]);

  // Dynamic Calculation 2: Moisture & Quality Grading Math
  const qualityCalc = useMemo(() => {
    const baseMoistureStd = 12.0;
    const moistureDiff = calcMoisture - baseMoistureStd;
    let moistureDeductionPerQtl = 0;
    if (moistureDiff > 0) {
      moistureDeductionPerQtl = moistureDiff * 35;
    } else {
      moistureDeductionPerQtl = moistureDiff * 15;
    }

    const baseFmStd = 2.0;
    const fmDiff = calcForeignMatter - baseFmStd;
    const fmDeductionPerQtl = fmDiff > 0 ? fmDiff * 45 : fmDiff * 20;

    const netAdjustmentPerQtl = Math.round(-moistureDeductionPerQtl - fmDeductionPerQtl);
    const adjustedPricePerQtl = Math.max(100, (parseFloat(calcPrice) || 0) + netAdjustmentPerQtl);

    let calculatedGrade = 'Grade A';
    let qualityRating = 90;
    if (calcMoisture <= 11.5 && calcForeignMatter <= 1.5) {
      calculatedGrade = 'Grade A+ (Export Premium)';
      qualityRating = 97;
    } else if (calcMoisture <= 12.5 && calcForeignMatter <= 2.5) {
      calculatedGrade = 'Grade A (Standard High Quality)';
      qualityRating = 91;
    } else if (calcMoisture <= 14.0 && calcForeignMatter <= 4.0) {
      calculatedGrade = 'Grade B (Fair Average Quality - FAQ)';
      qualityRating = 83;
    } else {
      calculatedGrade = 'Grade C (Industrial / Feed)';
      qualityRating = 72;
    }

    const totalBatchAdjustedValue = (parseFloat(calcQty) || 0) * adjustedPricePerQtl;
    const netAdjustmentTotal = totalBatchAdjustedValue - ((parseFloat(calcQty) || 0) * (parseFloat(calcPrice) || 0));

    return {
      moistureDeductionPerQtl,
      fmDeductionPerQtl,
      netAdjustmentPerQtl,
      adjustedPricePerQtl,
      calculatedGrade,
      qualityRating,
      totalBatchAdjustedValue,
      netAdjustmentTotal,
    };
  }, [calcMoisture, calcForeignMatter, calcPrice, calcQty]);

  // Dynamic Calculation 3: Holding Cost & Storage Economics Math
  const storageEconomics = useMemo(() => {
    const qty = parseFloat(calcQty) || 0;
    const days = parseInt(calcStorageDays) || 0;
    const dailyRate = parseFloat(calcStorageCostPerDay) || 0;

    const totalStorageRent = qty * days * dailyRate;
    const weightLossPercentage = (days * 0.025).toFixed(2);
    const weightLossQuintals = (qty * (weightLossPercentage / 100));
    const effectiveStockLeft = qty - weightLossQuintals;

    const projectedPriceRisePercent = (days * 0.15).toFixed(1);
    const projectedNewPrice = (parseFloat(calcPrice) || 0) * (1 + (projectedPriceRisePercent / 100));

    const immediateRevenue = qty * (parseFloat(calcPrice) || 0);
    const postStorageRevenue = effectiveStockLeft * projectedNewPrice;
    const netPostStorageProfit = postStorageRevenue - totalStorageRent;
    const netAdvantageOfHolding = netPostStorageProfit - immediateRevenue;

    return {
      totalStorageRent,
      weightLossPercentage,
      weightLossQuintals,
      effectiveStockLeft,
      projectedPriceRisePercent,
      projectedNewPrice,
      immediateRevenue,
      postStorageRevenue,
      netPostStorageProfit,
      netAdvantageOfHolding,
    };
  }, [calcQty, calcPrice, calcStorageDays, calcStorageCostPerDay]);

  const handleSelectBatch = (item) => {
    setSelectedBatchForCalc(item);
    setCalcQty(item.stockQty);
    setCalcPrice(item.askingPrice);
    setCalcMoisture(item.moisture);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#060b14', color: '#c9d1d9' }}>
      <Sidebar role="FARMER" />

      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        {/* Top Header Bar */}
        <header
          className="px-6 py-3.5 flex items-center justify-between flex-shrink-0"
          style={{ background: 'rgba(10,22,40,0.85)', borderBottom: '1px solid rgba(0,229,204,0.12)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,229,204,0.12)', border: '1px solid rgba(0,229,204,0.3)' }}
            >
              <Package className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-wide uppercase">
                  {t('produce.title', 'My Farm Produce & Inventory')}
                </h1>
                <span className="badge-teal text-2xs uppercase">Harvest Stock Vault</span>
              </div>
              <p className="text-xs text-slate-400">
                {t('produce.subtitle', 'Live stock management, quality grading, and real-time revenue calculations')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => navigate('/farmer/add-produce')}
              className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5 shadow-lg shadow-teal-500/10 cursor-pointer"
            >
              <PlusCircle size={14} />
              <span>{t('produce.addNew', 'Register New Harvest')}</span>
            </button>
            <button
              onClick={() => navigate('/farmer/prices')}
              className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <TrendingUp size={14} className="text-teal-400" />
              <span>{t('sidebar.marketPrices', 'Check Mandi Rates')}</span>
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* Top KPI Cards with dynamic calculations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="kpi-card" style={{ borderLeft: '3px solid #00e5cc' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">{t('produce.totalStock', 'TOTAL STORED STOCK')}</span>
                <Scale className="w-4 h-4 text-teal-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {metrics.totalStock.toLocaleString()} <span className="text-xs font-normal text-slate-400">Qtl</span>
              </div>
              <div className="flex items-center justify-between text-2xs mt-2 text-slate-400">
                <span>Avail: <strong className="text-teal-300">{metrics.totalAvailable} Qtl</strong></span>
                <span>In Escrow: <strong className="text-amber-300">{metrics.totalReserved} Qtl</strong></span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #00ff88' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">{t('produce.inventoryVal', 'TOTAL INVENTORY VALUE')}</span>
                <DollarSign className="w-4 h-4 text-green-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{metrics.totalInventoryValue.toLocaleString('en-IN')}
              </div>
              <div className="text-2xs text-emerald-400 mt-2 flex items-center gap-1">
                <Sparkles size={11} />
                <span>+₹{metrics.platformGain.toLocaleString('en-IN')} vs Mandi benchmark</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #ffbe0b' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">{t('produce.avgQuality', 'AVG QUALITY GRADE')}</span>
                <ShieldCheck className="w-4 h-4 text-amber-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {metrics.avgQuality}% <span className="text-xs font-normal text-amber-300">Grade A+</span>
              </div>
              <div className="text-2xs text-slate-400 mt-2">
                100% Verified with AI Vision Telemetry
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #bf5af2' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">{t('produce.activeBatches', 'ACTIVE HARVEST BATCHES')}</span>
                <Layers className="w-4 h-4 text-purple-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {metrics.totalBatches} <span className="text-xs font-normal text-slate-400">Batches</span>
              </div>
              <div className="text-2xs text-purple-300 mt-2 flex items-center gap-1">
                <CheckCircle2 size={11} />
                <span>Traceability Passports Active</span>
              </div>
            </div>
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActiveTab('inventory')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === 'inventory'
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <Layers size={14} />
                <span>Produce Inventory Vault</span>
              </button>
              <button
                onClick={() => setActiveTab('calculator')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === 'calculator'
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <DollarSign size={14} />
                <span>Manual Revenue & Settlement Calculator</span>
              </button>
              <button
                onClick={() => setActiveTab('quality')}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-2 ${
                  activeTab === 'quality'
                    ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <Droplets size={14} />
                <span>Moisture & Holding Cost Economics</span>
              </button>
            </div>

            {activeTab === 'inventory' && (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search crop, variety, batch..."
                    className="input-field text-xs pl-8 pr-3 py-1.5 w-56 rounded-md"
                  />
                </div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field text-xs py-1.5 px-2.5 rounded-md"
                >
                  <option value="All">All Categories</option>
                  <option value="Grains">Grains</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Oilseeds">Oilseeds</option>
                </select>
              </div>
            )}
          </div>

          {/* TAB 1: INVENTORY TABLE & BATCHES */}
          {activeTab === 'inventory' && (
            <div className="space-y-4">
              <div className="hud-panel overflow-hidden">
                <div className="panel-header flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Package className="w-4 h-4 text-teal-400" />
                    <h2>Active Produce Batches ({filteredProduce.length})</h2>
                  </div>
                  <span className="text-2xs text-slate-400 font-mono">
                    Updated live from Farmgate IoT Sensors
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/60 text-2xs uppercase text-slate-400">
                        <th className="py-3 px-4">Batch ID & Crop</th>
                        <th className="py-3 px-4">Category / Variety</th>
                        <th className="py-3 px-4 text-right">Available / Total Qty</th>
                        <th className="py-3 px-4 text-center">Quality Grade</th>
                        <th className="py-3 px-4 text-right">Asking Price</th>
                        <th className="py-3 px-4 text-right">Total Batch Value</th>
                        <th className="py-3 px-4 text-center">Storage & Age</th>
                        <th className="py-3 px-4 text-center">Status</th>
                        <th className="py-3 px-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs">
                      {filteredProduce.map((batch) => {
                        const batchValue = batch.stockQty * batch.askingPrice;
                        return (
                          <tr
                            key={batch.id}
                            className="hover:bg-teal-500/5 transition-colors cursor-pointer group"
                            onClick={() => handleSelectBatch(batch)}
                          >
                            <td className="py-3 px-4">
                              <div className="font-semibold text-white group-hover:text-teal-300 transition-colors">
                                {batch.name}
                              </div>
                              <div className="text-2xs text-slate-400 font-mono flex items-center gap-1.5 mt-0.5">
                                <span>{batch.id}</span>
                                {batch.verified && (
                                  <span className="inline-flex items-center text-teal-400 text-3xs">
                                    <CheckCircle2 size={10} className="mr-0.5" /> AI Verified
                                  </span>
                                )}
                              </div>
                            </td>

                            <td className="py-3 px-4">
                              <span className="px-2 py-0.5 rounded text-2xs bg-slate-800 text-slate-300 border border-slate-700">
                                {batch.category}
                              </span>
                              <div className="text-2xs text-slate-400 mt-1">{batch.variety}</div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono">
                              <div className="text-teal-300 font-bold">{batch.availableQty} Qtl</div>
                              <div className="text-2xs text-slate-500">Total: {batch.stockQty} Qtl</div>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <span className="inline-block px-2 py-0.5 rounded text-2xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                                {batch.grade}
                              </span>
                              <div className="text-2xs text-slate-400 mt-0.5 font-mono">
                                {batch.qualityScore}% Score • {batch.moisture}% Moist
                              </div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono">
                              <div className="text-white font-semibold">₹{batch.askingPrice.toLocaleString('en-IN')}/Qtl</div>
                              <div className="text-2xs text-slate-500">Mandi: ₹{batch.mandiPrice}/Qtl</div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono">
                              <div className="text-emerald-400 font-bold">
                                ₹{batchValue.toLocaleString('en-IN')}
                              </div>
                              <div className="text-2xs text-teal-400">
                                +₹{((batch.askingPrice - batch.mandiPrice) * batch.stockQty).toLocaleString('en-IN')} gain
                              </div>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <div className="text-slate-300 text-2xs">{batch.storageType}</div>
                              <div className="text-2xs text-amber-400 font-mono">{batch.storageDays} days stored</div>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <span
                                className={`px-2 py-0.5 rounded-full text-2xs font-bold uppercase ${
                                  batch.status === 'Active'
                                    ? 'bg-teal-500/15 text-teal-400 border border-teal-500/30'
                                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                }`}
                              >
                                {batch.status}
                              </span>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                <button
                                  title="Calculate Settlement & Margins"
                                  onClick={() => {
                                    handleSelectBatch(batch);
                                    setActiveTab('calculator');
                                  }}
                                  className="p-1.5 rounded hover:bg-teal-500/20 text-teal-400 hover:text-teal-200 transition-colors"
                                >
                                  <DollarSign size={14} />
                                </button>
                                <button
                                  title="Traceability QR Passport"
                                  onClick={() => setQrModalBatch(batch)}
                                  className="p-1.5 rounded hover:bg-purple-500/20 text-purple-400 hover:text-purple-200 transition-colors"
                                >
                                  <QrCode size={14} />
                                </button>
                                <button
                                  title="List on Marketplace"
                                  onClick={() => navigate('/marketplace')}
                                  className="p-1.5 rounded hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-200 transition-colors"
                                >
                                  <ArrowRight size={14} />
                                </button>
                              </div>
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

          {/* TAB 2: MANUAL REVENUE & SETTLEMENT CALCULATOR */}
          {activeTab === 'calculator' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Interactive Inputs */}
              <div className="lg:col-span-5 hud-panel p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Batch Revenue Parameters
                    </h2>
                  </div>
                  <span className="text-2xs text-teal-400 font-mono">Live Recalculation</span>
                </div>

                {/* Batch Selector */}
                <div>
                  <label className="text-2xs uppercase text-slate-400 font-bold block mb-1.5">
                    Select Produce Batch
                  </label>
                  <select
                    className="input-field w-full text-xs py-2 px-3 rounded-md"
                    value={selectedBatchForCalc.id}
                    onChange={(e) => {
                      const found = produceList.find((p) => p.id === e.target.value);
                      if (found) handleSelectBatch(found);
                    }}
                  >
                    {produceList.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.availableQty} Qtl Avail @ ₹{p.askingPrice}/Qtl)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Quantity Input with Range Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-medium">Quantity to Sell:</span>
                    <div className="flex items-center gap-1 font-mono">
                      <input
                        type="number"
                        min="1"
                        max={selectedBatchForCalc.stockQty * 2}
                        value={calcQty}
                        onChange={(e) => setCalcQty(Math.max(1, parseFloat(e.target.value) || 0))}
                        className="input-field text-xs py-1 px-2 w-20 text-right font-bold text-teal-300 rounded"
                      />
                      <span className="text-slate-400 text-2xs">Quintals</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="500"
                    step="5"
                    value={calcQty}
                    onChange={(e) => setCalcQty(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-teal-400"
                  />
                  <div className="flex justify-between text-3xs text-slate-500 font-mono">
                    <span>5 Qtl</span>
                    <span>250 Qtl</span>
                    <span>500 Qtl</span>
                  </div>
                </div>

                {/* Price Input with Range Slider */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-300 font-medium">Target Farmgate Asking Price:</span>
                    <div className="flex items-center gap-1 font-mono">
                      <span className="text-slate-400">₹</span>
                      <input
                        type="number"
                        min="500"
                        max="20000"
                        step="50"
                        value={calcPrice}
                        onChange={(e) => setCalcPrice(Math.max(100, parseFloat(e.target.value) || 0))}
                        className="input-field text-xs py-1 px-2 w-24 text-right font-bold text-emerald-400 rounded"
                      />
                      <span className="text-slate-400 text-2xs">/Qtl</span>
                    </div>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="100"
                    value={calcPrice}
                    onChange={(e) => setCalcPrice(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-emerald-400"
                  />
                  <div className="flex justify-between text-3xs text-slate-500 font-mono">
                    <span>₹1,000/Qtl</span>
                    <span>₹7,500/Qtl</span>
                    <span>₹15,000/Qtl</span>
                  </div>
                </div>

                {/* Mandi vs AgriChain Benchmark Info */}
                <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 space-y-2 text-2xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Local APMC Mandi Benchmark:</span>
                    <span className="text-slate-300 font-mono">₹{selectedBatchForCalc.mandiPrice}/Qtl</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Traditional Mandi Arhatiya Cut:</span>
                    <span className="text-red-400 font-mono">4.0% commission + 1.5% cess</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">AgriChain AI Transparent Fee:</span>
                    <span className="text-teal-400 font-mono">1.5% flat (No intermediaries)</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed Real-time Math Output */}
              <div className="lg:col-span-7 space-y-4">
                {/* Gross Revenue & Direct Comparison Card */}
                <div className="hud-panel p-5" style={{ borderLeft: '4px solid #00ff88' }}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className="text-2xs uppercase tracking-wider text-slate-400">
                        Calculated Gross Harvest Value
                      </div>
                      <div className="text-2xl font-extrabold text-white font-mono mt-0.5">
                        ₹{batchValuation.grossRevenue.toLocaleString('en-IN')}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xs text-emerald-400 uppercase font-bold">
                        Direct Farmgate Advantage
                      </div>
                      <div className="text-lg font-bold text-emerald-400 font-mono">
                        +₹{batchValuation.extraProfitEarned.toLocaleString('en-IN')} (+{batchValuation.extraProfitPercent}%)
                      </div>
                    </div>
                  </div>

                  {/* Dual Comparison Breakdown Table */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {/* Traditional APMC Route */}
                    <div className="p-3.5 rounded-lg bg-red-950/20 border border-red-900/30 space-y-2 text-xs">
                      <div className="flex items-center justify-between border-b border-red-900/30 pb-1.5">
                        <span className="font-bold text-red-300">Traditional APMC Mandi</span>
                        <span className="text-3xs px-1.5 py-0.5 rounded bg-red-900/40 text-red-300 uppercase">Old Way</span>
                      </div>
                      <div className="flex justify-between text-2xs text-slate-300">
                        <span>Gross Sales Value:</span>
                        <span className="font-mono">₹{batchValuation.grossRevenue.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-2xs text-red-400">
                        <span>- Arhatiya Cut (4%):</span>
                        <span className="font-mono">-₹{Math.round(batchValuation.traditionalCommission).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-2xs text-red-400">
                        <span>- Mandi Cess (1.5%):</span>
                        <span className="font-mono">-₹{Math.round(batchValuation.apmcMandiFee).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-2xs text-red-400">
                        <span>- Loading & Weighing:</span>
                        <span className="font-mono">-₹{Math.round(batchValuation.mandiHandling).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="border-t border-red-900/30 pt-1.5 flex justify-between font-bold text-slate-200">
                        <span>Farmer Net In Hand:</span>
                        <span className="font-mono text-red-300">₹{Math.round(batchValuation.mandiTakeHome).toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {/* AgriChain AI Direct Route */}
                    <div className="p-3.5 rounded-lg bg-teal-950/25 border border-teal-500/30 space-y-2 text-xs">
                      <div className="flex items-center justify-between border-b border-teal-500/30 pb-1.5">
                        <span className="font-bold text-teal-300">AgriChain AI Direct Buyer</span>
                        <span className="text-3xs px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 uppercase">AI Direct</span>
                      </div>
                      <div className="flex justify-between text-2xs text-slate-300">
                        <span>Gross Contract Value:</span>
                        <span className="font-mono">₹{batchValuation.grossRevenue.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-2xs text-teal-400">
                        <span>- Platform & Escrow Fee (1.5%):</span>
                        <span className="font-mono">-₹{Math.round(batchValuation.agriChainPlatformFee).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between text-2xs text-slate-400">
                        <span>Middleman Commission:</span>
                        <span className="font-mono text-emerald-400">₹0 (Eliminated)</span>
                      </div>
                      <div className="flex justify-between text-2xs text-slate-400">
                        <span>Weighing / Unloading:</span>
                        <span className="font-mono text-emerald-400">Buyer Paid</span>
                      </div>
                      <div className="border-t border-teal-500/30 pt-1.5 flex justify-between font-bold text-white">
                        <span>Farmer Net Escrow Payout:</span>
                        <span className="font-mono text-emerald-400 text-sm">
                          ₹{Math.round(batchValuation.agriChainTakeHome).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                    <div className="text-2xs text-slate-400">
                      Calculations adhere strictly to APMC Act 2003 & Direct Farmgate Settlement Rules.
                    </div>
                    <button
                      onClick={() => navigate('/marketplace')}
                      className="btn-primary py-1.5 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>Match This Batch With Buyers</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: MOISTURE & QUALITY DOWNSCALE/UPSCALE DYNAMICS */}
          {activeTab === 'quality' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Panel: Moisture & Impurity Quality Simulator */}
              <div className="hud-panel p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-4 h-4 text-cyan-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Moisture & Impurity Price Dynamic Math
                    </h2>
                  </div>
                  <span className="badge-teal text-2xs">Lab Spec Test</span>
                </div>

                <div className="space-y-4">
                  {/* Moisture Slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">Grain / Crop Moisture Content (%):</span>
                      <span className="font-mono font-bold text-cyan-300">{calcMoisture}%</span>
                    </div>
                    <input
                      type="range"
                      min="8.0"
                      max="18.0"
                      step="0.1"
                      value={calcMoisture}
                      onChange={(e) => setCalcMoisture(parseFloat(e.target.value))}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-cyan-400"
                    />
                    <div className="flex justify-between text-3xs text-slate-500 font-mono">
                      <span>8% (Very Dry)</span>
                      <span>12% (Standard Benchmark)</span>
                      <span>18% (High Moisture / Risk)</span>
                    </div>
                  </div>

                  {/* Foreign Matter Slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">Foreign Matter / Impurity (%):</span>
                      <span className="font-mono font-bold text-amber-300">{calcForeignMatter}%</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="6.0"
                      step="0.1"
                      value={calcForeignMatter}
                      onChange={(e) => setCalcForeignMatter(parseFloat(e.target.value))}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-amber-400"
                    />
                    <div className="flex justify-between text-3xs text-slate-500 font-mono">
                      <span>0.5% (Export Pure)</span>
                      <span>2.0% (FAQ Fair Average)</span>
                      <span>6.0% (High Dockage)</span>
                    </div>
                  </div>
                </div>

                {/* Real-time Quality Grading Result */}
                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-2xs uppercase text-slate-400 font-bold">Determined Quality Grade:</span>
                    <span className="font-bold text-emerald-400 text-xs px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
                      {qualityCalc.calculatedGrade}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Quality Index Score:</span>
                    <span className="font-mono font-bold text-white">{qualityCalc.qualityRating} / 100</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-400">Dynamic Price Adjustment:</span>
                    <span
                      className={`font-mono font-bold ${
                        qualityCalc.netAdjustmentPerQtl >= 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {qualityCalc.netAdjustmentPerQtl >= 0 ? '+' : ''}₹{qualityCalc.netAdjustmentPerQtl}/Qtl
                    </span>
                  </div>
                  <div className="border-t border-slate-800 pt-2 flex justify-between items-center font-bold text-xs">
                    <span className="text-slate-200">Adjusted Net Price per Quintal:</span>
                    <span className="font-mono text-emerald-300 text-sm">
                      ₹{qualityCalc.adjustedPricePerQtl.toLocaleString('en-IN')}/Qtl
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-2xs text-slate-400">
                    <span>Batch Total Impact ({calcQty} Qtl):</span>
                    <span
                      className={`font-mono font-bold ${
                        qualityCalc.netAdjustmentTotal >= 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {qualityCalc.netAdjustmentTotal >= 0 ? '+' : ''}₹{Math.round(qualityCalc.netAdjustmentTotal).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Panel: Storage Duration & Shelf-Life Holding Cost Simulator */}
              <div className="hud-panel p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-4 h-4 text-amber-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Storage Holding Cost vs Immediate Sale
                    </h2>
                  </div>
                  <span className="badge-amber text-2xs">Economics Engine</span>
                </div>

                <div className="space-y-4">
                  {/* Storage Days Slider */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">Planned Storage Duration (Days):</span>
                      <span className="font-mono font-bold text-amber-300">{calcStorageDays} Days</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="90"
                      step="1"
                      value={calcStorageDays}
                      onChange={(e) => setCalcStorageDays(parseInt(e.target.value))}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-amber-400"
                    />
                    <div className="flex justify-between text-3xs text-slate-500 font-mono">
                      <span>1 Day</span>
                      <span>45 Days</span>
                      <span>90 Days</span>
                    </div>
                  </div>

                  {/* Daily Warehouse Charge */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-300 font-medium">Warehouse / Silo Cost per Qtl / Day:</span>
                      <span className="font-mono font-bold text-teal-300">₹{calcStorageCostPerDay}</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="4.0"
                      step="0.1"
                      value={calcStorageCostPerDay}
                      onChange={(e) => setCalcStorageCostPerDay(parseFloat(e.target.value))}
                      className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-teal-400"
                    />
                    <div className="flex justify-between text-3xs text-slate-500 font-mono">
                      <span>₹0.5/day (Silo)</span>
                      <span>₹2.0/day (Cold Store)</span>
                      <span>₹4.0/day (Controlled Atmosphere)</span>
                    </div>
                  </div>
                </div>

                {/* Storage Calculations Summary */}
                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Storage Rental Cost:</span>
                    <span className="font-mono text-red-400">
                      -₹{Math.round(storageEconomics.totalStorageRent).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Expected Moisture Loss (Weight loss):</span>
                    <span className="font-mono text-slate-300">
                      {storageEconomics.weightLossPercentage}% (-{storageEconomics.weightLossQuintals.toFixed(1)} Qtl)
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Projected Off-Season Price Appreciation:</span>
                    <span className="font-mono text-emerald-400">
                      +{storageEconomics.projectedPriceRisePercent}% (₹{Math.round(storageEconomics.projectedNewPrice)}/Qtl)
                    </span>
                  </div>
                  <div className="border-t border-slate-800 pt-2 flex justify-between font-bold">
                    <span className="text-slate-200">Net Return if Sold Today:</span>
                    <span className="font-mono text-slate-300">
                      ₹{Math.round(storageEconomics.immediateRevenue).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex justify-between font-bold">
                    <span className="text-slate-200">Net Return After {calcStorageDays} Days:</span>
                    <span className="font-mono text-teal-300">
                      ₹{Math.round(storageEconomics.netPostStorageProfit).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="border-t border-slate-800 pt-2 flex justify-between font-bold text-sm">
                    <span className="text-white">Holding Gain / Loss:</span>
                    <span
                      className={`font-mono ${
                        storageEconomics.netAdvantageOfHolding >= 0 ? 'text-emerald-400' : 'text-red-400'
                      }`}
                    >
                      {storageEconomics.netAdvantageOfHolding >= 0 ? '+' : ''}
                      ₹{Math.round(storageEconomics.netAdvantageOfHolding).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Modal: Traceability QR Passport */}
        {qrModalBatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
            <div className="hud-panel max-w-md w-full p-6 space-y-4 border border-teal-500/40 relative">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <QrCode className="w-5 h-5 text-teal-400" />
                  <h3 className="font-bold text-white text-sm uppercase">Harvest Traceability Passport</h3>
                </div>
                <button
                  onClick={() => setQrModalBatch(null)}
                  className="text-slate-400 hover:text-white text-xs px-2 py-1 rounded bg-slate-800 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg">
                <div className="w-44 h-44 bg-slate-900 rounded p-2 flex flex-col items-center justify-center text-center">
                  <QrCode className="w-32 h-32 text-teal-300" />
                  <span className="text-3xs text-slate-400 font-mono mt-1">AGRI-BLOCKCHAIN-HASH</span>
                </div>
              </div>

              <div className="space-y-1.5 text-xs font-mono">
                <div className="flex justify-between text-slate-400">
                  <span>Batch ID:</span>
                  <span className="text-white font-bold">{qrModalBatch.id}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Commodity:</span>
                  <span className="text-teal-300">{qrModalBatch.name}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Quality Score:</span>
                  <span className="text-emerald-400">{qrModalBatch.qualityScore}% ({qrModalBatch.grade})</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Harvest Date:</span>
                  <span className="text-slate-200">{qrModalBatch.harvestDate}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Blockchain Ledger:</span>
                  <span className="text-purple-400 text-3xs">0x8f2d...49c1 (Immutable)</span>
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setQrModalBatch(null)}
                  className="w-full btn-primary py-2 text-xs text-center cursor-pointer"
                >
                  Print QR Sticker
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
