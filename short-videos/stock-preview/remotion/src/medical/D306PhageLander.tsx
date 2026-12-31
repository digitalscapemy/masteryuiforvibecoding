import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Low-poly: bakteriofaj seperti kapal pendarat atas permukaan bakteria, kaki membengkok, DNA mengalir turun. */
const r = mulberry32(306);
type V = [number, number];
const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, u)))).join(',')})`; };
// rupa bumi bakteria: grid segitiga melengkung
const NX = 22, NY = 7, G: V[][] = Array.from({length: NY + 1}, (_, j) => Array.from({length: NX + 1}, (_, i) => { const x = -80 + (i / NX) * (W + 160) + (j ? (r() - 0.5) * 60 : 0), c = ((x - 1150) / 1200) ** 2; return [x, 760 + c * 190 + j * (30 + j * 9) + (r() - 0.5) * (j ? 26 : 10)] as V; }));
const TRI: {p: V[]; s: number; k: number}[] = [];
for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = G[j][i], b = G[j][i + 1], c = G[j + 1][i], d = G[j + 1][i + 1]; TRI.push({p: [a, b, c], s: r(), k: j}, {p: [b, d, c], s: r(), k: j}); }
const PIL = Array.from({length: 26}, () => { const i = Math.floor(r() * NX), j = Math.floor(r() * 5); return {x: G[j][i][0], y: G[j][i][1], h: 50 + r() * 90, p: r(), l: (r() - 0.5) * 70}; }).filter((p) => Math.abs(p.x - 1180) > 150).sort((a, b) => a.y - b.y);
const STAR = Array.from({length: 90}, () => [r() * W, r() * 760, 2 + r() * 5, r()]);
const pts = (p: V[]) => p.map((q) => q.map((v) => v.toFixed(1)).join(',')).join(' ');
/** Kepala ikosahedron: muka segi tiga dengan kecerahan sendiri. */
const Hd: V[] = [[0, -190], [118, -118], [118, 42], [0, 116], [-118, 42], [-118, -118]], IN: V[] = [[0, -96], [70, 34], [-70, 34]];
const FACE: [V, V, V, number][] = [[Hd[0], Hd[1], IN[0], 0.62], [Hd[5], Hd[0], IN[0], 1], [Hd[1], Hd[2], IN[1], 0.2], [Hd[1], IN[1], IN[0], 0.45], [Hd[5], IN[0], IN[2], 0.86], [Hd[4], Hd[5], IN[2], 0.7], [IN[0], IN[1], IN[2], 0.66], [Hd[2], Hd[3], IN[1], 0.08], [Hd[3], IN[2], IN[1], 0.3], [Hd[4], IN[2], Hd[3], 0.42]];
const Phage: React.FC<{t: number; sq: number}> = ({t, sq}) => {
  const top = -430 + sq * 74, base = -70 + sq * 10;
  const seg = 9;
  return (
    <g>
      {[-1, 1].map((d) => [0, 1, 2].map((k) => { const fx = d * (150 + k * 85), fy = [22, 4, -16][k], kx = d * (120 + k * 74 + sq * 26), ky = -250 + k * 16 + sq * 66; return <g key={`${d}${k}`}><polygon points={pts([[d * 34, base], [kx - 7, ky], [kx + 9, ky + 10]])} fill={mix('#6b2a10', '#ffb15e', d < 0 ? 0.85 - k * 0.14 : 0.4 - k * 0.12)} stroke={mix('#6b2a10', '#ffb15e', d < 0 ? 0.7 : 0.3)} strokeWidth={9} strokeLinejoin="round" /><polygon points={pts([[kx - 8, ky], [kx + 9, ky], [fx + 4, fy], [fx - 4, fy]])} fill={mix('#6b2a10', '#ff9a4a', d < 0 ? 0.95 - k * 0.14 : 0.52 - k * 0.12)} /><circle cx={kx} cy={ky} r={12} fill={d < 0 ? '#ffd59a' : '#d1712e'} /><polygon points={pts([[fx - 22, fy + 8], [fx, fy - 10], [fx + 22, fy + 8]])} fill={d < 0 ? '#ffb15e' : '#a8501c'} /></g>; }))}
      {/* ekor berkerut */}
      {Array.from({length: seg}, (_, i) => { const y0 = top + 100 + ((base - top - 100) * i) / seg, y1 = top + 100 + ((base - top - 100) * (i + 1)) / seg, w = 34 + 8 * sq; return <g key={i}><polygon points={pts([[-w, y0 + 2], [0, y0 + 10], [0, y1 + 6], [-w + 5, y1 - 2]])} fill={i % 2 ? '#c79bf2' : '#b184e4'} /><polygon points={pts([[w, y0 + 2], [0, y0 + 10], [0, y1 + 6], [w - 5, y1 - 2]])} fill={i % 2 ? '#7446ad' : '#623899'} /></g>; })}
      <polygon points={pts([[-74, base - 8], [0, base + 12], [74, base - 8], [56, base + 24], [0, base + 40], [-56, base + 24]])} fill="#8a55c6" /><polygon points={pts([[-74, base - 8], [0, base + 12], [0, base + 40], [-56, base + 24]])} fill="#d6b3f7" />
      <polygon points={pts([[-9, base + 34], [9, base + 34], [0, 34]])} fill="#ffd59a" />
      <g transform={`translate(0 ${top - 10}) scale(1.12)`}><polygon points={pts(Hd)} fill="#5b2f91" stroke="#5b2f91" strokeWidth={6} strokeLinejoin="round" />{FACE.map(([a, b, c, s], i) => <polygon key={i} points={pts([a, b, c])} fill={mix('#4a2380', '#ecd3ff', s + 0.07 * wave(t, 1, i * 0.13))} stroke="#f7ebff" strokeOpacity={0.35} strokeWidth={2} />)}
        <path d={Array.from({length: 40}, (_, i) => { const y = -90 + i * 4.2, x = 44 * Math.sin(i * 0.9 + t * Math.PI * 4) * (1 - Math.abs(y) / 130); return `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; }).join('')} stroke="#ffcf8a" strokeWidth={6} fill="none" opacity={0.75} strokeLinejoin="round" /></g>
    </g>
  );
};

export const D306PhageLander: React.FC = () => {
  const t = useT(), u = 0.5 - 0.5 * Math.cos(Math.PI * 2 * t), sq = u * u * (3 - 2 * u);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="a" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor="#1b0f3b" /><stop offset="0.55" stopColor="#46217a" /><stop offset="1" stopColor="#c2567f" /></linearGradient>
        <radialGradient id="g"><stop offset="0" stopColor="#ffc58a" stopOpacity="0.75" /><stop offset="1" stopColor="#ff8d6b" stopOpacity="0" /></radialGradient>
        <linearGradient id="dn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe3ae" stopOpacity="0.95" /><stop offset="1" stopColor="#ffb15e" stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      <circle cx={1190} cy={760} r={820} fill="url(#g)" opacity={0.55} />
      {STAR.map(([x, y, s, p], i) => <polygon key={i} transform={`translate(${x} ${y}) rotate(${p * 90}) scale(${s * (0.7 + 0.3 * wave(t, 2, p))})`} points="-1,1 0,-1 1,0.6" fill="#ffdcc4" opacity={0.6} />)}
      {/* faj jauh */}
      {[[1660, 330, 0.24, 24], [1560, 120, 0.13, -18], [760, 210, 0.15, -30]].map(([x, y, s, a], i) => <g key={i} transform={`translate(${x + 16 * wave(t, 1, i * 0.3)} ${y + 24 * wave(t, 1, i * 0.4)}) rotate(${a + 8 * wave(t, 1, i * 0.2)}) scale(${s})`} opacity={0.6}><Phage t={t} sq={0.3} /></g>)}
      {TRI.map((q, i) => { const lit = 0.75 - q.k * 0.12 + (q.s - 0.5) * 0.32 - Math.abs(q.p[0][0] - 1000) / 3400 + 0.05 * wave(t, 1, q.s); return <polygon key={i} points={pts(q.p)} fill={mix('#3c1250', '#ff9d8a', lit)} stroke={mix('#3c1250', '#ff9d8a', lit)} strokeWidth={1.5} />; })}
      {PIL.map((p, i) => { const x = p.l + 24 * wave(t, 2, p.p); return <g key={i} transform={`translate(${p.x} ${p.y})`}><polygon points={pts([[-9, 6], [9, 6], [x + 3, -p.h], [x - 3, -p.h]])} fill="#e2706f" /><polygon points={pts([[x - 12, -p.h], [x, -p.h - 14], [x + 12, -p.h], [x, -p.h + 12]])} fill="#ffc2a0" /></g>; })}
      <polygon points="850,846 1010,812 1200,800 1400,812 1560,846 1400,886 1190,896 990,882" fill="#2a0b42" opacity={0.38} />
      {/* DNA disuntik ke bawah permukaan */}
      <g transform="translate(1200 850)" opacity={0.35 + 0.65 * sq}>{Array.from({length: 13}, (_, i) => { const q = ((i / 13 + t * 3) % 1), y = q * 220, x = 34 * Math.sin(q * 15); return <g key={i} opacity={Math.min(1, q * 8) * (1 - q)}><path d={`M${x} ${y}L${-x} ${y}`} stroke="#ffe3ae" strokeWidth={6} /><circle cx={x} cy={y} r={10} fill="#ffcf6b" /><circle cx={-x} cy={y} r={10} fill="#ff8d5e" /></g>; })}</g>
      <g transform={`translate(1200 ${838})`}><Phage t={t} sq={sq} /></g>
      {[0, 1, 2].map((k) => { const q = (t * 2 + k / 3) % 1; return <ellipse key={k} cx={1200} cy={858} rx={40 + q * 320} ry={8 + q * 52} fill="none" stroke="#ffd59a" strokeWidth={6 * (1 - q)} opacity={(1 - q) * Math.min(1, q * 6) * 0.7} />; })}
    </svg>
  );
};
