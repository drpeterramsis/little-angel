import React from 'react';
import { Music2 } from 'lucide-react';

interface ArchivePageProps {
  onSelectHymns: () => void;
}

export const ArchivePage: React.FC<ArchivePageProps> = ({ onSelectHymns }) => (
  <div className="w-full max-w-3xl mx-auto p-4 pb-24 animate-fade-in">
    <div className="text-center mb-7 p-5 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl">
      <p className="text-amber-300 font-bold text-sm mb-2">أرشيف كورال الملاك الصغير</p>
      <h2 className="text-3xl font-black text-white">نغمة أجيال</h2>
      <p className="text-zinc-300 mt-2">2025</p>
    </div>

    <button
      type="button"
      onClick={onSelectHymns}
      className="w-full rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black/40 text-right group hover:border-amber-300/50 transition-all"
    >
      <div className="w-full aspect-[4/3] sm:aspect-[16/9] overflow-hidden bg-black">
        <img
          src="poster.webp"
          alt="بوستر حفل نغمة أجيال"
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="p-5 flex items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-black text-white">كلمات الترانيم</h3>
          <p className="text-sm text-zinc-300 mt-1">ترانيم حفل نغمة أجيال</p>
        </div>
        <Music2 className="text-amber-300 shrink-0" size={28} />
      </div>
    </button>
  </div>
);
