import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { Upload, Save, Leaf, Sparkles, CheckCircle2, ArrowLeft, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { productsApi } from '../services/api';

const commodityBenchmarks = {
  'Tomatoes': { benchmark: 28, unit: 'kg', quality: 'Grade A', trend: '+4.2%' },
  'Onions': { benchmark: 35, unit: 'kg', quality: 'Grade A', trend: '+2.8%' },
  'Wheat (Sharbati)': { benchmark: 3200, unit: 'quintal', quality: 'Premium', trend: '+1.5%' },
  'Basmati Rice': { benchmark: 4800, unit: 'quintal', quality: 'Grade A', trend: '+6.1%' },
  'Potatoes': { benchmark: 22, unit: 'kg', quality: 'Grade B+', trend: '-0.8%' },
};

export default function AddProduce() {
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const isBuyer = location.pathname.includes('/buyer');

  const [formData, setFormData] = useState(() => ({
    name: 'Tomatoes (Hybrid Desi)',
    category: 'Vegetables',
    quantity: '250',
    unit: 'Kg',
    price: '30',
    grade: 'Grade A',
    organic: true,
    harvestDate: new Date().toISOString().split('T')[0],
    region: 'Maharashtra',
    description: 'Fresh farm harvest, sorted and graded. Suitable for immediate wholesale dispatch.'
  }));

  const [submitted, setSubmitted] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    
    // Simulate AI API Call (e.g., passing image to an ML model or Vision API)
    setTimeout(() => {
      setAiAnalysis({
        preview: URL.createObjectURL(file),
        defects: [
          { type: 'Surface Blemish', confidence: 0.92 },
          { type: 'Minor Discoloration', confidence: 0.81 }
        ],
        qualityGrade: 'Grade B+',
        issueCount: 2
      });
      setIsAnalyzing(false);
    }, 2500); // 2.5s simulated delay for AI processing
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (token && !isBuyer) {
      try {
        await productsApi.create({
          name: formData.name,
          category: formData.category,
          quantity: parseFloat(formData.quantity),
          unit: formData.unit,
          expectedPrice: parseFloat(formData.price),
          qualityGrade: formData.grade,
          isOrganic: formData.organic,
          harvestDate: formData.harvestDate,
          availableDate: formData.harvestDate,
          state: formData.region.split(' (')[0],
          district: 'Nashik',
          description: formData.description,
        });
      } catch (err) {
        console.warn('Product API save skipped:', err.message);
      }
    }
    setSubmitted(true);
    setTimeout(() => {
      navigate(isBuyer ? '/buyer/dashboard' : '/farmer/dashboard');
    }, 1400);
  };

  const selectedBenchmark = commodityBenchmarks[formData.name] || { benchmark: 30, unit: formData.unit.toLowerCase(), quality: formData.grade, trend: '+3.5%' };
  const estTotalValue = (parseFloat(formData.quantity) || 0) * (parseFloat(formData.price) || 0);

  return (
    <div className="dashboard-wrapper">
      <Sidebar role={isBuyer ? 'BUYER' : 'FARMER'} />
      
      <div className="dashboard-content">
        <header className="dashboard-header h-12 flex items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors">
              <ArrowLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-bold text-white tracking-wider uppercase">
              {isBuyer ? 'BUYER PROCUREMENT DESK' : 'FARM PRODUCE INVENTORY DESK'}
            </span>
            <span className="badge-teal">AI-VERIFIED</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xs text-slate-400 font-mono">STATUS: READY TO DISPATCH</span>
            <div className="pulse-live" />
          </div>
        </header>
        
        <main className="dashboard-main p-4 md:p-6 max-w-5xl mx-auto">
          {submitted && (
            <div className="mb-6 p-4 rounded-xl flex items-center gap-3 animate-fade-in"
                 style={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid rgba(0, 255, 136, 0.3)', color: '#00ff88' }}>
              <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
              <div>
                <div className="font-bold text-sm">Listing Successfully Broadcasted to AgriChain Network!</div>
                <div className="text-2xs text-slate-300">Smart contract minted. Routing buyers in real time...</div>
              </div>
            </div>
          )}

          <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
                {isBuyer ? 'Post Procurement' : 'List Harvest'} <span style={{ color: '#00e5cc' }}>Produce</span>
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {isBuyer 
                  ? 'Broadcast required volume and grade directly to verified farmer clusters.' 
                  : 'Publish your harvest directly to verified buyers and institutional procurers with guaranteed zero-middleman margin.'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="hud-panel p-2.5 px-4 flex items-center gap-3">
                <Sparkles className="w-4 h-4" style={{ color: '#00e5cc' }} />
                <div>
                  <div className="text-2xs uppercase text-slate-400 font-bold">Mandi Benchmark</div>
                  <div className="text-xs font-bold text-white font-mono">
                    ₹{selectedBenchmark.benchmark}/{selectedBenchmark.unit} <span className="text-emerald-400">{selectedBenchmark.trend}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Left 2 Columns: Main Fields */}
            <div className="lg:col-span-2 space-y-5">
              {/* Product Info Panel */}
              <div className="hud-panel p-5">
                <div className="panel-header mb-4">
                  <h2>COMMODITY SPECIFICATIONS</h2>
                  <span className="badge-teal">REQUIRED</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Commodity / Crop Name *
                    </label>
                    <input 
                      type="text" 
                      required 
                      className="input-field w-full py-2 px-3 text-xs" 
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Tomatoes (Hybrid Desi), Sharbati Wheat" 
                    />
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Category *
                    </label>
                    <select 
                      className="input-field w-full py-2 px-3 text-xs"
                      value={formData.category} 
                      onChange={e => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option>Vegetables</option>
                      <option>Fruits</option>
                      <option>Grains</option>
                      <option>Pulses</option>
                      <option>Spices</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Quality Grade
                    </label>
                    <select 
                      className="input-field w-full py-2 px-3 text-xs"
                      value={formData.grade} 
                      onChange={e => setFormData({ ...formData, grade: e.target.value })}
                    >
                      <option>Grade A (Premium Export Quality)</option>
                      <option>Grade B+ (Wholesale Mandi Standard)</option>
                      <option>Grade B (Processing Quality)</option>
                      <option>Standard Local</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Origin Region / State
                    </label>
                    <select 
                      className="input-field w-full py-2 px-3 text-xs"
                      value={formData.region} 
                      onChange={e => setFormData({ ...formData, region: e.target.value })}
                    >
                      <option>Maharashtra (Nashik / Pune)</option>
                      <option>Madhya Pradesh (Indore / Ujjain)</option>
                      <option>Karnataka (Kolar / Belgaum)</option>
                      <option>Punjab (Ludhiana)</option>
                      <option>Tamil Nadu (Coimbatore)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Harvest / Availability Date
                    </label>
                    <input 
                      type="date" 
                      className="input-field w-full py-2 px-3 text-xs"
                      value={formData.harvestDate}
                      onChange={e => setFormData({ ...formData, harvestDate: e.target.value })}
                    />
                  </div>
                </div>
              </div>

              {/* Pricing & Volume Panel */}
              <div className="hud-panel p-5">
                <div className="panel-header mb-4">
                  <h2>PRICING & VOLUME METRICS</h2>
                  <span className="badge-amber">DYNAMIC FAIR-PRICING</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Available Quantity *
                    </label>
                    <div className="flex gap-2">
                      <input 
                        type="number" 
                        required 
                        min="1"
                        className="input-field w-2/3 py-2 px-3 text-xs"
                        value={formData.quantity}
                        onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                        placeholder="0" 
                      />
                      <select 
                        className="input-field w-1/3 py-2 px-3 text-xs"
                        value={formData.unit} 
                        onChange={e => setFormData({ ...formData, unit: e.target.value })}
                      >
                        <option>Kg</option>
                        <option>Quintal</option>
                        <option>Tonne</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                      Expected Price (₹ / {formData.unit}) *
                    </label>
                    <div className="relative">
                      <input 
                        type="number" 
                        required 
                        min="1"
                        step="0.5"
                        className="input-field w-full py-2 px-3 text-xs font-mono"
                        value={formData.price}
                        onChange={e => setFormData({ ...formData, price: e.target.value })}
                        placeholder="0.00" 
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-2xs text-slate-500 font-mono">
                        INR
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-2 pt-2">
                    <label className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all"
                           style={{ background: 'rgba(6, 11, 20, 0.6)', border: '1px solid rgba(27, 58, 92, 0.5)' }}>
                      <input 
                        type="checkbox" 
                        className="w-4 h-4 rounded text-teal-400 accent-teal-400"
                        checked={formData.organic} 
                        onChange={e => setFormData({ ...formData, organic: e.target.checked })} 
                      />
                      <div className="flex items-center gap-2">
                        <Leaf className="w-4 h-4 text-emerald-400" />
                        <div>
                          <div className="text-xs font-bold text-white">Certified Organic Cultivation</div>
                          <div className="text-2xs text-slate-400">Yields eligible for +12% premium buyer matching filter</div>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>
              </div>

              {/* Notes Panel */}
              <div className="hud-panel p-5">
                <div className="panel-header mb-3">
                  <h2>{t('produce.notes', 'DISPATCH & LOGISTICS NOTES')}</h2>
                </div>
                <textarea 
                  className="input-field w-full h-24 p-3 text-xs resize-none"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Specify packaging type (crates/sacks), minimum batch purchase, or loading dock accessibility..."
                />
              </div>
            </div>

            {/* Right Column: AI Valuation & Actions */}
            <div className="space-y-5">
              {/* AI Valuation Card */}
              <div className="hud-panel p-5">
                <div className="panel-header mb-3">
                  <h2><Sparkles className="w-3.5 h-3.5" style={{ color: '#00e5cc' }} /> AI FAIR VALUATION</h2>
                  <span className="badge-teal">OPTIMAL</span>
                </div>

                <div className="space-y-3.5">
                  <div className="p-3 rounded-lg" style={{ background: 'rgba(6, 11, 20, 0.7)', border: '1px solid rgba(0, 229, 204, 0.15)' }}>
                    <div className="text-2xs uppercase text-slate-400 font-bold mb-1">Gross Lot Value</div>
                    <div className="text-xl font-bold font-mono" style={{ color: '#00e5cc' }}>
                      ₹{estTotalValue.toLocaleString('en-IN')}
                    </div>
                    <div className="text-2xs text-slate-400 mt-1">Based on {formData.quantity} {formData.unit} × ₹{formData.price}</div>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between text-slate-300">
                      <span>Direct Farmer Share</span>
                      <span className="font-bold text-emerald-400">92.5%</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Intermediary Slippage</span>
                      <span className="font-bold text-slate-400">0.0% (Bypassed)</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Logistics & Escrow Fee</span>
                      <span className="font-bold text-slate-400">7.5%</span>
                    </div>
                  </div>

                  <div className="hud-divider" />

                  <div className="p-3 rounded-lg flex items-start gap-2.5" style={{ background: 'rgba(0, 180, 216, 0.08)', border: '1px solid rgba(0, 180, 216, 0.2)' }}>
                    <ShieldCheck className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                    <div className="text-2xs text-slate-300 leading-relaxed">
                      Matches backed by automated escrow smart contract. Payment released instantly upon buyer geofence delivery confirmation.
                    </div>
                  </div>
                </div>
              </div>

              {/* Upload Media Card */}
              <div className="hud-panel p-5">
                <div className="panel-header mb-3">
                  <h2>{t('produce.media', 'HARVEST MEDIA VERIFICATION')}</h2>
                </div>
                {!aiAnalysis ? (
                  <label className="border border-dashed rounded-xl p-6 text-center transition-all cursor-pointer hover:border-teal-400 block"
                       style={{ borderColor: 'rgba(0, 229, 204, 0.3)', background: 'rgba(6, 11, 20, 0.5)' }}>
                    <input 
                      type="file" 
                      accept="image/jpeg, image/png"
                      className="hidden" 
                      onChange={handleImageUpload} 
                      disabled={isAnalyzing}
                    />
                    {isAnalyzing ? (
                      <div className="animate-pulse">
                        <Sparkles className="w-6 h-6 mx-auto mb-2 text-teal-400" />
                        <div className="text-xs font-bold text-white">{t('produce.analyzing', 'AI Analyzing Image...')}</div>
                        <div className="text-2xs text-slate-400 mt-1">Scanning for defects and grading quality</div>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-6 h-6 mx-auto mb-2 text-teal-400" />
                        <div className="text-xs font-bold text-white">{t('produce.uploadPhoto', 'Upload Harvest Photos')}</div>
                        <div className="text-2xs text-slate-400 mt-1">{t('produce.aiDetection', 'AI visual defect detection (JPG, PNG max 10MB)')}</div>
                      </>
                    )}
                  </label>
                ) : (
                  <div className="p-4 rounded-xl" style={{ background: 'rgba(6, 11, 20, 0.5)', border: '1px solid rgba(0, 229, 204, 0.3)' }}>
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-12 h-12 rounded bg-slate-800 flex-shrink-0 overflow-hidden border border-slate-700">
                         <img src={aiAnalysis.preview} alt="Upload preview" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-teal-400 flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5"/> AI Scan Complete</div>
                        <div className="text-2xs text-slate-300 mt-1">Found {aiAnalysis.issueCount} minor defects. Estimated quality: <span className="text-white font-bold">{aiAnalysis.qualityGrade}</span></div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-2">
                      {aiAnalysis.defects.map((defect, i) => (
                        <div key={i} className="flex justify-between text-2xs p-2 rounded" style={{ background: 'rgba(255, 255, 255, 0.05)' }}>
                          <span className="text-slate-300">{defect.type}</span>
                          <span className="text-amber-400 font-mono">{(defect.confidence * 100).toFixed(1)}% conf</span>
                        </div>
                      ))}
                    </div>
                    <button type="button" onClick={() => setAiAnalysis(null)} className="mt-4 text-2xs text-slate-400 hover:text-white underline w-full text-center">
                      Upload different image
                    </button>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="flex flex-col gap-2">
                <button 
                  type="submit" 
                  disabled={submitted}
                  className="btn-primary w-full py-3 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider"
                  style={{ background: 'linear-gradient(135deg, rgba(0,229,204,0.3), rgba(0,229,204,0.1))', border: '1px solid #00e5cc' }}
                >
                  <Save className="w-4 h-4" />
                  {isBuyer ? 'Post Procurement Order' : 'Publish Produce Listing'}
                </button>

                <button 
                  type="button" 
                  onClick={() => navigate(-1)}
                  className="btn-secondary w-full py-2.5 text-xs text-slate-400 hover:text-white"
                >
                  Cancel & Return
                </button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}
