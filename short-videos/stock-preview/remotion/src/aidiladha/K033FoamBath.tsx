import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Biri-biri tanah liat mandi buih dalam tab kuning: pancuran, gelembung sabun naik, itik getah terapung. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const Ball: React.FC<{x: number; y: number; r: number; g: string; ry?: number}> = ({x, y, r, g, ry = r}) => <ellipse cx={f1(x)} cy={f1(y)} rx={f1(r)} ry={f1(ry)} fill={`url(#${g})`} />;
const FOAM = (() => { const r = mulberry32(8); return Array.from({length: 46}, (_, i) => ({x: -390 + (i / 45) * 780 + (r() - 0.5) * 40, y: (r() - 0.5) * 44, r: 34 + r() * 34, p: r()})); })();
const TILES = Array.from({length: 88}, (_, i) => ({x: (i % 11) * 180 - 20, y: Math.floor(i / 11) * 110 - 10, v: (i * 37) % 7}));
export const K033FoamBath: React.FC = () => {
  const t = useT(), X = 700, tilt = wave(t, 2) * 4, bob = wave(t, 2, 0.2) * 7, bl = Math.max(pulse(t, 0.3, 0.012), pulse(t, 0.74, 0.012));
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {[['wl', '#ffffff', '#f3ede2', '#c9bba6'], ['fm', '#ffffff', '#f2fbff', '#b9dfee'], ['fc', '#8a6a5c', '#5f443a', '#38241e'], ['mz', '#ffd3c4', '#eda992', '#c0745e'], ['tb', '#fff0a8', '#ffc93c', '#d9911c'], ['hr', '#fbe2b4', '#d9a868', '#94663a'], ['bb', '#ffffff', '#c9f0ff', '#8fd3f0'], ['dk', '#fff2a0', '#ffcf33', '#e09a1c']].map(([id, a, b, c]) => <radialGradient key={id} id={id} cx=".35" cy=".28" r=".85"><stop offset="0" stopColor={a} /><stop offset=".55" stopColor={b} /><stop offset="1" stopColor={c} /></radialGradient>)}
          <radialGradient id="soap" cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#fff" stopOpacity=".75" /><stop offset=".35" stopColor="#fff" stopOpacity=".12" /><stop offset=".8" stopColor="#b9f0ff" stopOpacity=".22" /><stop offset="1" stopColor="#ffb9e6" stopOpacity=".75" /></radialGradient>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#7fd9dd" /><stop offset="1" stopColor="#3da9bb" /></linearGradient><linearGradient id="tub" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ffd95a" /><stop offset=".35" stopColor="#ffc93c" /><stop offset="1" stopColor="#d48a1a" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f0b98a" /><stop offset="1" stopColor="#c27f52" /></linearGradient><radialGradient id="sh"><stop offset="0" stopColor="#5a2f14" stopOpacity=".6" /><stop offset="1" stopColor="#5a2f14" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {TILES.map((q, i) => <g key={i}><rect x={q.x} y={q.y} width={172} height={102} rx={16} fill={q.v === 0 ? '#ffe08a' : '#fff'} opacity={q.v === 0 ? 0.55 : 0.12 + q.v * 0.018} /><path d={`M${q.x + 18} ${q.y + 13}h70`} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.35} /></g>)}
        <rect y={860} width={W} height={220} fill="url(#fl)" /><rect y={846} width={W} height={26} rx={10} fill="#fff" opacity={0.75} />
        <ellipse cx={X} cy={1000} rx={600} ry={56} fill="url(#sh)" />
        {/* pancuran */}
        <path d="M130 -20V120Q130 176 200 176H430Q486 176 486 214" stroke="#8b9ea8" strokeWidth={34} fill="none" /><path d="M122 -20V120Q124 168 200 168H430" stroke="#e9f1f4" strokeWidth={9} fill="none" /><path d="M392 292C392 236 432 210 486 210S580 236 580 292Z" fill="#aebfc7" /><path d="M410 280C414 244 444 222 480 222" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" /><rect x={384} y={286} width={204} height={24} rx={12} fill="#7d909a" />
        {Array.from({length: 54}, (_, i) => { const u = (t * 6 + i * 0.618) % 1, c = i % 9, x = 404 + c * 20.5 + (c - 4) * u * 16; return <path key={i} d={`M${f1(x)} ${f1(312 + u * 400)}v28`} stroke="#e9fbff" strokeWidth={7} strokeLinecap="round" opacity={Math.min(1, (1 - u) * 4) * 0.85} />; })}
        {/* tab belakang */}
        <ellipse cx={X} cy={700} rx={470} ry={66} fill="#b06f12" /><ellipse cx={X} cy={706} rx={438} ry={52} fill="#7fd3e6" />
        {/* badan */}
        <g transform={`translate(${X} ${bob})`}>{[[-150, 640, 96], [150, 640, 96], [0, 600, 120], [-90, 560, 90], [96, 560, 90], [-196, 690, 70], [196, 690, 70]].map(([x, y, r], i) => <Ball key={i} x={x} y={y} r={r} g="wl" />)}</g>
        <g transform={`translate(${X} ${420 + bob}) rotate(${tilt} 0 130)`}>
          {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1)`}><g transform={`rotate(${14 + wave(t, 4, s * 0.1) * 9} 100 10)`}><Ball x={172} y={20} r={80} ry={34} g="fc" /><ellipse cx={180} cy={25} rx={50} ry={17} fill="#f0a9a0" /></g>{Array.from({length: 12}, (_, i) => { const a = -2.1 + i * 0.48, q = 84 - i * 5; return <Ball key={i} x={140 + Math.cos(a) * q} y={-72 + Math.sin(a) * q} r={34 - i * 2} g="hr" />; })}</g>)}
          <Ball x={0} y={44} r={118} ry={150} g="fc" /><Ball x={0} y={134} r={72} ry={52} g="mz" /><path d="M-20 118q9 -10 18 2M20 118q-9 -10 -18 2" stroke="#8a4636" strokeWidth={7} fill="none" strokeLinecap="round" /><path d={`M-26 148Q0 ${172 + wave(t, 4) * 5} 26 148`} stroke="#8a4636" strokeWidth={7} fill="none" strokeLinecap="round" />
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 56} 30)`}>{bl > 0.4 || (t > 0.42 && t < 0.56) ? <path d="M-22 4Q0 -20 22 4" stroke="#1a0f0c" strokeWidth={9} fill="none" strokeLinecap="round" /> : <><circle r={22} fill="#1a0f0c" /><circle cx={-6} cy={-8} r={8} fill="#fff" /><circle cx={7} cy={7} r={3.4} fill="#fff" opacity={0.8} /></>}<ellipse cx={s * 26} cy={42} rx={20} ry={12} fill="#ff9c8f" opacity={0.6} /></g>)}
          {[[-74, -88, 44], [-26, -118, 54], [34, -120, 54], [80, -84, 42], [0, -76, 48], [-6, -164, 40], [22, -196, 26]].map(([x, y, r], i) => <Ball key={i} x={x + wave(t, 2, i * 0.13) * 4} y={y - Math.abs(wave(t, 2, i * 0.1)) * 6} r={r * (1 + 0.05 * wave(t, 3, i * 0.2))} g="fm" />)}
        </g>
        {/* buih atas air */}
        {FOAM.map((f, i) => <Ball key={i} x={X + f.x + wave(t, 1, f.p) * 12} y={706 + f.y + wave(t, 2, f.p * 2) * 7} r={f.r * (1 + 0.1 * wave(t, 2, f.p * 3))} g="fm" />)}
        {/* itik */}
        <g transform={`translate(${X + 330 + wave(t, 1) * 20} ${672 + wave(t, 2, 0.3) * 9}) rotate(${wave(t, 2) * 7})`}><Ball x={0} y={0} r={58} ry={40} g="dk" /><path d="M-50 -12Q-84 -40 -74 -8Q-66 12 -44 10Z" fill="#ffcf33" /><Ball x={36} y={-48} r={34} g="dk" /><path d="M62 -52Q96 -52 92 -38Q76 -28 60 -36Z" fill="#ff8a3c" /><circle cx={46} cy={-56} r={6} fill="#2a1a10" /><circle cx={44} cy={-58} r={2} fill="#fff" /><path d="M-22 -4Q4 20 26 -4" stroke="#e09a1c" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
        {/* tab depan */}
        <path d={`M${X - 470} 704C${X - 440} 900 ${X - 330} 990 ${X} 990S${X + 440} 900 ${X + 470} 704C${X + 330} 790 ${X - 330} 790 ${X - 470} 704Z`} fill="url(#tub)" /><path d={`M${X - 470} 700C${X - 330} 786 ${X + 330} 786 ${X + 470} 700`} stroke="#ffeaa0" strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M${X - 390} 800C${X - 360} 890 ${X - 290} 936 ${X - 220} 950`} stroke="#fff3c4" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.8} />
        {[-300, 300].map((x) => <g key={x}><rect x={X + x - 34} y={944} width={68} height={52} rx={22} fill="#b06f12" /></g>)}
        {FOAM.filter((_, i) => i % 6 === 1).map((f, i) => { const u = wave(t, 1, f.p) * 0.5 + 0.5, x = X + f.x * 0.96, y0 = 770 - (f.x / 470) ** 2 * 60; return <g key={i}><Ball x={x} y={y0 + u * 22} r={f.r * 0.8} ry={f.r * 0.8 + u * 20} g="fm" /></g>; })}
        {/* sabun, botol di kanan */}
        <g transform="translate(1420 960)"><ellipse cx={10} cy={10} rx={110} ry={20} fill="url(#sh)" /><rect x={-52} y={-190} width={104} height={196} rx={26} fill="#ff8fa6" /><rect x={-40} y={-176} width={22} height={160} rx={11} fill="#ffc2cf" /><rect x={-20} y={-228} width={40} height={42} rx={8} fill="#fff" /><path d="M-20 -224h-44q-12 0 -12 16" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /><circle cy={-86} r={32} fill="#fff" /><path d="M0 -106C18 -84 18 -66 0 -64C-18 -66 -18 -84 0 -106Z" fill="#5fc9e0" /></g>
        <g transform="translate(1600 984)"><ellipse cx={8} cy={8} rx={100} ry={18} fill="url(#sh)" /><rect x={-80} y={-54} width={160} height={60} rx={28} fill="#c9f0b8" /><rect x={-64} y={-46} width={120} height={16} rx={8} fill="#f0ffe8" /></g>
        {/* gelembung sabun */}
        {Array.from({length: 26}, (_, i) => { const u = (t * (1 + (i % 2)) + i * 0.618) % 1, r = 16 + ((i * 29) % 46), x = 300 + ((i * 197) % 1500) + Math.sin(u * TAU * 2 + i) * 40, y = 860 - u * 1000, k = Math.min(1, u * 8) * Math.min(1, (1 - u) * 14); return <g key={i} transform={`translate(${f1(x)} ${f1(y)}) scale(${k.toFixed(3)})`}><circle r={r} fill="url(#soap)" stroke="#fff" strokeWidth={1.6} strokeOpacity={0.6} /><ellipse cx={-r * 0.38} cy={-r * 0.42} rx={r * 0.24} ry={r * 0.14} fill="#fff" transform={`rotate(-40 ${-r * 0.38} ${-r * 0.42})`} /></g>; })}
      </svg>
    </AbsoluteFill>
  );
};
