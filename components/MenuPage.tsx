import React from 'react';
import { PlaySquare, Image, Images, Users } from 'lucide-react';

interface MenuPageProps {
  onSelectLittleAngel: () => void;
  onSelectHymns: () => void;
  onSelectVideos: () => void;
  onSelectArchive: () => void;
  onSelectPhotos: () => void;
}

export const MenuPage: React.FC<MenuPageProps> = ({ 
  onSelectLittleAngel, 
  onSelectHymns, 
  onSelectVideos,
  onSelectArchive,
  onSelectPhotos
}) => {
  return (
    // Fixed height, overflow-hidden to prevent scrolling
    <div className="relative flex flex-col items-center justify-center min-h-[calc(100vh-100px)] w-full py-10 overflow-y-auto overflow-x-hidden custom-scrollbar">
      
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-6 p-6 w-full animate-fade-in max-w-lg mx-auto my-auto">
        
        {/* Button 1: Little Angel (Members) - HIDDEN as requested */}
        {/* 
        <button 
          onClick={onSelectLittleAngel}
          className="w-full group relative bg-gradient-to-b from-yellow-500/40 via-yellow-500/20 via-60% to-black/95 backdrop-blur-2xl border border-white/20 rounded-[40px] p-8 shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden"
        >
          ...
        </button>
        */}

        {/* Button 2: Choir Hymns */}
        <button 
          onClick={onSelectHymns}
           // Decreased transparency: Increased alpha
          className="w-full group relative bg-gradient-to-b from-yellow-500/40 via-yellow-500/20 via-60% to-black/95 backdrop-blur-2xl border border-white/20 rounded-[40px] p-8 shadow-2xl hover:shadow-yellow-500/20 transition-all duration-500 transform hover:-translate-y-1 overflow-hidden"
        >
           {/* Glass Gloss Effect */}
           <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-70" />
          
          <div className="relative flex flex-row-reverse items-center justify-between gap-4 sm:gap-6">
             <div className="flex flex-col items-end">
               <span className="text-3xl font-black text-white font-sans tracking-tight drop-shadow-lg">مكتبة الترانيم</span>
               <span className="text-sm font-bold text-zinc-300 mt-1">فاق الأفكار — الحفل الحالي</span>
             </div>
             <div className="w-24 h-24 rounded-full bg-white/10 border border-white/20 shadow-2xl flex-shrink-0 flex items-center justify-center p-1 backdrop-blur-sm overflow-hidden">
               <img 
                 src="/assets/aistudio/faq_icon_d1272b68.webp" 
                 alt="Faq Al Afkar" 
                 className="w-full h-full object-cover rounded-full" 
                 onError={(e) => {
                   e.currentTarget.style.display = 'none';
                 }}
               />
             </div>
          </div>
        </button>

        <button onClick={onSelectArchive} className="w-full bg-gradient-to-b from-violet-600/40 via-violet-600/20 to-black/95 backdrop-blur-2xl border border-white/20 rounded-[32px] p-6 shadow-2xl hover:-translate-y-1 transition-all"><div className="flex flex-row-reverse items-center justify-between gap-4"><div className="flex flex-col items-end"><span className="text-2xl sm:text-3xl font-black text-white">حفلات سابقة</span><span className="text-sm font-bold text-zinc-300 mt-1">استعرض أرشيف حفلات الكورال</span></div><div className="w-20 h-20 rounded-2xl overflow-hidden border border-white/20 bg-white/10 flex items-center justify-center p-1"><img src="logo.webp" alt="أرشيف الحفلات" className="w-full h-full object-contain" /></div></div></button>


        {/* Restore the choir photo gallery as a first-class menu item */}
        <button onClick={onSelectPhotos} className="w-full group relative bg-gradient-to-b from-sky-600/40 via-sky-600/20 to-black/95 backdrop-blur-2xl border border-white/20 rounded-[32px] p-6 shadow-2xl hover:-translate-y-1 transition-all">
          <div className="flex flex-row-reverse items-center justify-between gap-4">
            <div className="flex flex-col items-end"><span className="text-2xl sm:text-3xl font-black text-white">معرض الصور</span><span className="text-sm font-bold text-zinc-300 mt-1">صور كورال الملاك الصغير</span></div>
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center"><Images className="w-8 h-8 text-sky-200" /></div>
          </div>
        </button>
        <button onClick={onSelectVideos} className="w-full group relative bg-gradient-to-b from-rose-600/40 via-rose-600/20 to-black/95 backdrop-blur-2xl border border-white/20 rounded-[32px] p-6 shadow-2xl hover:-translate-y-1 transition-all">
          <div className="flex flex-row-reverse items-center justify-between gap-4">
            <div className="flex flex-col items-end"><span className="text-2xl sm:text-3xl font-black text-white">مكتبة الفيديوهات</span><span className="text-sm font-bold text-zinc-300 mt-1">فيديوهات وترانيم الكورال</span></div>
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center"><PlaySquare className="w-8 h-8 text-rose-200" /></div>
          </div>
        </button>

      </div>
    </div>
  );
};