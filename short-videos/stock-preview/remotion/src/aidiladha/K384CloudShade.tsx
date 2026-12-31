import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const S = (x: number) => { const v = Math.max(0, Math.min(1, x)); return v * v * (3 - 2 * v); }, r = mulberry32(84), PX = 1170;
// tanah merekah: kepingan poligon
const cr = Array.from({length: 54}, (_, i) => { const c = i % 11, k = Math.floor(i / 11), y = 830 + k * 62, w = 190 + k * 26, x = -60 + c * w + (k % 2) * w * 0.5 - k * 60; return {x, y, w, d: 'M' + Array.from({length: 7}, (_, j) => { const a = (j / 7) * TAU + 0.3, q = 0.86 + r() * 0.2; return `${(x + w / 2 + Math.cos(a) * w * 0.49 * q).toFixed(1)} ${(y + Math.sin(a) * 29 * q).toFixed(1)}`; }).join('L') + 'Z', s: r()}; });
const torn = (d: string, f: string, k = 1) => <g><path d={d} fill="#5a2a1a" opacity={0.2} transform={`translate(${9 * k} ${13 * k})`} /><path d={d} fill="#fffdf6" stroke="#fffdf6" strokeWidth={9 * k} strokeLinejoin="round" /><path d={d} fill={f} /></g>;
export const K384CloudShade: React.FC = () => {
  const t = useT(), rain = 0.65 + 0.35 * wave(t, 1), g = 0.72 + 0.28 * S(0.5 + 0.6 * wave(t, 1, -0.16)), cx = PX + wave(t, 1, 0.3) * 24, br = 1 + 0.025 * wave(t, 2);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><pattern id="k384p" width={10} height={10} patternUnits="userSpaceOnUse"><path d="M1 3h4M6 8h3" stroke="#fff" strokeOpacity={0.16} strokeWidth={1.6} /><path d="M7 2l2 1M2 7l2 1" stroke="#5a2a1a" strokeOpacity={0.12} strokeWidth={1.6} /></pattern></defs>
      <rect width={W} height={H} fill="#f6b57e" />
      {/* matahari kolaj */}
      <g transform="translate(360 270)"><g transform={`rotate(${t * 60})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}>{torn('M-26 -168L0 -262L26 -168Z', i % 2 ? '#e8552f' : '#f9d05a', 0.7)}</g>)}</g>{torn('M150 0A150 150 0 1 1 -150 0A150 150 0 1 1 150 0Z', '#e8552f')}{torn('M112 0A112 112 0 1 1 -112 0A112 112 0 1 1 112 0Z', '#f9d05a', 0.6)}</g>
      {torn('M-20 720L160 610L330 690L560 580L780 700L1000 640L1200 720L1460 600L1680 700L1940 620V900H-20Z', '#d9784c')}{torn('M-20 790Q500 730 980 780T1940 760V1100H-20Z', '#b8502f')}
      {cr.map((c, i) => <path key={i} d={c.d} fill={c.s > 0.5 ? '#cf6a40' : '#c25c36'} stroke="#7a2f1c" strokeWidth={5} strokeLinejoin="round" />)}
      {/* bayang teduh dan tanah lembap */}
      <ellipse cx={PX} cy={896} rx={330} ry={72} fill="#5a2418" opacity={0.5} /><ellipse cx={PX} cy={900} rx={220 * (0.9 + rain * 0.1)} ry={44} fill="#3f5a34" />{Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, x = PX + Math.cos(a) * (150 + (i % 3) * 26), y = 900 + Math.sin(a) * (26 + (i % 3) * 6); return <path key={i} transform={`translate(${x} ${y}) rotate(${wave(t, 2, i * 0.1) * 7})`} d="M0 0L-12 -34L-2 -14L4 -42L8 -12L20 -30L10 0Z" fill={i % 2 ? '#7fb05a' : '#5a9448'} stroke="#fffdf6" strokeWidth={2.4} />; })}
      {/* hujan kertas */}
      {Array.from({length: 34}, (_, i) => { const p = (t * 5 + i * 0.381) % 1, x = cx - 220 + ((i * 97) % 440), y = 420 + p * 470; return <path key={i} transform={`translate(${x} ${y}) scale(${Math.min(1, Math.sin(p * Math.PI) * 5) * (0.55 + rain * 0.45)})`} d="M0 -24Q13 2 0 12Q-13 2 0 -24Z" fill={i % 3 ? '#3f8fc4' : '#7fc4e0'} stroke="#fffdf6" strokeWidth={3} />; })}
      {[0, 1, 2, 3, 4].map((i) => { const p = (t * 5 + i / 5) % 1; return <ellipse key={i} cx={PX - 170 + i * 84} cy={904 + (i % 2) * 14} rx={30 * p} ry={8 * p} fill="none" stroke="#bfe6f2" strokeWidth={4} opacity={1 - p} />; })}
      {/* tunas kolaj */}
      <g transform={`translate(${PX} 900) rotate(${wave(t, 2, 0.1) * 2.5})`}>{torn(`M-13 4L-9 ${-250 * g}L9 ${-250 * g}L13 4Z`, '#4f8a42', 0.5)}{[[-1, 0.3, 1], [1, 0.42, 1], [-1, 0.62, 0.9], [1, 0.74, 0.85], [-1, 0.94, 0.72], [1, 1, 0.7]].map(([s, h, z], i) => <g key={i} transform={`translate(0 ${-250 * g * h}) scale(${s * z * g} ${z * g}) rotate(${-18 + wave(t, 2, i * 0.14) * 5})`}>{torn('M0 0C30 -62 116 -78 172 -38C140 18 56 34 0 0Z', i % 2 ? '#7fb84e' : '#5fa045', 0.5)}<path d="M10 -4C60 -34 110 -44 150 -34" stroke="#fffdf6" strokeWidth={5} fill="none" strokeDasharray="12 8" /></g>)}</g>
      {/* awan payung */}
      <g transform={`translate(${cx} ${320 + wave(t, 1, 0.1) * 10}) scale(${br})`}>{torn('M-330 90C-410 86 -416 -22 -330 -30C-336 -130 -204 -164 -150 -96C-110 -196 60 -196 90 -100C150 -160 270 -120 262 -34C360 -40 390 84 300 90Z', '#dfeaf0')}{torn('M-262 80C-320 76 -318 0 -254 -6C-250 -76 -160 -94 -122 -44C-84 -112 40 -110 62 -42C110 -80 196 -52 190 6C256 4 270 76 214 80Z', '#ffffff', 0.6)}{torn('M-150 74C-180 60 -166 24 -132 28C-116 -8 -60 -6 -50 24C-20 4 20 20 14 50C44 50 46 76 24 78Z', '#b9d3e0', 0.4)}</g>
      <rect width={W} height={H} fill="url(#k384p)" />
    </svg>
  );
};
