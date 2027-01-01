import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = (n: number) => Array.from({length: n}, (_, i) => i);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, kembali 0 antara c..d (fasa 0..1). */
const hold = (t: number, a: number, b: number, c: number, d: number) => { const x = ((t % 1) + 1) % 1; return ss(a, b, x) * (1 - ss(c, d, x)); };
const Lg: React.FC<{id: string; c: (string | [string, number])[]; h?: boolean; o?: number[]}> = ({id, c, h, o}) => <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{c.map((s, i) => <stop key={i} offset={Array.isArray(s) ? s[1] : i / (c.length - 1)} stopColor={Array.isArray(s) ? s[0] : s} stopOpacity={o ? o[i] : 1} />)}</linearGradient>;
const Svg: React.FC<{children: React.ReactNode; bg?: string}> = ({children, bg}) => <svg width={W} height={H} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, background: bg}}>{children}</svg>;

export const G0234CardoonWrap: React.FC = () => {
  const t = useT(), r = mulberry32(71), sh = (d: string, c: string, s?: string) => <><path d={d} transform="translate(7 10)" fill="#1e1a3c" opacity={0.28} /><path d={d} fill={c} /><path d={d} fill="none" stroke={s ?? '#fff'} strokeOpacity={0.6} strokeWidth={4} strokeDasharray="13 10" /></>;
  const Lf = ({l, c}: {l: number; c: string}) => { const n = 6, L: string[] = []; for (let i = 0; i < n; i++) { const y = -l * 0.25 - (i / n) * l * 0.68, w = 62 * Math.sin(((i + 1.4) / (n + 1.4)) * Math.PI) + 12; L.push(`L${-w} ${y - 26}L${-w * 0.35} ${y - 30}`); } const Rr = L.map((_, i) => { const k = n - 1 - i, y = -l * 0.25 - (k / n) * l * 0.68, w = 62 * Math.sin(((k + 1.4) / (n + 1.4)) * Math.PI) + 12; return `L${w * 0.35} ${y - 30}L${w} ${y - 26}L${w * 0.3} ${y}`; }); return <g><path d={`M-13 0${L.join('')}L0 ${-l - 30}${Rr.join('')}L13 0Z`} transform="translate(7 10)" fill="#1e1a3c" opacity={0.25} /><path d={`M-13 0${L.join('')}L0 ${-l - 30}${Rr.join('')}L13 0Z`} fill={c} strokeLinejoin="round" stroke={c} strokeWidth={10} /><path d={`M0 0V${-l}`} stroke="#eef3e2" strokeWidth={9} strokeDasharray="16 9" strokeLinecap="round" /></g>; };
  const Pl = ({x, y, s, ph}: {x: number; y: number; s: number; ph: number}) => { const o = 0.5 + 0.5 * wave(t, 1, ph); return <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-58, 58, -36, 36, -14, 14].map((a, i) => <g key={i} transform={`translate(${a * 0.6} -290) rotate(${a + wave(t, 1, ph + i * 0.1) * 3})`}><Lf l={250} c={['#9fb8a6', '#b7cbb2', '#8aa79b'][i % 3]} /></g>)}
    {[[-90, -560, -14], [70, -610, 10]].map(([X, Y, a], i) => <g key={i} transform={`translate(${X} ${Y}) rotate(${a + wave(t, 1, ph + i * 0.4) * 5})`}><path d={`M0 30L${-X * 0.8} 330`} stroke="#7f9c8a" strokeWidth={17} />{R(13).map((j) => <path key={j} d="M-7 0L-9 -104L0 -118L9 -104L7 0Z" transform={`translate(0 -14) rotate(${(j - 6) * (6 + o * 6)})`} fill={j % 2 ? '#8a5cd0' : '#b488ee'} />)}{R(3).map((q) => R(5 - q).map((j) => <path key={`${q}${j}`} d="M0 22C-26 10 -24 -18 0 -38C24 -18 26 10 0 22Z" transform={`translate(${(j - (4 - q) / 2) * 27} ${34 - q * 23})`} fill={q % 2 ? '#6f9480' : '#8fb096'} stroke="#dbe8d4" strokeWidth={3} strokeDasharray="6 5" />))}</g>)}
    {sh('M-88 0L-74 -300C-40 -322 40 -322 74 -300L88 0C50 22 -50 22 -88 0Z', '#c99c66', '#7a532c')}
    {R(4).map((i) => <path key={i} d={`M${-84 + i * 4} ${-50 - i * 66}Q0 ${-20 - i * 66} ${84 - i * 4} ${-62 - i * 66}`} stroke="#8a5cd0" strokeWidth={13} strokeDasharray="200" strokeDashoffset={200 - 200 * hold(t + 0.45 + ph * 0 - i * 0.03, 0.05, 0.3, 0.75, 0.98)} strokeLinecap="round" fill="none" />)}<path d="M0 -316C-50 -360 -70 -310 0 -310C70 -310 50 -360 0 -316" fill="none" stroke="#8a5cd0" strokeWidth={12} /></g>; };
  return (
    <Svg>
      <defs><Lg id="s" c={['#3f3a78', '#8a5f9c', '#eb9f8c', '#f9cf9c']} /></defs><rect width={W} height={H} fill="url(#s)" />
      {R(900).map((i) => <path key={i} d={`M${r() * W} ${r() * H}l${r() * 16 - 8} ${r() * 16 - 8}`} stroke="#fff" strokeOpacity={0.09} strokeWidth={2} />)}
      <g transform="translate(420 260)">{sh('M0 -110A110 110 0 1 1 -1 -110Z', '#ffe7b0', '#c9953c')}</g>
      <g transform={`translate(${wave(t, 1) * 30} 0)`}>{sh('M560 260C560 210 640 200 660 236C690 190 790 200 790 250C850 250 850 310 800 310H580C530 310 530 262 560 260Z', '#f7d9dc')}</g>
      {sh('M-40 720C300 600 620 700 900 650S1500 600 1980 690V1100H-40Z', '#5f6a8c')}{sh('M-40 830C360 760 760 820 1100 780S1700 770 1980 800V1100H-40Z', '#4b5a5f')}{sh('M-40 950C400 910 900 950 1980 920V1100H-40Z', '#6a4f58')}
      <Pl x={1700} y={950} s={0.82} ph={0.5} /><Pl x={930} y={930} s={0.62} ph={0.25} /><Pl x={1310} y={1000} s={1.12} ph={0} />
      {(() => { const q = TAU * t, x = 1120 + Math.cos(q) * 170, y = 330 + Math.sin(q * 2) * 70, f = wave(t, 30); return <g transform={`translate(${x} ${y}) rotate(${Math.cos(q * 2) * 14}) scale(${-Math.sin(q) > 0 ? 1 : -1} 1)`}><ellipse cx={-2} cy={-24} rx={16} ry={26 + f * 5} fill="#fff" opacity={0.85} transform="rotate(-24)" /><ellipse cx={16} cy={-24} rx={14} ry={22 + f * 5} fill="#fff" opacity={0.85} transform="rotate(10)" /><ellipse rx={36} ry={24} fill="#f3b53c" /><path d="M-10 -23V23M8 -23V23" stroke="#3c2a2a" strokeWidth={10} /><circle cx={26} cy={-5} r={4} fill="#3c2a2a" /></g>; })()}
    </Svg>
  );
};
