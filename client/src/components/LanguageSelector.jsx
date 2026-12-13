import React, { useState, useRef, useEffect } from 'react';
import { Globe, ChevronDown, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function LanguageSelector({ variant = 'navbar', className = '' }) {
  const { language, setLanguage, currentLang, availableLanguages } = useLanguage();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (code) => {
    setLanguage(code);
    setOpen(false);
  };

  const isSidebar = variant === 'sidebar';

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`flex items-center gap-2 rounded-lg font-medium transition-all ${
          isSidebar
            ? 'w-full px-3 py-2 text-xs bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-teal-500/40 text-slate-300'
            : 'px-2.5 py-1.5 text-xs bg-[#0a1628]/90 hover:bg-[#0f223a] border border-teal-500/20 hover:border-teal-500/50 text-slate-200'
        }`}
        style={{
          boxShadow: open ? '0 0 12px rgba(0, 229, 204, 0.25)' : 'none',
        }}
        title="Change Language / भाषा बदलें"
      >
        <Globe className="w-3.5 h-3.5 text-teal-400 flex-shrink-0 animate-pulse" />
        <span className="font-semibold">{currentLang.nativeName}</span>
        <span className="text-2xs text-slate-400 uppercase hidden sm:inline">({currentLang.code})</span>
        <ChevronDown
          className={`w-3 h-3 text-slate-400 ml-auto transition-transform duration-200 ${
            open ? 'rotate-180 text-teal-400' : ''
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute z-50 mt-1.5 w-52 rounded-xl border backdrop-blur-xl shadow-2xl py-1.5 animate-in fade-in zoom-in-95 duration-150 ${
            isSidebar ? 'left-0 bottom-full mb-2' : 'right-0'
          }`}
          style={{
            background: 'rgba(10, 22, 40, 0.97)',
            borderColor: 'rgba(0, 229, 204, 0.25)',
            boxShadow: '0 10px 30px rgba(0, 0, 0, 0.6), 0 0 20px rgba(0, 229, 204, 0.1)',
          }}
        >
          <div className="px-3 py-1.5 text-2xs font-mono font-bold tracking-wider text-teal-400 uppercase border-b border-teal-500/10 flex items-center justify-between">
            <span>SELECT LANGUAGE</span>
            <span className="text-slate-500">8 REGIONAL</span>
          </div>

          <div className="max-h-64 overflow-y-auto py-1">
            {availableLanguages.map((lang) => {
              const isSelected = lang.code === language;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => handleSelect(lang.code)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-xs transition-colors text-left ${
                    isSelected
                      ? 'bg-teal-500/15 text-teal-300 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="text-sm">{lang.flag}</span>
                    <div className="flex flex-col">
                      <span className="text-xs">{lang.nativeName}</span>
                      <span className="text-2xs text-slate-400">{lang.name}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-4 h-4 rounded-full bg-teal-500/20 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-teal-400" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
