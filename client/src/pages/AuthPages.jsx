import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import {
  Leaf, UserPlus, Eye, EyeOff, Shield,
  CheckCircle2, User, Lock, Mail, Building, Tractor, AlertCircle
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { authApi } from '../services/api';

const roles = [
  {
    key: 'FARMER',
    label: 'FARMER',
    icon: <Tractor className="w-5 h-5" />,
    color: '#00e5cc',
    path: '/farmer/dashboard',
    defaultEmail: 'ramesh.sonawane@agrifarm.in',
    defaultName: 'Ramesh Sonawane',
    sub: 'Harvest Vault & Mandis',
  },
  {
    key: 'BUYER',
    label: 'BUYER',
    icon: <Building className="w-5 h-5" />,
    color: '#00b4d8',
    path: '/buyer/dashboard',
    defaultEmail: 'procure.lead@relianceretail.com',
    defaultName: 'Reliance Retail Fresh',
    sub: 'Institutional Procurement',
  },
  {
    key: 'ADMIN',
    label: 'ADMIN',
    icon: <Shield className="w-5 h-5" />,
    color: '#bf5af2',
    path: '/admin',
    defaultEmail: 'admin@agrichain.ai',
    defaultName: 'Platform Ops Admin',
    sub: 'Network Telemetry & Ledger',
  },
];

export default function AuthPages({ type }) {
  const navigate = useNavigate();
  const isLogin = type === 'login';

  const [rememberMe, setRememberMe] = useState(() => {
    return localStorage.getItem('agri_remember_me') !== 'false';
  });

  const [role, setRole] = useState(() => {
    return localStorage.getItem('agri_remembered_role') || 'FARMER';
  });

  const [email, setEmail] = useState(() => {
    const saved = localStorage.getItem('agri_remembered_email');
    if (saved) return saved;
    const initialRole = localStorage.getItem('agri_remembered_role') || 'FARMER';
    const found = roles.find(r => r.key === initialRole);
    return found ? found.defaultEmail : 'ramesh.sonawane@agrifarm.in';
  });

  const [password, setPassword] = useState('kisan@2026');
  const [fullName, setFullName] = useState(() => {
    const initialRole = localStorage.getItem('agri_remembered_role') || 'FARMER';
    const found = roles.find(r => r.key === initialRole);
    return found ? found.defaultName : 'Ramesh Sonawane';
  });

  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [authSuccess, setAuthSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Switch role and update defaults if user hasn't typed custom email
  const handleRoleSelect = (selectedKey) => {
    setRole(selectedKey);
    setErrorMsg('');
    const r = roles.find((item) => item.key === selectedKey);
    if (r) {
      setEmail(r.defaultEmail);
      setFullName(r.defaultName);
    }
  };

  const executeAuth = async (targetRole, targetPath) => {
    setLoading(true);
    setErrorMsg('');

    const activeRole = roles.find((r) => r.key === targetRole) || roles[0];
    const finalEmail = email.trim() || activeRole.defaultEmail;
    const finalName = fullName.trim() || activeRole.defaultName;

    try {
      const response = isLogin
        ? await authApi.login({ email: finalEmail, password })
        : await authApi.register({
            name: finalName,
            email: finalEmail,
            password,
            role: targetRole,
          });

      const payload = response.data?.data;
      if (payload?.token) {
        localStorage.setItem('token', payload.token);
      }

      if (rememberMe) {
        localStorage.setItem('agri_remember_me', 'true');
        localStorage.setItem('agri_remembered_email', finalEmail);
        localStorage.setItem('agri_remembered_role', payload?.user?.role || targetRole);
      } else {
        localStorage.setItem('agri_remember_me', 'false');
        localStorage.removeItem('agri_remembered_email');
        localStorage.removeItem('agri_remembered_role');
      }

      localStorage.setItem(
        'agri_user',
        JSON.stringify({
          id: payload?.user?.id,
          role: payload?.user?.role || targetRole,
          email: payload?.user?.email || finalEmail,
          name: payload?.user?.name || finalName,
          authenticated: true,
          loginTime: new Date().toISOString(),
        })
      );

      setAuthSuccess(true);
      const resolvedRole = roles.find((r) => r.key === (payload?.user?.role || targetRole)) || activeRole;
      setTimeout(() => {
        setLoading(false);
        navigate(targetPath && payload?.user?.role === targetRole ? targetPath : resolvedRole.path);
      }, 450);
    } catch (err) {
      setLoading(false);
      setAuthSuccess(false);
      setErrorMsg(err.response?.data?.message || 'Authentication failed. Please check your credentials.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const current = roles.find((r) => r.key === role) || roles[0];
    executeAuth(role, current.path);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#060b14' }}>
      <Navbar />

      <div className="flex items-center justify-center min-h-[calc(100vh-56px)] p-4 sm:p-6">
        <div className="w-full max-w-md animate-fade-in-up">
          <div className="hud-panel p-6 sm:p-8 relative overflow-hidden border border-teal-500/25 shadow-2xl">
            {/* Top accent bar */}
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{ background: 'linear-gradient(90deg, #00e5cc, #00b4d8, #bf5af2)' }}
            />

            {/* Corner decorations */}
            <div className="absolute top-2 left-2 w-3.5 h-3.5 border-t-2 border-l-2 border-teal-400/40" />
            <div className="absolute bottom-2 right-2 w-3.5 h-3.5 border-b-2 border-r-2 border-teal-400/40" />

            {/* Logo & Heading */}
            <div className="text-center mb-6">
              <div
                className="w-12 h-12 mx-auto mb-3 rounded-2xl flex items-center justify-center shadow-lg"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,229,204,0.2), rgba(0,229,204,0.05))',
                  border: '1px solid rgba(0,229,204,0.4)',
                }}
              >
                <Leaf className="w-6 h-6 text-teal-400" />
              </div>
              <div className="text-2xs font-bold tracking-widest text-teal-400 uppercase">
                AgriChain AI Platform
              </div>
              <h1 className="text-xl font-extrabold text-white mt-1">
                {isLogin ? 'Access Command Portal' : 'Create New Account'}
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {isLogin
                  ? 'Authenticate to unlock your customized agri command center'
                  : 'Join 14,200+ farmers and verified institutional buyers'}
              </p>
            </div>

            {/* Role Switcher Tabs */}
            <div className="mb-5">
              <div className="text-3xs uppercase font-bold text-slate-400 mb-2 tracking-wider">
                Select Your Access Role:
              </div>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((r) => {
                  const isSelected = role === r.key;
                  return (
                    <button
                      key={r.key}
                      type="button"
                      onClick={() => handleRoleSelect(r.key)}
                      className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                        isSelected
                          ? 'bg-teal-500/15 border-teal-400 text-white shadow-md shadow-teal-500/10'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                      }`}
                    >
                      <div style={{ color: isSelected ? r.color : '#8ba3c7' }}>{r.icon}</div>
                      <div className="text-3xs font-extrabold tracking-wider">{r.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Authentication Form */}
            {errorMsg && (
              <div className="mb-3 p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-3.5">
              {!isLogin && (
                <div>
                  <label className="text-3xs uppercase font-bold text-slate-400 block mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Anand Kumar"
                      className="input-field text-xs pl-9 pr-3 py-2 w-full rounded-lg"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-3xs uppercase font-bold text-slate-400 block mb-1">
                  Email / Mobile Number
                </label>
                <div className="relative">
                  <Mail className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter email or mobile"
                    className="input-field text-xs pl-9 pr-3 py-2 w-full rounded-lg font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-3xs uppercase font-bold text-slate-400 block mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 absolute left-3 top-3 text-slate-500" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="input-field text-xs pl-9 pr-10 py-2 w-full rounded-lg font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300 cursor-pointer"
                  >
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between text-2xs pt-1 pb-1">
                <label className="flex items-center gap-2 cursor-pointer text-slate-400 hover:text-slate-200 select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-3.5 h-3.5 rounded bg-slate-900 border-slate-700 text-teal-400 accent-teal-400 cursor-pointer"
                  />
                  <span className="text-3xs sm:text-2xs">Remember login credentials</span>
                </label>
                {isLogin && (
                  <button
                    type="button"
                    onClick={() => alert('Password reset verification link sent to your registered contact.')}
                    className="text-3xs sm:text-2xs text-teal-400/80 hover:text-teal-300 hover:underline cursor-pointer"
                  >
                    Forgot password?
                  </button>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary py-2.5 text-xs flex items-center justify-center gap-2 mt-3 cursor-pointer font-bold tracking-wide"
              >
                {loading ? (
                  <div className="loading-spinner" />
                ) : authSuccess ? (
                  <>
                    <CheckCircle2 size={15} />
                    <span>AUTHENTICATED! ENTERING...</span>
                  </>
                ) : isLogin ? (
                  <>
                    <Shield size={14} />
                    <span>AUTHENTICATE & ENTER PORTAL</span>
                  </>
                ) : (
                  <>
                    <UserPlus size={14} />
                    <span>CREATE VERIFIED ACCOUNT</span>
                  </>
                )}
              </button>
            </form>

            {/* Switch between Login and Register */}
            <div className="mt-5 pt-4 border-t border-slate-800 text-center">
              <p className="text-xs text-slate-400">
                {isLogin ? "Don't have an account yet? " : 'Already registered? '}
                <Link
                  to={isLogin ? '/register' : '/login'}
                  className="text-teal-400 font-bold hover:underline"
                >
                  {isLogin ? 'Register Now' : 'Sign In'}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
