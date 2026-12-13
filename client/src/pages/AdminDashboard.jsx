import React, { useState } from 'react';
import {
  Users, LayoutList, ShieldAlert, BadgeCheck, Leaf, Settings, BarChart3,
  ArrowLeft, Search, CheckCircle2,
  XCircle, Download, TrendingUp,
  Cpu, Activity, Check, Clock, Sliders, ToggleLeft, ToggleRight,
  DollarSign, Award
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { Link } from 'react-router-dom';
import LanguageSelector from '../components/LanguageSelector';
import { useLanguage } from '../context/LanguageContext';

const userStats = [
  { name: 'Farmers',   value: 450, color: '#00e5cc' },
  { name: 'Buyers',    value: 200, color: '#00b4d8' },
  { name: 'Logistics', value: 50,  color: '#ffbe0b' },
];

const commodityVolumeData = [
  { month: 'Nov', wheat: 540, onion: 380, tomato: 310, soy: 240 },
  { month: 'Dec', wheat: 680, onion: 490, tomato: 360, soy: 290 },
  { month: 'Jan', wheat: 790, onion: 530, tomato: 420, soy: 310 },
  { month: 'Feb', wheat: 850, onion: 620, tomato: 390, soy: 350 },
  { month: 'Mar', wheat: 950, onion: 680, tomato: 420, soy: 380 },
];

const stateDistribution = [
  { state: 'Maharashtra', percent: 38, volume: '2,840 MT', color: '#00e5cc' },
  { state: 'Madhya Pradesh', percent: 28, volume: '2,120 MT', color: '#00b4d8' },
  { state: 'Punjab', percent: 18, volume: '1,360 MT', color: '#ffbe0b' },
  { state: 'Gujarat', percent: 16, volume: '1,180 MT', color: '#bf5af2' },
];

const initialUsersList = [
  { id: 'U-101', name: 'Ramesh Singh', role: 'FARMER', loc: 'Sehore, MP', contact: '+91 98231 44102', status: 'Pending KYC', verified: false, joined: '2026-03-28', trustScore: 92, landOrGst: 'Khasra #412/1' },
  { id: 'U-102', name: 'FreshMart Retail Pvt Ltd', role: 'BUYER', loc: 'Mumbai, MH', contact: 'procure@freshmart.in', status: 'Verified', verified: true, joined: '2026-02-14', trustScore: 99, landOrGst: 'GSTIN 27AAACF1234A1Z5' },
  { id: 'U-103', name: 'AgriLogistics Reefer Co', role: 'LOGISTICS', loc: 'Pune, MH', contact: '+91 97654 32100', status: 'Pending KYC', verified: false, joined: '2026-03-30', trustScore: 88, landOrGst: 'Fleet: 12 Reefer Vans' },
  { id: 'U-104', name: 'Priya Sonawane', role: 'FARMER', loc: 'Nashik, MH', contact: '+91 94220 88712', status: 'Verified', verified: true, joined: '2026-01-19', trustScore: 98, landOrGst: '7/12 Land Title #89' },
  { id: 'U-105', name: 'Metro Wholesale NCR', role: 'BUYER', loc: 'Delhi NCR', contact: 'vendor.desk@metrowholesale.in', status: 'Pending KYC', verified: false, joined: '2026-04-01', trustScore: 94, landOrGst: 'GSTIN 07AAACM4321B2Z1' },
  { id: 'U-106', name: 'Balwinder Sandhu', role: 'FARMER', loc: 'Ludhiana, PB', contact: '+91 98140 22391', status: 'Verified', verified: true, joined: '2026-02-08', trustScore: 96, landOrGst: 'Kisan Credit #PB-491' },
  { id: 'U-107', name: 'ColdChain Express Logistics', role: 'LOGISTICS', loc: 'Ahmedabad, GJ', contact: 'ops@coldchainex.in', status: 'Verified', verified: true, joined: '2026-03-05', trustScore: 95, landOrGst: 'FSSAI #10019022001920' },
  { id: 'U-108', name: 'Sahyadri Agro FPO', role: 'FARMER', loc: 'Nashik, MH', contact: '+91 98220 11994', status: 'Verified', verified: true, joined: '2026-01-11', trustScore: 99, landOrGst: 'FPO Reg #MH-NSK-2023' },
  { id: 'U-109', name: 'Godrej Agrovet Procurement', role: 'BUYER', loc: 'Surat, GJ', contact: 'grain.desk@godrejagrovet.com', status: 'Verified', verified: true, joined: '2026-02-22', trustScore: 98, landOrGst: 'GSTIN 24AAACG8892C1Z4' },
  { id: 'U-110', name: 'Harpreet Singh Dhillon', role: 'FARMER', loc: 'Amritsar, PB', contact: '+91 98765 43211', status: 'Pending KYC', verified: false, joined: '2026-04-02', trustScore: 91, landOrGst: '7/12 Land Title #301' }
];

const initialQueueItems = [
  {
    id: 'KYC-9401',
    applicant: 'Ramesh Singh',
    role: 'FARMER',
    location: 'Sehore, Madhya Pradesh',
    documentType: '7/12 Land Title (Khasra 412/1) & Soil Card',
    submittedAt: 'Today, 09:40 AM',
    aiConfidence: 96,
    ocrStatus: 'PASS - DigiLocker Verified',
    tradeLotValue: '2,500 kg Sharbati Wheat (₹82,500)',
    status: 'PENDING',
    priority: 'HIGH'
  },
  {
    id: 'KYC-9402',
    applicant: 'FreshMart Retail Pvt Ltd',
    role: 'BUYER',
    location: 'Mumbai, Maharashtra',
    documentType: 'GSTIN 27AAACF1234A1Z5 & APMC Trader License',
    submittedAt: 'Today, 10:15 AM',
    aiConfidence: 98,
    ocrStatus: 'PASS - Active & Verified on GSTN',
    tradeLotValue: '₹450,000 Institutional Escrow Line',
    status: 'PENDING',
    priority: 'HIGH'
  },
  {
    id: 'KYC-9403',
    applicant: 'AgriLogistics Reefer Co',
    role: 'LOGISTICS',
    location: 'Pune, Maharashtra',
    documentType: 'Reefer Van RC MH-12-FC-4921 & FSSAI Cold Transport',
    submittedAt: 'Today, 11:20 AM',
    aiConfidence: 92,
    ocrStatus: 'PASS - VAHAN Telemetry Linked',
    tradeLotValue: 'Cold Chain Transit Route (Nashik -> Mumbai)',
    status: 'PENDING',
    priority: 'NORMAL'
  },
  {
    id: 'KYC-9404',
    applicant: 'Metro Wholesale NCR',
    role: 'BUYER',
    location: 'Delhi NCR',
    documentType: 'Corporate PAN & Delhi APMC Wholesale Permit',
    submittedAt: 'Yesterday, 04:30 PM',
    aiConfidence: 94,
    ocrStatus: 'PASS - NSDL PAN Match',
    tradeLotValue: '₹750,000 Bulk Procurement Limit',
    status: 'PENDING',
    priority: 'HIGH'
  },
  {
    id: 'KYC-9405',
    applicant: 'Harpreet Singh Dhillon',
    role: 'FARMER',
    location: 'Amritsar, Punjab',
    documentType: 'Punjab Land Record & Kisan Credit Passbook',
    submittedAt: 'Yesterday, 06:10 PM',
    aiConfidence: 91,
    ocrStatus: 'FLAG - Address slight variance with Aadhaar',
    tradeLotValue: '3,800 kg Durum Wheat (₹114,000)',
    status: 'PENDING',
    priority: 'NORMAL'
  }
];

const roleBadge = {
  FARMER: 'badge-teal',
  BUYER: 'badge-blue',
  LOGISTICS: 'badge-amber'
};

export default function AdminDashboard() {
  const { t } = useLanguage();
  const [activeNav, setActiveNav] = useState('Overview');

  // Interactive state
  const [users, setUsers] = useState(initialUsersList);
  const [queue, setQueue] = useState(initialQueueItems);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [toastMessage, setToastMessage] = useState(null);

  // Settings state
  const [platformFee, setPlatformFee] = useState(1.5);
  const [escrowGraceHours, setEscrowGraceHours] = useState(48);
  const [aiStrictness, setAiStrictness] = useState(85);
  const [autoKycEnabled, setAutoKycEnabled] = useState(true);
  const [mandiInterval, setMandiInterval] = useState('15 mins');
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Actions for User Management
  const toggleUserVerification = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const nextVerified = !u.verified;
        showToast(`${u.name} status updated: ${nextVerified ? 'Verified & Active' : 'Pending KYC'}`);
        return {
          ...u,
          verified: nextVerified,
          status: nextVerified ? 'Verified' : 'Pending KYC'
        };
      }
      return u;
    }));
  };

  const toggleUserSuspension = (userId) => {
    setUsers(prev => prev.map(u => {
      if (u.id === userId) {
        const isSuspended = u.status === 'Suspended';
        const nextStatus = isSuspended ? (u.verified ? 'Verified' : 'Pending KYC') : 'Suspended';
        showToast(`${u.name} has been ${isSuspended ? 'Reactivated' : 'Suspended'}`);
        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  // Actions for Verification Queue
  const approveQueueItem = (item) => {
    setQueue(prev => prev.filter(q => q.id !== item.id));
    // also update in users list if exists
    setUsers(prev => prev.map(u => u.name === item.applicant ? { ...u, verified: true, status: 'Verified' } : u));
    showToast(`✓ Approved KYC for ${item.applicant}! Digital Certificate generated.`);
  };

  const rejectQueueItem = (item) => {
    setQueue(prev => prev.filter(q => q.id !== item.id));
    showToast(`✕ Rejected KYC submission for ${item.applicant}. Notice sent.`);
  };

  // Filtered users
  const filteredUsers = users.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                          u.loc.toLowerCase().includes(userSearch.toLowerCase()) ||
                          u.contact.toLowerCase().includes(userSearch.toLowerCase()) ||
                          u.landOrGst.toLowerCase().includes(userSearch.toLowerCase());
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;
    const matchesStatus = statusFilter === 'ALL' ||
                          (statusFilter === 'VERIFIED' && u.verified) ||
                          (statusFilter === 'PENDING' && !u.verified && u.status !== 'Suspended') ||
                          (statusFilter === 'SUSPENDED' && u.status === 'Suspended');
    return matchesSearch && matchesRole && matchesStatus;
  });

  const sidebarLinks = [
    { icon: <LayoutList size={16} />, label: 'Overview' },
    { icon: <Users size={16} />,      label: 'User Management', badge: users.filter(u => !u.verified).length },
    { icon: <ShieldAlert size={16} />,label: 'Verification Queue', badge: queue.length },
    { icon: <BarChart3 size={16} />,  label: 'Analytics' },
    { icon: <Settings size={16} />,   label: 'Settings' },
  ];

  return (
    <div className="dashboard-wrapper">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 right-6 z-50 animate-fade-in bg-slate-900 border border-teal-400 text-teal-300 text-xs px-4 py-2.5 rounded-xl shadow-2xl flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-teal-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Sidebar */}
      <div 
        className="w-60 flex flex-col flex-shrink-0"
        style={{ background: 'rgba(10,22,40,0.98)', borderRight: '1px solid rgba(0,229,204,0.15)' }}
      >
        <div className="p-4" style={{ borderBottom: '1px solid rgba(0,229,204,0.15)' }}>
          <div className="flex items-center gap-2.5">
            <div 
              className="w-8 h-8 rounded-xl flex items-center justify-center shadow-lg"
              style={{ background: 'rgba(255,58,92,0.18)', border: '1px solid rgba(255,58,92,0.4)' }}
            >
              <Leaf style={{ width: 16, height: 16, color: '#ff3a5c' }} />
            </div>
            <div>
              <div className="text-xs font-extrabold text-white tracking-wider flex items-center gap-1.5">
                <span>ADMIN PORTAL</span>
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
              </div>
              <div className="text-3xs text-slate-400 font-mono">AgriChain Protocol v2.4</div>
            </div>
          </div>
        </div>

        {/* Sidebar Nav buttons */}
        <div className="flex-1 py-3 px-2 space-y-1">
          {sidebarLinks.map(link => {
            const isActive = activeNav === link.label;
            return (
              <button 
                key={link.label} 
                onClick={() => setActiveNav(link.label)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                  isActive 
                    ? 'bg-rose-500/15 border border-rose-500/40 text-white shadow-lg shadow-rose-500/10' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span style={{ color: isActive ? '#ff3a5c' : '#5a7a9e' }}>{link.icon}</span>
                  <span className="text-xs font-semibold">{link.label}</span>
                </div>
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="text-3xs font-bold px-1.5 py-0.5 rounded-full bg-rose-500/25 text-rose-300 border border-rose-500/40">
                    {link.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* System Node Telemetry */}
        <div className="p-3 m-2 rounded-xl bg-slate-950/70 border border-slate-800 text-3xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-400 font-bold">
            <span className="flex items-center gap-1"><Cpu className="w-3 h-3 text-teal-400" /> SYSTEM NODE</span>
            <span className="text-emerald-400">ONLINE</span>
          </div>
          <div className="text-slate-500 flex justify-between font-mono">
            <span>Mandi Feed:</span> <span className="text-slate-300">142ms</span>
          </div>
          <div className="text-slate-500 flex justify-between font-mono">
            <span>Escrow Ledger:</span> <span className="text-slate-300">Polygon Sync</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="dashboard-content flex flex-col flex-1 overflow-x-hidden">
        {/* Top Header */}
        <div 
          className="dashboard-header h-14 flex items-center justify-between px-6 flex-shrink-0" 
          style={{ borderBottom: '1px solid rgba(255,58,92,0.25)', background: 'rgba(255,58,92,0.03)' }}
        >
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-white tracking-widest">{t('admin.title', 'PLATFORM ADMIN')}</span>
            <span className="badge-red uppercase">{activeNav}</span>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSelector variant="compact" />
            <Link to="/" className="btn-secondary text-xs py-1.5 px-3 flex items-center gap-1.5">
              <ArrowLeft className="w-3.5 h-3.5" /> Return to App
            </Link>
            <button 
              onClick={() => showToast('Full platform telemetry report exported as CSV & JSON.')}
              className="btn-primary text-xs py-1.5 px-3.5 flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" /> Export Ledger
            </button>
          </div>
        </div>

        {/* Content Area Based on Active Nav */}
        <main className="dashboard-main flex-1 p-6 overflow-y-auto">

          {/* ========================================================
              VIEW 1: OVERVIEW
             ======================================================== */}
          {activeNav === 'Overview' && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-tight">
                    PLATFORM <span style={{ color: '#ff3a5c' }}>EXECUTIVE OVERVIEW</span>
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Real-time network telemetry, smart contract escrow states, and cross-state trade volumes.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setActiveNav('Verification Queue')}
                    className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer"
                    style={{ background: 'rgba(255,58,92,0.15)', borderColor: '#ff3a5c', color: '#ff3a5c' }}
                  >
                    <ShieldAlert className="w-3.5 h-3.5" /> Review KYC Queue ({queue.length})
                  </button>
                </div>
              </div>

              {/* KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Total Users */}
                <div className="stat-hud flex items-center gap-3.5">
                  <div style={{ width: 80, height: 80, flexShrink: 0 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={userStats} cx="50%" cy="50%" innerRadius={22} outerRadius={36} dataKey="value" stroke="none">
                          {userStats.map((e, i) => <Cell key={i} fill={e.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.2)', borderRadius: 8, fontSize: 10 }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div>
                    <div className="stat-label">TOTAL PLATFORM USERS</div>
                    <div className="text-xl font-extrabold text-white">700</div>
                    <div className="text-3xs text-emerald-400 font-mono mt-0.5">+14% this month</div>
                    <div className="flex items-center gap-2 mt-1.5 text-3xs text-slate-400">
                      <span className="text-teal-400">450 F</span> • <span className="text-blue-400">200 B</span> • <span className="text-amber-400">50 L</span>
                    </div>
                  </div>
                </div>

                {/* Platform GMV */}
                <div className="stat-hud">
                  <div className="stat-label">PLATFORM GMV (MONTHLY)</div>
                  <div className="text-xl font-extrabold text-teal-400">₹4,200,000</div>
                  <div className="progress-hud mt-2.5">
                    <div className="progress-hud-fill" style={{ width: '70%' }} />
                  </div>
                  <div className="flex justify-between mt-1 text-3xs">
                    <span className="text-slate-400">Target ₹6.0M</span>
                    <span className="text-teal-400 font-bold">70% Reached</span>
                  </div>
                </div>

                {/* Escrow Vault */}
                <div className="stat-hud">
                  <div className="stat-label">ESCROW CONTRACT VAULT</div>
                  <div className="text-xl font-extrabold text-blue-400">₹2,840,000</div>
                  <div className="text-3xs text-slate-400 mt-1 flex items-center justify-between">
                    <span>38 Active Trades</span>
                    <span className="text-emerald-400 font-bold">99.4% Dispute-Free</span>
                  </div>
                  <div className="mt-2 text-3xs text-slate-500 font-mono">
                    Polygon Smart Contract Block #58.2M
                  </div>
                </div>

                {/* Pending Verification */}
                <div className="stat-hud border-l-4 border-rose-500">
                  <div className="stat-label">PENDING VERIFICATIONS</div>
                  <div className="text-xl font-extrabold text-rose-500">{queue.length}</div>
                  <div className="text-3xs text-slate-400 mt-1">4 High Priority Escrows &gt; ₹200k</div>
                  <button 
                    onClick={() => setActiveNav('Verification Queue')}
                    className="mt-2 text-3xs text-rose-400 hover:text-rose-300 flex items-center gap-1 font-bold cursor-pointer"
                  >
                    <span>Process Queue</span> &rarr;
                  </button>
                </div>
              </div>

              {/* Telemetry & Activity Stream */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* System Health */}
                <div className="hud-panel p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold text-white tracking-wider flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-teal-400" />
                      PROTOCOL HEALTH TELEMETRY
                    </h2>
                    <span className="badge-green text-3xs">ALL SYSTEMS GO</span>
                  </div>

                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-200">APMC Mandi Price Feeds</div>
                        <div className="text-3xs text-slate-400">28 National Mandis Polling</div>
                      </div>
                      <span className="text-emerald-400 font-mono font-bold text-3xs">99.98% OK</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-200">AI Visual Defect Inspection</div>
                        <div className="text-3xs text-slate-400">CNN Model v4.2 Active</div>
                      </div>
                      <span className="text-teal-400 font-mono font-bold text-3xs">180ms Latency</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-200">Multi-lingual Kisan NLP Engine</div>
                        <div className="text-3xs text-slate-400">8 Indic Dialects Active</div>
                      </div>
                      <span className="text-blue-400 font-mono font-bold text-3xs">96.4% Intent OK</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-slate-200">Reefer IoT Temperature Watch</div>
                        <div className="text-3xs text-slate-400">50 Transits Telemetry</div>
                      </div>
                      <span className="text-amber-400 font-mono font-bold text-3xs">±0.8°C Delta</span>
                    </div>
                  </div>
                </div>

                {/* Live Platform Activity Stream */}
                <div className="hud-panel p-5 lg:col-span-2 space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-bold text-white tracking-wider flex items-center gap-2">
                      <Activity className="w-4 h-4 text-rose-500" />
                      LIVE PLATFORM ACTIVITY STREAM
                    </h2>
                    <div className="flex items-center gap-2">
                      <div className="pulse-live" />
                      <span className="text-3xs font-bold text-teal-400 font-mono">REAL-TIME</span>
                    </div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-teal-400 mt-1.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-slate-200">
                          <span className="font-bold text-white">Ramesh Sonawane (Farmer)</span> matched 1,500kg Sharbati Wheat with Reliance Fresh.
                        </div>
                        <div className="text-3xs text-slate-500 mt-0.5">Sehore Mandi &bull; 4 mins ago &bull; Escrow Contract Initiated</div>
                      </div>
                      <span className="badge-teal text-3xs">MATCHED</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-400 mt-1.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-slate-200">
                          <span className="font-bold text-white">Metro Wholesale NCR</span> deposited ₹185,000 to Escrow Contract #ESC-9482.
                        </div>
                        <div className="text-3xs text-slate-500 mt-0.5">Delhi Hub &bull; 18 mins ago &bull; Bank Wire Verified</div>
                      </div>
                      <span className="badge-blue text-3xs">ESCROW LOCKED</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-slate-200">
                          <span className="font-bold text-white">AgriLogistics Reefer #MH-12-FC-4921</span> arrived at Vashi Cold Hub (Nashik to Mumbai).
                        </div>
                        <div className="text-3xs text-slate-500 mt-0.5">Temperature maintained at 4.2°C &bull; 32 mins ago</div>
                      </div>
                      <span className="badge-amber text-3xs">TRANSIT OK</span>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/80 flex items-start gap-3">
                      <div className="w-2 h-2 rounded-full bg-purple-400 mt-1.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="text-slate-200">
                          <span className="font-bold text-white">Priya Farms</span> submitted 7/12 Land Title certificate for automated verification.
                        </div>
                        <div className="text-3xs text-slate-500 mt-0.5">Nashik District &bull; 1 hour ago &bull; AI OCR match 98%</div>
                      </div>
                      <span className="text-3xs bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-full font-bold">
                        VERIFIED
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              VIEW 2: USER MANAGEMENT
             ======================================================== */}
          {activeNav === 'User Management' && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Users className="w-5 h-5 text-teal-400" />
                    USER DIRECTORY &amp; ACCESS CONTROL
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage farmer credentials, institutional buyer KYC statuses, and logistics partner profiles.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => showToast('New enterprise invitation link copied to clipboard.')}
                    className="btn-primary text-xs py-1.5 px-3 flex items-center gap-1.5 cursor-pointer"
                  >
                    + Invite User / Enterprise
                  </button>
                </div>
              </div>

              {/* Search & Filter Row */}
              <div className="hud-panel p-4 flex flex-col md:flex-row items-center justify-between gap-3">
                <div className="relative w-full md:w-80">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    placeholder="Search by name, district, contact, or GSTIN..."
                    className="input-field text-xs pl-8 pr-3 py-1.5 w-full rounded-lg"
                  />
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                  {/* Role filters */}
                  <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-3xs">
                    {['ALL', 'FARMER', 'BUYER', 'LOGISTICS'].map(r => (
                      <button
                        key={r}
                        onClick={() => setRoleFilter(r)}
                        className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                          roleFilter === r ? 'bg-teal-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>

                  {/* Status filters */}
                  <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-3xs">
                    {['ALL', 'VERIFIED', 'PENDING', 'SUSPENDED'].map(s => (
                      <button
                        key={s}
                        onClick={() => setStatusFilter(s)}
                        className={`px-2.5 py-1 rounded-md font-bold transition-all cursor-pointer ${
                          statusFilter === s ? 'bg-rose-500 text-white shadow' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* User Directory Table */}
              <div className="hud-panel overflow-hidden">
                <div className="panel-header">
                  <h2><Users className="w-3.5 h-3.5 text-teal-400" /> REGISTERED USERS ({filteredUsers.length} shown)</h2>
                  <span className="text-2xs text-slate-400 font-mono">Syncing with Identity DB</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>User &amp; Organization</th>
                        <th>Role</th>
                        <th>Location</th>
                        <th>Contact / Email</th>
                        <th>Credentials / Document</th>
                        <th>Trust Score</th>
                        <th>KYC Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredUsers.map(u => (
                        <tr key={u.id}>
                          <td>
                            <div className="flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-xs text-teal-400">
                                {u.name.charAt(0)}
                              </div>
                              <div>
                                <div className="font-semibold text-white">{u.name}</div>
                                <div className="text-3xs text-slate-500 font-mono">{u.id} &bull; Joined {u.joined}</div>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className={roleBadge[u.role] || 'badge-teal'}>{u.role}</span>
                          </td>
                          <td className="text-slate-300">{u.loc}</td>
                          <td className="font-mono text-3xs text-slate-400">{u.contact}</td>
                          <td className="text-3xs font-mono text-teal-400">{u.landOrGst}</td>
                          <td>
                            <div className="flex items-center gap-1.5">
                              <div className="w-12 bg-slate-800 rounded-full h-1.5 overflow-hidden">
                                <div className="bg-emerald-400 h-full rounded-full" style={{ width: `${u.trustScore}%` }} />
                              </div>
                              <span className="text-3xs font-bold text-emerald-400">{u.trustScore}%</span>
                            </div>
                          </td>
                          <td>
                            {u.status === 'Suspended' ? (
                              <span className="badge-red flex items-center gap-1 w-fit">
                                <XCircle className="w-3 h-3" /> Suspended
                              </span>
                            ) : u.verified ? (
                              <span className="badge-green flex items-center gap-1 w-fit">
                                <BadgeCheck className="w-3 h-3" /> Verified
                              </span>
                            ) : (
                              <span className="badge-amber flex items-center gap-1 w-fit">
                                <Clock className="w-3 h-3" /> Pending KYC
                              </span>
                            )}
                          </td>
                          <td>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => toggleUserVerification(u.id)}
                                className={`text-3xs py-1 px-2 rounded-lg font-bold transition-all cursor-pointer ${
                                  u.verified
                                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                                    : 'bg-teal-500 hover:bg-teal-400 text-slate-950 font-extrabold'
                                }`}
                              >
                                {u.verified ? 'Revoke KYC' : 'Approve KYC'}
                              </button>
                              <button
                                onClick={() => toggleUserSuspension(u.id)}
                                className="text-3xs py-1 px-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/30 cursor-pointer"
                              >
                                {u.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              VIEW 3: VERIFICATION QUEUE
             ======================================================== */}
          {activeNav === 'Verification Queue' && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-rose-500" />
                    KYC AUDIT &amp; DOCUMENT VERIFICATION QUEUE
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Inspect 7/12 Land Titles, Corporate GSTINs, APMC licenses, and Reefer fitness certificates.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xs text-teal-400 bg-teal-500/10 border border-teal-500/30 px-3 py-1 rounded-lg font-mono">
                    AI Auto-Auditor Active (v4.2)
                  </span>
                </div>
              </div>

              {/* Queue Summary Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="stat-hud border-l-4 border-rose-500">
                  <div className="stat-label">PENDING AUDIT SUBMISSIONS</div>
                  <div className="text-2xl font-extrabold text-rose-500">{queue.length}</div>
                  <div className="text-3xs text-slate-400 mt-1">Average wait time: 18 mins</div>
                </div>

                <div className="stat-hud border-l-4 border-teal-400">
                  <div className="stat-label">AI PRE-SCREENING PASS RATE</div>
                  <div className="text-2xl font-extrabold text-teal-400">94.8%</div>
                  <div className="text-3xs text-slate-400 mt-1">DigiLocker &amp; GSTN API Cross-Checked</div>
                </div>

                <div className="stat-hud border-l-4 border-blue-400">
                  <div className="stat-label">ESCROW VOLUME AT RISK</div>
                  <div className="text-2xl font-extrabold text-blue-400">₹1,475,000</div>
                  <div className="text-3xs text-slate-400 mt-1">Awaiting merchant KYC unlock</div>
                </div>
              </div>

              {/* Queue Items List */}
              <div className="space-y-3">
                {queue.length === 0 ? (
                  <div className="hud-panel p-10 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                    <div className="text-sm font-bold text-white">Verification Queue is Empty!</div>
                    <div className="text-xs text-slate-400">All submitted documents and licenses have been audited.</div>
                  </div>
                ) : (
                  queue.map(item => (
                    <div key={item.id} className="hud-panel p-4 hover:border-teal-500/40 transition-all">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2.5">
                            <span className="font-extrabold text-white text-sm">{item.applicant}</span>
                            <span className={roleBadge[item.role] || 'badge-teal'}>{item.role}</span>
                            <span className="badge-red text-3xs font-mono">{item.priority} PRIORITY</span>
                            <span className="text-3xs text-slate-500 font-mono">ID: {item.id} &bull; {item.submittedAt}</span>
                          </div>

                          <div className="text-xs text-slate-300 flex items-center gap-2">
                            <span className="font-semibold text-teal-300">Document:</span>
                            <span>{item.documentType}</span>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 text-3xs text-slate-400 font-mono pt-1">
                            <span>Location: <strong className="text-slate-200">{item.location}</strong></span>
                            <span>Trade Value: <strong className="text-blue-300">{item.tradeLotValue}</strong></span>
                            <span className="flex items-center gap-1 text-emerald-400">
                              <BadgeCheck className="w-3 h-3" />
                              AI Match Confidence: {item.aiConfidence}% ({item.ocrStatus})
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <button
                            onClick={() => approveQueueItem(item)}
                            className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5 cursor-pointer font-bold"
                          >
                            <Check className="w-3.5 h-3.5" /> Approve &amp; Verify
                          </button>
                          <button
                            onClick={() => rejectQueueItem(item)}
                            className="btn-secondary text-xs py-2 px-3 flex items-center gap-1.5 text-rose-400 border-rose-500/30 hover:bg-rose-500/10 cursor-pointer"
                          >
                            <XCircle className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ========================================================
              VIEW 4: ANALYTICS
             ======================================================== */}
          {activeNav === 'Analytics' && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-teal-400" />
                    PLATFORM &amp; COMMODITY ANALYTICS
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Macro trends in agricultural liquidity, direct farmer savings, and multi-state commodity velocity.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xs text-teal-400 bg-teal-500/10 border border-teal-500/30 px-3 py-1 rounded-lg font-mono">
                    Updated 2 mins ago
                  </span>
                </div>
              </div>

              {/* Top Financial Stats */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="stat-hud">
                  <div className="stat-label">TOTAL PLATFORM GMV (YTD)</div>
                  <div className="text-xl font-extrabold text-white">₹42,800,000</div>
                  <div className="text-3xs text-emerald-400 mt-1 font-mono">+34.2% YoY Growth</div>
                </div>

                <div className="stat-hud">
                  <div className="stat-label">PLATFORM 1.5% COMMISSIONS</div>
                  <div className="text-xl font-extrabold text-teal-400">₹642,000</div>
                  <div className="text-3xs text-slate-400 mt-1 font-mono">Zero Hidden Intermediary Fees</div>
                </div>

                <div className="stat-hud">
                  <div className="stat-label">INTERMEDIARY COST SAVED</div>
                  <div className="text-xl font-extrabold text-emerald-400">₹8,420,000</div>
                  <div className="text-3xs text-slate-400 mt-1 font-mono">Direct to Farmer Pockets (+18.4%)</div>
                </div>

                <div className="stat-hud">
                  <div className="stat-label">AVG ESCROW SETTLEMENT SPEED</div>
                  <div className="text-xl font-extrabold text-blue-400">3.8 Hours</div>
                  <div className="text-3xs text-slate-400 mt-1 font-mono">vs 14-21 Days Traditional Mandi</div>
                </div>
              </div>

              {/* Volume Trends Chart & State Distribution */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Bar Chart */}
                <div className="hud-panel p-5 lg:col-span-2 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xs font-bold text-white tracking-wider">MONTHLY COMMODITY DISPATCH VOLUMES (METRIC TONS)</h2>
                      <div className="text-3xs text-slate-400">Aggregated volumes across Wheat, Onions, Tomatoes, and Soybeans</div>
                    </div>
                    <div className="flex items-center gap-3 text-3xs">
                      <span className="flex items-center gap-1 text-teal-400"><div className="w-2 h-2 rounded-full bg-teal-400" /> Wheat</span>
                      <span className="flex items-center gap-1 text-blue-400"><div className="w-2 h-2 rounded-full bg-blue-400" /> Onion</span>
                      <span className="flex items-center gap-1 text-amber-400"><div className="w-2 h-2 rounded-full bg-amber-400" /> Tomato</span>
                    </div>
                  </div>

                  <div style={{ height: 260 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={commodityVolumeData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="month" stroke="#4a6a8a" fontSize={11} />
                        <YAxis stroke="#4a6a8a" fontSize={11} />
                        <Tooltip contentStyle={{ background: '#0a1628', border: '1px solid rgba(0,229,204,0.3)', borderRadius: 8, fontSize: 11 }} />
                        <Bar dataKey="wheat" fill="#00e5cc" radius={[4, 4, 0, 0]} name="Wheat (MT)" />
                        <Bar dataKey="onion" fill="#00b4d8" radius={[4, 4, 0, 0]} name="Onion (MT)" />
                        <Bar dataKey="tomato" fill="#ffbe0b" radius={[4, 4, 0, 0]} name="Tomato (MT)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* State-wise Adoption */}
                <div className="hud-panel p-5 space-y-4">
                  <h2 className="text-xs font-bold text-white tracking-wider flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-teal-400" />
                    GEOGRAPHIC TRADING SHARE
                  </h2>

                  <div className="space-y-3.5">
                    {stateDistribution.map(s => (
                      <div key={s.state} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="font-semibold text-slate-200">{s.state}</span>
                          <span className="font-mono text-slate-400">{s.volume} ({s.percent}%)</span>
                        </div>
                        <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                          <div className="h-full rounded-full" style={{ width: `${s.percent}%`, background: s.color }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 p-3 rounded-xl bg-slate-900/80 border border-slate-800 text-3xs text-slate-400 space-y-1">
                    <div className="font-bold text-teal-400 flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> High-Efficiency Mandi Corridor:
                    </div>
                    <div>Nashik, MH &rarr; Vashi APMC corridor accounts for 42% of all perishable cold-transit lots with 0% spoilage.</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================================
              VIEW 5: SETTINGS
             ======================================================== */}
          {activeNav === 'Settings' && (
            <div className="space-y-5 animate-fade-in max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h1 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                    <Settings className="w-5 h-5 text-teal-400" />
                    PLATFORM GOVERNANCE &amp; SETTINGS
                  </h1>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Configure smart contract escrow terms, AI audit thresholds, and national mandi API polling intervals.
                  </p>
                </div>
              </div>

              {settingsSaved && (
                <div className="p-3.5 rounded-xl bg-teal-500/15 border border-teal-400 text-teal-300 text-xs flex items-center gap-2 shadow-lg">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" />
                  <span>Platform configuration parameters committed successfully to system state!</span>
                </div>
              )}

              {/* Economic Parameters */}
              <div className="hud-panel p-5 space-y-4">
                <h2 className="text-xs font-bold text-white tracking-wider flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-teal-400" />
                  FINANCIAL &amp; ESCROW PARAMETERS
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">
                      Platform Fee Commission: <span className="text-teal-400 font-mono font-bold">{platformFee}%</span>
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="4.0"
                      step="0.1"
                      value={platformFee}
                      onChange={(e) => setPlatformFee(parseFloat(e.target.value))}
                      className="w-full accent-teal-400 cursor-pointer"
                    />
                    <div className="flex justify-between text-3xs text-slate-500 mt-1">
                      <span>0.5% (Low fee incentive)</span>
                      <span>4.0% (Enterprise high margin)</span>
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">
                      Escrow Dispute Grace Period: <span className="text-blue-400 font-mono font-bold">{escrowGraceHours} Hours</span>
                    </label>
                    <select
                      value={escrowGraceHours}
                      onChange={(e) => setEscrowGraceHours(parseInt(e.target.value))}
                      className="input-field text-xs py-1.5 px-3 w-full rounded-lg"
                    >
                      <option value={24}>24 Hours (Fast Settlement)</option>
                      <option value={48}>48 Hours (Standard Perishables)</option>
                      <option value={72}>72 Hours (Long Distance Grains)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* AI & Automation Engine Settings */}
              <div className="hud-panel p-5 space-y-4">
                <h2 className="text-xs font-bold text-white tracking-wider flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-teal-400" />
                  AI DEFECT MODEL &amp; AUTOMATION THRESHOLDS
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">
                      AI Visual Quality Strictness: <span className="text-amber-400 font-mono font-bold">{aiStrictness}%</span>
                    </label>
                    <input
                      type="range"
                      min="70"
                      max="95"
                      step="1"
                      value={aiStrictness}
                      onChange={(e) => setAiStrictness(parseInt(e.target.value))}
                      className="w-full accent-amber-400 cursor-pointer"
                    />
                    <div className="text-3xs text-slate-500 mt-1">
                      Lots scoring below this threshold require manual secondary verification.
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 font-semibold block mb-1">
                      National Mandi Sync Interval:
                    </label>
                    <select
                      value={mandiInterval}
                      onChange={(e) => setMandiInterval(e.target.value)}
                      className="input-field text-xs py-1.5 px-3 w-full rounded-lg"
                    >
                      <option value="15 mins">Every 15 minutes (High accuracy)</option>
                      <option value="30 mins">Every 30 minutes (Standard)</option>
                      <option value="1 hour">Every 1 hour (Low bandwidth)</option>
                    </select>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white text-xs">Auto-Approve DigiLocker Verified KYC</div>
                    <div className="text-3xs text-slate-400">Instantly generate certificates when government API returns 100% Aadhaar match.</div>
                  </div>
                  <button
                    onClick={() => setAutoKycEnabled(!autoKycEnabled)}
                    className="cursor-pointer text-teal-400"
                  >
                    {autoKycEnabled ? <ToggleRight className="w-7 h-7" /> : <ToggleLeft className="w-7 h-7 text-slate-500" />}
                  </button>
                </div>
              </div>

              {/* Maintenance & Security Mode */}
              <div className="hud-panel p-5 space-y-4 border-l-4 border-rose-500">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-white text-xs">Emergency Platform Maintenance Mode</div>
                    <div className="text-3xs text-slate-400">Halts active contract bidding while preserving locked escrow vault assets.</div>
                  </div>
                  <button
                    onClick={() => setMaintenanceMode(!maintenanceMode)}
                    className="cursor-pointer text-rose-500"
                  >
                    {maintenanceMode ? <ToggleRight className="w-7 h-7" /> : <ToggleLeft className="w-7 h-7 text-slate-500" />}
                  </button>
                </div>
              </div>

              {/* Save Button */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  onClick={() => {
                    setSettingsSaved(true);
                    showToast('Platform settings saved and broadcasted to node network!');
                    setTimeout(() => setSettingsSaved(false), 3000);
                  }}
                  className="btn-primary py-2 px-6 text-xs flex items-center gap-2 cursor-pointer font-bold tracking-wide"
                >
                  <CheckCircle2 className="w-4 h-4" /> Save &amp; Apply System Configuration
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
