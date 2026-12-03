import React, { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles } from 'lucide-react';

export const ScratchDateCard: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const paintFoil = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = (canvas.width = 350);
    const h = (canvas.height = 236);
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#E9CC7B');
    g.addColorStop(0.3, '#F8E7A8');
    g.addColorStop(0.55, '#C89B3C');
    g.addColorStop(1, '#9E731E');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(110,74,14,0.45)';
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#4B2F08';
    ctx.textAlign = 'center';
    ctx.font = '600 13px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('✦  SCRATCH TO REVEAL  ✦', w / 2, h / 2 - 4);
    ctx.font = 'italic 16px "Cormorant Garamond", serif';
    ctx.fillText('Our Wedding Dates', w / 2, h / 2 + 20);
  };

  useEffect(() => {
    paintFoil();
  }, []);

  const triggerReveal = () => {
    if (revealed) return;
    setRevealed(true);
    confetti({
      particleCount: 75,
      spread: 68,
      origin: { y: 0.62 },
      colors: ['#F7E199', '#C89B3C', '#F4B6C2', '#8E6518'],
    });
  };

  const scratch = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * canvas.width;
    const y = ((e.clientY - rect.top) / rect.height) * canvas.height;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    strokesRef.current += 1;
    if (strokesRef.current % 10 === 0) {
      const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const total = data.length / 16;
      for (let i = 3; i < data.length; i += 16) if (data[i] < 40) cleared += 1;
      if (cleared / total >= 0.45) triggerReveal();
    }
  };

  return (
    <section className="bg-ivory px-5 py-16 text-center">
      <p className="text-[10px] tracking-[0.25em] uppercase text-gold-dark font-semibold">Save the Celebration</p>
      <h2 className="font-cormorant text-4xl font-semibold text-crimson leading-tight mt-2">
        And now comes the wedding of a lifetime.
      </h2>
      <div className="relative w-full max-w-[356px] h-[236px] mx-auto mt-6 rounded-3xl overflow-hidden bg-gradient-to-br from-[#FFFDF8] to-[#F4E9D3] border border-gold-mid/60 shadow-xl select-none">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-5">
          <p className="font-playfair gold-text text-5xl font-bold leading-none">17 – 18</p>
          <p className="text-sm tracking-[0.26em] uppercase text-crimson font-semibold mt-2">January 2027</p>
          <p className="font-cormorant italic text-xl text-[#2B1D16] mt-1">Sunday &amp; Monday</p>
          <p className="text-xs text-[#6A5344] mt-3">Corbett The Grand, Jim Corbett</p>
        </div>
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            drawingRef.current = true;
            e.currentTarget.setPointerCapture(e.pointerId);
            scratch(e);
          }}
          onPointerMove={(e) => drawingRef.current && scratch(e)}
          onPointerUp={() => {
            drawingRef.current = false;
          }}
          className={`absolute inset-0 w-full h-full touch-none transition-opacity duration-500 ${
            revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        />
      </div>
      <button
        type="button"
        onClick={() => {
          if (revealed) {
            setRevealed(false);
            strokesRef.current = 0;
            paintFoil();
          } else {
            triggerReveal();
          }
        }}
        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gold-dark/50 bg-white/70 text-xs font-medium text-[#2B1D16]"
      >
        <Sparkles className="w-3.5 h-3.5 text-gold-dark" strokeWidth={1.25} />
        {revealed ? 'Reset Gold Foil' : 'Tap to Reveal'}
      </button>
    </section>
  );
};
