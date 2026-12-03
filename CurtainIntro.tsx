import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface Props {
  onComplete: () => void;
}

export const CurtainIntro: React.FC<Props> = ({ onComplete }) => {
  const [useFallbackCurtain, setUseFallbackCurtain] = useState(false);
  const [curtainsOpen, setCurtainsOpen] = useState(false);

  const handleOpenCurtains = () => {
    setCurtainsOpen(true);
    setTimeout(onComplete, 850);
  };

  return (
    <motion.section
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7 }}
      className="absolute inset-0 z-40 bg-[#0F0607] overflow-hidden"
    >
      <div className="absolute top-4 inset-x-4 z-20 flex justify-between items-center">
        <button
          type="button"
          onClick={() => setUseFallbackCurtain((v) => !v)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.12em] text-gold-light bg-black/60 border border-gold-light/35 backdrop-blur-md"
        >
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.25} />
          {useFallbackCurtain ? 'Watch Video' : 'Curtain Pull'}
        </button>
        <button
          type="button"
          onClick={onComplete}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] uppercase tracking-[0.12em] text-gold-light bg-black/60 border border-gold-light/35 backdrop-blur-md"
        >
          Skip Intro
          <ChevronRight className="w-3.5 h-3.5" strokeWidth={1.25} />
        </button>
      </div>

      {!useFallbackCurtain ? (
        <div className="relative w-full h-full flex items-center justify-center bg-[#0F0607]">
          <video
            src={weddingConfig.assets.miniatureIntroVideo}
            playsInline
            muted
            autoPlay
            onEnded={onComplete}
            onError={() => setUseFallbackCurtain(true)}
            className="w-full h-auto max-h-[74%] object-contain border-y border-gold-light/25 shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 pointer-events-none" />
          <div className="absolute bottom-7 inset-x-5 text-center pointer-events-none">
            <p className="font-script gold-text text-4xl leading-none">{weddingConfig.couple.hashtag}</p>
            <p className="text-[10px] tracking-[0.24em] uppercase text-gold-light/75 mt-2">
              {weddingConfig.couple.groom} &amp; {weddingConfig.couple.bride}
            </p>
          </div>
        </div>
      ) : (
        <div className="relative w-full h-full bg-[#120608] overflow-hidden touch-none">
          <motion.div
            animate={{ x: curtainsOpen ? '-102%' : '0%' }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="absolute inset-y-0 left-0 w-[52%] bg-gradient-to-r from-[#4A0912] via-[#7A1422] to-[#580D17] border-r-2 border-gold-mid/60"
          />
          <motion.div
            animate={{ x: curtainsOpen ? '102%' : '0%' }}
            transition={{ type: 'spring', stiffness: 120, damping: 20 }}
            className="absolute inset-y-0 right-0 w-[52%] bg-gradient-to-l from-[#4A0912] via-[#7A1422] to-[#580D17] border-l-2 border-gold-mid/60"
          />
          <motion.div
            drag="y"
            dragConstraints={{ top: 0, bottom: 130 }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 70) handleOpenCurtains();
            }}
            onClick={handleOpenCurtains}
            className="absolute top-0 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center cursor-grab active:cursor-grabbing"
          >
            <div className="w-3 h-56 rounded-full bg-gradient-to-b from-gold-light via-gold-mid to-gold-dark shadow-xl" />
            <div className="w-8 h-8 -mt-2 rounded-full bg-gradient-to-br from-gold-light to-gold-dark border border-gold-light/50 shadow-lg" />
            <div className="w-7 h-16 -mt-1 rounded-b-xl bg-gradient-to-b from-gold-light to-gold-dark shadow-xl" />
          </motion.div>
          <div className="absolute bottom-16 inset-x-6 text-center pointer-events-none">
            <p className="font-script gold-text text-4xl">{weddingConfig.couple.hashtag}</p>
            <p className="font-cormorant italic text-xl text-ivory mt-1">Pull the Golden Rope to Begin</p>
            <p className="text-[10px] tracking-[0.2em] uppercase text-gold-light/70 mt-1">Drag Downward or Tap</p>
          </div>
        </div>
      )}
    </motion.section>
  );
};
