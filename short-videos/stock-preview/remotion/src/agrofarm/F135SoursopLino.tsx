import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Linocut dua warna: durian belanda berduri lembut berayun antara daun lebar; alur cukilan mengalir. Ruang teks kiri. */
const INK = '#143a30', PA = '#f3ead2', LIME = '#b9cf5e';
const LEAF = 'M0 0C46 -92 178 -140 330 -96C416 -70 470 -30 520 0C470 34 410 70 330 92C178 136 46 92 0 0Z';
const gouge = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${(x).toFixed(1)} ${(y).toFixed(1)}Q${(x + c * l * 0.5 - s * w).toFixed(1)} ${(y + s * l * 0.5 + c * w).toFixed(1)} ${(x + c * l).toFixed(1)} ${(y + s * l).toFixed(1)}Q${(x + c * l * 0.5 + s * w).toFixed(1)} ${(y + s * l * 0.5 - c * w).toFixed(1)} ${(x).toFixed(1)} ${(y).toFixed(1)}Z`; };
const VEIN = (() => { const r = mulberry32(4); return Array.from({length: 13}, (_, i) => { const x = 34 + i * 36, h = 100 * Math.sin(Math.PI * Math.pow((i + 1.2) / 14.5, 0.72)); return {up: `M${x} 0Q${x + 34} ${-h * 0.4} ${x + 66} ${-h * 0.94}`, dn: `M${x} 0Q${x + 34} ${h * 0.4} ${x + 66} ${h * 0.92}`, cut: Array.from({length: 7}, (_, k) => { const q = 0.2 + k * 0.11; return [x + 16 + 50 * q, h * q, 12 + r() * 16] as number[]; })}; }); })();
const Leaf: React.FC<{x: number; y: number; a: number; s: number; t: number; p: number; lime?: boolean}> = ({x, y, a, s, t, p, lime}) => (
  <g transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, p) * 4}) scale(${s})`}>
    <path d={LEAF} fill={PA} stroke={PA} strokeWidth={22} strokeLinejoin="round" /><path d={LEAF} fill={lime ? LIME : INK} />{lime && <path d={LEAF} fill="none" stroke={INK} strokeWidth={9} />}
    <path d="M0 0C160 -10 340 -8 520 0C340 10 160 10 0 0Z" fill={lime ? INK : PA} />
    <g clipPath="url(#lc)"><g fill="none" stroke={lime ? INK : PA} strokeLinecap="round">{VEIN.map((v, i) => <g key={i}><path d={v.up} strokeWidth={6} /><path d={v.dn} strokeWidth={6} /></g>)}</g>
    <path d={VEIN.flatMap((v, i) => v.cut.flatMap(([cx, h, l], k) => { const g = 1 + 0.55 * wave(t, 2, -i * 0.07 - k * 0.05 + p); return h > 12 ? [gouge(cx, -h, -0.5, l * g, 2.6), gouge(cx, h, 0.5, l * g, 2.6)] : []; })).join('')} fill={lime ? INK : PA} /></g>
  </g>
);
const FR = 'M-6 -300C90 -306 168 -236 194 -120C220 0 196 150 120 246C76 302 20 330 -34 322C-130 306 -196 210 -212 90C-226 -30 -196 -170 -122 -250C-90 -284 -48 -298 -6 -300Z';
const SPN = (() => { const o: {x: number; y: number; k: number; e: number}[] = []; for (let j = 0; j < 12; j++) for (let i = -4; i <= 4; i++) { const v = -0.92 + j * 0.166, x = (i + (j % 2) * 0.5) * 0.23, c = Math.sqrt(Math.max(0, 1 - v * v)); if (Math.abs(x) > 0.98) continue; o.push({x: Math.sin(x * 1.5) * c * 206 - 8 + v * -14, y: v * 306 + 8, k: x, e: c}); } return o; })();
const Fruit: React.FC<{t: number}> = ({t}) => (
  <g>
    <path d={FR} fill={PA} stroke={PA} strokeWidth={44} strokeLinejoin="round" /><path d={FR} fill={LIME} stroke={INK} strokeWidth={14} />
    <path d="M60 -286C130 -262 176 -204 194 -120C220 0 196 150 120 246C76 302 20 330 -34 322C60 262 130 140 130 0C130 -110 104 -220 60 -286Z" fill={INK} opacity={0.94} />
    {SPN.map((s, i) => { const dark = s.k > 0.36 || (s.k > 0.16 && s.y > 120), z = 0.7 + 0.3 * s.e, tw = wave(t, 2, s.y / 700 + s.x / 900) * 3; return <g key={i} transform={`translate(${s.x} ${s.y}) scale(${(1 - Math.abs(s.k) * 0.36) * z} ${z}) rotate(${s.k * 40})`}><path d="M-26 -14C-14 -20 14 -20 26 -14C16 -2 8 14 6 30C2 14 -12 2 -26 -14Z" transform={`translate(0 ${tw * 0.4}) skewX(${tw})`} fill={dark ? LIME : INK} /><path d={`M-14 -11C-4 -14 6 -14 14 -11L${3 + tw * 0.3} 10Z`} fill={dark ? INK : PA} opacity={dark ? 0.9 : 1} /></g>; })}
    {Array.from({length: 30}, (_, i) => { const a = 1.7 + (i / 30) * 2.7, x = Math.cos(a) * 192 - 10, y = Math.sin(a) * 292 + 6; return <path key={i} d={gouge(x, y, a + Math.PI, 26 + 13 * wave(t, 2, i / 15), 3)} fill={INK} />; })}
  </g>
);
const BGC = (() => { const r = mulberry32(9); return Array.from({length: 230}, () => { const a = r() * TAU, d = 440 + r() * 900; return {a, d, l: 40 + r() * 70, w: 2 + r() * 2.6, p: r()}; }); })();

export const F135SoursopLino: React.FC = () => {
  const t = useT(), CX = 1300, CY = 560;
  return (
    <AbsoluteFill style={{background: PA}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><clipPath id="lc"><path d={LEAF} /></clipPath><pattern id="ik" width="190" height="190" patternUnits="userSpaceOnUse">{Array.from({length: 150}, (_, i) => <circle key={i} cx={(i * 73.7) % 190} cy={(i * 41.3) % 190} r={0.7 + ((i * 11) % 7) * 0.28} fill={PA} opacity={0.5} />)}</pattern><linearGradient id="fa" x1="0" y1="0" x2="1" y2="0"><stop offset="0.22" stopColor="#000" /><stop offset="0.5" stopColor="#fff" /></linearGradient><mask id="fm"><rect width={W} height={H} fill="url(#fa)" /></mask></defs>
        <rect width={W} height={H} fill={PA} />
        {/* alur cukilan memancar keluar, mengalir */}
        <g mask="url(#fm)"><path d={BGC.map((b) => { const u = (b.p + t) % 1, d = b.d + u * 110, k = Math.sin(Math.PI * u); return gouge(CX + Math.cos(b.a) * d, CY + Math.sin(b.a) * d, b.a, b.l * k, b.w); }).join('')} fill={INK} opacity={0.85} /></g>
        <Leaf x={1240} y={170} a={168} s={1.1} t={t} p={0.1} lime /><Leaf x={1360} y={160} a={12} s={0.96} t={t} p={0.4} /><Leaf x={1270} y={190} a={132} s={1.05} t={t} p={0.6} /><Leaf x={1350} y={200} a={46} s={1.08} t={t} p={0.85} lime />
        {/* dahan */}
        <g><path d="M1960 40C1760 84 1560 120 1340 128C1180 134 1020 110 880 60L890 36C1040 84 1180 98 1330 90C1540 80 1750 40 1930 -20Z" fill={PA} stroke={PA} strokeWidth={26} strokeLinejoin="round" /><path d="M1960 40C1760 84 1560 120 1340 128C1180 134 1020 110 880 60L890 36C1040 84 1180 98 1330 90C1540 80 1750 40 1930 -20Z" fill={INK} /><path d={Array.from({length: 34}, (_, i) => gouge(920 + i * 29, 74 + Math.sin((i / 34) * 3) * 34 - Math.max(0, i - 20) * 4.4, i < 18 ? 0.2 - i * 0.012 : -0.15, 24, 2.6)).join('')} fill={PA} /></g>
        <g transform={`translate(1306 108) rotate(${wave(t, 1, 0.05) * 5})`}>
          <path d="M-13 0C-16 50 -8 96 -14 160H14C10 96 16 50 13 0Z" fill={PA} stroke={PA} strokeWidth={24} /><path d="M-13 0C-16 50 -8 96 -14 160H14C10 96 16 50 13 0Z" fill={INK} /><path d="M-3 14C-6 60 0 100 -3 150" stroke={PA} strokeWidth={5} fill="none" />
          <g transform={`translate(0 462) rotate(${wave(t, 1, -0.05) * 3})`}><Fruit t={t} /></g>
        </g>
        <Leaf x={1190} y={170} a={104} s={0.62} t={t} p={0.25} />
        <rect width={W} height={H} fill="url(#ik)" /><rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={INK} strokeWidth={9} strokeDasharray="700 5 300 3 900 6" />
      </svg>
    </AbsoluteFill>
  );
};
