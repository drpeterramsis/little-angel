import React, { useEffect, useRef } from 'react';
import { Search, ChevronLeft, Sun, Moon } from 'lucide-react';
import { Hymn } from '../types';

interface HymnListProps {
  hymns: Hymn[];
  searchTerm: string;
  onSearchChange: (term: string) => void;
  onSelectHymn: (hymn: Hymn) => void;
  lastViewedHymnId: number | null; // Added prop
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export const HymnList: React.FC<HymnListProps> = ({ 
  hymns, 
  searchTerm, 
  onSearchChange, 
  onSelectHymn,
  lastViewedHymnId,
  theme,
  onToggleTheme
}) => {
  
  const scrollRef = useRef<HTMLDivElement>(null);

  // Effect to scroll to the highlighted hymn
  useEffect(() => {
    if (lastViewedHymnId !== null) {
      const element = document.getElementById(`hymn-card-${lastViewedHymnId}`);
      if (element) {
        // Small delay to ensure rendering
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [lastViewedHymnId]);

  const highlightText = (text: string, highlight: string) => {
    if (!highlight.trim()) return text;
    
    // Build flexible Arabic regex pattern
    let pattern = '';
    for (const char of highlight) {
      if (['ا', 'أ', 'إ', 'آ'].includes(char)) {
        pattern += '[اأإآ]';
      } else if (['ي', 'ى'].includes(char)) {
        pattern += '[يى]';
      } else {
        pattern += char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      }
    }
    
    try {
      const regex = new RegExp(`(${pattern})`, 'gi');
      const parts = text.split(regex);
      
      return (
        <>
          {parts.map((part, i) => 
            i % 2 === 1 ? (
              <span key={i} className="bg-yellow-300/60 dark:bg-yellow-600/60 text-black dark:text-white rounded px-1 box-decoration-clone">
                {part}
              </span>
            ) : (
              part
            )
          )}
        </>
      );
    } catch (e) {
      return text;
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-4 pb-20 relative">
      <div className="fixed inset-0 z-[5] pointer-events-none overflow-hidden" aria-hidden="true">
        <style>{`
          @keyframes listChristmasSnow { 0% { transform: translate3d(0,-8vh,0) rotate(0deg); opacity: 0; } 12% { opacity: .72; } 88% { opacity: .58; } 100% { transform: translate3d(var(--snow-drift),110vh,0) rotate(300deg); opacity: 0; } }
          @media (prefers-reduced-motion: reduce) { .faq-snowflake { animation: none !important; display: none; } }
        `}</style>
        {Array.from({ length: 30 }, (_, i) => (
          <span key={i} className="faq-snowflake absolute rounded-full bg-white shadow-[0_0_7px_rgba(255,255,255,.8)]"
            style={{ left: `${(i * 41 + 7) % 100}%`, top: `${-12 - ((i * 23) % 120)}px`,
              width: `${2 + (i % 3)}px`, height: `${2 + (i % 3)}px`,
              opacity: .3 + (i % 4) * .12, animation: `listChristmasSnow ${9 + (i % 8)}s linear ${-(i % 11)}s infinite`,
              ['--snow-drift' as any]: `${(i % 2 ? 1 : -1) * (16 + (i % 6) * 9)}px` }} />
        ))}
      </div>
      
      {/* Search Bar & Theme Toggle - Sticky under header */}
      <div className="sticky top-20 z-40 mb-8">
        <div className="flex items-center gap-2.5">
          <div className="relative group flex-1">
            <div className="absolute inset-0 bg-white/40 dark:bg-black/20 rounded-2xl blur-md -z-10"></div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث عن ترنيمة أو كلمات..."
              className="w-full px-12 py-4 bg-white/75 dark:bg-black/30 backdrop-blur-xl rounded-2xl border border-white/70 dark:border-white/10 focus:border-primary/50 focus:bg-white/90 dark:focus:bg-black/50 outline-none transition-all duration-300 text-lg placeholder:text-zinc-500 dark:placeholder:text-zinc-400 text-zinc-900 dark:text-white shadow-lg"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 dark:text-zinc-400 w-6 h-6 pointer-events-none" />
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center justify-center gap-2 px-4 py-4 bg-white/75 dark:bg-black/30 hover:bg-white/90 dark:hover:bg-black/50 backdrop-blur-xl rounded-2xl border border-white/70 dark:border-white/10 text-zinc-800 dark:text-amber-300 shadow-lg transition-all duration-300 flex-shrink-0"
            title={theme === 'light' ? 'الوضع الداكن' : 'الوضع الفاتح'}
            aria-label={theme === 'light' ? 'تفعيل الوضع الداكن' : 'تفعيل الوضع الفاتح'}
          >
            {theme === 'light' ? <Moon size={22} className="text-indigo-600" /> : <Sun size={22} className="text-amber-400" />}
            <span className="hidden sm:inline text-sm font-bold">
              {theme === 'light' ? 'داكن' : 'فاتح'}
            </span>
          </button>
        </div>
      </div>

      {/* List */}
      <div className="relative z-10 flex flex-col gap-4">
        {hymns.length === 0 ? (
          <div className="text-center py-10">
            <div className="bg-white/70 dark:bg-black/20 backdrop-blur-lg rounded-2xl p-8 inline-block border border-white/60 dark:border-white/10">
               <p className="text-lg font-medium text-zinc-700 dark:text-zinc-300">لا توجد نتائج مطابقة</p>
            </div>
          </div>
        ) : (
          hymns.map((hymn) => {
            const isHighlighted = hymn.id === lastViewedHymnId;
            return (
              <div
                key={hymn.id}
                id={`hymn-card-${hymn.id}`} // ID for scrolling
                onClick={() => onSelectHymn(hymn)}
                className={`group relative bg-white/75 dark:bg-black/40 backdrop-blur-lg p-6 rounded-3xl border shadow-sm hover:shadow-xl hover:bg-white/90 dark:hover:bg-black/60 hover:scale-[1.01] cursor-pointer transition-all duration-500 ${
                  isHighlighted 
                    ? 'border-amber-500/80 dark:border-amber-400/80 ring-1 ring-amber-500/50 dark:ring-amber-400/50 shadow-amber-500/20' 
                    : 'border-white/70 dark:border-white/5'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <span className={`flex items-center justify-center w-10 h-10 rounded-full font-bold text-lg font-sans shadow-inner border border-zinc-900/10 dark:border-white/20 transition-colors ${
                       isHighlighted 
                       ? 'bg-amber-500 text-white' 
                       : 'bg-sky-100/80 dark:bg-white/10 text-blue-700 dark:text-blue-400'
                    }`}>
                      {hymn.id}
                    </span>
                    <h3 className={`text-xl font-bold transition-colors ${
                      isHighlighted ? 'text-amber-700 dark:text-amber-400' : 'text-zinc-900 dark:text-zinc-100'
                    }`}>
                      {highlightText(hymn.title, searchTerm)}
                    </h3>
                  </div>
                  <div className="p-2 rounded-full bg-zinc-900/5 dark:bg-white/5 group-hover:bg-primary/20 dark:group-hover:bg-primary/20 transition-colors">
                     <ChevronLeft className="text-zinc-500 dark:text-zinc-400 group-hover:text-primary transition-colors" size={20} />
                  </div>
                </div>
                
                {/* Show snippet if lyrics matched */}
                {searchTerm && (
                   (function() {
                      let pattern = '';
                      for (const char of searchTerm) {
                        if (['ا', 'أ', 'إ', 'آ'].includes(char)) pattern += '[اأإآ]';
                        else if (['ي', 'ى'].includes(char)) pattern += '[يى]';
                        else pattern += char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
                      }
                      const regex = new RegExp(pattern, 'i');
                      return regex.test(hymn.lyrics);
                   })()
                ) && (
                  <div className="mt-4 mr-14 p-3 rounded-xl bg-white/60 dark:bg-black/20 text-sm text-zinc-700 dark:text-zinc-300 line-clamp-2 leading-relaxed border border-zinc-900/10 dark:border-white/10">
                    {highlightText(
                       hymn.lyrics,
                       searchTerm
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};