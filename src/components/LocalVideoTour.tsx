import React from 'react';
import { Video } from 'lucide-react';
import { GENERATED_IMAGES } from '../data/barData';

export const LocalVideoTour: React.FC = () => {
  return (
    <div className="relative flex-1 rounded-2xl bg-[#1A1A1A] border border-white/10 overflow-hidden flex flex-col min-h-[320px] sm:min-h-[400px]">
      {/* Top header bar */}
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#1A1A1A] border-b border-white/10">
        <div className="flex items-center gap-2 text-xs font-medium text-[#F3F4F6] min-w-0">
          <Video className="w-4 h-4 text-[#D4A359] shrink-0" aria-hidden="true" />
          <span className="truncate">Recorrido del Local</span>
          <span className="text-white/40 shrink-0" aria-hidden="true">
            ·
          </span>
          <span className="text-[#D4A359] truncate">Catrachos Bar</span>
        </div>
      </div>

      {/* Video Player */}
      <div className="relative flex-1 bg-black min-h-[280px] sm:min-h-[360px]">
        <video
          src={GENERATED_IMAGES.video}
          poster={GENERATED_IMAGES.galleryFiesta}
          controls
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Video recorrido del local Catrachos Bar"
          className="absolute inset-0 w-full h-full object-contain"
        />
      </div>

      {/* Bottom caption strip */}
      <div className="px-5 py-3 bg-[#1A1A1A] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-[#F3F4F6] font-medium">
          Así se vive la noche en Catrachos Bar
        </span>
        <span className="text-[#9CA3AF]">Jesús de Otoro · Intibucá</span>
      </div>
    </div>
  );
};
