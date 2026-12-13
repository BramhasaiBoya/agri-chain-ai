import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import {
  User, ShieldCheck, CheckCircle2, MapPin, Phone,
  CreditCard, Award, FileText, Bell, Globe, Save,
  Edit3
} from 'lucide-react';
import LanguageSelector from '../components/LanguageSelector';

export default function UserProfile({ role: propRole }) {
  const location = useLocation();

  const isBuyerRoute = location.pathname.includes('/buyer');
  const role = propRole || (isBuyerRoute ? 'BUYER' : 'FARMER');

  const [isEditing, setIsEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Farmer Profile State
  const [farmerData, setFarmerData] = useState({
    fullName: 'Ramesh Balasaheb Sonawane',
    phone: '+91 98224 81940',
    email: 'ramesh.sonawane.farm@agrimail.in',
    village: 'Pimpalgaon Baswant',
    district: 'Nashik',
    state: 'Maharashtra',
    pincode: '422209',
    landHoldingAcres: '22.5',
    khasraNo: 'KH-891/2, KH-891/3',
    soilType: 'Medium Black Alluvial (Rich Humus)',
    soilHealthScore: '92 / 100',
    organicCertified: true,
    bankName: 'State Bank of India (Agri Hub Niphad)',
    accountNo: '•••• •••• 4892',
    ifsc: 'SBIN0001428',
    upiId: 'ramesh.farmer@oksbi',
    kccLimit: '₹7,50,000',
    creditScore: 792,
    smsAlerts: true,
    whatsappAlerts: true,
  });

  // Buyer Profile State
  const [buyerData, setBuyerData] = useState({
    companyName: 'Reliance Retail Fresh Logistics Ltd',
    contactPerson: 'Vikram Malhotra (Procurement Head)',
    phone: '+91 98110 55421',
    email: 'v.malhotra@relianceretail.com',
    gstin: '27AAACR1234F1Z8',
    pan: 'AAACR1234F',
    hubLocation: 'Sector 19, Vashi APMC Terminal, Navi Mumbai',
    procurementCap: '₹50,00,000 / month',
    escrowBalance: '₹14,80,000',
    verifiedInstitutions: true,
    smsAlerts: true,
    whatsappAlerts: true,
  });

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ background: '#060b14', color: '#c9d1d9' }}>
      <Sidebar role={role} />

      <div className="flex-1 flex flex-col h-full overflow-y-auto">
        {/* Top Header */}
        <header
          className="px-6 py-3.5 flex items-center justify-between flex-shrink-0"
          style={{ background: 'rgba(10,22,40,0.85)', borderBottom: '1px solid rgba(0,229,204,0.12)', backdropFilter: 'blur(10px)' }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: 'rgba(0,229,204,0.12)', border: '1px solid rgba(0,229,204,0.3)' }}
            >
              <User className="w-5 h-5 text-teal-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-white tracking-wide uppercase">
                  {role === 'FARMER' ? 'Kisan Verified Profile & Land Vault' : 'Institutional Buyer Credentials'}
                </h1>
                <span className="badge-teal text-2xs uppercase">KYC Verified</span>
              </div>
              <p className="text-xs text-slate-400">
                Official Aadhaar/GSTIN verification, escrow payout banking, and soil health credentials
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {saveSuccess && (
              <span className="text-2xs text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 size={13} /> Changes Saved Successfully!
              </span>
            )}
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="btn-secondary py-2 px-3 text-xs flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 size={14} className="text-teal-400" />
              <span>{isEditing ? 'Cancel Edit' : 'Edit Profile Details'}</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <main className="p-6 space-y-6 max-w-6xl w-full mx-auto">
          {/* Identity Header Card */}
          <div className="hud-panel p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-l-4 border-teal-400">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-teal-500/20 border-2 border-teal-400 flex items-center justify-center text-teal-300 font-extrabold text-xl shadow-lg shadow-teal-500/10">
                {role === 'FARMER' ? 'RS' : 'RR'}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-bold text-white">
                    {role === 'FARMER' ? farmerData.fullName : buyerData.companyName}
                  </h2>
                  <span className="inline-flex items-center text-3xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 font-bold">
                    <ShieldCheck size={11} className="mr-1" />
                    {role === 'FARMER' ? 'AADHAAR & LAND VERIFIED' : 'GSTIN VERIFIED CORP'}
                  </span>
                </div>
                <div className="text-xs text-slate-400 flex items-center gap-3 mt-1">
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-teal-400" />
                    {role === 'FARMER'
                      ? `${farmerData.village}, ${farmerData.district}, ${farmerData.state}`
                      : buyerData.hubLocation}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Phone size={12} className="text-teal-400" />
                    {role === 'FARMER' ? farmerData.phone : buyerData.phone}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 font-mono">
              <div className="text-right">
                <div className="text-3xs uppercase text-slate-400">
                  {role === 'FARMER' ? 'Agri-Credit CIBIL Score' : 'Available Escrow Deposit'}
                </div>
                <div className="text-lg font-extrabold text-emerald-400">
                  {role === 'FARMER' ? `${farmerData.creditScore} / 900` : buyerData.escrowBalance}
                </div>
                <div className="text-3xs text-teal-300">
                  {role === 'FARMER' ? 'Tier 1 Prime Farmer' : 'Instant Collateral Active'}
                </div>
              </div>
            </div>
          </div>

          {/* Form & Profile Details */}
          <form onSubmit={handleSave} className="space-y-6">
            {role === 'FARMER' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Land & Crop Production Profile */}
                <div className="hud-panel p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <Award className="w-4 h-4 text-teal-400" />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                        Land Holding & Soil Credentials
                      </h3>
                    </div>
                    <span className="badge-teal text-2xs">Geotagged</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                        Cultivated Land Area (Acres)
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={farmerData.landHoldingAcres}
                        onChange={(e) => setFarmerData({ ...farmerData, landHoldingAcres: e.target.value })}
                        className={`input-field text-xs py-1.5 px-3 w-full font-mono rounded ${
                          !isEditing ? 'opacity-80 bg-slate-900/50' : ''
                        }`}
                      />
                    </div>

                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                        Khasra / Khatauni Survey Numbers
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={farmerData.khasraNo}
                        onChange={(e) => setFarmerData({ ...farmerData, khasraNo: e.target.value })}
                        className={`input-field text-xs py-1.5 px-3 w-full font-mono rounded ${
                          !isEditing ? 'opacity-80 bg-slate-900/50' : ''
                        }`}
                      />
                    </div>

                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                        Soil Classification & Fertility Rating
                      </label>
                      <div className="p-2.5 rounded bg-slate-900 border border-slate-800 flex justify-between items-center">
                        <span className="text-slate-300">{farmerData.soilType}</span>
                        <span className="text-emerald-400 font-mono font-bold">{farmerData.soilHealthScore}</span>
                      </div>
                    </div>

                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                        Village / Tehsil / District
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={`${farmerData.village}, ${farmerData.district}, ${farmerData.state} - ${farmerData.pincode}`}
                        onChange={(e) => setFarmerData({ ...farmerData, village: e.target.value })}
                        className={`input-field text-xs py-1.5 px-3 w-full rounded ${
                          !isEditing ? 'opacity-80 bg-slate-900/50' : ''
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Direct Escrow Payout Banking */}
                <div className="hud-panel p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-emerald-400" />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                        Direct Escrow Settlement Bank Account
                      </h3>
                    </div>
                    <span className="badge-green text-2xs">Auto-Wire Active</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                        Bank Name & Branch
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={farmerData.bankName}
                        onChange={(e) => setFarmerData({ ...farmerData, bankName: e.target.value })}
                        className={`input-field text-xs py-1.5 px-3 w-full rounded ${
                          !isEditing ? 'opacity-80 bg-slate-900/50' : ''
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                          Account Number
                        </label>
                        <input
                          type="text"
                          disabled
                          value={farmerData.accountNo}
                          className="input-field text-xs py-1.5 px-3 w-full font-mono rounded opacity-70 bg-slate-900/50"
                        />
                      </div>
                      <div>
                        <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                          IFSC Code
                        </label>
                        <input
                          type="text"
                          disabled={!isEditing}
                          value={farmerData.ifsc}
                          onChange={(e) => setFarmerData({ ...farmerData, ifsc: e.target.value })}
                          className={`input-field text-xs py-1.5 px-3 w-full font-mono rounded ${
                            !isEditing ? 'opacity-80 bg-slate-900/50' : ''
                          }`}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">
                        Direct Settlement UPI VPA
                      </label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={farmerData.upiId}
                        onChange={(e) => setFarmerData({ ...farmerData, upiId: e.target.value })}
                        className={`input-field text-xs py-1.5 px-3 w-full font-mono rounded text-teal-300 font-bold ${
                          !isEditing ? 'opacity-80 bg-slate-900/50' : ''
                        }`}
                      />
                    </div>

                    <div className="p-3 rounded-lg bg-teal-500/10 border border-teal-500/25 flex items-center justify-between text-2xs">
                      <div>
                        <span className="font-bold text-teal-300 block">Pre-Approved Kisan Credit Card</span>
                        <span className="text-slate-400">Available interest subvention: 3.0% p.a.</span>
                      </div>
                      <span className="font-mono font-bold text-white text-xs">{farmerData.kccLimit}</span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Buyer Corporate Profile */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="hud-panel p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-teal-400" />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                        Corporate & Tax Verification
                      </h3>
                    </div>
                    <span className="badge-teal text-2xs">GST 3B Compliant</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">Corporate Entity Name</label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={buyerData.companyName}
                        onChange={(e) => setBuyerData({ ...buyerData, companyName: e.target.value })}
                        className="input-field text-xs py-1.5 px-3 w-full rounded"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">GSTIN</label>
                        <input
                          type="text"
                          disabled
                          value={buyerData.gstin}
                          className="input-field text-xs py-1.5 px-3 w-full font-mono rounded opacity-70 bg-slate-900/50"
                        />
                      </div>
                      <div>
                        <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">Corporate PAN</label>
                        <input
                          type="text"
                          disabled
                          value={buyerData.pan}
                          className="input-field text-xs py-1.5 px-3 w-full font-mono rounded opacity-70 bg-slate-900/50"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">Authorized Procurement Lead</label>
                      <input
                        type="text"
                        disabled={!isEditing}
                        value={buyerData.contactPerson}
                        onChange={(e) => setBuyerData({ ...buyerData, contactPerson: e.target.value })}
                        className="input-field text-xs py-1.5 px-3 w-full rounded"
                      />
                    </div>
                  </div>
                </div>

                <div className="hud-panel p-5 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-blue-400" />
                      <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                        Procurement & Escrow Facility
                      </h3>
                    </div>
                    <span className="badge-blue text-2xs">Institutional</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">Monthly Procurement Limit</label>
                      <input
                        type="text"
                        disabled
                        value={buyerData.procurementCap}
                        className="input-field text-xs py-1.5 px-3 w-full font-mono rounded text-blue-300 font-bold bg-slate-900/50"
                      />
                    </div>
                    <div>
                      <label className="text-2xs uppercase text-slate-400 font-bold block mb-1">Pre-Funded Escrow Balance</label>
                      <div className="p-3 rounded-lg bg-blue-950/30 border border-blue-500/30 flex justify-between items-center font-mono">
                        <span className="text-slate-300 text-xs">Active Cash Collateral</span>
                        <span className="text-base font-bold text-emerald-400">{buyerData.escrowBalance}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification & System Preferences */}
            <div className="hud-panel p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-amber-400" />
                  <h3 className="text-xs font-bold text-white uppercase tracking-wider">
                    Telemetry & Notification Triggers
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <Globe size={13} className="text-teal-400" />
                  <LanguageSelector variant="sidebar" />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <label className="flex items-center justify-between p-3 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer">
                  <div>
                    <span className="font-bold text-white block">Instant SMS Mandi Rate Triggers</span>
                    <span className="text-2xs text-slate-400">Receive morning APMC price updates on mobile</span>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-400" />
                </label>

                <label className="flex items-center justify-between p-3 rounded-lg bg-slate-900/70 border border-slate-800 cursor-pointer">
                  <div>
                    <span className="font-bold text-white block">WhatsApp E-Way Bill & Escrow Releases</span>
                    <span className="text-2xs text-slate-400">Real-time payment milestone and truck GPS alerts</span>
                  </div>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-teal-400" />
                </label>
              </div>

              {isEditing && (
                <div className="pt-2 flex justify-end">
                  <button type="submit" className="btn-primary py-2 px-6 text-xs flex items-center gap-1.5 cursor-pointer">
                    <Save size={14} />
                    <span>Save Updated Profile</span>
                  </button>
                </div>
              )}
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
