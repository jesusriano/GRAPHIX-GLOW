import React from 'react';

// Números "al azar" pero siempre iguales, para que las facetas no cambien entre cargas.
const noise = (n: number) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };

// Malla irregular de triángulos: las facetas del cristal, con los azules del monograma.
const COLS = 30, ROWS = 8, CELL_W = 1040 / COLS, CELL_H = 260 / ROWS;
const TONES = ['#0A1E9C', '#1138C8', '#126BFF', '#1F7BFF', '#00BFFF', '#22E6FF', '#B9ECFF', '#FFFFFF', '#126BFF', '#0B2BC4'];
const corner = (i: number, j: number) =>
  `${(i * CELL_W - 20 + (noise(i * 31 + j) - 0.5) * CELL_W * 0.9).toFixed(1)},${(j * CELL_H - 5 + (noise(j * 57 + i + 9) - 0.5) * CELL_H * 0.9).toFixed(1)}`;
const FACETS = Array.from({ length: COLS * ROWS }, (_, n) => {
  const i = n % COLS, j = Math.floor(n / COLS);
  const [a, b, c, d] = [corner(i, j), corner(i + 1, j), corner(i + 1, j + 1), corner(i, j + 1)];
  return n % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]];
}).flat().map((points, n) => ({
  points: points.join(' '),
  color: TONES[Math.floor(noise(n + 3) * TONES.length)],
  twinkle: n % 3 === 0,
  delay: -noise(n + 11) * 4,
}));

// Posición (x, y), tamaño y retardo de cada destello sobre las letras.
const GLINTS = [[118, 52, 24, 0], [232, 128, 13, 1.4], [398, 74, 17, 2.6], [500, 140, 12, 0.8], [588, 40, 22, 1.9], [742, 118, 13, 3.1], [884, 122, 19, 0.4]];
const WORD = { x: 500, y: 168, textAnchor: 'middle' as const, textLength: 880, lengthAdjust: 'spacingAndGlyphs' as const, strokeLinejoin: 'round' as const };

// Las dos G usan otra letra: una mayúscula alta que apoya en la línea y no cuelga como una minúscula.
const CAP = { fontFamily: "'Dancing Script', cursive", fontWeight: 600, fontSize: '1.16em' };
const LETTERS = (
  <>
    <tspan {...CAP}>G</tspan>raphix <tspan {...CAP}>G</tspan>low
  </>
);

/** «Graphix Glow» como el monograma JR: letra con florituras, cristal facetado, neón y destellos en movimiento. */
export const Signature: React.FC = () => (
  <svg aria-hidden viewBox="0 0 1000 250" className="footer-word">
    <defs>
      <mask id="word-mask" maskUnits="userSpaceOnUse" x="0" y="-20" width="1000" height="290">
        <text {...WORD} fill="#fff" stroke="#fff" strokeWidth="3.5">{LETTERS}</text>
      </mask>
      <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset="0.5" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>

    {/* Borde: halo azul, filo cian y contorno oscuro */}
    <text {...WORD} className="word-neon" fill="none" stroke="#126BFF" strokeWidth="17">{LETTERS}</text>
    <text {...WORD} fill="none" stroke="#22E6FF" strokeWidth="10">{LETTERS}</text>
    <text {...WORD} fill="none" stroke="#03103C" strokeWidth="6.5">{LETTERS}</text>

    <g mask="url(#word-mask)">
      <rect x="0" y="-20" width="1000" height="290" fill="#126BFF" />
      {FACETS.map((facet, n) => (
        <polygon key={n} points={facet.points} fill={facet.color} className={facet.twinkle ? 'word-facet' : undefined} style={facet.twinkle ? { animationDelay: `${facet.delay}s` } : undefined} />
      ))}
      <rect className="word-shine" x="-280" y="-20" width="190" height="290" fill="url(#shine)" />
    </g>

    {GLINTS.map(([x, y, r, delay]) => (
      <g key={x} transform={`translate(${x} ${y})`}>
        <path
          className="word-glint"
          style={{ animationDelay: `${delay}s` }}
          fill="#fff"
          d={`M0 ${-r}L${r * 0.13} ${-r * 0.13}L${r} 0L${r * 0.13} ${r * 0.13}L0 ${r}L${-r * 0.13} ${r * 0.13}L${-r} 0L${-r * 0.13} ${-r * 0.13}Z`}
        />
      </g>
    ))}
  </svg>
);
