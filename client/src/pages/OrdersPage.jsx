import React, { useState, useMemo } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  ShoppingCart, Package, Truck, ShieldCheck, CheckCircle2,
  Clock, Download, FileText,
  DollarSign, MapPin, Search,
  Sparkles, Navigation
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const INITIAL_ORDERS = [
  {
    id: 'ORD-2026-9811',
    buyer: 'ITC Agro Procurement Ltd',
    buyerHub: 'Bhopal Central Hub, MP',
    farmer: 'Ramesh Sonawane (You)',
    farmerLoc: 'Sehore District, MP',
    commodity: 'Sharbati Wheat (Sehore Special)',
    category: 'Grains',
    grade: 'Grade A+ (96% Purity)',
    qty: 120, // Quintals
    unitPrice: 3450, // ₹/Qtl
    distanceKm: 78,
    freightRateKm: 24, // ₹/km
    status: 'In Transit',
    escrowStatus: 'Locked in Smart Contract',
    truckNo: 'MP-04-HE-4921',
    driverName: 'Gurpreet Singh',
    driverPhone: '+91 98260 41289',
    coldChainTemp: '22°C (Ambient Monitored)',
    eta: 'Today, 04:30 PM',
    orderDate: '2026-04-02',
    deliveryDate: '2026-04-04',
  },
  {
    id: 'ORD-2026-9812',
    buyer: 'Reliance Retail Fresh Hub',
    buyerHub: 'Ghazipur Logistics Hub, Delhi',
    farmer: 'Ramesh Sonawane (You)',
    farmerLoc: 'Karnal Belt, Haryana',
    commodity: 'Basmati Rice 1121 (Export Grade)',
    category: 'Grains',
    grade: 'Grade A+ (98% Purity)',
    qty: 85,
    unitPrice: 5200,
    distanceKm: 145,
    freightRateKm: 28,
    status: 'Quality Verified',
    escrowStatus: 'Escrow Funded (100%)',
    truckNo: 'HR-45-AT-9022',
    driverName: 'Satnam Ram',
    driverPhone: '+91 94160 33810',
    coldChainTemp: '20°C (Dry Air Monitored)',
    eta: 'Tomorrow, 10:00 AM',
    orderDate: '2026-04-03',
    deliveryDate: '2026-04-05',
  },
  {
    id: 'ORD-2026-9813',
    buyer: 'BigBasket Wholesale Distribution',
    buyerHub: 'Whitefield Mega Distribution, Bengaluru',
    farmer: 'Ramesh Sonawane (You)',
    farmerLoc: 'Kolar Farm Cluster, Karnataka',
    commodity: 'Hybrid Desi Tomatoes',
    category: 'Vegetables',
    grade: 'Grade A (92% Crispness)',
    qty: 45,
    unitPrice: 2800,
    distanceKm: 62,
    freightRateKm: 32,
    status: 'In Transit',
    escrowStatus: 'Locked in Smart Contract',
    truckNo: 'KA-07-M-5514',
    driverName: 'Manjunath Gowda',
    driverPhone: '+91 97401 22894',
    coldChainTemp: '8.4°C (Reefer Active)',
    eta: 'Today, 06:15 PM',
    orderDate: '2026-04-03',
    deliveryDate: '2026-04-04',
  },
  {
    id: 'ORD-2026-9814',
    buyer: 'Ninjacart Agro Direct',
    buyerHub: 'Vashi APMC Sector 19, Navi Mumbai',
    farmer: 'Ramesh Sonawane (You)',
    farmerLoc: 'Pimpalgaon, Nashik, MH',
    commodity: 'Nashik Red Onions (Garwa)',
    category: 'Vegetables',
    grade: 'Grade A (90% Size 55mm+)',
    qty: 160,
    unitPrice: 3200,
    distanceKm: 185,
    freightRateKm: 26,
    status: 'Paid Out',
    escrowStatus: 'Released to Farmer Account',
    truckNo: 'MH-15-EG-8140',
    driverName: 'Dnyaneshwar Shinde',
    driverPhone: '+91 98224 55912',
    coldChainTemp: 'Ventilated Open',
    eta: 'Delivered & Settled',
    orderDate: '2026-03-29',
    deliveryDate: '2026-03-31',
  },
  {
    id: 'ORD-2026-9815',
    buyer: "Nature's Basket Gourmet Chain",
    buyerHub: 'Bandra West Flagship, Mumbai',
    farmer: 'Ramesh Sonawane (You)',
    farmerLoc: 'Ratnagiri Coast, MH',
    commodity: 'Organic Alphonso Mangoes (GI Tag)',
    category: 'Fruits',
    grade: 'Grade A+ (Export 250g+)',
    qty: 30,
    unitPrice: 11500,
    distanceKm: 320,
    freightRateKm: 35,
    status: 'In Escrow',
    escrowStatus: 'Buyer Deposit Confirmed',
    truckNo: 'MH-08-Q-7720',
    driverName: 'Sachin Parab',
    driverPhone: '+91 91580 44299',
    coldChainTemp: '12.0°C (Active Reefer)',
    eta: '05 Apr, 11:30 AM',
    orderDate: '2026-04-03',
    deliveryDate: '2026-04-05',
  },
  {
    id: 'ORD-2026-9816',
    buyer: 'Adani Wilmar Edible Oils Hub',
    buyerHub: 'Kandla Processing Plant, Gujarat',
    farmer: 'Ramesh Sonawane (You)',
    farmerLoc: 'Indore Malwa Belt, MP',
    commodity: 'Yellow Soybean (JS 335)',
    category: 'Oilseeds',
    grade: 'Grade B+ (87% Oil Index)',
    qty: 140,
    unitPrice: 4600,
    distanceKm: 420,
    freightRateKm: 25,
    status: 'Delivered',
    escrowStatus: 'Escrow Awaiting Final Acceptance',
    truckNo: 'GJ-12-Z-3390',
    driverName: 'Jayanti Patel',
    driverPhone: '+91 99240 18833',
    coldChainTemp: 'Dry Cargo Ambient',
    eta: 'Delivered (Inspection 95%)',
    orderDate: '2026-03-30',
    deliveryDate: '2026-04-02',
  },
];

export default function OrdersPage({ role: propRole }) {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  // Role detection: prop or URL
  const isBuyerRoute = location.pathname.includes('/buyer');
  const role = propRole || (isBuyerRoute ? 'BUYER' : 'FARMER');

  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(INITIAL_ORDERS[0]);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'calculator'

  // Interactive Custom Settlement Calculator State
  const [calcOrderQty, setCalcOrderQty] = useState(100); // Quintals
  const [calcOrderRate, setCalcOrderRate] = useState(3500); // ₹/Qtl
  const [calcOrderDistance, setCalcOrderDistance] = useState(95); // km
  const [calcOrderQualityBonus, setCalcOrderQualityBonus] = useState(3.5); // %
  const [calcFreightKmRate, setCalcFreightKmRate] = useState(25); // ₹/km
  const [calcPlatformFeePct] = useState(1.5); // %
  const [calcGstRate] = useState(5.0); // %

  // Filtering
  const filteredOrders = useMemo(() => {
    return orders.filter((o) => {
      const matchStatus = statusFilter === 'All' || o.status === statusFilter;
      const matchSearch =
        o.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.commodity.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.buyer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.farmer.toLowerCase().includes(searchTerm.toLowerCase());
      return matchStatus && matchSearch;
    });
  }, [orders, statusFilter, searchTerm]);

  // Aggregate Metrics with Manual Dynamic Math
  const metrics = useMemo(() => {
    const totalOrders = orders.length;
    const activeCount = orders.filter((o) => o.status !== 'Paid Out').length;
    const totalEscrowLocked = orders
      .filter((o) => o.status === 'In Escrow' || o.status === 'Quality Verified' || o.status === 'In Transit')
      .reduce((acc, o) => acc + (o.qty * o.unitPrice), 0);
    const inTransitVolume = orders
      .filter((o) => o.status === 'In Transit')
      .reduce((acc, o) => acc + o.qty, 0);
    const totalPaidOut = orders
      .filter((o) => o.status === 'Paid Out')
      .reduce((acc, o) => acc + (o.qty * o.unitPrice), 0);

    return {
      totalOrders,
      activeCount,
      totalEscrowLocked,
      inTransitVolume,
      totalPaidOut,
    };
  }, [orders]);

  // Financial Breakdown Math for Any Selected Order
  const calculateOrderBreakdown = (order) => {
    const baseValue = order.qty * order.unitPrice;
    const qualityBonus = baseValue * 0.025; // 2.5% premium for Grade A/A+ verified
    const transportFee = order.distanceKm * order.freightRateKm;
    const transitInsurance = order.qty * 12; // ₹12/qtl cargo insurance
    const platformFee = baseValue * 0.015; // 1.5% AgriChain platform fee
    const gstCess = (baseValue + transportFee) * 0.05; // 5% GST

    const farmerNetPayout = baseValue + qualityBonus - platformFee;
    const buyerGrossPayable = baseValue + qualityBonus + transportFee + transitInsurance + platformFee + gstCess;

    // Traditional Mandi comparison: 8.5% total commission + tax + loading
    const traditionalDeductions = baseValue * 0.085;
    const traditionalTakeHome = baseValue - traditionalDeductions;
    const netSavings = farmerNetPayout - traditionalTakeHome;

    return {
      baseValue,
      qualityBonus,
      transportFee,
      transitInsurance,
      platformFee,
      gstCess,
      farmerNetPayout,
      buyerGrossPayable,
      traditionalDeductions,
      traditionalTakeHome,
      netSavings,
    };
  };

  // Custom Interactive Settlement Calculator Dynamic Math
  const customCalcMath = useMemo(() => {
    const qty = parseFloat(calcOrderQty) || 0;
    const rate = parseFloat(calcOrderRate) || 0;
    const dist = parseFloat(calcOrderDistance) || 0;
    const qbPct = parseFloat(calcOrderQualityBonus) || 0;
    const frKm = parseFloat(calcFreightKmRate) || 0;
    const pFeePct = parseFloat(calcPlatformFeePct) || 0;
    const gstPct = parseFloat(calcGstRate) || 0;

    const baseAmount = qty * rate;
    const qualityBonusAmount = baseAmount * (qbPct / 100);
    const freightAmount = dist * frKm;
    const insuranceAmount = qty * 15; // ₹15/qtl
    const platformFeeAmount = baseAmount * (pFeePct / 100);
    const taxableSubtotal = baseAmount + qualityBonusAmount + freightAmount;
    const gstAmount = taxableSubtotal * (gstPct / 100);

    const farmerTakeHome = baseAmount + qualityBonusAmount - platformFeeAmount;
    const buyerTotalInvoice = taxableSubtotal + insuranceAmount + platformFeeAmount + gstAmount;

    // Traditional mandi 8% middleman commission
    const traditionalMiddlemanCut = baseAmount * 0.08;
    const traditionalFarmerNet = baseAmount - traditionalMiddlemanCut;
    const extraProfit = farmerTakeHome - traditionalFarmerNet;

    return {
      baseAmount,
      qualityBonusAmount,
      freightAmount,
      insuranceAmount,
      platformFeeAmount,
      gstAmount,
      farmerTakeHome,
      buyerTotalInvoice,
      traditionalMiddlemanCut,
      traditionalFarmerNet,
      extraProfit,
    };
  }, [calcOrderQty, calcOrderRate, calcOrderDistance, calcOrderQualityBonus, calcFreightKmRate, calcPlatformFeePct, calcGstRate]);

  // Action: Simulate Escrow Release
  const handleReleaseEscrow = (orderId) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId
          ? { ...o, status: 'Paid Out', escrowStatus: 'Instant Bank Settlement Complete' }
          : o
      )
    );
    if (selectedOrder && selectedOrder.id === orderId) {
      setSelectedOrder((prev) => ({
        ...prev,
        status: 'Paid Out',
        escrowStatus: 'Instant Bank Settlement Complete',
      }));
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#060b14', color: '#c9d1d9' }}>
      <Sidebar role={role} />

      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        {/* Header Bar */}
        <header
          className="px-6 py-3.5 flex items-center justify-between flex-shrink-0"
          style={{ background: 'rgba(10,22,40,0.85)', borderBottom: '1px solid rgba(0,229,204,0.12)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,229,204,0.12)', border: '1px solid rgba(0,229,204,0.3)' }}
            >
              <ShoppingCart className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-wide uppercase">
                  {role === 'FARMER'
                    ? t('orders.farmerTitle', 'Farmer Order Book & Escrow Settlements')
                    : t('orders.buyerTitle', 'Institutional Procurement & Order Hub')}
                </h1>
                <span className="badge-teal text-2xs uppercase">Smart Contracts</span>
              </div>
              <p className="text-xs text-slate-400">
                {t('orders.subtitle', 'Milestone-based automated escrow payouts with real-time freight and tax calculations')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActiveTab(activeTab === 'orders' ? 'calculator' : 'orders')}
              className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <DollarSign size={14} className="text-teal-400" />
              <span>{activeTab === 'orders' ? 'Open Manual Order Calculator' : 'View Orders Book'}</span>
            </button>
            <button
              onClick={() => navigate('/marketplace')}
              className="btn-primary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Package size={14} />
              <span>New Contract Matching</span>
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="p-6 space-y-6 max-w-7xl w-full mx-auto">
          {/* KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="kpi-card" style={{ borderLeft: '3px solid #00e5cc' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">TOTAL ORDERS</span>
                <ShoppingCart className="w-4 h-4 text-teal-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {metrics.totalOrders} <span className="text-xs font-normal text-slate-400">Orders</span>
              </div>
              <div className="text-2xs text-teal-300 mt-2">
                {metrics.activeCount} active in settlement pipeline
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #ffbe0b' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">LOCKED IN ESCROW</span>
                <ShieldCheck className="w-4 h-4 text-amber-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{metrics.totalEscrowLocked.toLocaleString('en-IN')}
              </div>
              <div className="text-2xs text-amber-300 mt-2 flex items-center gap-1">
                <Clock size={11} />
                <span>100% Buyer Collateral Secured</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #00b4d8' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">IN-TRANSIT SHIPMENTS</span>
                <Truck className="w-4 h-4 text-cyan-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                {metrics.inTransitVolume} <span className="text-xs font-normal text-slate-400">Qtl Active</span>
              </div>
              <div className="text-2xs text-cyan-300 mt-2 flex items-center gap-1">
                <Navigation size={11} />
                <span>GPS & Cold-Chain Monitored</span>
              </div>
            </div>

            <div className="kpi-card" style={{ borderLeft: '3px solid #00ff88' }}>
              <div className="flex justify-between items-start">
                <span className="kpi-label">CLEARED PAYOUTS</span>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="kpi-value text-white mt-1">
                ₹{metrics.totalPaidOut.toLocaleString('en-IN')}
              </div>
              <div className="text-2xs text-emerald-400 mt-2 flex items-center gap-1">
                <Sparkles size={11} />
                <span>Direct Bank Wire via Escrow</span>
              </div>
            </div>
          </div>

          {/* VIEW TAB 1: ORDER BOOK & REAL-TIME LIST */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {/* Filter and Search Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {['All', 'In Escrow', 'Quality Verified', 'In Transit', 'Delivered', 'Paid Out'].map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                        statusFilter === st
                          ? 'bg-teal-500/15 text-teal-300 border border-teal-500/40 shadow-sm'
                          : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search Order ID, crop, buyer, hub..."
                    className="input-field text-xs pl-8 pr-3 py-1.5 w-64 rounded-md"
                  />
                </div>
              </div>

              {/* Orders Table */}
              <div className="hud-panel overflow-hidden">
                <div className="panel-header flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-teal-400" />
                    <h2>Contract Order Stream ({filteredOrders.length})</h2>
                  </div>
                  <span className="text-2xs text-slate-400 font-mono">
                    Secured by Multi-Sig Escrow
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-800 bg-slate-900/60 text-2xs uppercase text-slate-400">
                        <th className="py-3 px-4">Order ID & Date</th>
                        <th className="py-3 px-4">Commodity / Grade</th>
                        <th className="py-3 px-4">{role === 'FARMER' ? 'Buyer / Receiving Hub' : 'Farmer / Origin'}</th>
                        <th className="py-3 px-4 text-right">Quantity</th>
                        <th className="py-3 px-4 text-right">Contract Value</th>
                        <th className="py-3 px-4 text-center">Escrow & Milestone</th>
                        <th className="py-3 px-4 text-center">Status</th>
                        <th className="py-3 px-4 text-center">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-xs">
                      {filteredOrders.map((ord) => {
                        const breakdown = calculateOrderBreakdown(ord);
                        return (
                          <tr
                            key={ord.id}
                            className="hover:bg-teal-500/5 transition-colors cursor-pointer group"
                            onClick={() => {
                              setSelectedOrder(ord);
                              setShowDetailModal(true);
                            }}
                          >
                            <td className="py-3 px-4 font-mono">
                              <div className="font-bold text-white group-hover:text-teal-300 transition-colors">
                                {ord.id}
                              </div>
                              <div className="text-2xs text-slate-400">{ord.orderDate}</div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-semibold text-slate-200">{ord.commodity}</div>
                              <div className="text-2xs text-emerald-400">{ord.grade}</div>
                            </td>

                            <td className="py-3 px-4">
                              <div className="font-medium text-white">{role === 'FARMER' ? ord.buyer : ord.farmer}</div>
                              <div className="text-2xs text-slate-400 flex items-center gap-1 mt-0.5">
                                <MapPin size={10} className="text-slate-500" />
                                <span>{role === 'FARMER' ? ord.buyerHub : ord.farmerLoc}</span>
                              </div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono">
                              <div className="text-teal-300 font-bold">{ord.qty} Qtl</div>
                              <div className="text-2xs text-slate-500">₹{ord.unitPrice}/Qtl</div>
                            </td>

                            <td className="py-3 px-4 text-right font-mono">
                              <div className="text-white font-bold">
                                ₹{breakdown.baseValue.toLocaleString('en-IN')}
                              </div>
                              <div className="text-2xs text-emerald-400 font-mono">
                                Net: ₹{Math.round(breakdown.farmerNetPayout).toLocaleString('en-IN')}
                              </div>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <span className="inline-block px-2 py-0.5 rounded text-2xs font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30">
                                {ord.escrowStatus}
                              </span>
                              <div className="text-2xs text-slate-400 mt-1 font-mono">
                                {ord.coldChainTemp}
                              </div>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <span
                                className={`px-2 py-0.5 rounded-full text-2xs font-bold uppercase ${
                                  ord.status === 'Paid Out'
                                    ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                                    : ord.status === 'In Transit'
                                    ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                                    : 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                                }`}
                              >
                                {ord.status}
                              </span>
                            </td>

                            <td className="py-3 px-4 text-center">
                              <div className="flex items-center justify-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                                <button
                                  title="View Detailed Manual Calculation"
                                  onClick={() => {
                                    setSelectedOrder(ord);
                                    setShowDetailModal(true);
                                  }}
                                  className="p-1.5 rounded hover:bg-teal-500/20 text-teal-400 hover:text-teal-200 transition-colors"
                                >
                                  <DollarSign size={14} />
                                </button>
                                {ord.status !== 'Paid Out' && (
                                  <button
                                    title="Release Escrow Payout"
                                    onClick={() => handleReleaseEscrow(ord.id)}
                                    className="p-1.5 rounded hover:bg-emerald-500/20 text-emerald-400 hover:text-emerald-200 transition-colors"
                                  >
                                    <CheckCircle2 size={14} />
                                  </button>
                                )}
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

          {/* VIEW TAB 2: MANUAL ORDER QUOTATION & SETTLEMENT CALCULATOR */}
          {activeTab === 'calculator' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Interactive Parameters */}
              <div className="lg:col-span-5 hud-panel p-5 space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-teal-400" />
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Manual Order Settlement Parameters
                    </h2>
                  </div>
                  <span className="badge-teal text-2xs">Real-Time Simulation</span>
                </div>

                {/* Quantity */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">Order Quantity:</span>
                    <span className="font-mono font-bold text-teal-300">{calcOrderQty} Quintals</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="500"
                    step="5"
                    value={calcOrderQty}
                    onChange={(e) => setCalcOrderQty(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-teal-400"
                  />
                  <div className="flex justify-between text-3xs text-slate-500 font-mono">
                    <span>10 Qtl</span>
                    <span>250 Qtl</span>
                    <span>500 Qtl</span>
                  </div>
                </div>

                {/* Base Rate */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">Agreed Base Rate per Quintal:</span>
                    <span className="font-mono font-bold text-emerald-400">₹{calcOrderRate}/Qtl</span>
                  </div>
                  <input
                    type="range"
                    min="1000"
                    max="15000"
                    step="50"
                    value={calcOrderRate}
                    onChange={(e) => setCalcOrderRate(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-emerald-400"
                  />
                  <div className="flex justify-between text-3xs text-slate-500 font-mono">
                    <span>₹1,000/Qtl</span>
                    <span>₹7,500/Qtl</span>
                    <span>₹15,000/Qtl</span>
                  </div>
                </div>

                {/* Distance in km */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">Haul Distance (Farmgate to Buyer Hub):</span>
                    <span className="font-mono font-bold text-cyan-300">{calcOrderDistance} km</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="600"
                    step="5"
                    value={calcOrderDistance}
                    onChange={(e) => setCalcOrderDistance(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-cyan-400"
                  />
                  <div className="flex justify-between text-3xs text-slate-500 font-mono">
                    <span>10 km (Local)</span>
                    <span>300 km (Inter-district)</span>
                    <span>600 km (Inter-state)</span>
                  </div>
                </div>

                {/* Quality Bonus % */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">Verified Quality Bonus Incentive (%):</span>
                    <span className="font-mono font-bold text-purple-300">+{calcOrderQualityBonus}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={calcOrderQualityBonus}
                    onChange={(e) => setCalcOrderQualityBonus(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-purple-400"
                  />
                </div>

                {/* Freight Rate per km */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-300 font-medium">Truck Freight Rate (₹/km):</span>
                    <span className="font-mono font-bold text-amber-300">₹{calcFreightKmRate}/km</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="50"
                    step="1"
                    value={calcFreightKmRate}
                    onChange={(e) => setCalcFreightKmRate(parseFloat(e.target.value))}
                    className="w-full h-1.5 rounded-lg appearance-none cursor-pointer bg-slate-800 accent-amber-400"
                  />
                </div>
              </div>

              {/* Right Column: Full Line-Item Math Output */}
              <div className="lg:col-span-7 hud-panel p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                      Automated Financial Settlement Breakdown
                    </h2>
                    <p className="text-2xs text-slate-400">Strict Smart-Contract Compliant Calculation</p>
                  </div>
                  <span className="badge-teal text-2xs">Escrow Secured</span>
                </div>

                {/* Line Items Table */}
                <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-300">1. Base Crop Produce Amount ({calcOrderQty} Qtl × ₹{calcOrderRate}/Qtl):</span>
                    <span className="font-mono text-white font-bold">₹{customCalcMath.baseAmount.toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-purple-300 flex items-center gap-1">
                      <Sparkles size={12} /> 2. Quality Assay Premium (+{calcOrderQualityBonus}%):
                    </span>
                    <span className="font-mono text-purple-300 font-bold">+₹{Math.round(customCalcMath.qualityBonusAmount).toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-300">3. Cold-Chain Transport Freight ({calcOrderDistance} km × ₹{calcFreightKmRate}/km):</span>
                    <span className="font-mono text-cyan-300">₹{Math.round(customCalcMath.freightAmount).toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-300">4. Transit Cargo Insurance (₹15/Qtl):</span>
                    <span className="font-mono text-amber-300">₹{Math.round(customCalcMath.insuranceAmount).toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-300">5. AgriChain Platform & Escrow Fee ({calcPlatformFeePct}%):</span>
                    <span className="font-mono text-teal-400">₹{Math.round(customCalcMath.platformFeeAmount).toLocaleString('en-IN')}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-slate-800/60">
                    <span className="text-slate-300">6. GST / Agri Infrastructure Cess ({calcGstRate}%):</span>
                    <span className="font-mono text-slate-400">₹{Math.round(customCalcMath.gstAmount).toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Final Comparison Summary */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-3.5 rounded-lg bg-teal-950/25 border border-teal-500/30 space-y-1.5">
                    <div className="text-2xs uppercase text-teal-400 font-bold">Farmer Net Take-Home Payout</div>
                    <div className="text-xl font-extrabold text-white font-mono">
                      ₹{Math.round(customCalcMath.farmerTakeHome).toLocaleString('en-IN')}
                    </div>
                    <div className="text-2xs text-emerald-400">
                      +₹{Math.round(customCalcMath.extraProfit).toLocaleString('en-IN')} vs local mandi intermediaries!
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-blue-950/25 border border-blue-500/30 space-y-1.5">
                    <div className="text-2xs uppercase text-blue-400 font-bold">Buyer Total Escrow Invoice</div>
                    <div className="text-xl font-extrabold text-white font-mono">
                      ₹{Math.round(customCalcMath.buyerTotalInvoice).toLocaleString('en-IN')}
                    </div>
                    <div className="text-2xs text-slate-400">
                      Includes 100% insured delivery to warehouse gate
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Modal: Full Order Settlement & E-Way Bill Details */}
        {showDetailModal && selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className="hud-panel max-w-2xl w-full p-6 space-y-4 border border-teal-500/40 relative max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-teal-400" />
                  <div>
                    <h3 className="font-bold text-white text-sm uppercase">Order Settlement Contract & E-Way Bill</h3>
                    <div className="text-2xs text-slate-400 font-mono">{selectedOrder.id} • {selectedOrder.orderDate}</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-slate-400 hover:text-white text-xs px-2.5 py-1 rounded bg-slate-800 cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Order Meta Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs bg-slate-900/80 p-3.5 rounded-lg border border-slate-800 font-mono">
                <div>
                  <span className="text-slate-400 block text-3xs uppercase">Commodity & Grade</span>
                  <span className="text-white font-bold">{selectedOrder.commodity}</span>
                  <span className="text-emerald-400 block text-2xs">{selectedOrder.grade}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-3xs uppercase">Quantity & Unit Rate</span>
                  <span className="text-teal-300 font-bold">{selectedOrder.qty} Quintals</span>
                  <span className="text-slate-300 block text-2xs">₹{selectedOrder.unitPrice}/Qtl</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-3xs uppercase">Buyer Receiving Hub</span>
                  <span className="text-slate-200">{selectedOrder.buyer}</span>
                  <span className="text-slate-400 block text-2xs">{selectedOrder.buyerHub}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-3xs uppercase">Vehicle & Driver Details</span>
                  <span className="text-amber-300 font-bold">{selectedOrder.truckNo}</span>
                  <span className="text-slate-300 block text-2xs">{selectedOrder.driverName} ({selectedOrder.driverPhone})</span>
                </div>
              </div>

              {/* Mathematical Line-Item Settlement Table */}
              {(() => {
                const b = calculateOrderBreakdown(selectedOrder);
                return (
                  <div className="space-y-2 text-xs">
                    <div className="text-2xs uppercase tracking-wider text-slate-400 font-bold">
                      Contractual Payment & Fee Breakdown:
                    </div>
                    <div className="space-y-1.5 bg-slate-900 p-3 rounded-lg border border-slate-800">
                      <div className="flex justify-between">
                        <span className="text-slate-400">Base Goods Value ({selectedOrder.qty} Qtl × ₹{selectedOrder.unitPrice}):</span>
                        <span className="font-mono text-white">₹{b.baseValue.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-purple-300">+ Quality Assay Incentive (Grade A+):</span>
                        <span className="font-mono text-purple-300">+₹{Math.round(b.qualityBonus).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">+ Cold-Chain Transport Freight ({selectedOrder.distanceKm} km):</span>
                        <span className="font-mono text-cyan-300">₹{Math.round(b.transportFee).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">+ Cargo Insurance:</span>
                        <span className="font-mono text-amber-300">₹{Math.round(b.transitInsurance).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">- Platform Fee (1.5% deducted from payout):</span>
                        <span className="font-mono text-teal-400">-₹{Math.round(b.platformFee).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">+ GST / Agri Infrastructure Cess:</span>
                        <span className="font-mono text-slate-400">₹{Math.round(b.gstCess).toLocaleString('en-IN')}</span>
                      </div>
                      <div className="border-t border-slate-800 pt-2 flex justify-between font-bold text-sm">
                        <span className="text-white">Net Farmer Payout:</span>
                        <span className="font-mono text-emerald-400">
                          ₹{Math.round(b.farmerNetPayout).toLocaleString('en-IN')}
                        </span>
                      </div>
                      <div className="flex justify-between font-bold text-xs text-blue-300">
                        <span>Total Buyer Invoice (Escrow Funded):</span>
                        <span className="font-mono">
                          ₹{Math.round(b.buyerGrossPayable).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}

              <div className="flex gap-2 pt-2 border-t border-slate-800">
                {selectedOrder.status !== 'Paid Out' && (
                  <button
                    onClick={() => {
                      handleReleaseEscrow(selectedOrder.id);
                      setShowDetailModal(false);
                    }}
                    className="flex-1 btn-primary py-2 text-xs flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <CheckCircle2 size={14} />
                    <span>Approve & Release Escrow Payout</span>
                  </button>
                )}
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="btn-secondary py-2 px-4 text-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Download size={14} />
                  <span>Download E-Way Bill PDF</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
