import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Truck, Users, BarChart3, Zap, ShieldCheck, Activity } from 'lucide-react';
import Navbar from '../components/Navbar';
import { useLanguage } from '../context/LanguageContext';

export default function LandingPage() {
  const { t } = useLanguage();

  const features = [
    { 
      icon: <BarChart3 className="w-5 h-5"/>, 
      title: t('market.title', 'Farmer–Buyer Matching Matrix'), 
      desc: t('market.subtitle', 'AI-scored matches based on price, grade, distance, and farmer reliability rating.'), 
      color: '#00e5cc', 
      to: '/marketplace' 
    },
    { 
      icon: <TrendingUp className="w-5 h-5"/>, 
      title: t('forecast.title', 'Demand & Price Forecasting'), 
      desc: t('forecast.subtitle', 'Predictive models forecasting commodity prices and regional demand up to 30 days.'), 
      color: '#bf5af2', 
      to: '/intelligence' 
    },
    { 
      icon: <Truck className="w-5 h-5"/>, 
      title: t('logistics.title', 'Logistics & Route Optimization'), 
      desc: t('logistics.subtitle', 'AI-optimized cold chain routing, vehicle selection, and spoilage risk analysis.'), 
      color: '#00b4d8', 
      to: '/logistics' 
    },
    { 
      icon: <Zap className="w-5 h-5"/>, 
      title: t('sim.title', 'Scenario Simulation Engine'), 
      desc: t('sim.subtitle', 'What-if analysis for fuel spikes, yield loss, and transport delay scenarios.'), 
      color: '#ffbe0b', 
      to: '/supply-chain' 
    },
    { 
      icon: <ShieldCheck className="w-5 h-5"/>, 
      title: t('market.lockContract', 'Explainability & Evidence Log'), 
      desc: 'Transparent AI decision trails with confidence scores and evidence factors.', 
      color: '#00ff88', 
      to: '/supply-chain' 
    },
    { 
      icon: <Activity className="w-5 h-5"/>, 
      title: t('nav.telemetry', 'Real-Time Supply Network Map'), 
      desc: 'Live animated supply chain visualization from farm to final consumer.', 
      color: '#ff3a5c', 
      to: '/farmer/dashboard' 
    },
  ];

  return (
    <div className="page-wrapper hero-bg min-h-screen" style={{ background: '#060b14' }}>
      <Navbar />

      {/* ═══ HERO ═══ */}
      <section className="relative pt-20 pb-28 px-4 text-center overflow-hidden">
        {/* Radial glow */}
        <div style={{ position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)', width: 600, height: 300, background: 'radial-gradient(ellipse, rgba(0,229,204,0.06) 0%, transparent 70%)', pointerEvents: 'none' }}/>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full text-xs font-bold"
               style={{ background: 'rgba(0,229,204,0.08)', border: '1px solid rgba(0,229,204,0.2)', color: '#00e5cc', letterSpacing: '0.08em' }}>
            <div className="pulse-live"/>
            {t('hero.badge', 'AI-POWERED FARM-TO-CONSUMER SUPPLY CHAIN INTELLIGENCE')}
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.15 }}>
            {t('hero.title', 'Direct Market Linkage')}
            <br/>
            <span style={{ color: '#00e5cc', textShadow: '0 0 30px rgba(0,229,204,0.4)' }}>
              {t('hero.titleHighlight', '& Supply Chain AI')}
            </span>
          </h1>

          <p className="text-sm sm:text-base max-w-2xl mx-auto mb-10 leading-relaxed" style={{ color: '#8ba3c7' }}>
            {t('hero.subtitle', 'Connecting Farmers → Buyers → Retailers → Consumers → Logistics Providers with AI-powered analytics, price forecasting, scenario simulation, and logistics optimization.')}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mb-16">
            <Link to="/farmer/dashboard" className="btn-primary px-8 py-3 text-sm flex items-center justify-center gap-2 group">
              {t('hero.ctaFarmer', 'Open Command Center')}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform"/>
            </Link>
            <Link to="/marketplace" className="btn-secondary px-8 py-3 text-sm flex items-center justify-center gap-2">
              <Users className="w-4 h-4"/>
              {t('nav.marketplace', 'Matching Matrix')}
            </Link>
            <Link to="/supply-chain" className="btn-secondary px-8 py-3 text-sm flex items-center justify-center gap-2">
              <Zap className="w-4 h-4"/>
              {t('hero.ctaSimulator', 'Simulator')}
            </Link>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {[
              { v: '38.4%', l: t('hero.savedMargin', 'Avg Price Spread Reduced') },
              { v: '14,200+', l: t('hero.farmersActive', 'Active Farmers') },
              { v: '1,850+', l: t('hero.buyersVerified', 'Verified Buyers') },
              { v: '94%', l: t('forecast.confidence', 'AI Confidence') },
            ].map((s, i) => (
              <div key={i} className="stat-hud text-center py-4">
                <div className="text-2xl font-extrabold mb-1" style={{ color: '#00e5cc', textShadow: '0 0 15px rgba(0,229,204,0.3)' }}>{s.v}</div>
                <div className="text-2xs uppercase" style={{ color: '#8ba3c7', letterSpacing: '0.08em' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ MODULE OVERVIEW ═══ */}
      <section className="px-4 pb-20">
        <div className="max-w-screen-xl mx-auto">
          <div className="section-title mb-8 max-w-2xl mx-auto justify-center uppercase text-slate-300" style={{ fontSize: '0.75rem' }}>
            PLATFORM MODULES
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((f, i) => (
              <Link key={i} to={f.to} className="hud-panel p-5 block group transition-all" style={{ textDecoration: 'none' }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all group-hover:scale-110"
                       style={{ background: `${f.color}15`, border: `1px solid ${f.color}30`, color: f.color }}>
                    {f.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-white mb-1 group-hover:text-neon-teal transition-colors"
                         style={{ letterSpacing: '0.02em' }}>
                      {f.title}
                    </div>
                    <div className="text-xs leading-relaxed" style={{ color: '#8ba3c7' }}>
                      {f.desc}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
