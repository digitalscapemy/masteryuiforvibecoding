import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Clay organik: kloroplas dibelah menunjukkan timbunan tilakoid seperti penkek, foton kuning mendarat dan gula keluar. */
const r0 = mulberry32(397);
const STK = [{x: -330, y: 60, n: 5, s: 0.95}, {x: -150, y: -50, n: 7, s: 1.02}, {x: 40, y: 92, n: 6, s: 1.1}, {x: 205, y: -40, n: 7, s: 1.02}, {x: 372, y: 66, n: 5, s: 0.92}].sort((a, b) => a.y - b.y);
const DOT = Array.from({length: 26}, () => { const a = r0() * TAU, d = Math.sqrt(r0()); return {x: Math.cos(a) * d * 440, y: Math.sin(a) * d * 175 + 10, r: 6 + r0() * 10, p: r0(), c: Math.floor(r0() * 3)}; });
const PH = Array.from({length: 15}, (_, i) => ({s: i % 5, p: i / 15, dx: (r0() - 0.5) * 60}));
const SUG = Array.from({length: 7}, (_, i) => ({p: i / 7, a: -0.5 + i * 0.17}));
const BG = Array.from({length: 16}, () => ({x: r0() * W, y: r0() * H, r: 40 + r0() * 130, p: r0()}));
const hex = (r: number) => Array.from({length: 6}, (_, i) => `${i ? 'L' : 'M'}${(Math.cos((i / 6) * TAU) * r).toFixed(1)} ${(Math.sin((i / 6) * TAU) * r).toFixed(1)}`).join('') + 'Z';

export const F397Chloroplast: React.FC = () => {
  const t = useT(), CX = 1130, CY = 600;
  const land = (s: number) => PH.reduce((m, p) => { if (p.s !== s) return m; const u = (t * 2 + p.p) % 1, d = u > 0.62 ? u - 0.62 : 9; return Math.max(m, Math.exp(-((d / 0.13) ** 2))); }, 0);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="bg" cx="0.42" cy="0.2" r="1"><stop offset="0" stopColor="#fff0d8" /><stop offset="0.5" stopColor="#ffd3b0" /><stop offset="1" stopColor="#f3a583" /></radialGradient>
        <radialGradient id="ou" cx="0.38" cy="0.22" r="0.85"><stop offset="0" stopColor="#b7e88a" /><stop offset="0.45" stopColor="#66b84e" /><stop offset="1" stopColor="#1f6b3a" /></radialGradient>
        <radialGradient id="in" cx="0.45" cy="0.35" r="0.75"><stop offset="0" stopColor="#dff5b0" /><stop offset="0.6" stopColor="#a6d97c" /><stop offset="1" stopColor="#6aae58" /></radialGradient>
        <linearGradient id="di" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#2f9150" /><stop offset="0.3" stopColor="#58c06a" /><stop offset="1" stopColor="#14542f" /></linearGradient><radialGradient id="dt" cx="0.38" cy="0.35" r="0.8"><stop offset="0" stopColor="#a5ee8f" /><stop offset="0.6" stopColor="#4fb963" /><stop offset="1" stopColor="#2b8a4a" /></radialGradient>
        <radialGradient id="ye" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fffbd2" /><stop offset="0.5" stopColor="#ffd23f" /><stop offset="1" stopColor="#ea9420" /></radialGradient><radialGradient id="yg"><stop offset="0" stopColor="#fff2a0" stopOpacity="0.85" /><stop offset="1" stopColor="#ffe270" stopOpacity="0" /></radialGradient>
        <radialGradient id="su" cx="0.35" cy="0.3" r="0.9"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#ffd9e2" /><stop offset="1" stopColor="#ef8fa8" /></radialGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#8a3a28" stopOpacity="0.5" /><stop offset="1" stopColor="#8a3a28" stopOpacity="0" /></radialGradient><radialGradient id="cl" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffe9cf" /><stop offset="1" stopColor="#f7b592" /></radialGradient>
        <radialGradient id="r1" cx="0.35" cy="0.3"><stop offset="0" stopColor="#ffd9b8" /><stop offset="1" stopColor="#e8794f" /></radialGradient><radialGradient id="r2" cx="0.35" cy="0.3"><stop offset="0" stopColor="#d5f7ff" /><stop offset="1" stopColor="#4aa6c9" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" />
      {BG.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 20} cy={b.y + wave(t, 1, b.p + 0.3) * 16} r={b.r} fill="url(#cl)" opacity={0.42} />)}
      {/* sinar masuk dari kiri atas */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${420 + i * 190} -40L${520 + i * 190} -40L${840 + i * 210} 620L${680 + i * 210} 620Z`} fill="#fff6c4" opacity={0.2 + 0.08 * wave(t, 1, i * 0.25)} />)}
      <ellipse cx={CX} cy={940} rx={600} ry={64} fill="url(#sh)" />
      <g transform={`translate(${CX} ${CY + wave(t, 1) * 8}) rotate(${-5 + wave(t, 1, 0.2) * 1.2})`}>
        {/* badan luar + bibir potongan */}
        <path d="M-590 0C-590 -190 -330 -292 0 -292C330 -292 590 -190 590 0C590 200 330 318 0 318C-330 318 -590 200 -590 0Z" fill="url(#ou)" />
        <path d="M-520 -110C-430 -220 -220 -264 0 -266" stroke="#eaffc4" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.65} />
        <ellipse cy={6} rx={520} ry={222} fill="#2f7d40" /><ellipse cy={13} rx={508} ry={212} fill="#c9f08e" /><ellipse cy={22} rx={486} ry={194} fill="url(#in)" /><path d="M-470 -20C-420 -150 -180 -176 0 -174C200 -176 430 -144 472 -10C420 -112 200 -140 0 -138C-200 -140 -410 -120 -470 -20Z" fill="#2f7d40" opacity={0.35} />
        {DOT.map((d, i) => <circle key={i} cx={d.x + wave(t, 1, d.p) * 16} cy={d.y + wave(t, 1, d.p + 0.25) * 9} r={d.r} fill={['url(#r1)', 'url(#r2)', 'url(#ye)'][d.c]} />)}
        {/* lamela penghubung */}
        {[[-330, 40, -150, -80], [-150, -70, 40, 60], [40, 60, 205, -80], [205, -60, 372, 40]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b}C${(a + c) / 2} ${b + 14} ${(a + c) / 2} ${d + 14} ${c} ${d}`} stroke="#2b8a4a" strokeWidth={24} fill="none" strokeLinecap="round" />)}
        {[[-330, 40, -150, -80], [-150, -70, 40, 60], [40, 60, 205, -80], [205, -60, 372, 40]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b - 6}C${(a + c) / 2} ${b + 8} ${(a + c) / 2} ${d + 8} ${c} ${d - 6}`} stroke="#7fd37c" strokeWidth={8} fill="none" strokeLinecap="round" />)}
        {STK.map((s) => { const id = [-330, -150, 40, 205, 372].indexOf(s.x), g = land(id), h = 23 + 3.4 * wave(t, 2, id * 0.2) + g * 4; return (
          <g key={s.x} transform={`translate(${s.x} ${s.y + 40}) scale(${s.s})`}><ellipse cx={8} cy={14} rx={100} ry={30} fill="#1a5a30" opacity={0.42} />
            {Array.from({length: s.n}, (_, i) => { const y = -i * h, w = 86 + 5 * Math.sin(i * 1.7 + id) + g * 5; return <g key={i}><path d={`M${-w} ${y}C${-w - 9} ${y + 20} ${-w + 10} ${y + 27} 0 ${y + 36}C${w - 10} ${y + 27} ${w + 9} ${y + 20} ${w} ${y}Z`} fill="url(#di)" /><ellipse cy={y} rx={w} ry={25} fill="url(#dt)" /><path d={`M${-w + 9} ${y + 15}Q${-w * 0.6} ${y + 27} ${-w * 0.2} ${y + 31}`} stroke="#c8f7b0" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.75} /></g>; })}
            <ellipse cx={-22} cy={-(s.n - 1) * h - 7} rx={36} ry={8} fill="#e9ffd6" opacity={0.7} /><circle cy={-(s.n - 1) * h} r={150} fill="url(#yg)" opacity={g} /></g>); })}
      </g>
      {/* foton jatuh */}
      {PH.map((p, i) => { const u = (t * 2 + p.p) % 1, st = [-330, -150, 40, 205, 372][p.s], sy = STK.find((q) => q.x === st)!, ex = CX + st + p.dx * 0.5, ey = CY + sy.y + 40 - (sy.n - 1) * 24, v = Math.min(1, u / 0.62), x = ex - 330 * (1 - v), y = -60 + (ey + 60) * v, k = u < 0.62 ? Math.min(1, v * 6) : Math.max(0, 1 - (u - 0.62) / 0.06); return k > 0 && <g key={i} transform={`translate(${x + Math.sin(v * 26) * 13} ${y}) scale(${k})`}><circle r={60} fill="url(#yg)" opacity={0.75} /><circle r={19} fill="url(#ye)" /></g>; })}
      {/* gula keluar ke kanan bawah */}
      {SUG.map((s, i) => { const u = (t + s.p) % 1, x = CX + 430 + u * 420, y = CY + 170 + Math.sin(s.a + u * 2.4) * 110 + u * 70, k = Math.sin(Math.PI * u) ** 0.6; return <g key={i} transform={`translate(${x} ${y}) rotate(${u * 180 + i * 30}) scale(${k})`}><path d={hex(34)} fill="#a8405a" opacity={0.25} transform="translate(5 9)" /><path d={hex(34)} fill="url(#su)" stroke="url(#su)" strokeWidth={14} strokeLinejoin="round" /><circle r={9} fill="#ef8fa8" opacity={0.55} /></g>; })}
    </svg>
  );
};
