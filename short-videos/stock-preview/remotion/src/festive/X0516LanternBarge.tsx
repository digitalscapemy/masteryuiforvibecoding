import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
/** Lengkung licin (Catmull-Rom) melalui titik. */
const sm = (p: number[][], close = false) => {
  const n = p.length, g = (i: number) => close ? p[(i + n) % n] : p[clamp(i, 0, n - 1)];
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; }
  return d + (close ? 'Z' : '');
};
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Lg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0, 0, 0, 1], u}) => <linearGradient id={id} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</linearGradient>;

export const X0516LanternBarge: React.FC = () => {
  const t = useT(), I = '#14213f', wv = (y: number, a: number, L: number, sp: number, ph: number) => sm(ar(34, (i) => [i * 62 - 60, y + Math.sin(TAU * ((i * 62) / L - sp * t) + ph) * a])) + 'L2040 1120L-60 1120Z', b = wave(t, 2) * 10, r = wave(t, 2, 0.2) * 1.3;
  const lan = (x: number, y: number, s: number, k: any, p: number) => { const g = 0.5 + 0.5 * wave(t, 2, p), sw = wave(t, 2, p * 0.3) * 3; return <g key={k} transform={`translate(${f1(x)} ${f1(y)}) rotate(${f1(sw)}) scale(${s})`}><path d="M-15 -30H15V-22H-15ZM-15 22H15V30H-15Z" fill={I} /><path d="M-22 -22C-34 -8 -34 8 -22 22H22C34 8 34 -8 22 -22Z" fill={mix('#e2502c', '#ffb44a', g)} stroke={I} strokeWidth={3.4} /><path d="M-29 -11H29M-32 0H32M-29 11H29" stroke={I} strokeWidth={2} opacity={0.5} /><path d="M-18 -18C-26 -6 -26 6 -18 18" stroke="#fff3cf" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" /></g>; };
  const rows = [1, 2, 3, 4, 5, 6, 7, 7];
  return (
    <Svg bg="#f0dfbd">
      <defs><Lg id="sk" s={[[0, '#1c3466'], [0.34, '#4a6a9a'], [0.62, '#e9b88a'], [1, '#f3dcae']]} /></defs><rect width={W} height={760} fill="url(#sk)" />{ar(40, (i) => <path key={i} d={`M0 ${i * 18 + 6}C600 ${i * 18} 1300 ${i * 18 + 12} 1920 ${i * 18 + 6}`} stroke="#fff" strokeWidth={1.6} opacity={0.07} fill="none" />)}
      <circle cx={360} cy={260} r={124} fill="#f7e9c6" /><g fill="#f0dfbd" stroke={I} strokeWidth={3} opacity={0.9}>{[[300, 330, 1], [1700, 190, 1.2], [860, 150, 0.8]].map(([x, y, s], i) => <path key={i} transform={`translate(${f1(x + wave(t, 1, i * 0.3) * 30)} ${y}) scale(${s})`} d="M-190 0C-190 -16 -170 -20 -150 -16C-150 -36 -100 -40 -86 -24C-60 -44 -10 -40 0 -20C30 -34 80 -30 88 -12C120 -22 170 -18 176 0C170 14 -180 14 -190 0Z" />)}</g>
      <path d="M0 640C120 600 200 520 300 500C360 560 460 600 560 620C700 560 800 560 900 620C1100 560 1400 600 1920 560V780H0Z" fill="#3a5a86" stroke={I} strokeWidth={4} /><path d="M300 500C280 530 260 550 250 580L290 560L310 590L330 556L352 572C332 548 316 524 300 500Z" fill="#f7efdc" />{ar(30, (i) => <path key={i} d={`M${i * 64 + 10} 700l14 -44l14 44Z`} fill={I} opacity={0.75} />)}
      <path d={wv(730, 9, 380, 1, 0)} fill="#2f5f8f" stroke={I} strokeWidth={4} />
      <g transform={`translate(1230 ${f1(798 + b)}) rotate(${f1(r)}) scale(0.84)`}>
        <path d="M-5 -60V-770H5V-60Z" fill={I} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-36 - i * 46} ${-636 + i * 82}H${36 + i * 46}`} stroke="#8a5230" strokeWidth={9} />)}{[-1, 1].map((s) => <path key={s} d={`M0 -740L${s * 350} -80`} stroke="#8a5230" strokeWidth={8} />)}
        {rows.map((n, j) => ar(n, (i) => lan((i - (n - 1) / 2) * 92, -680 + j * 82 + (j > 6 ? 0 : 0), 1.12, j + '-' + i, (i + j * 2) * 0.11)))}
        <path d="M-40 -770C-20 -810 20 -810 40 -770L0 -740Z" fill="#e2502c" stroke={I} strokeWidth={4} /><path d={`M0 -800V-860`} stroke={I} strokeWidth={6} /><path d={`M4 -858C40 ${f1(-868 + wave(t, 4) * 7)} 70 ${f1(-842 + wave(t, 4, -0.2) * 9)} 116 ${f1(-856 + wave(t, 4, -0.4) * 10)}L104 ${f1(-824 + wave(t, 4, -0.4) * 10)}C64 ${f1(-812 + wave(t, 4, -0.2) * 9)} 40 ${f1(-834 + wave(t, 4) * 7)} 4 -822Z`} fill="#e2502c" stroke={I} strokeWidth={3.4} />
        <path d="M-370 -70H370V-28H-370Z" fill="#f7efdc" stroke={I} strokeWidth={5} />{ar(15, (i) => <path key={i} d={`M${-370 + i * 50} -70V-28`} stroke={I} strokeWidth={4} />)}{ar(7, (i) => <path key={i} d={`M${-345 + i * 100} -70h50v42h-50Z`} fill="#e2502c" stroke={I} strokeWidth={4} />)}
        <path d="M-500 -60C-440 -10 -400 0 -330 2H340C430 0 470 -30 540 -100C540 -20 480 70 400 90H-330C-420 80 -480 20 -500 -60Z" fill="#8a5230" stroke={I} strokeWidth={6} strokeLinejoin="round" />{[24, 50, 72].map((y) => <path key={y} d={`M${-456 + y * 0.9} ${y}C-200 ${y + 8} 200 ${y + 8} ${484 - y} ${y - 6}`} stroke={I} strokeWidth={3.4} fill="none" opacity={0.6} />)}<path d="M540 -100C560 -124 590 -120 590 -96C584 -84 566 -84 560 -92" stroke={I} strokeWidth={7} fill="none" strokeLinecap="round" />
      </g>
      {ar(7, (i) => <path key={i} d={`M${f1(1230 - 170 + i * 20 + wave(t, 2, i * 0.15) * 20)} ${856 + i * 24}h${300 - i * 34}`} stroke="#ffb44a" strokeWidth={9} strokeLinecap="round" opacity={f1(0.6 - i * 0.06)} />)}
      {[[846, 17, 480, 1, 1, '#27527f'], [918, 20, 400, 2, 2.4, '#1f426c'], [996, 24, 540, 1, 4, '#183256']].map(([y, a, L, sp, ph, c]: any, j) => <g key={j}><path d={wv(y, a, L, sp, ph)} fill={c} stroke={I} strokeWidth={5} />{[12, 24].map((d) => <path key={d} d={wv(y + d, a, L, sp, ph).split('L2040')[0]} stroke="#f0dfbd" strokeWidth={4 - d / 12} fill="none" opacity={0.7} strokeDasharray={d > 20 ? '60 30' : undefined} />)}{ar(Math.ceil(W / L) + 2, (i) => { const x = mod(i * L + sp * t * L - (ph / TAU) * L + L * 0.25, L * (Math.ceil(W / L) + 2)) - L * 0.6; return <g key={i} transform={`translate(${f1(x)} ${y - a + 4})`}><path d="M-50 12C-40 -22 0 -40 30 -22C52 -8 42 16 24 12C34 6 30 -8 14 -10C-6 -12 -18 2 -20 14Z" fill="#f7efdc" stroke={I} strokeWidth={4} strokeLinejoin="round" />{[[44, -22], [56, -4], [34, -36]].map(([u, v], m) => <circle key={m} cx={u} cy={v} r={5 - m} fill="#f7efdc" stroke={I} strokeWidth={2.4} />)}</g>; })}</g>)}
      <rect x={18} y={18} width={W - 36} height={H - 36} fill="none" stroke="#f0dfbd" strokeWidth={26} /><rect x={34} y={34} width={W - 68} height={H - 68} fill="none" stroke={I} strokeWidth={4} />
    </Svg>
  );
};
