import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Search, Filter, Users, CheckCircle, Eye, RefreshCw, X, ShieldCheck, Sparkles, ArrowRight, FileText } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const initialMatches = [
  {
    id: 'M-101',
    farmerId: 'F-101',
    buyerId: 'B-201',
    farmer: 'Ramesh Sonawane',
    buyer: 'FreshMart Retail Hub',
    commodity: 'Tomatoes',
    region: 'Maharashtra',
    qty: '800 kg',
    grade: 'Grade A',
    distance: '45 km',
    price: '₹28/kg',
    mandiPrice: '₹22/kg',
    score: 94,
    status: 'Ready',
    breakdown: { base: '₹22,400', logistics: '₹1,200', escrowFee: '₹400', netFarmer: '₹20,800' }
  },
  {
    id: 'M-102',
    farmerId: 'F-102',
    buyerId: 'B-202',
    farmer: 'Suresh Patil',
    buyer: 'Reliance Fresh Distribution',
    commodity: 'Onions',
    region: 'Maharashtra',
    qty: '1,500 kg',
    grade: 'Grade A',
    distance: '62 km',
    price: '₹34/kg',
    mandiPrice: '₹29/kg',
    score: 91,
    status: 'Ready',
    breakdown: { base: '₹51,000', logistics: '₹2,500', escrowFee: '₹900', netFarmer: '₹47,600' }
  },
  {
    id: 'M-103',
    farmerId: 'F-103',
    buyerId: 'B-203',
    farmer: 'Anand Kulkarni',
    buyer: 'ITC Agro Sourcing',
    commodity: 'Wheat',
    region: 'MP',
    qty: '4,000 kg',
    grade: 'Premium',
    distance: '110 km',
    price: '₹32/kg',
    mandiPrice: '₹26/kg',
    score: 88,
    status: 'Ready',
    breakdown: { base: '₹1,28,000', logistics: '₹6,400', escrowFee: '₹2,200', netFarmer: '₹1,19,400' }
  },
  {
    id: 'M-104',
    farmerId: 'F-104',
    buyerId: 'B-204',
    farmer: 'Priya Mahajan',
    buyer: 'Nature Basket Superstores',
    commodity: 'Tomatoes',
    region: 'Karnataka',
    qty: '650 kg',
    grade: 'Grade A',
    distance: '38 km',
    price: '₹30/kg',
    mandiPrice: '₹24/kg',
    score: 86,
    status: 'Ready',
    breakdown: { base: '₹19,500', logistics: '₹1,000', escrowFee: '₹350', netFarmer: '₹18,150' }
  },
  {
    id: 'M-105',
    farmerId: 'F-105',
    buyerId: 'B-205',
    farmer: 'Vikram Joshi',
    buyer: 'Metro Wholesale Cash & Carry',
    commodity: 'Onions',
    region: 'Maharashtra',
    qty: '2,200 kg',
    grade: 'Grade B+',
    distance: '95 km',
    price: '₹31/kg',
    mandiPrice: '₹27/kg',
    score: 82,
    status: 'Ready',
    breakdown: { base: '₹68,200', logistics: '₹3,800', escrowFee: '₹1,200', netFarmer: '₹63,200' }
  },
  {
    id: 'M-106',
    farmerId: 'F-106',
    buyerId: 'B-206',
    farmer: 'Geeta Rao',
    buyer: 'BigBasket Fulfillment',
    commodity: 'Wheat',
    region: 'MP',
    qty: '3,500 kg',
    grade: 'Grade A',
    distance: '140 km',
    price: '₹33/kg',
    mandiPrice: '₹28/kg',
    score: 79,
    status: 'Ready',
    breakdown: { base: '₹1,15,500', logistics: '₹7,000', escrowFee: '₹2,000', netFarmer: '₹1,06,500' }
  },
  {
    id: 'M-107',
    farmerId: 'F-107',
    buyerId: 'B-207',
    farmer: 'Rajan Tiwari',
    buyer: 'Zomato Hyperpure',
    commodity: 'Tomatoes',
    region: 'Karnataka',
    qty: '900 kg',
    grade: 'Standard',
    distance: '85 km',
    price: '₹26/kg',
    mandiPrice: '₹21/kg',
    score: 74,
    status: 'Ready',
    breakdown: { base: '₹23,400', logistics: '₹1,800', escrowFee: '₹450', netFarmer: '₹21,150' }
  },
  {
    id: 'M-108',
    farmerId: 'F-108',
    buyerId: 'B-208',
    farmer: 'Meena Devi',
    buyer: 'DeHaat Procurement Hub',
    commodity: 'Wheat',
    region: 'Karnataka',
    qty: '1,800 kg',
    grade: 'Grade A',
    distance: '175 km',
    price: '₹31/kg',
    mandiPrice: '₹27/kg',
    score: 71,
    status: 'Ready',
    breakdown: { base: '₹55,800', logistics: '₹4,200', escrowFee: '₹950', netFarmer: '₹50,650' }
  }
];

function ScoreBar({ score }) {
  const color = score >= 85 ? '#00ff88' : score >= 75 ? '#ffbe0b' : '#ff3a5c';
  return (
    <div className="flex items-center gap-2">
      <div className="score-bar">
        <div className="score-bar-fill" style={{ width: `${score}%`, background: color, boxShadow: `0 0 4px ${color}60` }}/>
      </div>
      <span className="text-xs font-bold font-mono" style={{ color, minWidth: 32 }}>{score}%</span>
    </div>
  );
}

export default function Marketplace() {
  const { t } = useLanguage();
  const [search, setSearch] = useState('');
  const [commodity, setCommodity] = useState('All');
  const [region, setRegion] = useState('All');
  const [minScore, setMinScore] = useState(0);
  const [approvedIds, setApprovedIds] = useState(new Set(['M-101']));
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [showNotification, setShowNotification] = useState(false);
  const [notificationMsg, setNotificationMsg] = useState('');

  const filtered = initialMatches.filter(m =>
    (commodity === 'All' || m.commodity === commodity) &&
    (region === 'All' || m.region === region) &&
    m.score >= minScore &&
    (search === '' || 
      m.farmer.toLowerCase().includes(search.toLowerCase()) || 
      m.buyer.toLowerCase().includes(search.toLowerCase()) ||
      m.farmerId.toLowerCase().includes(search.toLowerCase()) ||
      m.buyerId.toLowerCase().includes(search.toLowerCase())
    )
  );

  const handleApprove = (match) => {
    setApprovedIds(prev => new Set([...prev, match.id]));
    setNotificationMsg(`Smart Contract #${match.id} Approved: Escrow locked for ${match.buyer}`);
    setShowNotification(true);
    setSelectedMatch(null);
    setTimeout(() => setShowNotification(false), 3500);
  };

  const handleApproveTop = () => {
    const unapproved = filtered.find(m => !approvedIds.has(m.id));
    if (unapproved) {
      setSelectedMatch(unapproved);
    } else {
      setNotificationMsg('All visible matches are already approved!');
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 2500);
    }
  };

  const handleReset = () => {
    setSearch('');
    setCommodity('All');
    setRegion('All');
    setMinScore(0);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#060b14' }}>
      <Navbar />
      <div className="page-content max-w-screen-2xl">

        {/* Floating Notification */}
        {showNotification && (
          <div className="fixed top-16 right-6 z-50 p-3.5 px-4 rounded-xl flex items-center gap-3 animate-fade-in shadow-2xl"
               style={{ background: 'rgba(10, 22, 40, 0.95)', border: '1px solid #00e5cc', color: '#00e5cc' }}>
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span className="text-xs font-bold tracking-wide">{notificationMsg}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <Users className="w-5 h-5" style={{ color: '#00e5cc' }} />
              <h1 className="text-lg font-bold text-white tracking-wider uppercase">
                {t('market.title', 'FARMER–BUYER MATCHING MATRIX')}
              </h1>
              <span className="badge-teal">AI-POWERED</span>
            </div>
            <p className="text-xs" style={{ color: '#4a6a8a' }}>
              {t('market.subtitle', 'Multi-variable matching algorithm optimizing price realization, transit cost, reliability, and produce freshness')}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={handleApproveTop}
              className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5"
            >
              <CheckCircle className="w-3.5 h-3.5"/>
              Approve Best Match
            </button>
            <button 
              onClick={() => setSelectedMatch(filtered[0] || initialMatches[0])}
              className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5"/>
              Inspect Contract
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="hud-panel p-3.5 mb-4 flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2 text-xs" style={{ color: '#4a6a8a', letterSpacing: '0.08em' }}>
            <Filter className="w-3.5 h-3.5"/>FILTERS:
          </div>

          <div className="flex items-center gap-1.5">
            <label className="text-2xs font-semibold uppercase" style={{ color: '#3b5580' }}>Commodity</label>
            <select 
              className="input-field py-1 px-2 text-xs w-32" 
              value={commodity} 
              onChange={e => setCommodity(e.target.value)}
            >
              <option value="All">{t('market.filterAll', 'All Crops')}</option>
              <option value="Tomatoes">{t('market.filterTomatoes', 'Tomatoes')}</option>
              <option value="Onions">{t('market.filterOnions', 'Onions')}</option>
              <option value="Wheat">{t('market.filterWheat', 'Wheat')}</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label className="text-2xs font-semibold uppercase" style={{ color: '#3b5580' }}>Region</label>
            <select 
              className="input-field py-1 px-2 text-xs w-36" 
              value={region} 
              onChange={e => setRegion(e.target.value)}
            >
              <option value="All">All Regions</option>
              <option value="Maharashtra">Maharashtra</option>
              <option value="MP">Madhya Pradesh</option>
              <option value="Karnataka">Karnataka</option>
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label className="text-2xs font-semibold uppercase" style={{ color: '#3b5580' }}>Min Score</label>
            <select 
              className="input-field py-1 px-2 text-xs w-24" 
              value={minScore} 
              onChange={e => setMinScore(Number(e.target.value))}
            >
              <option value={0}>All</option>
              <option value={75}>75%+</option>
              <option value={85}>85%+</option>
              <option value={90}>90%+</option>
            </select>
          </div>

          <div className="relative ml-auto">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5" style={{ color: '#3b5580' }}/>
            <input 
              type="text" 
              placeholder="Search farmer, buyer, ID..."
              className="input-field py-1 pl-8 pr-3 text-xs w-56"
              value={search} 
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <button 
            onClick={handleReset}
            className="btn-secondary text-xs py-1 px-3 flex items-center gap-1.5"
            title="Reset filters"
          >
            <RefreshCw className="w-3 h-3"/>Reset
          </button>
        </div>

        {/* Match count and legend */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-bold" style={{ color: '#4a6a8a' }}>
            SHOWING <span style={{ color: '#00e5cc' }}>{filtered.length}</span> OF {initialMatches.length} AI-CALCULATED MATCHES
          </span>
          <div className="flex gap-2">
            <span className="badge-green">High Score ≥85%</span>
            <span className="badge-amber">Good Match 75-84%</span>
            <span className="badge-red">Moderate &lt;75%</span>
          </div>
        </div>

        {/* Table */}
        <div className="hud-panel overflow-hidden">
          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Farmer</th>
                  <th>Buyer</th>
                  <th>Commodity</th>
                  <th>Quantity</th>
                  <th>Quality</th>
                  <th>Region / Dist</th>
                  <th>Agreed Price</th>
                  <th>Match Score</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-8 text-slate-500 text-xs">
                      No matches found for current filter criteria. Click "Reset" to view all records.
                    </td>
                  </tr>
                ) : (
                  filtered.map((m, i) => {
                    const approved = approvedIds.has(m.id);
                    const rowBg = approved ? 'rgba(0,229,204,0.04)' : i % 2 === 0 ? 'transparent' : 'rgba(27,58,92,0.1)';
                    return (
                      <tr key={m.id} style={{ background: rowBg }}>
                        <td>
                          <div>
                            <div className="font-bold text-xs" style={{ color: '#e2e8f0' }}>{m.farmer}</div>
                            <div className="font-mono text-2xs" style={{ color: '#00e5cc' }}>{m.farmerId}</div>
                          </div>
                        </td>
                        <td>
                          <div>
                            <div className="font-medium text-xs" style={{ color: '#cbd5e1' }}>{m.buyer}</div>
                            <div className="font-mono text-2xs" style={{ color: '#00b4d8' }}>{m.buyerId}</div>
                          </div>
                        </td>
                        <td>
                          <div className="flex items-center gap-1.5">
                            <span>{m.commodity === 'Tomatoes' ? '🍅' : m.commodity === 'Onions' ? '🧅' : '🌾'}</span>
                            <span style={{ color: '#e2e8f0' }}>{m.commodity}</span>
                          </div>
                        </td>
                        <td className="font-mono" style={{ color: '#e2e8f0' }}>{m.qty}</td>
                        <td><span className="badge-teal">{m.grade}</span></td>
                        <td>
                          <div className="text-xs" style={{ color: '#8ba3c7' }}>{m.region}</div>
                          <div className="text-2xs" style={{ color: '#4a6a8a' }}>{m.distance}</div>
                        </td>
                        <td>
                          <div className="font-bold font-mono" style={{ color: '#ffbe0b' }}>{m.price}</div>
                          <div className="text-2xs" style={{ color: '#00ff88' }}>Mandi: {m.mandiPrice}</div>
                        </td>
                        <td><ScoreBar score={m.score}/></td>
                        <td>
                          <div className="flex items-center gap-2">
                            {approved ? (
                              <button 
                                onClick={() => setSelectedMatch(m)}
                                className="badge-green flex items-center gap-1 px-2.5 py-1 cursor-pointer"
                              >
                                <CheckCircle className="w-3 h-3"/>Locked
                              </button>
                            ) : (
                              <button 
                                className="btn-primary text-xs py-1 px-2.5"
                                onClick={() => handleApprove(m)}
                                style={{ background: `linear-gradient(135deg, rgba(0,229,204,0.2), rgba(0,229,204,0.05))`, fontSize: '0.68rem' }}
                              >
                                Approve
                              </button>
                            )}
                            <button 
                              onClick={() => setSelectedMatch(m)}
                              className="p-1 rounded hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
                              title="View Contract Details"
                            >
                              <FileText className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-4 py-3 flex flex-col sm:flex-row justify-between items-center gap-2" style={{ borderTop: '1px solid rgba(27,58,92,0.3)' }}>
            <span className="text-2xs flex items-center gap-2" style={{ color: '#3b5580' }}>
              <Sparkles className="w-3 h-3 text-teal-400" />
              AI MATCHING ENGINE: MatchScore-v2.3 · P2P Direct Settlement Activated
            </span>
            <button 
              onClick={() => setSelectedMatch(filtered[0] || initialMatches[0])}
              className="btn-secondary text-xs py-1 px-3 flex items-center gap-1"
            >
              Examine Full Smart Contract <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        </div>

        {/* Modal: Smart Contract Details */}
        {selectedMatch && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(3, 7, 18, 0.85)', backdropFilter: 'blur(8px)' }}>
            <div className="hud-panel w-full max-w-lg p-5 animate-fade-in relative" style={{ borderColor: '#00e5cc' }}>
              <button 
                onClick={() => setSelectedMatch(null)}
                className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2.5 mb-4">
                <ShieldCheck className="w-5 h-5 text-teal-400" />
                <h2 className="text-sm font-bold text-white tracking-wider uppercase">
                  AGRI-ESCROW SMART CONTRACT #{selectedMatch.id}
                </h2>
              </div>

              <div className="p-3.5 rounded-xl mb-4" style={{ background: 'rgba(6, 11, 20, 0.7)', border: '1px solid rgba(0, 229, 204, 0.15)' }}>
                <div className="grid grid-cols-2 gap-3 text-xs mb-3">
                  <div>
                    <div className="text-2xs text-slate-400 uppercase">Farmer Entity</div>
                    <div className="font-bold text-white mt-0.5">{selectedMatch.farmer}</div>
                    <div className="text-2xs text-teal-400 font-mono">{selectedMatch.farmerId}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-slate-400 uppercase">Buyer Organization</div>
                    <div className="font-bold text-white mt-0.5">{selectedMatch.buyer}</div>
                    <div className="text-2xs text-sky-400 font-mono">{selectedMatch.buyerId}</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-center">
                  <div>
                    <div className="text-2xs text-slate-400">Produce</div>
                    <div className="font-bold text-xs text-white mt-0.5">{selectedMatch.commodity}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-slate-400">Total Lot</div>
                    <div className="font-bold text-xs text-white mt-0.5">{selectedMatch.qty}</div>
                  </div>
                  <div>
                    <div className="text-2xs text-slate-400">AI Match</div>
                    <div className="font-bold text-xs text-emerald-400 mt-0.5">{selectedMatch.score}%</div>
                  </div>
                </div>
              </div>

              {/* Financial Breakup */}
              <div className="space-y-2 mb-4">
                <div className="text-2xs uppercase tracking-wider font-bold text-slate-400">Financial Settlement Breakdown</div>
                <div className="p-3 rounded-lg space-y-1.5 text-xs" style={{ background: 'rgba(27, 58, 92, 0.2)' }}>
                  <div className="flex justify-between text-slate-300">
                    <span>Gross Value ({selectedMatch.qty} @ {selectedMatch.price})</span>
                    <span className="font-mono font-bold text-white">{selectedMatch.breakdown.base}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Dedicated Logistics Route ({selectedMatch.distance})</span>
                    <span className="font-mono text-slate-400">-{selectedMatch.breakdown.logistics}</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Escrow & Quality Verification</span>
                    <span className="font-mono text-slate-400">-{selectedMatch.breakdown.escrowFee}</span>
                  </div>
                  <div className="hud-divider my-1.5" />
                  <div className="flex justify-between font-bold text-teal-400">
                    <span>Direct Net Payout to Farmer</span>
                    <span className="font-mono text-base">{selectedMatch.breakdown.netFarmer}</span>
                  </div>
                </div>
              </div>

              {/* Status and Action */}
              <div className="flex gap-2">
                <button 
                  onClick={() => handleApprove(selectedMatch)}
                  className="btn-primary flex-1 py-2.5 text-xs flex items-center justify-center gap-1.5 font-bold"
                  style={{ background: 'linear-gradient(135deg, rgba(0,229,204,0.3), rgba(0,229,204,0.1))', border: '1px solid #00e5cc' }}
                >
                  <CheckCircle className="w-4 h-4" />
                  {approvedIds.has(selectedMatch.id) ? 'Re-Verify Escrow Contract' : 'Lock Escrow & Dispatch'}
                </button>
                <button 
                  onClick={() => setSelectedMatch(null)}
                  className="btn-secondary py-2.5 px-4 text-xs"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
