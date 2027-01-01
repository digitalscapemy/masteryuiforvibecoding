import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bima Sakti berputar perlahan, bintang berkelip; gelang LED berlari mengelilingi cawan, tiang bendera menyala. */
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const LG: React.FC<{id: string; c: string[]; o?: number[]; x?: number; y?: number; u?: number[]}> = ({id, c, o, x = 0, y = 1, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: x, y2: y})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG: React.FC<{id: string; c: string[]; o?: number[]; cx?: number; cy?: number; r?: number; u?: number[]}> = ({id, c, o, cx = 0.5, cy = 0.5, r = 0.5, u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx, cy, r})}>{c.map((k, i) => <stop key={i} offset={o ? o[i] : i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
/** Lekuk bola golf: titik Fibonacci pada sfera, diputar `a` (radian) ikut arah gerak `dir`, sebagai satu path. */
const dimples = (r: number, a: number, dir = 0, n = 0, tilt = 0.4) => {
  const N = n || (r > 150 ? 300 : r > 45 ? 190 : 90), s = r * (1.72 / Math.sqrt(N)), ca = Math.cos(a), sa = Math.sin(a), cd = Math.cos(dir), sd = Math.sin(dir), f = (v: number) => v.toFixed(r > 60 ? 1 : 2);
  let d = '';
  for (let i = 0; i < N; i++) {
    const y0 = 1 - (2 * (i + 0.5)) / N, q = Math.sqrt(1 - y0 * y0), g = i * 2.399963 + tilt, x0 = q * Math.cos(g), z0 = q * Math.sin(g);
    const u = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca; if (z < 0.12) continue;
    const x = (u * cd - y0 * sd) * r * 0.985, y = (u * sd + y0 * cd) * r * 0.985, R = s * 0.94, e = R * z, h = Math.hypot(x, y) || 1, ux = x / h, uy = y / h;
    d += `M${f(x - uy * R)} ${f(y + ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x + uy * R)} ${f(y - ux * R)}A${f(e)} ${f(R)} ${((Math.atan2(uy, ux) * 180) / Math.PI).toFixed(0)} 1 0 ${f(x - uy * R)} ${f(y + ux * R)}Z`;
  }
  return d;
};
const Ball: React.FC<{x: number; y: number; r: number; a?: number; dir?: number; id?: string; c?: string[]; dk?: string; lt?: string; n?: number; op?: number}> = ({x, y, r, a = 0, dir = 0, id = 'gb', c = ['#ffffff', '#eef2f4', '#b9c4cc', '#7e8c98'], dk = '#5d6d7c', lt = '#ffffff', n, op = 0.34}) => { const d = dimples(r, a, dir, n), o = r * 0.018; return <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`}><radialGradient id={id} cx={0.36} cy={0.3} r={0.78}>{c.map((k, i) => <stop key={i} offset={[0, 0.42, 0.8, 1][i] ?? 1} stopColor={k} />)}</radialGradient><circle r={r} fill={`url(#${id})`} /><path d={d} fill={lt} opacity={op * 1.7} transform={`translate(${o} ${o * 1.2})`} /><path d={d} fill={dk} opacity={op} /></g>; };
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => { const ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(2, 0, 0, 2, 0, 0); c.globalAlpha = 1; c.clearRect(0, 0, W, H); c.save(); d(c); c.restore(); }); return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />; };
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
const SR = (() => { const r = mulberry32(13); return A(900, () => { const b = r() < 0.55, u = r() * 2 - 1, v = b ? (r() + r() + r() - 1.5) * 0.24 : r() * 2.4 - 1.2; return [u * 1500, v * 900, 0.6 + r() * r() * 2.6, r(), b ? 1 : 0]; }); })();

export const P0117LedRingCup: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#060a20'}}>
      <Cv d={(c) => {
        const g = c.createLinearGradient(0, 0, 0, 760); g.addColorStop(0, '#050819'); g.addColorStop(0.6, '#15265c'); g.addColorStop(1, '#4a4a80'); c.fillStyle = g; c.fillRect(0, 0, W, 800); const a = -0.62 + 0.05 * Math.sin(TAU * t), ca = Math.cos(a), sa = Math.sin(a), X = 940, Y = 350;
        for (let i = 0; i < 26; i++) { const r = mulberry32(i + 60), u = (r() * 2 - 1) * 1250, v = (r() - 0.5) * 120, x = X + u * ca - v * sa, y = Y + u * sa + v * ca, R = 130 + r() * 190, q = c.createRadialGradient(x, y, 5, x, y, R), k = ['190,150,255', '120,180,255', '255,190,210'][i % 3]; q.addColorStop(0, `rgba(${k},0.15)`); q.addColorStop(1, `rgba(${k},0)`); c.fillStyle = q; c.fillRect(x - R, y - R, 2 * R, 2 * R); } for (let i = 0; i < 12; i++) { const r = mulberry32(i + 200), u = (i / 11 - 0.5) * 2100, v = (r() - 0.5) * 50, x = X + u * ca - v * sa, y = Y + u * sa + v * ca; c.save(); c.translate(x, y); c.rotate(a + (r() - 0.5) * 0.5); c.fillStyle = 'rgba(12,14,44,0.25)'; c.beginPath(); c.ellipse(0, 0, 130 + r() * 80, 18 + r() * 18, 0, 0, TAU); c.fill(); c.restore(); }
        for (const [u, v, s, p, b] of SR) { const x = X + u * ca - v * sa, y = Y + u * sa + v * ca; if (y > 760 || y < -10) continue; c.globalAlpha = (0.5 + 0.5 * Math.sin(TAU * ((1 + Math.floor(p * 3)) * t + p * 9))) * 0.7 + 0.3; c.fillStyle = b ? '#f4ecff' : p > 0.8 ? '#ffe0b0' : '#dcecff'; c.beginPath(); c.arc(x, y, s, 0, TAU); c.fill(); if (s > 2.6) { c.fillRect(x - s * 4, y - 0.7, s * 8, 1.4); c.fillRect(x - 0.7, y - s * 4, 1.4, s * 8); } } c.globalAlpha = 1; { const q = fr(t + 0.6) / 0.07; if (q < 1) { const x = lp(1500, 1150, q), y = lp(90, 250, q), l = c.createLinearGradient(x, y, x + 210, y - 96); l.addColorStop(0, `rgba(255,255,255,${Math.sin(Math.PI * q)})`); l.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = l; c.lineWidth = 4; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 210, y - 96); c.stroke(); } }
      }} />
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="d1" c={['#2c2f5c', '#15183a']} /><LG id="d2" c={['#1a2148', '#0a0d24']} /><RG id="gl" c={['#6ff6ff99', '#6ff6ff33', '#6ff6ff00']} /><LG id="pl" c={['#ffffff', '#8ff6ff']} /></defs><path d="M0 720Q300 610 640 700Q900 600 1260 700Q1600 620 1920 710V1080H0Z" fill="url(#d1)" /><path d="M640 700Q900 600 1260 700Q1080 690 1000 780Q820 720 640 700Z" fill="#454a80" opacity={0.5} /><path d="M0 820Q600 730 1100 800T1920 790V1080H0Z" fill="url(#d2)" />{[[180, 790, 1], [1760, 780, 1.2], [1660, 790, 0.7]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} stroke="#0a0d24" strokeWidth={26} strokeLinecap="round" fill="none"><path d="M0 20V-120M0 -40H-44V-86M0 -20H42V-74" /></g>)}
        <ellipse cx={1180} cy={920} rx={520} ry={96} fill="#0f4a4c" /><ellipse cx={1180} cy={912} rx={470} ry={80} fill="#1c7a6c" /><ellipse cx={1180} cy={900} rx={430} ry={120} fill="url(#gl)" opacity={0.8 + 0.15 * wave(t, 4)} /><ellipse cx={1180} cy={900} rx={74} ry={23} fill="#02060c" />{A(28, (i) => { const a = (i / 28) * TAU, k = Math.max(0.16, 1 - fr(t * 5 - i / 28) * 2.4), x = 1180 + Math.cos(a) * 82, y = 900 + Math.sin(a) * 26; return <g key={i}><circle cx={x} cy={y} r={16} fill="#6ff6ff" opacity={k * 0.35} /><circle cx={x} cy={y} r={6} fill={k > 0.6 ? '#fff' : '#6ff6ff'} opacity={k} /></g>; })}
        <path d="M1180 896V470" stroke="#6ff6ff" strokeWidth={30} opacity={0.18} strokeLinecap="round" /><path d="M1180 896V470" stroke="url(#pl)" strokeWidth={9} strokeLinecap="round" /><path d="M1176 896V470" stroke="#dffcff" strokeWidth={9} strokeLinecap="round" />{A(6, (i) => { const u = fr(t * 2 + i / 6); return <circle key={i} cx={1178} cy={896 - u * 420} r={9} fill="#fff" opacity={Math.sin(Math.PI * u)} />; })}<path d={flagD(190, 110, t, 2, 17)} transform="translate(1184 474)" fill="#8f6bff" opacity={0.35} stroke="#c9b6ff" strokeWidth={20} strokeOpacity={0.25} /><path d={flagD(190, 110, t, 2, 17)} transform="translate(1184 474)" fill="#9c7bff" stroke="#e6dcff" strokeWidth={4} />
        <circle cx={860} cy={922} r={70} fill="url(#gl)" opacity={0.9} /><Ball x={860} y={914} r={29} a={0.5} c={['#ffffff', '#e0fdff', '#8fe6f0', '#3f9ab0']} dk="#3f9ab0" /><path d={blades(5, 200, -10, 1930, 1094, 74, t, 7, 5)} fill="#060a1c" />
      </svg>
    </AbsoluteFill>
  );
};
