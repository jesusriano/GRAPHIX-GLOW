import React, { useEffect, useRef } from 'react';

const SIZE = 600;
const HALF = SIZE / 2;
const SPHERE = 172; // radio de la esfera de puntos
const CORE = 138;   // radio del cristal central

// Tres órbitas decorativas (inclinación, giro, velocidad).
const ORBITS = [
  { r: 242, incl: 0.36, roll: -0.42, speed: 0.22 },
  { r: 232, incl: 0.34, roll: 0.55, speed: -0.18 },
  { r: 236, incl: 0.3, roll: 1.5, speed: 0.15 },
];
// Los servicios van en un anillo exterior, a la misma distancia entre sí: nunca tapan el logo.
const SERVICES = ['Identidad', 'Marketing', 'Web', 'IA', 'Consultoría'];
const RING = 232;

// Puntos repartidos de forma uniforme sobre la esfera (espiral de Fibonacci).
const POINTS = Array.from({ length: 900 }, (_, i) => {
  const y = 1 - (i / 899) * 2;
  const radius = Math.sqrt(1 - y * y);
  const a = i * 2.39996;
  return { x: Math.cos(a) * radius, y, z: Math.sin(a) * radius, big: i % 13 === 0 };
});

type Vec = [number, number, number];

// Enjambre que cae en espiral hacia el núcleo.
const SWARM = Array.from({ length: 420 }, (_, i) => ({
  a: Math.random() * Math.PI * 2,
  life: Math.random(),
  speed: 0.05 + Math.random() * 0.12,
  tilt: (Math.random() - 0.5) * 1.5,
  size: 0.8 + Math.random() * 2,
  color: ['#22E6FF', '#00BFFF', '#126BFF', '#F3F7FC'][i % 4],
}));

// Destellos que titilan alrededor y encima del logo.
const SPARKS = Array.from({ length: 46 }, (_, i) => ({
  a: Math.random() * Math.PI * 2,
  r: i < 16 ? Math.random() * 95 : 120 + Math.random() * 160,
  phase: Math.random() * 6.28,
  speed: 1.2 + Math.random() * 2.6,
  size: i < 16 ? 12 + Math.random() * 14 : 8 + Math.random() * 20,
}));

/** Núcleo de la marca: el monograma dentro de una esfera de energía con los servicios en órbita. */
export const Core: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // En celular se dibuja mucho menos, a 30 cuadros por segundo y con etiquetas más grandes.
    const lite = window.matchMedia('(max-width: 767px)').matches;
    const step = lite ? 3 : 1; // uno de cada `step` puntos y partículas
    const segments = lite ? 48 : 120;
    const dpr = Math.min(window.devicePixelRatio || 1, lite ? 1.5 : 2);
    canvas.width = canvas.height = SIZE * dpr;
    ctx.scale(dpr, dpr);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const logo = new Image();
    logo.src = '/brand/monograma.webp';

    // Destello de cuatro puntas dibujado una sola vez y reutilizado.
    const star = document.createElement('canvas');
    star.width = star.height = 64;
    const st = star.getContext('2d')!;
    const halo = st.createRadialGradient(32, 32, 0, 32, 32, 16);
    halo.addColorStop(0, 'rgba(255,255,255,1)');
    halo.addColorStop(0.35, 'rgba(34,230,255,0.55)');
    halo.addColorStop(1, 'rgba(18,107,255,0)');
    st.fillStyle = halo;
    st.fillRect(0, 0, 64, 64);
    st.fillStyle = '#FFFFFF';
    st.beginPath();
    for (let i = 0; i < 8; i++) {
      const r = i % 2 ? 2.6 : 31;
      st.lineTo(32 + Math.cos((i * Math.PI) / 4) * r, 32 + Math.sin((i * Math.PI) / 4) * r);
    }
    st.fill();

    let frame = 0;
    let last = 0;
    let start = 0;
    let visible = true;
    const mouse = { x: 0, y: 0 };
    let tiltX = 0;
    let tiltY = 0;

    const onMove = (e: PointerEvent) => {
      mouse.x = e.clientX / window.innerWidth - 0.5;
      mouse.y = e.clientY / window.innerHeight - 0.5;
    };

    // Gira según el puntero y aplica perspectiva.
    const project = ([x, y, z]: Vec) => {
      const rx = x * Math.cos(tiltY) + z * Math.sin(tiltY);
      const rz = z * Math.cos(tiltY) - x * Math.sin(tiltY);
      const ry = y * Math.cos(tiltX) - rz * Math.sin(tiltX);
      const depth = rz * Math.cos(tiltX) + y * Math.sin(tiltX);
      const k = 1100 / (1100 + depth);
      return { x: HALF + rx * k, y: HALF + ry * k, z: depth, k };
    };

    const onOrbit = (index: number, angle: number): Vec => {
      const { r, incl, roll } = ORBITS[index];
      const x = Math.cos(angle) * r;
      const y = -Math.sin(angle) * r * Math.sin(incl);
      const z = Math.sin(angle) * r * Math.cos(incl);
      return [x * Math.cos(roll) - y * Math.sin(roll), x * Math.sin(roll) + y * Math.cos(roll), z];
    };

    const glow = (x: number, y: number, radius: number, color: string) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(3,7,17,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
    };

    const sphere = (s: number, front: boolean) => {
      for (let n = 0; n < POINTS.length; n += step) {
        const p = POINTS[n];
        const a = s * 0.16;
        const q = project([
          (p.x * Math.cos(a) + p.z * Math.sin(a)) * SPHERE,
          p.y * SPHERE,
          (p.z * Math.cos(a) - p.x * Math.sin(a)) * SPHERE,
        ]);
        if (q.z < 0 !== front) continue;
        // Una banda de luz recorre la esfera de arriba hacia abajo.
        const lit = Math.max(0, 1 - Math.abs(p.y - Math.sin(s * 0.7)) * 6);
        // Delante del logo los puntos se atenúan para no taparlo.
        const overLogo = front && Math.hypot(q.x - HALF, q.y - HALF) < 118;
        ctx.globalAlpha = Math.min(1, (front ? 0.62 : 0.25) + lit * 0.5) * (overLogo ? 0.18 : 1);
        ctx.fillStyle = lit > 0.3 ? '#FFFFFF' : p.big ? '#22E6FF' : '#126BFF';
        ctx.beginPath();
        ctx.arc(q.x, q.y, (p.big ? 2.6 : 1.4) * q.k * (1 + lit * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const orbits = (s: number, front: boolean) => {
      ORBITS.forEach((orbit, index) => {
        ctx.lineWidth = front ? 1.4 : 1;
        for (let i = 0; i < segments; i++) {
          const from = project(onOrbit(index, (i / segments) * Math.PI * 2));
          const to = project(onOrbit(index, ((i + 1) / segments) * Math.PI * 2));
          if (from.z < 0 !== front) continue;
          // La estela se enciende detrás de un cometa que recorre cada órbita.
          const head = s * orbit.speed * 4;
          const gap = (((head - (i / segments) * Math.PI * 2) * Math.sign(orbit.speed)) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
          const tail = Math.max(0, 1 - gap / 1.6);
          ctx.strokeStyle = tail > 0.02 ? `rgba(34,230,255,${0.2 + tail * 0.8})` : `rgba(217,226,239,${front ? 0.22 : 0.09})`;
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
        }
      });
    };

    const swarm = (s: number, front: boolean) => {
      ctx.globalCompositeOperation = 'lighter';
      for (let n = 0; n < SWARM.length; n += step) {
        const p = SWARM[n];
        const t = (p.life + s * p.speed) % 1; // 0 = borde, 1 = núcleo
        const r = 292 - t * 150;
        const a = p.a + s * 0.25 + t * 2.6;
        const at = (angle: number, radius: number) =>
          project([Math.cos(angle) * radius, Math.sin(angle) * radius * Math.sin(p.tilt), Math.sin(angle) * radius * Math.cos(p.tilt)]);
        const q = at(a, r);
        if (q.z < 0 !== front) continue;
        const tail = at(a - 0.09, r + 5);
        const overLogo = front && Math.hypot(q.x - HALF, q.y - HALF) < 118;
        ctx.globalAlpha = Math.sin(t * Math.PI) * (front ? 0.95 : 0.45) * (overLogo ? 0.3 : 1);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * q.k;
        ctx.beginPath();
        ctx.moveTo(tail.x, tail.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const flare = (x: number, y: number, size: number, turn: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(turn);
      ctx.drawImage(star, -size, -size, size * 2, size * 2);
      ctx.restore();
    };

    const sparkles = (s: number) => {
      ctx.globalCompositeOperation = 'lighter';
      for (const p of SPARKS) {
        const shine = Math.pow(Math.max(0, Math.sin(s * p.speed + p.phase)), 6);
        if (shine < 0.02) continue;
        ctx.globalAlpha = shine;
        flare(HALF + Math.cos(p.a + s * 0.05) * p.r, HALF + Math.sin(p.a + s * 0.05) * p.r, p.size * (0.5 + shine * 0.7), s * 0.4);
      }
      // Un destello cometa en la punta de cada órbita.
      ORBITS.forEach((orbit, index) => {
        const q = project(onOrbit(index, s * orbit.speed * 4));
        ctx.globalAlpha = q.z < 0 ? 1 : 0.25;
        if (q.z < 0 || Math.hypot(q.x - HALF, q.y - HALF) > CORE) flare(q.x, q.y, 24 * q.k, s);
      });
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    // Rayos de luz que giran detrás del cristal y estallido periódico.
    const rays = (s: number) => {
      ctx.globalCompositeOperation = 'lighter';
      const burst = Math.pow(1 - ((s % 3.2) / 3.2), 4);
      for (let i = 0; i < 36; i++) {
        const a = (i / 36) * Math.PI * 2 + s * 0.08;
        const long = 205 + Math.sin(s * 1.7 + i * 2.3) * 40 + burst * 75 * (i % 3 === 0 ? 1 : 0.4);
        const beam = ctx.createLinearGradient(HALF + Math.cos(a) * CORE, HALF + Math.sin(a) * CORE, HALF + Math.cos(a) * long, HALF + Math.sin(a) * long);
        beam.addColorStop(0, `rgba(34,230,255,${0.3 + burst * 0.45})`);
        beam.addColorStop(1, 'rgba(18,107,255,0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.arc(HALF, HALF, long, a - 0.022, a + 0.022);
        ctx.arc(HALF, HALF, CORE, a + 0.006, a - 0.006, true);
        ctx.fill();
      }
      glow(HALF, HALF, CORE + 70, `rgba(34,230,255,${0.18 + burst * 0.4})`);
      ctx.strokeStyle = `rgba(255,255,255,${burst * 0.7})`;
      ctx.lineWidth = 1 + burst * 3;
      ctx.beginPath();
      ctx.arc(HALF, HALF, CORE + (1 - burst) * 150, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalCompositeOperation = 'source-over';
    };

    const services = (s: number) => {
      SERVICES.forEach((label, i) => {
        const a = s * 0.1 + (i / SERVICES.length) * Math.PI * 2 - Math.PI / 2;
        const cos = Math.cos(a), sin = Math.sin(a);
        const q = project([cos * RING, sin * RING, 0]);
        const edge = project([cos * (CORE + 22), sin * (CORE + 22), 0]);

        // Conexión con el núcleo y el pulso de energía que viaja por ella.
        const beam = ctx.createLinearGradient(edge.x, edge.y, q.x, q.y);
        beam.addColorStop(0, 'rgba(34,230,255,0)');
        beam.addColorStop(1, 'rgba(34,230,255,0.6)');
        ctx.strokeStyle = beam;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(edge.x, edge.y);
        ctx.lineTo(q.x, q.y);
        ctx.stroke();
        const t = (s * 0.6 + i * 0.37) % 1;
        glow(edge.x + (q.x - edge.x) * t, edge.y + (q.y - edge.y) * t, 9, 'rgba(255,255,255,0.9)');

        glow(q.x, q.y, 22, 'rgba(34,230,255,0.75)');
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(q.x, q.y, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `600 ${lite ? 26 : 19}px Inter, sans-serif`;
        const w = ctx.measureText(label).width + 28;
        const tall = lite ? 44 : 34;
        const x = Math.min(SIZE - w - 2, Math.max(2, q.x - w / 2));
        const y = q.y + (q.y > HALF ? 13 : -13 - tall);
        ctx.fillStyle = 'rgba(7,17,31,0.9)';
        ctx.strokeStyle = 'rgba(34,230,255,0.45)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x, y, w, tall, tall / 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#F3F7FC';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, x + w / 2, y + tall / 2 + 1);
      });
    };

    // El monograma cobra vida: flota, se mece, cada tanto da una vuelta y lo cruza un reflejo.
    const shineLayer = document.createElement('canvas');
    const sl = shineLayer.getContext('2d')!;
    const drawLogo = (s: number, breathe: number) => {
      const w = 226 * breathe;
      const h = (logo.naturalHeight / logo.naturalWidth) * w;
      if (shineLayer.width !== logo.naturalWidth) {
        shineLayer.width = logo.naturalWidth;
        shineLayer.height = logo.naturalHeight;
      }
      const lw = shineLayer.width, lh = shineLayer.height;
      sl.globalCompositeOperation = 'source-over';
      sl.clearRect(0, 0, lw, lh);
      sl.drawImage(logo, 0, 0);
      if (!still) {
        const x = (((s % 2.8) / 2.8) * 2.6 - 0.8) * lw;
        const g = sl.createLinearGradient(x, 0, x + lw * 0.45, lh * 0.25);
        g.addColorStop(0, 'rgba(255,255,255,0)');
        g.addColorStop(0.5, 'rgba(255,255,255,0.9)');
        g.addColorStop(1, 'rgba(255,255,255,0)');
        sl.globalCompositeOperation = 'source-atop';
        sl.fillStyle = g;
        sl.fillRect(0, 0, lw, lh);
      }
      // Vuelta completa de 1,4 s cada 7 s; el resto del tiempo se mece.
      const phase = s % 7;
      const spin = !still && phase > 5.6 ? (1 - Math.cos(((phase - 5.6) / 1.4) * Math.PI)) * Math.PI : 0;
      const move = still ? 0 : 1;
      ctx.save();
      ctx.translate(HALF + tiltY * 14, HALF + tiltX * 14 + Math.sin(s * 1.5) * 11 * move);
      ctx.rotate(Math.sin(s * 0.9) * 0.07 * move);
      ctx.scale(Math.cos(spin + Math.sin(s * 1.1) * 0.35 * move), 1);
      ctx.shadowColor = '#22E6FF';
      ctx.shadowBlur = lite ? 0 : 24 + Math.sin(s * 2.4) * 14 * move;
      ctx.drawImage(shineLayer, -w / 2, -h / 2, w, h);
      ctx.restore();
    };

    const draw = (now: number) => {
      if (!start) start = now;
      const s = still ? 4 : (now - start) / 1000;
      const intro = still ? 1 : 1 - Math.pow(1 - Math.min(1, s / 1.6), 3);
      tiltY += (mouse.x * 0.6 + Math.sin(s * 0.35) * 0.12 - tiltY) * 0.04;
      tiltX += (mouse.y * 0.4 + Math.sin(s * 0.27) * 0.06 - tiltX) * 0.04;
      const breathe = 1 + Math.sin(s * 1.6) * 0.025;

      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.save();
      ctx.translate(HALF, HALF);
      ctx.scale(0.7 + intro * 0.3, 0.7 + intro * 0.3);
      ctx.translate(-HALF, -HALF);
      ctx.globalAlpha = intro;
      glow(HALF, HALF, 290 * breathe, 'rgba(18,107,255,0.34)');
      ctx.globalAlpha = 1;

      // Ondas que nacen en el núcleo.
      for (let i = 0; i < 3; i++) {
        const t = (s * 0.28 + i / 3) % 1;
        ctx.strokeStyle = `rgba(34,230,255,${(1 - t) * 0.32})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(HALF, HALF, CORE + t * 150, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (!lite) rays(s);
      sphere(s, false);
      swarm(s, false);
      orbits(s, false);

      // Cristal central.
      const glass = ctx.createRadialGradient(HALF - 45, HALF - 55, 10, HALF, HALF, CORE * breathe);
      glass.addColorStop(0, 'rgba(16,52,120,0.96)');
      glass.addColorStop(0.62, 'rgba(5,13,32,0.96)');
      glass.addColorStop(0.92, 'rgba(10,45,120,0.9)');
      glass.addColorStop(1, 'rgba(34,230,255,0.85)');
      ctx.shadowColor = '#126BFF';
      ctx.shadowBlur = lite ? 0 : 60;
      ctx.fillStyle = glass;
      ctx.beginPath();
      ctx.arc(HALF, HALF, CORE * breathe, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Arcos de luz girando en el borde del cristal.
      ctx.lineCap = 'round';
      [[CORE + 9, 0.6, '#22E6FF'], [CORE + 17, -0.4, '#126BFF']].forEach(([r, speed, color]) => {
        ctx.strokeStyle = color as string;
        ctx.lineWidth = 2.5;
        for (let i = 0; i < 2; i++) {
          const a = s * (speed as number) + i * Math.PI;
          ctx.beginPath();
          ctx.arc(HALF, HALF, r as number, a, a + 1.1);
          ctx.stroke();
        }
      });

      if (logo.complete && logo.naturalWidth) drawLogo(s, breathe);

      sphere(s, true);
      swarm(s, true);
      orbits(s, true);
      sparkles(s);
      services(s);
      ctx.restore();
    };

    const loop = (t: number) => {
      if (visible && (!lite || t - last >= 31)) {
        last = t;
        draw(t);
      }
      frame = requestAnimationFrame(loop);
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    if (still) {
      logo.onload = () => draw(0);
      draw(0);
    } else {
      window.addEventListener('pointermove', onMove, { passive: true });
      frame = requestAnimationFrame(loop);
    }

    return () => {
      logo.onload = null;
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label="Monograma JR de Graphix Glow como núcleo, con sus servicios en órbita: identidad, marketing, web, inteligencia artificial y consultoría"
      className="w-full max-w-[600px] aspect-square mx-auto"
    />
  );
};
