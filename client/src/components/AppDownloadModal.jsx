import React, { useState } from 'react';
import { X, Smartphone, Download, QrCode, CheckCircle, ShieldCheck, Sparkles, Send, WifiOff } from 'lucide-react';

export default function AppDownloadModal({ isOpen, onClose }) {
  const [downloading, setDownloading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadComplete, setDownloadComplete] = useState(false);
  const [mobileNumber, setMobileNumber] = useState('');
  const [smsSent, setSmsSent] = useState(false);
  const [activeTab, setActiveTab] = useState('android'); // 'android' | 'ios' | 'sms'

  if (!isOpen) return null;

  const handleStartDownload = () => {
    setDownloading(true);
    setProgress(0);
    setDownloadComplete(false);

    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setDownloading(false);
          setDownloadComplete(true);
          return 100;
        }
        return prev + 15;
      });
    }, 250);
  };

  const handleSendSMS = (e) => {
    e.preventDefault();
    if (!mobileNumber || mobileNumber.length < 10) return;
    setSmsSent(true);
    setTimeout(() => {
      setSmsSent(false);
      setMobileNumber('');
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
         style={{ background: 'rgba(3, 7, 18, 0.88)', backdropFilter: 'blur(10px)' }}>
      <div className="hud-panel w-full max-w-xl p-6 relative animate-fade-in"
           style={{ borderColor: '#00e5cc', boxShadow: '0 0 35px rgba(0, 229, 204, 0.2)' }}>
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
               style={{ background: 'rgba(0, 229, 204, 0.15)', border: '1px solid rgba(0, 229, 204, 0.4)' }}>
            <Smartphone className="w-5 h-5 text-teal-400" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-wider">
              DOWNLOAD AGRICHAIN MOBILE APP
            </h2>
            <p className="text-xs text-slate-400">
              v2.4.0 Native Mobile Build · Offline Mandi Sync · Direct P2P Escrow
            </p>
          </div>
        </div>

        {/* Platform Selector Tabs */}
        <div className="flex gap-2 p-1 rounded-lg mb-6" style={{ background: 'rgba(6, 11, 20, 0.8)', border: '1px solid rgba(27, 58, 92, 0.6)' }}>
          <button
            onClick={() => setActiveTab('android')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'android' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Download className="w-3.5 h-3.5" /> Android APK / Play
          </button>
          <button
            onClick={() => setActiveTab('ios')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'ios' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <QrCode className="w-3.5 h-3.5" /> Scan QR / PWA
          </button>
          <button
            onClick={() => setActiveTab('sms')}
            className={`flex-1 py-2 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-1.5 ${
              activeTab === 'sms' ? 'bg-teal-500/20 text-teal-400 border border-teal-500/40' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Send className="w-3.5 h-3.5" /> SMS / WhatsApp Link
          </button>
        </div>

        {/* Tab Content: Android */}
        {activeTab === 'android' && (
          <div className="space-y-4">
            <div className="p-4 rounded-xl flex items-center justify-between gap-4"
                 style={{ background: 'rgba(6, 11, 20, 0.6)', border: '1px solid rgba(0, 229, 204, 0.15)' }}>
              <div>
                <div className="text-xs font-bold text-white flex items-center gap-2">
                  <span>AgriChain-AI-v2.4.apk</span>
                  <span className="badge-teal">FAST DOWNLOAD</span>
                </div>
                <div className="text-2xs text-slate-400 mt-1">
                  Size: 24.8 MB · MD5 Verified · Compatible with Android 8.0+
                </div>
              </div>

              {!downloadComplete ? (
                <button
                  onClick={handleStartDownload}
                  disabled={downloading}
                  className="btn-primary text-xs py-2 px-4 flex items-center gap-1.5 flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, rgba(0,229,204,0.3), rgba(0,229,204,0.1))', border: '1px solid #00e5cc' }}
                >
                  <Download className="w-4 h-4" />
                  {downloading ? 'Downloading...' : 'Download APK'}
                </button>
              ) : (
                <div className="flex items-center gap-1 text-emerald-400 text-xs font-bold">
                  <CheckCircle className="w-4 h-4" /> Ready to Install
                </div>
              )}
            </div>

            {/* Download Progress Bar */}
            {downloading && (
              <div className="p-3 rounded-lg space-y-1.5" style={{ background: 'rgba(0, 229, 204, 0.05)', border: '1px solid rgba(0, 229, 204, 0.2)' }}>
                <div className="flex justify-between text-2xs font-mono">
                  <span className="text-teal-400">Downloading package...</span>
                  <span className="font-bold text-white">{progress}%</span>
                </div>
                <div className="progress-hud">
                  <div className="progress-hud-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            )}

            {downloadComplete && (
              <div className="p-3 rounded-lg text-2xs space-y-1 text-slate-300"
                   style={{ background: 'rgba(0, 255, 136, 0.08)', border: '1px solid rgba(0, 255, 136, 0.3)' }}>
                <div className="font-bold text-emerald-400">APK Download Simulated Successfully!</div>
                <div>1. Open your device file manager and tap <strong>AgriChain-AI-v2.4.apk</strong></div>
                <div>2. Allow install from unknown sources when prompted</div>
                <div>3. Sign in with your mobile OTP to enable live push notifications</div>
              </div>
            )}
          </div>
        )}

        {/* Tab Content: iOS / QR */}
        {activeTab === 'ios' && (
          <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-xl"
               style={{ background: 'rgba(6, 11, 20, 0.6)', border: '1px solid rgba(0, 229, 204, 0.15)' }}>
            <div className="w-36 h-36 p-2 rounded-xl flex items-center justify-center flex-shrink-0"
                 style={{ background: '#ffffff', boxShadow: '0 0 15px rgba(0, 229, 204, 0.3)' }}>
              {/* Dynamic QR SVG */}
              <svg viewBox="0 0 100 100" className="w-full h-full">
                <rect width="100" height="100" fill="#ffffff" />
                <path d="M10 10 h30 v30 h-30 z M15 15 v20 h20 v-20 z M22 22 h6 v6 h-6 z" fill="#060b14" />
                <path d="M60 10 h30 v30 h-30 z M65 15 v20 h20 v-20 z M72 22 h6 v6 h-6 z" fill="#060b14" />
                <path d="M10 60 h30 v30 h-30 z M15 65 v20 h20 v-20 z M22 72 h6 v6 h-6 z" fill="#060b14" />
                <rect x="50" y="50" width="8" height="8" fill="#00e5cc" />
                <rect x="70" y="60" width="8" height="8" fill="#060b14" />
                <rect x="60" y="75" width="12" height="6" fill="#060b14" />
                <rect x="75" y="75" width="10" height="10" fill="#00e5cc" />
                <rect x="45" y="20" width="8" height="8" fill="#060b14" />
                <rect x="45" y="35" width="6" height="6" fill="#060b14" />
              </svg>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-white text-sm">Instant Mobile Web & iOS PWA</div>
              <p className="text-slate-400 text-2xs leading-relaxed">
                Scan this QR code with your iPhone Camera or Android scanner to open the mobile web experience immediately with offline caching.
              </p>
              <div className="pt-1 space-y-1 text-2xs text-teal-400">
                <div>✓ On iOS Safari: Tap <strong>Share</strong> → <strong>Add to Home Screen</strong></div>
                <div>✓ Instant sync with your farmer/buyer dashboard</div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: SMS */}
        {activeTab === 'sms' && (
          <form onSubmit={handleSendSMS} className="space-y-4">
            <div className="text-xs text-slate-300">
              Enter your Indian mobile phone number (+91) to receive an instant direct installation link via SMS & WhatsApp.
            </div>

            <div className="flex gap-2">
              <div className="flex items-center px-3 rounded-lg text-xs font-mono font-bold"
                   style={{ background: 'rgba(27, 58, 92, 0.4)', color: '#00e5cc', border: '1px solid rgba(27, 58, 92, 0.8)' }}>
                +91
              </div>
              <input
                type="tel"
                required
                maxLength={10}
                placeholder="Enter 10-digit mobile number"
                className="input-field flex-1 py-2 px-3 text-xs font-mono"
                value={mobileNumber}
                onChange={e => setMobileNumber(e.target.value.replace(/\D/g, ''))}
              />
              <button
                type="submit"
                className="btn-primary py-2 px-4 text-xs font-bold flex items-center gap-1.5"
                style={{ background: 'linear-gradient(135deg, rgba(0,229,204,0.3), rgba(0,229,204,0.1))', border: '1px solid #00e5cc' }}
              >
                <Send className="w-3.5 h-3.5" /> Send Link
              </button>
            </div>

            {smsSent && (
              <div className="p-3 rounded-lg text-2xs flex items-center gap-2 text-emerald-400 animate-fade-in"
                   style={{ background: 'rgba(0, 255, 136, 0.1)', border: '1px solid rgba(0, 255, 136, 0.3)' }}>
                <CheckCircle className="w-4 h-4 flex-shrink-0" />
                <span>Link sent to +91 {mobileNumber}! Check your WhatsApp and SMS inbox.</span>
              </div>
            )}
          </form>
        )}

        {/* Features row */}
        <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t" style={{ borderColor: 'rgba(27, 58, 92, 0.5)' }}>
          <div className="text-center p-2 rounded-lg" style={{ background: 'rgba(6, 11, 20, 0.5)' }}>
            <WifiOff className="w-4 h-4 mx-auto mb-1 text-teal-400" />
            <div className="text-2xs font-bold text-white">Offline Sync</div>
            <div className="text-3xs text-slate-500">Works without 4G</div>
          </div>
          <div className="text-center p-2 rounded-lg" style={{ background: 'rgba(6, 11, 20, 0.5)' }}>
            <ShieldCheck className="w-4 h-4 mx-auto mb-1 text-sky-400" />
            <div className="text-2xs font-bold text-white">Escrow Guard</div>
            <div className="text-3xs text-slate-500">100% Guaranteed</div>
          </div>
          <div className="text-center p-2 rounded-lg" style={{ background: 'rgba(6, 11, 20, 0.5)' }}>
            <Sparkles className="w-4 h-4 mx-auto mb-1 text-amber-400" />
            <div className="text-2xs font-bold text-white">Voice NLP</div>
            <div className="text-3xs text-slate-500">Hindi & English</div>
          </div>
        </div>

      </div>
    </div>
  );
}
