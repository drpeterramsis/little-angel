import React from 'react';
import { ArrowRight, Sun, Moon } from 'lucide-react';

interface HeaderProps {
  onBack: () => void;
  showBack: boolean;
  customTitle?: string | null;
  customSubtitle?: string | null;
  isLight?: boolean;
  hymnNumber?: number | null;
  showThemeToggle?: boolean;
  theme?: 'dark' | 'light';
  onToggleTheme?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onBack, showBack, customTitle, customSubtitle, isLight = false, hymnNumber = null, showThemeToggle = false, theme = 'dark', onToggleTheme }) => {
  return (
    <header className={`sticky top-0 z-50 w-full backdrop-blur-lg border-b transition-all duration-300 ${
      isLight
        ? 'bg-white/75 border-zinc-200/70'
        : 'bg-black/30 border-white/5'
    }`}>
      <div className="container mx-auto px-6 py-4 flex items-center justify-between relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          <style>{`@keyframes faqHeaderStar { 0% { transform: translate3d(-18px,12px,0) rotate(0) scale(.65); opacity: 0; } 25% { opacity: .9; } 75% { opacity: .65; } 100% { transform: translate3d(34px,-14px,0) rotate(150deg) scale(1.15); opacity: 0; } } @keyframes faqHeaderTwinkle { 0%,100% { opacity: .25; } 50% { opacity: .95; } }`}</style>
          {[0,1,2,3,4].map((star) => <span key={star} className="absolute text-amber-300/90 drop-shadow-[0_0_7px_rgba(252,211,77,.9)]" style={{ left: `${12 + star * 18}%`, top: `${5 + (star % 3) * 22}%`, fontSize: `${10 + (star % 3) * 3}px`, animation: `faqHeaderStar ${5 + star}s ease-in-out ${-star}s infinite, faqHeaderTwinkle ${2 + star % 2}s ease-in-out infinite` }}>✦</span>)}
        </div>
        
        <div className="flex items-center gap-4 w-full relative z-10">
          {showThemeToggle && onToggleTheme && (
            <button type="button" onClick={onToggleTheme}
              className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center border shadow-sm transition-all ${isLight ? 'bg-amber-50 border-amber-200 text-indigo-700 hover:bg-amber-100' : 'bg-white/10 border-white/15 text-amber-300 hover:bg-white/20'}`}
              title={theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
              aria-label={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}>
              {theme === 'light' ? <Moon size={19} /> : <Sun size={19} />}
            </button>
          )}
          {/* Back Button */}
          {showBack && (
            <button 
              onClick={onBack}
              className={`p-3 rounded-full transition-colors backdrop-blur-md border ${
                isLight
                  ? 'bg-zinc-900/10 hover:bg-zinc-900/20 text-zinc-800 border-zinc-900/10'
                  : 'bg-black/20 hover:bg-black/40 text-white border-white/10'
              }`}
              aria-label="رجوع"
            >
              <ArrowRight size={22} />
            </button>
          )}

          {showBack && hymnNumber !== null && (
            <div
              className={`w-9 h-9 shrink-0 rounded-full flex items-center justify-center border font-mono font-black text-sm shadow-md ${
                isLight
                  ? 'bg-amber-100 text-amber-800 border-amber-300'
                  : 'bg-amber-400/20 text-amber-300 border-amber-300/40'
              }`}
              aria-label={`ترنيمة رقم ${hymnNumber}`}
              title={`ترنيمة رقم ${hymnNumber}`}
            >
              {hymnNumber}
            </div>
          )}

          {/* Logo and Name Area - Aligned to end */}
          <div 
            className="flex items-center gap-3 select-none flex-1 justify-end" 
          >
            <div className="flex flex-col items-end -space-y-0.5">
              {/* Dynamic Title: Shows customTitle if provided, otherwise defaults to Little angel */}
              <h1 className={`font-black tracking-tight font-sans transition-all duration-300 ${
                customTitle
                  ? `text-lg sm:text-xl ${isLight ? 'text-amber-700' : 'text-amber-400 drop-shadow-md'}`
                  : `text-xl ${isLight ? 'text-zinc-900' : 'text-white drop-shadow-md'}`
              }`}>
                {customTitle || "Little angel"}
              </h1>
              
              {/* Subtitle */}
              <span className={`text-[11px] font-bold opacity-90 tracking-wide transition-opacity duration-300 ${
                customTitle
                  ? (isLight ? 'text-zinc-500' : 'text-zinc-400')
                  : (isLight ? 'text-amber-700' : 'text-amber-400')
              }`}>
                {customSubtitle || (customTitle ? "الملاك الصغير" : "حفل فاق الأفكار")}
              </span>
            </div>

            <div className={`relative w-12 h-12 rounded-full overflow-hidden border flex items-center justify-center shadow-lg backdrop-blur-md p-1 ${
              isLight
                ? 'border-zinc-900/10 bg-white/80'
                : 'border-white/20 bg-white/10'
            }`}>
               <img 
                src="logo.webp" 
                alt="شعار الملاك الصغير" 
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.style.display = 'none'; 
                }}
               />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};