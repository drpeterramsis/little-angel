import React from 'react';
import { APP_VERSION } from '../version';

interface FooterProps {
  isLight?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isLight = false }) => {
  return (
    <footer className={`fixed bottom-0 left-0 right-0 z-[40] w-full py-3 px-4 backdrop-blur-md border-t pointer-events-none flex items-center justify-center transition-colors duration-300 ${
      isLight
        ? 'bg-white/75 border-zinc-200/70'
        : 'bg-black/60 border-white/5'
    }`}>
      <div className={`flex flex-col items-center gap-0.5 text-center font-sans leading-tight opacity-90 ${
        isLight ? 'text-zinc-700' : 'text-zinc-300 drop-shadow-md'
      }`}>
        <span className="text-xs sm:text-sm font-semibold">Carlos Peter Ramsis © 2026</span>
        <span className={`text-[11px] font-medium ${isLight ? 'text-zinc-500' : 'text-zinc-400'}`}>
          {APP_VERSION} • All Rights Reserved
        </span>
      </div>
    </footer>
  );
};
