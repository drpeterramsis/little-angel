import React from 'react';
import { Music2, PlaySquare, Images } from 'lucide-react';
interface ArchivePageProps { onSelectHymns: () => void; onSelectVideos: () => void; onSelectPhotos: () => void; }
export const ArchivePage: React.FC<ArchivePageProps> = ({ onSelectHymns, onSelectVideos, onSelectPhotos }) => (
<div className="w-full max-w-3xl mx-auto p-4 pb-24 animate-fade-in">
 <div className="text-center mb-7 p-5 rounded-3xl bg-black/40 border border-white/10 backdrop-blur-xl"><p className="text-amber-300 font-bold text-sm mb-2">أرشيف كورال الملاك الصغير</p><h2 className="text-3xl font-black text-white">نغمة أجيال</h2><p className="text-zinc-300 mt-2">الحفل السابق — جميع محتوياته محفوظة بشكل مستقل</p></div>
 <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl mb-6 aspect-[16/9] bg-black"><img src="poster.webp" alt="بوستر حفل نغمة أجيال" className="w-full h-full object-contain" /></div>
 <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
 <button onClick={onSelectHymns} className="rounded-2xl p-5 bg-amber-500/20 border border-amber-300/20 hover:bg-amber-500/30 text-white flex items-center justify-between"><span className="font-bold">ترانيم نغمة أجيال</span><Music2 /></button>
 <button onClick={onSelectVideos} className="rounded-2xl p-5 bg-blue-500/20 border border-blue-300/20 hover:bg-blue-500/30 text-white flex items-center justify-between"><span className="font-bold">فيديوهات الحفل</span><PlaySquare /></button>
 <button onClick={onSelectPhotos} className="rounded-2xl p-5 bg-pink-500/20 border border-pink-300/20 hover:bg-pink-500/30 text-white flex items-center justify-between"><span className="font-bold">صور الحفل</span><Images /></button>
 </div></div>);
