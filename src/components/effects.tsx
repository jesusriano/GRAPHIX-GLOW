import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

const EASE = [0.22, 1, 0.36, 1] as const;

/** Aparición suave al entrar en pantalla. */
export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 48, filter: 'blur(10px)' }}
    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
    viewport={{ once: true, margin: '0px 0px -10% 0px' }}
    transition={{ duration: 1, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

/** Titular que sube palabra por palabra. Las palabras de `glow` llevan el degradado de marca en movimiento. */
export const Words: React.FC<{ text: string; glow?: string[] }> = ({ text, glow = [] }) => (
  <motion.span initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.09 }}>
    {text.split(' ').map((word, i) => (
      <React.Fragment key={i}>
        <motion.span
          className="inline-block whitespace-nowrap"
          variants={{ hidden: { opacity: 0, y: '0.5em' }, show: { opacity: 1, y: '0em' } }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <span className={`word ${glow.includes(word) ? 'text-glow' : ''}`}>{word}</span>
        </motion.span>{' '}
      </React.Fragment>
    ))}
  </motion.span>
);

export const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  return <motion.div aria-hidden style={{ scaleX }} className="brand-line fixed inset-x-0 top-0 z-40 h-[2px] origin-left" />;
};

/** Fondo vivo: auroras y una red de puntos unidos por líneas finas, con paralaje al desplazarse. */
export const Backdrop: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // En celular el fondo de puntos queda quieto: se ve igual de elegante y no gasta batería.
    const still = window.matchMedia('(prefers-reduced-motion: reduce), (max-width: 767px)').matches;
    let w = 0, h = 0, frame = 0;
    let dots: { x: number; y: number; vx: number; vy: number; z: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(w < 768 ? 40 : 110, Math.round((w * h) / 13000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        z: 0.3 + Math.random() * 0.7,
      }));
      if (still) draw();
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const pos = dots.map(d => {
        d.x = (d.x + d.vx + w) % w;
        d.y = (d.y + d.vy + h) % h;
        const y = (((d.y - window.scrollY * d.z * 0.25) % h) + h) % h;
        return { x: d.x, y, z: d.z };
      });
      pos.forEach((a, i) => {
        for (let j = i + 1; j < pos.length; j++) {
          const b = pos[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 130) {
            ctx.strokeStyle = `rgba(0,191,255,${(1 - dist / 130) * 0.2})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(34,230,255,${a.z * 0.6})`;
        ctx.fillRect(a.x, a.y, a.z * 2, a.z * 2);
      });
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!still) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
};

/** Cinta de texto en desplazamiento continuo. */
export const Marquee: React.FC<{ items: string[]; reverse?: boolean; outline?: boolean }> = ({ items, reverse, outline }) => (
  <div aria-hidden className="marquee overflow-hidden whitespace-nowrap py-3">
    <div className={`marquee-track ${reverse ? 'marquee-reverse' : ''}`}>
      {[0, 1].map(copy => (
        <span key={copy} className="flex shrink-0 items-center">
          {items.map(item => (
            <span key={item} className={`flex items-center text-[44px] md:text-[84px] tracking-[-0.04em] ${outline ? 'text-outline' : 'text-white'}`}>
              <span className="px-8">{item}</span>
              <span className="text-[0.35em] text-cyan">◆</span>
            </span>
          ))}
        </span>
      ))}
    </div>
  </div>
);
