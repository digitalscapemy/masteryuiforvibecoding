import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sup dal dari terus atas: pusaran wap 3 lengan, mangkuk tembaga bertukul di kiri, kain linen. */
const CX = 690, CY = 550;
const spiral = (r0: number, r1: number, turns: number, w: number, a0 = 0) => {
  const o: string[] = [], n: string[] = [];
  for (let i = 0; i <= 44; i++) {
    const u = i / 44, r = r0 + (r1 - r0) * u, a = a0 + u * turns * TAU, ww = w * Math.sin(Math.PI * u) ** 0.8;
    o.push(`${((r + ww) * Math.cos(a)).toFixed(1)} ${((r + ww) * Math.sin(a)).toFixed(1)}`); n.unshift(`${((r - ww) * Math.cos(a)).toFixed(1)} ${((r - ww) * Math.sin(a)).toFixed(1)}`);
  }
  return `M${o.join('L')}L${n.join('L')}Z`;
};
const LENT = (() => { const r = mulberry32(6); return Array.from({length: 150}, () => ({a: r() * TAU, d: Math.sqrt(r()) * 318, s: 5 + r() * 7, o: 0.2 + r() * 0.5, c: ['#ffd36b', '#b9510f', '#f4a02c', '#ffe39a'][Math.floor(r() * 4)]})); })();
const DENT = Array.from({length: 180}, (_, i) => ({a: (i / 60) * TAU + (Math.floor(i / 60) % 2) * 0.052, r: 368 + Math.floor(i / 60) * 17}));
const CUM = (() => { const r = mulberry32(17); return Array.from({length: 46}, () => ({x: 1130 + r() * 260 - 130, y: 880 + r() * 120, a: r() * 180, s: 0.7 + r() * 0.7})); })();
const THR = Array.from({length: 96}, (_, i) => i);

const Leaf: React.FC<{x: number; y: number; r: number; s: number}> = ({x, y, r, s}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M4 10C40 -30 96 -36 134 6C96 40 36 44 4 10Z" fill="#3a1503" opacity={0.35} transform="translate(5 9)" />
    <path d="M0 0L14 -16L24 -18L34 -30L48 -28L62 -36L76 -30L92 -30L104 -18L118 -14L130 0L116 12L104 16L90 28L74 28L58 34L44 26L30 26L20 14Z" fill="#4f9a3c" />
    <path d="M0 0L14 -16L24 -18L34 -30L48 -28L62 -36L76 -30L92 -30L104 -18L118 -14L130 0Z" fill="#74bd52" />
    <path d="M0 0H124M26 0l14 -20M26 0l14 18M52 0l14 -24M52 0l14 22M80 0l12 -20M80 0l12 18" stroke="#2f6b27" strokeWidth={2.6} fill="none" />
  </g>
);
const Lemon: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => (
  <g transform={`translate(${x} ${y})`}><circle cx={10} cy={16} r={92} fill="#5a3a22" opacity={0.3} /><g transform={`rotate(${r})`}>
    <circle r={92} fill="#f2b91e" /><circle r={83} fill="#fff3c2" />
    {Array.from({length: 9}, (_, i) => <path key={i} transform={`rotate(${i * 40})`} d="M0 -8L23 -62C16 -78 -16 -78 -23 -62Z" fill={i % 2 ? '#ffd84a' : '#ffe06d'} stroke="#ffeea4" strokeWidth={2} strokeLinejoin="round" />)}
    <circle r={6} fill="#fff6d6" /></g></g>
);

export const M002LentilSoupSteam: React.FC = () => {
  const t = useT();
  const rot = t * 120; // simetri 3 lengan
  return (
    <AbsoluteFill style={{background: '#e9dcc6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="lin" cx="0.3" cy="0.3" r="1"><stop offset="0" stopColor="#f6ecd9" /><stop offset="1" stopColor="#d3bf9f" /></radialGradient>
          <radialGradient id="cop" gradientUnits="userSpaceOnUse" cx="-120" cy="-150" r="620"><stop offset="0" stopColor="#ffcfa0" /><stop offset="0.45" stopColor="#c96f38" /><stop offset="1" stopColor="#6d2c12" /></radialGradient>
          <radialGradient id="soup" gradientUnits="userSpaceOnUse" cx="-60" cy="-80" r="420"><stop offset="0" stopColor="#ffb63c" /><stop offset="0.6" stopColor="#ee8a18" /><stop offset="1" stopColor="#b2500a" /></radialGradient>
          <radialGradient id="in" ><stop offset="0.82" stopColor="#5c1f05" stopOpacity="0" /><stop offset="1" stopColor="#5c1f05" stopOpacity="0.65" /></radialGradient>
          <radialGradient id="sd"><stop offset="0.55" stopColor="#4a2c16" stopOpacity="0.55" /><stop offset="1" stopColor="#4a2c16" stopOpacity="0" /></radialGradient>
          <radialGradient id="st" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="520"><stop offset="0" stopColor="#fff" stopOpacity="0.1" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.75" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
          <radialGradient id="bread" cx="0.4" cy="0.35" r="0.7"><stop offset="0" stopColor="#f5d49a" /><stop offset="0.7" stopColor="#d99b52" /><stop offset="1" stopColor="#a5652b" /></radialGradient>
          <filter id="b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#lin)" />
        {THR.map((i) => <path key={i} d={`M${i * 20 + 6} 0V${H}`} stroke="#b89e78" strokeWidth={2} opacity={0.1 + (i % 4) * 0.03} />)}
        {THR.slice(0, 55).map((i) => <path key={i} d={`M0 ${i * 20 + 4}H${W}`} stroke="#fffaf0" strokeWidth={2} opacity={0.2} />)}
        {/* pelapik nila berjalur */}
        <g transform={`translate(${CX} ${CY}) rotate(-7)`}><rect x={-505} y={-425} width={1030} height={870} rx={8} fill="#5a3a22" opacity={0.18} transform="translate(12 18)" />
          <rect x={-505} y={-425} width={1030} height={870} rx={6} fill="#2f5f78" />{[-470, -446, 446, 470].map((x) => <rect key={x} x={x} y={-425} width={9} height={870} fill="#f0dcb4" opacity={0.9} />)}
          {Array.from({length: 43}, (_, i) => <path key={i} d={`M-505 ${-418 + i * 20}h1030`} stroke="#1f465a" strokeWidth={3} opacity={0.35} />)}
          {Array.from({length: 40}, (_, i) => <path key={i} d={`M-505 ${-418 + i * 22}h-26M525 ${-418 + i * 22}h26`} stroke="#d9c49a" strokeWidth={5} strokeLinecap="round" />)}</g>
        <g transform={`translate(${CX} ${CY})`}>
          <circle cx={34} cy={46} r={490} fill="url(#sd)" />
          <circle r={424} fill="url(#cop)" />
          {DENT.map((d, i) => <circle key={i} cx={Math.cos(d.a) * d.r} cy={Math.sin(d.a) * d.r} r={9} fill={Math.cos(d.a + 2.3) > 0 ? '#ffd9ae' : '#5e240e'} opacity={0.33} />)}
          <circle r={421} fill="none" stroke="#ffdcb4" strokeWidth={5} opacity={0.7} /><circle r={358} fill="#4b1a08" />
          <circle r={348} fill="url(#soup)" />
          <g transform={`rotate(${rot})`}>
            {[0, 1, 2].map((k) => <g key={k} transform={`rotate(${k * 120})`}>
              <path d={spiral(30, 326, 0.72, 17)} fill="#ffdf94" opacity={0.7} /><path d={spiral(70, 335, 0.6, 9, 0.7)} fill="#a8440a" opacity={0.45} /><path d={spiral(120, 330, 0.42, 7, 1.5)} fill="#fff2cf" opacity={0.55} />
            </g>)}
          </g>
          {LENT.map((l, i) => { const a = l.a + 0.05 * wave(t, 1, l.d / 400), d = l.d; return <ellipse key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} rx={l.s} ry={l.s * 0.72} fill={l.c} opacity={l.o} />; })}
          <circle r={348} fill="url(#in)" />
          <g transform={`rotate(${wave(t, 1) * 5})`}><Leaf x={-20} y={14} r={-38} s={1} /><Leaf x={-24} y={20} r={52} s={0.82} /><Leaf x={-14} y={10} r={168} s={0.9} />
            {Array.from({length: 26}, (_, i) => { const a = i * 2.4, d = 60 + i * 5.4; return <circle key={i} cx={Math.cos(a) * d} cy={Math.sin(a) * d} r={3 + (i % 3) * 1.6} fill={i % 3 ? '#b3210f' : '#5d1407'} />; })}</g>
          <path d="M-268 -196A332 332 0 0 1 -80 -322" stroke="#fff4d8" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.5} />
        </g>
        {/* roti pipih + lemon + jintan */}
        <g transform="translate(150 960) rotate(-14)"><ellipse cx={12} cy={20} rx={262} ry={196} fill="#4a2c16" opacity={0.3} /><ellipse rx={258} ry={190} fill="url(#bread)" />
          {Array.from({length: 24}, (_, i) => <ellipse key={i} cx={Math.cos(i * 2.4) * (30 + i * 8)} cy={Math.sin(i * 2.4) * (20 + i * 5.6)} rx={17 + (i % 4) * 5} ry={11 + (i % 3) * 3} fill={i % 3 ? '#8a4a1c' : '#ffe9bd'} opacity={0.5} />)}</g>
        <Lemon x={1210} y={196} r={wave(t, 1, 0.2) * 3} />
        <path d="M1240 250C1320 270 1350 340 1300 372C1266 330 1240 300 1240 250Z" fill="#f2b91e" stroke="#fff3c2" strokeWidth={7} />
        {CUM.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={9 * c.s} ry={3 * c.s} transform={`rotate(${c.a} ${c.x} ${c.y})`} fill="#7a4a20" />)}
        {/* wap */}
        <g transform={`translate(${CX} ${CY})`} filter="url(#b)">
          {[0, 1, 2].map((k) => <g key={k} transform={`rotate(${k * 120 + rot * 2})`}><path d={spiral(70, 470, 0.62, 30)} fill="url(#st)" opacity={0.62 + 0.14 * wave(t, 3, 0)} /></g>)}
          {[0, 1, 2].map((k) => <g key={k} transform={`rotate(${k * 120 + 50 + rot})`}><path d={spiral(120, 520, 0.5, 46)} fill="url(#st)" opacity={0.4} /></g>)}
        </g>
      </svg>
    </AbsoluteFill>
  );
};
