import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Peta kontur topografi: "tasik data" surut kerana air disalur keluar melalui parit rahsia ke tepi peta. */
const R = mulberry32(238);
const CX = 1180, CY = 500;
const coef = Array.from({length: 7}, (_, k) => ({a: (R() - 0.5) * 0.2 / (k * 0.5 + 1), p: R() * TAU}));
const shape = (a: number) => 1 + coef.reduce((s, c, k) => s + c.a * Math.cos((k + 1) * a + c.p) * 1.5, 0);
const ring = (r: number, dx = 0, dy = 0, tw = 0) => { const n = 84; let d = ''; for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, q = r * (1 + (shape(a + tw) - 1) * Math.min(1.5, 0.6 + r / 700)); d += `${i ? 'L' : 'M'}${(CX + dx + Math.cos(a) * q * 1.22).toFixed(1)} ${(CY + dy + Math.sin(a) * q * 0.86).toFixed(1)}`; } return d + 'Z'; };
const LAND = Array.from({length: 10}, (_, i) => ({d: ring(400 + i * 78 + i * i * 3, -i * 8, i * 3, i * 0.03), c: ['#cfe3b4', '#dcebbf', '#e6efc6', '#eef0c8', '#f3edc3', '#f4e4b4', '#f1d8a3', '#eecb92', '#e8bd84', '#e0ae78', '#d69f6d', '#cc9163', '#c2845a'][i]})).reverse();
const CH = 'M1010 660C960 760 900 740 850 800C790 870 820 930 740 990C700 1022 690 1060 690 1100';
const Q = [[1010, 660], [962, 735], [900, 760], [850, 800], [808, 862], [796, 930], [740, 990], [702, 1030], [690, 1100]];
const at = (u: number) => { const f = Math.min(0.9999, u) * (Q.length - 1), i = Math.floor(f), k = f - i; const p = [Q[Math.max(0, i - 1)], Q[i], Q[i + 1], Q[Math.min(Q.length - 1, i + 2)]]; return [0, 1].map((d) => 0.5 * (2 * p[1][d] + (p[2][d] - p[0][d]) * k + (2 * p[0][d] - 5 * p[1][d] + 4 * p[2][d] - p[3][d]) * k * k + (3 * p[1][d] - p[0][d] - 3 * p[2][d] + p[3][d]) * k ** 3)); };
const TREES = Array.from({length: 110}, () => { const a = R() * TAU, r = 440 + R() * 520; return {x: CX + Math.cos(a) * r * 1.25, y: CY + Math.sin(a) * r * 0.9, s: 0.6 + R() * 0.7}; }).filter((q) => q.x > 640 && q.y > 20 && q.y < 1060 && q.x < 1900 && !(q.x < 1080 && q.y > 640));
const BITS = Array.from({length: 70}, () => ({a: R() * TAU, r: Math.sqrt(R()) * 0.86, s: 9 + R() * 14, p: R()}));

export const Y238DataLake: React.FC = () => {
  const t = useT(), lv = 0.86 + 0.1 * wave(t, 1), r0 = 372 * lv;
  return (
    <AbsoluteFill style={{background: '#c2845a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="fd" x1="0" x2="1"><stop offset="0" stopColor="#f6eed2" stopOpacity="0.94" /><stop offset="0.3" stopColor="#f6eed2" stopOpacity="0.78" /><stop offset="0.52" stopColor="#f6eed2" stopOpacity="0" /></linearGradient>
          <pattern id="pp" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M90 0H0V90" stroke="#7a5230" strokeWidth="1.6" fill="none" opacity="0.16" /></pattern>
        </defs>
        <rect width={W} height={H} fill="#c2845a" />
        {LAND.map((l, i) => <g key={i}><path d={l.d} fill={l.c} stroke="#8a5f39" strokeWidth={i % 4 === 1 ? 4 : 1.8} strokeOpacity={0.55} /></g>)}
        <rect width={W} height={H} fill="url(#pp)" />
        <path d={CH} stroke="#8a5f39" strokeWidth={82} fill="none" strokeLinecap="round" opacity={0.35} transform="translate(5 8)" /><path d={CH} stroke="#e9dfae" strokeWidth={78} fill="none" strokeLinecap="round" /><path d={CH} stroke="#b89a5e" strokeWidth={60} fill="none" strokeLinecap="round" />
        {/* dasar tasik terdedah */}
        <path d={ring(388)} fill="#b89a5e" stroke="#8a5f39" strokeWidth={4} /><path d={ring(376)} fill="#cdb377" />{[356, 338].map((r) => <path key={r} d={ring(r)} fill="none" stroke="#9c7d45" strokeWidth={2.5} strokeDasharray="16 9" />)}
        <path d={CH} stroke="#2f9fd0" strokeWidth={46 + 4 * wave(t, 2)} fill="none" strokeLinecap="round" /><path d={CH} stroke="#8fe0f0" strokeWidth={10} strokeDasharray="34 46" strokeDashoffset={-t * 80 * 10} fill="none" strokeLinecap="round" opacity={0.75} />
        {[1, 0.86, 0.7, 0.53, 0.36, 0.2].map((k, i) => <path key={k} d={ring(r0 * k, 14 * i, 7 * i)} fill={['#5cc6dc', '#3bb0d4', '#2796c6', '#1c7cb2', '#15659c', '#0f5187'][i]} stroke="#d6f6fb" strokeWidth={i ? 2 : 6} strokeOpacity={i ? 0.35 : 0.95} />)}
        {[0, 0.33, 0.66].map((p) => { const u = (t * 2 + p) % 1; return <path key={p} d={ring(r0 * (1 - u * 0.75), 40 * u, 20 * u)} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.sin(Math.PI * u) * 0.5} />; })}
        {BITS.map((b, i) => { const a = b.a + TAU * t * (i % 2 ? 1 : 1), q = r0 * b.r * 0.92; return <rect key={i} x={-b.s / 2} y={-b.s / 2} width={b.s} height={b.s} rx={2} transform={`translate(${CX + 20 + Math.cos(a) * q * 1.16} ${CY + 14 + Math.sin(a) * q * 0.8}) rotate(${b.p * 90 + 90 * t})`} fill={i % 4 ? '#e8fbff' : '#ffd86b'} opacity={0.6 + 0.3 * wave(t, 2, b.p)} />; })}
        {Array.from({length: 26}, (_, i) => { const u = (t * 2 + i / 26) % 1, [x, y] = at(u), s = 15 * Math.min(1, u * 9); return <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} rx={2} transform={`translate(${x + 13 * Math.sin(i * 4)} ${y + 8 * Math.cos(i * 3)}) rotate(${360 * u + i * 40})`} fill={i % 3 ? '#ffffff' : '#ffd86b'} />; })}
        {TREES.map((q, i) => <g key={i} transform={`translate(${q.x} ${q.y}) scale(${q.s * (1 + 0.05 * wave(t, 2, i * 0.07))})`}><circle cx={5} cy={8} r={19} fill="#5d3a20" opacity={0.28} /><circle r={19} fill="#5a9a56" /><circle cx={-5} cy={-6} r={11} fill="#85c070" /></g>)}
        {/* penanda amaran */}
        <g transform={`translate(985 ${646 - 16 * Math.abs(wave(t, 2))})`}><ellipse cx={0} cy={18 + 16 * Math.abs(wave(t, 2))} rx={22} ry={8} fill="#5d3a20" opacity={0.4} /><path d="M0 14C-46 -40 -44 -98 0 -102C44 -98 46 -40 0 14Z" fill="#e2513c" stroke="#8f2a1c" strokeWidth={5} /><circle cy={-58} r={19} fill="#fff5dc" /><path d="M0 -68V-54" stroke="#e2513c" strokeWidth={7} strokeLinecap="round" /><circle cy={-46} r={3.6} fill="#e2513c" /></g>
        <rect width={W} height={H} fill="url(#fd)" />
        {/* mawar kompas tanpa huruf */}
        <g transform="translate(170 900)" fill="none" stroke="#8a5f39" strokeWidth={4}><circle r={66} /><g transform={`rotate(${8 * wave(t, 1)})`}><path d="M0 -90L15 0L0 90L-15 0Z" fill="#f4e4b4" /><path d="M0 -90L15 0H-15Z" fill="#e2513c" /></g><path d="M-82 0H-52M52 0H82" /></g>
      </svg>
    </AbsoluteFill>
  );
};
