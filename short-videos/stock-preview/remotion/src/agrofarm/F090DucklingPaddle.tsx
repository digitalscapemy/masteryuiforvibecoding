import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pandangan separuh tenggelam: tiga anak itik terapung di atas garis air, kaki berselaput mengayuh laju di bawahnya. */
const sp = (p: number[][], close = true) => {
  const n = p.length, g = (i: number) => (close ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${p[0]}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; d += `C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b[0]) / 6} ${c[1] - (e[1] - b[1]) / 6} ${c[0]} ${c[1]}`; }
  return d + (close ? 'Z' : '');
};
const WL = 400, r = mulberry32(90);
const wl = (x: number, t: number) => WL + 9 * wave(t, 2, -x / 900) + 6 * wave(t, 3, x / 640) + 3 * wave(t, 5, -x / 330);
const WEED = Array.from({length: 30}, (_, i) => ({x: i * 66 + r() * 40, h: 90 + r() * 250, c: ['#1f7f78', '#176560', '#2f9a86', '#0f4f52'][i % 4], w: 10 + r() * 12, ph: r() * 0.2}));
const FUZZ = Array.from({length: 52}, () => ({a: r() * TAU, q: 0.55 + r() * 0.42, l: 9 + r() * 12}));
const REED = Array.from({length: 26}, () => ({x: r() * W, h: 90 + r() * 190, l: r() * 30 - 15, c: ['#7fae6a', '#5f9460', '#a5c882'][Math.floor(r() * 3)], ph: r() * 0.2}));

const Foot: React.FC<{x: number; f: number; far?: boolean}> = ({x, f, far}) => {
  // kayuh: kuak ke belakang selaput terbuka, ke depan selaput kuncup
  const a = Math.sin(TAU * f), v = Math.cos(TAU * f), open = 0.35 + 0.65 * Math.max(0, -v), kx = x + a * 26, ky = 96, ex = kx + a * 52 + 6, ey = ky + 74 - Math.max(0, v) * 34, rot = a * -46 - Math.max(0, v) * 34;
  const c = far ? '#c9691f' : '#f28a2c', d = far ? '#9c4c12' : '#c9651a';
  return <g><path d={`M${x} 40L${kx} ${ky}L${ex} ${ey}`} stroke={d} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" fill="none" /><path d={`M${x} 40L${kx} ${ky}L${ex} ${ey}`} stroke={c} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" /><g transform={`translate(${ex} ${ey}) rotate(${rot})`}><path d={`M-4 -6L74 ${-34 * open}Q66 ${-16 * open} 80 0Q66 ${16 * open} 74 ${34 * open}L-4 6Z`} fill={c} stroke={d} strokeWidth={4} strokeLinejoin="round" /><path d={`M4 0L74 ${-32 * open}M4 0H78M4 0L74 ${32 * open}`} stroke={d} strokeWidth={5} strokeLinecap="round" /></g></g>;
};
const Duckling: React.FC<{t: number; ph: number; part: 'up' | 'down'}> = ({t, ph, part}) => {
  const f = t * 13 + ph, hd = wave(t, 3, ph) * 5, blink = Math.pow(Math.max(0, wave(t, 2, ph)), 40);
  if (part === 'down') return (
    <g><Foot x={18} f={f + 0.5} far /><path d={sp([[-168, -16], [-110, 40], [0, 66], [110, 44], [164, -10], [0, -40]])} fill="url(#bl)" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${-104 + i * 25} ${24 + Math.sin((i / 8) * Math.PI) * 26}q6 9 16 8`} stroke="#e9c24a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />)}<Foot x={-12} f={f} />
      {Array.from({length: 11}, (_, i) => { const p = (t * 4 + i / 11 + ph) % 1; return <circle key={i} cx={-60 - p * 130 + wave(t, 8, i * 0.17) * 8} cy={170 - p * 150 + (i % 4) * 14} r={(3 + (i % 4) * 3) * Math.sin(p * Math.PI)} fill="#e6fbff" fillOpacity={0.35} stroke="#fff" strokeWidth={2.4} />; })}</g>
  );
  return (
    <g>
      <path d={sp([[-212, -84], [-170, -70], [-120, -92], [-20, -112], [80, -92], [150, -40], [156, 30], [0, 60], [-150, 34], [-190, -30]])} fill="url(#yl)" />
      {FUZZ.map((z, i) => { const x = -10 + Math.cos(z.a) * 150 * z.q, y = -24 + Math.sin(z.a) * 74 * z.q; return <path key={i} d={`M${x} ${y}q-7 5 ${-z.l} 3`} stroke={i % 2 ? '#fff2a8' : '#dba52c'} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.65} />; })}
      <g transform={`rotate(${wave(t, 4, ph) * 5} 40 -40)`}><path d={sp([[50, -58], [10, -80], [-70, -76], [-124, -44], [-90, -18], [-20, -6], [36, -20]])} fill="#f2c02e" /><path d="M-96 -44Q-40 -26 10 -30M-70 -30Q-30 -16 6 -18" stroke="#c98f1a" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      <g transform={`translate(${hd * 0.8} ${Math.abs(hd) * 0.5}) rotate(${hd} 110 -90)`}>
        <path d={sp([[60, -70], [62, -140], [80, -196], [130, -222], [184, -204], [206, -156], [190, -108], [150, -80], [140, -40], [90, -30]])} fill="url(#yl)" />{[-16, 0, 15].map((a, i) => <path key={a} d={`M${128 + a} -218q${a * 0.5 - 8} -17 ${a * 0.8 - 5} -30`} stroke="#f7d048" strokeWidth={7} strokeLinecap="round" fill="none" />)}
        <path d="M196 -168C222 -172 246 -160 258 -150C246 -142 222 -140 198 -142Z" fill="#f28a2c" stroke="#c9651a" strokeWidth={3} /><path d="M200 -152Q228 -150 252 -150" stroke="#a84f10" strokeWidth={4} fill="none" /><circle cx={222} cy={-162} r={3} fill="#a84f10" />
        <ellipse cx={160} cy={-166} rx={14} ry={15 * (1 - blink * 0.9)} fill="#1f1610" /><circle cx={155} cy={-172} r={5 * (1 - blink)} fill="#fff" /><circle cx={150} cy={-134} r={15} fill="#ff9a5a" opacity={0.32} />
      </g>
    </g>
  );
};
const D = [[420, 0.92, 0], [960, 1.2, 0.33], [1490, 0.84, 0.66]];

export const F090DucklingPaddle: React.FC = () => {
  const t = useT();
  const line = Array.from({length: 97}, (_, i) => `${i * 20} ${wl(i * 20, t).toFixed(1)}`), surf = 'M' + line.join('L');
  const at = ([x, , ph]: number[]) => ({x: x + wave(t, 1, ph) * 34, y: wl(x, t) + 4, a: wave(t, 2, ph) * 2.6});
  return (
    <AbsoluteFill style={{background: '#7fd0d6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf0c8" /><stop offset="1" stopColor="#d3ecca" /></linearGradient>
          <linearGradient id="wt" gradientUnits="userSpaceOnUse" x1="0" y1={WL} x2="0" y2={H}><stop offset="0" stopColor="#7ee0dc" /><stop offset="0.25" stopColor="#34b3bd" /><stop offset="0.7" stopColor="#127387" /><stop offset="1" stopColor="#083f57" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4fff0" stopOpacity="0.6" /><stop offset="1" stopColor="#f4fff0" stopOpacity="0" /></linearGradient>
          <radialGradient id="yl" cx="0.42" cy="0.25" r="0.85"><stop offset="0" stopColor="#fff3a0" /><stop offset="0.55" stopColor="#f9d24a" /><stop offset="1" stopColor="#dfa42a" /></radialGradient>
          <linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d862" /><stop offset="1" stopColor="#c9b04a" /></linearGradient>
          <clipPath id="up"><path d={surf + `L${W} -10H0Z`} /></clipPath><clipPath id="dn"><path d={surf + `L${W} ${H}H0Z`} /></clipPath>
        </defs>
        <rect width={W} height={WL + 40} fill="url(#sk)" />
        <path d={sp([[-40, 460], [-40, 250], [240, 220], [560, 262], [900, 226], [1300, 256], [1660, 214], [1960, 246], [1960, 460]])} fill="#b5d9a6" /><path d={sp([[-40, 460], [-40, 316], [300, 300], [760, 326], [1240, 300], [1700, 324], [1960, 300], [1960, 460]])} fill="#93c48a" />
        {REED.map((q, i) => { const s = q.l + wave(t, 2, -q.x / 1200 + q.ph) * 12; return <g key={i}><path d={`M${q.x - 5} 430Q${q.x} ${420 - q.h * 0.5} ${q.x + s} ${420 - q.h}Q${q.x + 6} ${420 - q.h * 0.5} ${q.x + 6} 430Z`} fill={q.c} />{i % 4 === 0 && <rect x={q.x + s - 6} y={414 - q.h} width={12} height={44} rx={6} fill="#8f5f3a" />}</g>; })}
        {/* air */}
        <g clipPath="url(#dn)"><rect width={W} height={H} fill="url(#wt)" />
          {Array.from({length: 9}, (_, i) => { const x = i * 240 - 60 + wave(t, 1, i * 0.17) * 50, w = 50 + (i % 3) * 40; return <path key={i} d={`M${x} ${WL - 30}H${x + w}L${x + w + 330} ${H}H${x + 150}Z`} fill="url(#ry)" opacity={0.42 + 0.22 * wave(t, 2, i * 0.29)} />; })}
          <path d={sp([[-40, 1140], [-40, 980], [320, 950], [760, 1000], [1240, 966], [1660, 1010], [1960, 960], [1960, 1140]])} fill="#0a4a5c" />
          {WEED.map((q, i) => { const pt = (u: number): number[] => [q.x + wave(t, 1, q.ph - u * 0.35) * 46 * u * u + wave(t, 2, q.ph - u * 0.5) * 13 * u, 1090 - q.h * u]; const p = [0, 0.25, 0.5, 0.75, 1].map(pt); return <g key={i}><path d={sp(p, false)} stroke={q.c} strokeWidth={q.w} fill="none" strokeLinecap="round" opacity={0.85} />{[0.3, 0.5, 0.7, 0.88].map((u, k) => { const a = pt(u), s = k % 2 ? 1 : -1; return <path key={u} d={`M${a}q${s * 26} -8 ${s * 34} -34q${-s * 28} 4 ${-s * 34} 34`} fill={q.c} opacity={0.85} />; })}</g>; })}
          {/* kawanan ikan kecil: satu laluan penuh setiap loop */}
          {Array.from({length: 14}, (_, i) => { const p = (t + 0.1 + (i % 7) * 0.016 + Math.floor(i / 7) * 0.5) % 1, dir = i < 7 ? 1 : -1, x = dir > 0 ? -120 + p * 2160 : 2040 - p * 2160, y = (i < 7 ? 800 : 700) + ((i * 53) % 90) + wave(t, 3, i * 0.13) * 13, w = wave(t, 18, i * 0.23) * 6; return <g key={i} transform={`translate(${x} ${y}) scale(${dir * 0.9} 0.9)`} opacity={0.75}><path d={`M34 0C16 -15 -14 -12 -28 ${w * 0.4}L-46 ${-13 + w}L-42 ${w}L-46 ${13 + w}L-28 ${w * 0.4}C-14 12 16 15 34 0Z`} fill="#a9ecec" /><circle cx={20} cy={-3} r={2.8} fill="#083f57" /></g>; })}
          {D.map((d, i) => { const q = at(d); return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a}) scale(${d[1]})`}><Duckling t={t} ph={d[2]} part="down" /></g>; })}
          {/* kaustik di bawah permukaan */}
          {[0, 1, 2].map((k) => <path key={k} d={'M' + Array.from({length: 49}, (_, i) => `${i * 40} ${(wl(i * 40, t) + 24 + k * 22 + 8 * wave(t, 2 + k, i / 9 + k * 0.3)).toFixed(1)}`).join('L')} stroke="#eaffff" strokeWidth={7 - k * 2} fill="none" opacity={0.42 - k * 0.11} strokeDasharray={`${90 - k * 20} ${50 + k * 26}`} strokeDashoffset={-t * (140 + k * 6) * (3 - k)} />)}
          <path d={surf + `L${W} ${WL + 34}H0Z`} fill="#dffcf6" opacity={0.42} />
          {Array.from({length: 46}, (_, i) => { const p = (t * (1 + (i % 2)) + i / 46) % 1; return <circle key={i} cx={(i * 227) % 1920 + wave(t, 2, i * 0.3) * 14} cy={1080 - p * 640} r={1.6 + (i % 4)} fill="#e6fbff" opacity={Math.sin(p * Math.PI) * 0.5} />; })}
        </g>
        <g clipPath="url(#up)">{D.map((d, i) => { const q = at(d); return <g key={i} transform={`translate(${q.x} ${q.y}) rotate(${q.a}) scale(${d[1]})`}><Duckling t={t} ph={d[2]} part="up" /></g>; })}</g>
        <path d={surf} stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.9} /><path d={surf} stroke="#3fb5bd" strokeWidth={3} fill="none" transform="translate(0 7)" opacity={0.8} />
        {D.map((d, i) => { const q = at(d); return [0, 1].map((k) => { const p = (t * 4 + k / 2 + d[2]) % 1; return <path key={`${i}${k}`} d={`M${q.x - (176 + p * 110) * d[1]} ${wl(q.x - 200, t) - 2}q${-26 - p * 20} ${-11 * (1 - p)} ${-60 - p * 30} 0`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={(1 - p) * Math.min(1, p * 5)} />; }); })}
      </svg>
    </AbsoluteFill>
  );
};
