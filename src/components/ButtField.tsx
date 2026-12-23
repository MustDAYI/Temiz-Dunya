import React, { useEffect, useRef } from 'react';

interface ButtFieldProps {
  count: number;
}

const COLORS = ['#E8A861', '#F1E4CB', '#D98F48', '#FFF8EA'];

/**
 * Toplanan her izmarit için bir nokta çizer.
 * Nokta sayısı `count` ile birebir aynıdır; örnekleme veya yuvarlama yapılmaz.
 */
export const ButtField: React.FC<ButtFieldProps> = ({ count }) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    let drawnWidth = 0;

    const draw = () => {
      const width = Math.floor(wrap.clientWidth);
      if (width === 0 || width === drawnWidth) return;
      drawnWidth = width;

      const pitch = width >= 700 ? 3 : 2;
      const dot = width >= 700 ? 2 : 1.5;
      const columns = Math.floor(width / pitch);
      const height = Math.ceil(count / columns) * pitch;
      const scale = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * scale;
      canvas.height = height * scale;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.scale(scale, scale);

      COLORS.forEach((color, colorIndex) => {
        ctx.fillStyle = color;
        for (let i = 0; i < count; i++) {
          // Sabit bir karıştırma: her çizimde aynı doku oluşur
          if ((Math.imul(i ^ (i >>> 7), 2654435761) >>> 24) % COLORS.length !== colorIndex) continue;
          ctx.fillRect((i % columns) * pitch, Math.floor(i / columns) * pitch, dot, dot);
        }
      });
    };

    draw();
    const observer = new ResizeObserver(draw);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, [count]);

  return (
    <div ref={wrapRef} className="butt-field">
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={`Toplanan her izmarit için bir nokta, toplam ${count.toLocaleString('tr-TR')} nokta`}
      />
    </div>
  );
};
