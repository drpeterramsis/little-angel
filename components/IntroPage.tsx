import React, { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { APP_VERSION } from '../version';

interface IntroPageProps {
  onEnter: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onEnter }) => {
  // Animation Stages:
  // 0: Initial (Logo Visible, BG Blurred)
  // 1: Transition (Logo Fades Out, BG Unblurs)
  // 2: Final (Bottom UI Reveal)
  const [stage, setStage] = useState(0);

  useEffect(() => {
    // Sequence Timers
    const t1 = setTimeout(() => setStage(1), 2500);
    const t2 = setTimeout(() => setStage(2), 3500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black font-sans">
      <div className="absolute inset-0 z-0">
        <div className={`w-full h-full transition-all duration-[1500ms] ease-in-out transform ${stage === 0 ? 'scale-110 blur-xl' : 'scale-100 blur-0'}`}>
          <img src="/assets/aistudio/faq_poster_387af47f.webp" alt="حفل فاق الأفكار" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.style.backgroundColor = '#333'; }} />
        </div>
      </div>
      <div className={`absolute inset-0 z-10 flex items-center justify-center transition-opacity duration-1000 ease-out ${stage === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
        <div className="w-48 h-48 sm:w-64 sm:h-64 rounded-full flex items-center justify-center drop-shadow-2xl animate-fade-in">
          <img src="logo.webp" alt="Little Angel Logo" className="w-full h-full object-contain" />
        </div>
      </div>
      <div className={`absolute bottom-0 left-0 right-0 z-20 flex flex-col items-center justify-end pb-8 pt-32 px-6 bg-gradient-to-t from-white via-white/95 to-transparent transition-all duration-1000 transform ${stage === 2 ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
        <div className="flex flex-col items-center gap-6 w-full max-w-md">
          <div className="text-center text-zinc-900"><div className="text-3xl font-black">فاق الأفكار</div><div className="text-sm font-semibold mt-1">كورال الملاك الصغير</div></div>
          <button onClick={onEnter} className="w-full group relative px-8 py-4 bg-zinc-900 text-white rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:bg-zinc-800 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-3">
            <span>دخول التطبيق</span>
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex flex-col items-center gap-0.5 text-center">
            <div className="text-xs text-zinc-600 font-semibold">Carlos Peter Ramsis © 2026</div>
            <div className="text-[10px] text-zinc-400 font-medium">{APP_VERSION}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
