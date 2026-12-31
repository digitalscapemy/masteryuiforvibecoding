import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Lengkung eliptik y² = x³ + ax + b: keluarga lengkung mengalir, garis P–Q memotong titik ketiga lalu dipantulkan. */
const S = 172, X0 = 1190, Y0 = 540, sx = (x: number) => X0 + x * S, sy = (y: number) => Y0 - y * S, f = (x: number, a: number, b: number) => x * x * x + a * x + b;
const bis = (lo: number, hi: number, a: number, b: number) => { const up = f(hi, a, b) > 0; for (let i = 0; i < 44; i++) { const m = (lo + hi) / 2; if (f(m, a, b) > 0 === up) hi = m; else lo = m; } return (lo + hi) / 2; };
const poly = (p: [number, number][]) => p.map(([x, y], i) => `${i ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`).join('');
/** Ekor terbuka dari punca r; bujur tertutup antara dua punca bila wujud. */
const tail = (r: number, a: number, b: number) => poly(Array.from({length: 121}, (_, i) => { const s = (i - 60) / 60, x = r + (s * 2.25) ** 2; return [x, Math.sign(s) * Math.sqrt(Math.max(0, f(x, a, b)))] as [number, number]; }));
const curve = (a: number, b: number) => {
  const q = Math.sqrt(-a / 3), top = f(-q, a, b), low = f(q, a, b);
  if (low > 0) return tail(bis(-6, -q, a, b), a, b);
  const r3 = bis(q, 6, a, b); if (top <= 0) return tail(r3, a, b);
  const r1 = bis(-6, -q, a, b), r2 = bis(-q, q, a, b);
  return tail(r3, a, b) + poly(Array.from({length: 91}, (_, i) => { const u = (i / 90) * Math.PI * 2, x = (r1 + r2) / 2 - ((r2 - r1) / 2) * Math.cos(u); return [x, Math.sign(Math.sin(u)) * Math.sqrt(Math.max(0, f(x, a, b)))] as [number, number]; })) + 'Z';
};
const FL = (() => { const r = mulberry32(47); return Array.from({length: 130}, () => [r() * W, r() * H, 5 + r() * 16, r() * 180, 0.1 + r() * 0.2]); })();
export const Y476EllipticCurve: React.FC = () => {
  const t = useT(), a = -2 + 0.3 * wave(t, 1), b = 2.2 + 0.35 * wave(t, 1, 0.3), r = bis(-6, -Math.sqrt(-a / 3), a, b), x1 = r + 0.42 + 0.2 * wave(t, 1, 0.6), x2 = 0.02 + 0.3 * wave(t, 1, 0.15), y1 = Math.sqrt(f(x1, a, b)), y2 = Math.sqrt(f(x2, a, b)), m = (y2 - y1) / (x2 - x1), x3 = m * m - x1 - x2, y3 = y1 + m * (x3 - x1), main = curve(a, b), at = (x: number) => y1 + m * (x - x1);
  const pts: [number, number, string][] = [[x1, y1, '#1f4fa8'], [x2, y2, '#1f4fa8'], [x3, y3, '#d8432f'], [x3, -y3, '#d8432f']];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: '#f4ead2'}}>
      <defs><radialGradient id="pg" cx="0.55" cy="0.45" r="0.8"><stop offset="0" stopColor="#fdf7e6" /><stop offset="0.65" stopColor="#f4ead2" /><stop offset="1" stopColor="#dcc79c" /></radialGradient><clipPath id="cl"><rect x={700} y={90} width={1120} height={900} /></clipPath></defs>
      <rect width={W} height={H} fill="url(#pg)" />
      {FL.map(([x, y, l, g, o], i) => <path key={i} d={`M${x} ${y}q${l / 2} -4 ${l} 0`} stroke="#9a7c48" strokeWidth={1.6} opacity={o} fill="none" transform={`rotate(${g} ${x} ${y})`} />)}
      <g clipPath="url(#cl)" fill="none" strokeLinecap="round">
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M${700 + i * 86} 90V990M700 ${110 + i * 86}H1820`} stroke="#b99f6c" strokeWidth={1.5} opacity={0.28} />)}
        {Array.from({length: 22}, (_, i) => { const u = (i + 2 * t) / 22, o = Math.min(1, u * 6, (1 - u) * 6); return <path key={i} d={curve(a, -3.4 + u * 11)} stroke={i % 2 ? '#3d6cb8' : '#2c8f8a'} strokeWidth={3} opacity={0.42 * o} strokeDasharray={undefined} />; })}
        <path d={`M700 ${Y0}H1820M${X0} 90V990`} stroke="#5c4a2a" strokeWidth={3.5} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M${X0 + (i - 5) * 86} ${Y0 - 9}v18M${X0 - 9} ${Y0 + (i - 6) * 86}h18`} stroke="#5c4a2a" strokeWidth={3} />)}
        <path d={main} stroke="#16377c" strokeWidth={13} strokeLinejoin="round" /><path d={main} pathLength={1} stroke="#ffc95c" strokeWidth={6} strokeDasharray="0.035 0.165" strokeDashoffset={-0.4 * t} />
        <path d={`M${sx(-3)} ${sy(at(-3))}L${sx(3.8)} ${sy(at(3.8))}`} stroke="#e08a2c" strokeWidth={6} /><path d={`M${sx(x3)} ${sy(y3)}V${sy(-y3)}`} stroke="#d8432f" strokeWidth={5} strokeDasharray="6 16" strokeDashoffset={-88 * t} />
      </g>
      {pts.map(([x, y, c], i) => { const e = (t * 2 + i * 0.25) % 1; return <g key={i} transform={`translate(${sx(x)} ${sy(y)})`}><circle r={20 + 52 * e} fill="none" stroke={c} strokeWidth={5} opacity={0.7 * (1 - e) * Math.min(1, e * 8)} /><circle r={23} fill="#fdf7e6" stroke={c} strokeWidth={8} /><circle r={9} fill={c} /></g>; })}
      <rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke="#a98c55" strokeWidth={3} opacity={0.6} />
    </svg>
  );
};
