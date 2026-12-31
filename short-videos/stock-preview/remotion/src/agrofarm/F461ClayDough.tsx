import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Claymation: mangkuk pengadun dari atas, cangkuk pilin memusing doh yang berombak; prop plastisin di kiri bawah. */
const CX = 1240, CY = 545;
const Clay: React.FC<{d: string; c: string; hi: string; lo: string; sx?: number; sy?: number}> = ({d, c, hi, lo, sx = 10, sy = 14}) => (
  <g><path d={d} fill="#1d3b57" opacity={0.28} transform={`translate(${sx} ${sy})`} /><path d={d} fill={lo} /><path d={d} fill={c} transform="translate(-3 -5)" /><path d={d} fill="none" stroke={hi} strokeWidth={5} opacity={0.6} transform="translate(-4 -7) scale(0.985)" /></g>
);
const blob = (r: number, lob: number, amp: number, t: number, ph: number, rot: number) => {
  const n = 90; let d = '';
  for (let i = 0; i <= n; i++) { const a = (i / n) * TAU, q = r * (1 + amp * Math.sin(lob * (a - rot) + ph) + amp * 0.5 * Math.sin(2 * lob * (a - rot) + 1.3) + amp * 0.35 * Math.sin(3 * a + TAU * 2 * t)); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; }
  return d + 'Z';
};
const PR = (() => { const r = mulberry32(8); return Array.from({length: 46}, () => ({a: r() * TAU, q: 0.25 + r() * 0.68, l: 14 + r() * 26, s: r() * 6, o: 0.1 + r() * 0.16})); })();
const FL = (() => { const r = mulberry32(18); return Array.from({length: 90}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 6, o: 0.25 + r() * 0.5})); })();
const swirl = (r0: number, r1: number, a0: number, turn: number, w0: number) => { // reben pilin meruncing
  const n = 40, L: string[] = [], R: string[] = [];
  for (let i = 0; i <= n; i++) { const u = i / n, r = r0 + (r1 - r0) * u, a = a0 + turn * u, w = w0 * Math.sin(Math.PI * Math.min(1, u * 1.05 + 0.02)) ** 0.7; L.push(`${(Math.cos(a) * (r + w)).toFixed(1)} ${(Math.sin(a) * (r + w)).toFixed(1)}`); R.unshift(`${(Math.cos(a) * (r - w)).toFixed(1)} ${(Math.sin(a) * (r - w)).toFixed(1)}`); }
  return `M${L.join('L')}L${R.join('L')}Z`;
};

export const F461ClayDough: React.FC = () => {
  const t = useT(), rot = TAU * t * 2, hook = TAU * t * 5, hx = Math.cos(rot * 1) * 74, hy = Math.sin(rot * 1) * 74;
  return (
    <AbsoluteFill style={{background: '#8cc7de'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.35" cy="0.25" r="1"><stop offset="0" stopColor="#b7e1ec" /><stop offset="0.6" stopColor="#84c0da" /><stop offset="1" stopColor="#5b9cc0" /></radialGradient>
          <radialGradient id="bowl" cx="0.4" cy="0.36" r="0.68"><stop offset="0" stopColor="#ef8f86" /><stop offset="0.75" stopColor="#d96b69" /><stop offset="1" stopColor="#a8484f" /></radialGradient>
          <radialGradient id="dough" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff4d6" /><stop offset="0.55" stopColor="#f6dba8" /><stop offset="1" stopColor="#d9ab6c" /></radialGradient>
          <linearGradient id="hk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#dff0f2" /><stop offset="0.5" stopColor="#8fb0c0" /><stop offset="1" stopColor="#4d6f88" /></linearGradient>
          <radialGradient id="egg" cx="0.36" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff8ea" /><stop offset="0.6" stopColor="#f4d3b0" /><stop offset="1" stopColor="#cf9c78" /></radialGradient>
          <radialGradient id="ds"><stop offset="0.7" stopColor="#1d3b57" stopOpacity="0.45" /><stop offset="1" stopColor="#1d3b57" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* tekstur cap jari pada meja plastisin */}
        {Array.from({length: 26}, (_, i) => { const x = (i * 337) % W, y = (i * 211) % H; return <g key={i} transform={`translate(${x} ${y}) rotate(${i * 49})`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.13}>{[14, 24, 34, 44].map((q) => <path key={q} d={`M${-q} 0A${q} ${q * 0.7} 0 0 1 ${q} 0`} />)}</g>; })}
        {FL.map((f, i) => <circle key={i} cx={f.x} cy={f.y} r={f.s} fill="#fff8e6" opacity={f.o * 0.6} />)}
        <circle cx={CX + 26} cy={CY + 40} r={540} fill="url(#ds)" />
        <g transform={`translate(${CX} ${CY})`}>
          <path d={blob(476, 5, 0.006, t * 0, 0, 0)} fill="#a8484f" /><path d={blob(472, 5, 0.006, 0, 0, 0)} fill="#f7a79b" transform="translate(-4 -6)" /><circle r={436} fill="#8d3a45" /><circle r={430} fill="url(#bowl)" />
          <path d="M-330 -240A410 410 0 0 1 -60 -404" stroke="#ffd2c6" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.65} />
          {[400, 382].map((q) => <circle key={q} r={q} fill="none" stroke="#fff" strokeWidth={3} strokeDasharray="60 38 110 24" opacity={0.12} />)}
          {/* doh */}
          <path d={blob(338, 4, 0.05, t, 0, rot)} fill="#5e2230" opacity={0.4} transform="translate(14 24)" />
          <path d={blob(338, 4, 0.05, t, 0, rot)} fill="#c98f52" /><path d={blob(332, 4, 0.05, t, 0, rot)} fill="url(#dough)" transform="translate(-5 -9)" />
          {[0, 1, 2, 3].map((i) => <g key={i}><path d={swirl(300, 90, rot + (i * TAU) / 4, 2.5, 26)} fill="#d3a05e" opacity={0.75} transform="translate(5 8)" /><path d={swirl(300, 90, rot + (i * TAU) / 4, 2.5, 25)} fill="#fbe6bb" /><path d={swirl(292, 98, rot + (i * TAU) / 4 - 0.05, 2.4, 7)} fill="#fffaf0" opacity={0.8} transform="translate(-4 -5)" /></g>)}
          <g transform={`rotate(${(rot * 360) / TAU})`}>{PR.map((p, i) => <path key={i} d={`M${Math.cos(p.a) * p.q * 310} ${Math.sin(p.a) * p.q * 310}q${p.l * 0.5} ${-p.l * 0.35} ${p.l} 0`} stroke={i % 2 ? '#c08a4c' : '#fff'} strokeWidth={3.2} fill="none" strokeLinecap="round" opacity={p.o * 2} transform={`rotate(${p.s * 60} ${Math.cos(p.a) * p.q * 310} ${Math.sin(p.a) * p.q * 310})`} />)}</g>
          {/* cangkuk */}
          <g transform={`translate(${hx} ${hy})`}>
            <circle r={120} fill="#a86f35" opacity={0.35} transform="translate(10 16)" />
            <circle r={104 + 5 * wave(t, 10)} fill="#e3b676" /><circle r={90 + 5 * wave(t, 10)} fill="#cf9b58" />
            <g transform={`rotate(${(hook * 360) / TAU})`}>
              <path d={swirl(12, 128, 0, 4.3, 25)} fill="#2f4d66" transform="translate(4 7)" /><path d={swirl(12, 128, 0, 4.3, 24)} fill="url(#hk)" /><path d={swirl(22, 116, 0.25, 3.7, 5)} fill="#fff" opacity={0.75} />
            </g>
            <circle r={42} fill="#2f4d66" transform="translate(5 8)" /><circle r={42} fill="url(#hk)" /><circle r={25} fill="#c9dfe6" /><path d="M-13 -6A15 15 0 0 1 2 -15" stroke="#fff" strokeWidth={6} strokeLinecap="round" fill="none" />
            <g transform={`rotate(${(hook * 360) / TAU})`}><path d="M-15 0H15M0 -15V15" stroke="#5f8299" strokeWidth={6} strokeLinecap="round" /></g>
          </g>
          {/* tepung jatuh berpusar */}
          {Array.from({length: 26}, (_, i) => { const p = (i / 26 + t * 2) % 1, a = i * 2.4 + p * 2, q = 370 - 150 * p; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={(3 + (i % 4) * 2) * Math.sin(Math.PI * p)} fill="#fffaf0" />; })}
        </g>
        {/* prop: telur, mentega, gandum */}
        {[[150, 900, -24, 1.05], [290, 960, 18, 1], [255, 830, 60, 0.9]].map(([x, y, a, s], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + 4 * wave(t, 1, i / 3)}) scale(${s})`}><ellipse cx={10} cy={14} rx={62} ry={82} fill="#1d3b57" opacity={0.28} /><path d="M0 -86C44 -80 66 -10 62 26C56 66 28 84 0 84C-28 84 -56 66 -62 26C-66 -10 -44 -80 0 -86Z" fill="url(#egg)" /><path d="M-34 -20C-30 -48 -18 -60 -8 -64" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.75} /></g>)}
        <g transform={`translate(520 950) rotate(${-10 + 2 * wave(t, 1, 0.4)})`}><Clay d="M-90 -30C-90 -50 -80 -56 -60 -56H70C90 -56 96 -48 96 -30V34C96 52 86 58 66 58H-62C-82 58 -90 50 -90 34Z" c="#ffd85c" hi="#fff3ae" lo="#d79a24" /><path d="M-38 -52V50M10 -52V50M56 -52V50" stroke="#dba22c" strokeWidth={7} strokeLinecap="round" /></g>
        {[[90, 640, -30], [170, 600, 6]].map(([x, y, a], k) => <g key={k} transform={`translate(${x} ${y + 60}) rotate(${a + 3 * wave(t, 1, k * 0.4)}) scale(1.05)`}><path d="M0 130V-60" stroke="#b67c2c" strokeWidth={12} strokeLinecap="round" />{[0, 1, 2, 3, 4].map((j) => [-1, 1].map((d) => <g key={`${j}${d}`} transform={`translate(${d * 19} ${-20 - j * 34}) rotate(${d * 32})`}><ellipse cx={3} cy={4} rx={15} ry={27} fill="#a86c1f" /><ellipse rx={15} ry={27} fill="#f0b848" /><path d="M-5 -12C-8 -2 -7 6 -4 12" stroke="#ffe5a0" strokeWidth={5} strokeLinecap="round" fill="none" /></g>))}<ellipse cy={-198} rx={15} ry={29} fill="#f0b848" /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
