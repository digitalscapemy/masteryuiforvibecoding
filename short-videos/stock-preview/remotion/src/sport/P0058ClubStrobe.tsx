import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Dedahan berganda: bayangan kayu besi menyala bergilir sepanjang lengkung ayunan; bola dilepaskan pada titik terendah. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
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
/** n helai rumput dari garis y, satu path. */
const blades = (s: number, n: number, x0: number, x1: number, y: number, h: number, t: number, am = 8, w = 4, dy = 0) => { const r = mulberry32(s); let d = ''; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), g = h * (0.5 + r() * 0.7), yy = y + r() * dy, l = (r() - 0.5) * g * 0.5 + am * Math.sin(TAU * (2 * t - x / 900 + r() * 0.3)); d += `M${(x - w).toFixed(1)} ${yy.toFixed(1)}Q${(x - w * 0.4 + l * 0.25).toFixed(1)} ${(yy - g * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(yy - g).toFixed(1)}Q${(x + w * 0.7 + l * 0.3).toFixed(1)} ${(yy - g * 0.5).toFixed(1)} ${(x + w).toFixed(1)} ${yy.toFixed(1)}Z`; } return d; };
/** Kepala kayu besi (muka menghala kanan), hosel di (0,0) ke atas. */
const IRON = 'M-9 -60L9 -60L10 -6C14 8 30 10 52 2C86 -12 118 -26 134 -22C146 -18 148 10 142 34C136 54 120 62 96 62L10 60C-10 60 -18 48 -16 30Z';
const PX = 1170, PY = 330, L = 560, N = 34;

export const P0058ClubStrobe: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.56), sw = (v: number) => lp(205, -145, v), hd = cl(u / 0.72) ** 1.25, ang = sw(hd), fade = (1 - ss(0.82, 0.98, u)) * ss(0, 0.05, u);
  const ib = (118 - 0) , hitU = 0.0; void ib; void hitU;
  return (
    <AbsoluteFill style={{background: '#06070b'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.58} cy={0.6} r={0.75} c={['#2a2418', '#101014', '#050609']} /><LG id="sh" x={1} y={0} c={['#8d949c', '#ffffff', '#7a8088']} /><LG id="hd" c={['#ffffff', '#b9c0c8', '#5a6068']} /><RG id="gl" c={['#ffd27acc', '#ffb04a33', '#ffb04a00']} /></defs><rect width={W} height={H} fill="url(#b)" /><ellipse cx={PX} cy={940} rx={820} ry={54} fill="#ffd27a" opacity={0.07} />
        <path d={`M${A(70, (i) => { const a = ((sw((i / 69) * hd) + 90) * Math.PI) / 180; return `${(PX + Math.cos(a) * (L + 40)).toFixed(1)} ${(PY + Math.sin(a) * (L + 40)).toFixed(1)}`; }).join('L')}`} stroke="#ffcf7a" strokeWidth={30} fill="none" opacity={0.12 * fade} strokeLinecap="round" /><path d={`M${A(70, (i) => { const a = ((sw((i / 69) * hd) + 90) * Math.PI) / 180; return `${(PX + Math.cos(a) * (L + 40)).toFixed(1)} ${(PY + Math.sin(a) * (L + 40)).toFixed(1)}`; }).join('L')}`} stroke="#fff0c4" strokeWidth={4} fill="none" opacity={0.8 * fade} strokeLinecap="round" />
        {A(N, (i) => { const v = i / (N - 1), a = sw(v), d = hd - v; if (d < 0) return null; const o = (0.42 + 0.58 * Math.exp(-d * 9)) * fade; return <g key={i} transform={`translate(${PX} ${PY}) rotate(${a})`} opacity={o}><path d={`M-5 60L-3 ${L - 40}H5L6 60Z`} fill="url(#sh)" /><path d="M-9 -60H10L8 76H-7Z" fill="#2c2f36" stroke="#5f656e" strokeWidth={1.5} /><g transform={`translate(0 ${L}) scale(0.82)`}><path d={IRON} fill="url(#hd)" stroke="#22262c" strokeWidth={2} />{A(6, (k) => <path key={k} d={`M32 ${14 + k * 7}H${116 - k * 2}`} stroke="#5a6068" strokeWidth={2} />)}</g></g>; })}
        {(() => { const a = ((ang + 90) * Math.PI) / 180, x = PX + Math.cos(a) * (L + 30), y = PY + Math.sin(a) * (L + 30); return <circle cx={x} cy={y} r={120} fill="url(#gl)" opacity={fade} />; })()}
        {(() => { const k = (u - 0.47) / 0.4, o = u < 0.47 ? 1 : 1 - ss(0.75, 1, k), q = Math.max(0, k); return <g>{A(7, (i) => { const g = q - i * 0.055; return g > 0 && <circle key={i} cx={1210 + 1000 * g} cy={924 - 1150 * g + 420 * g * g} r={23 - i * 2.4} fill="#fff" opacity={(0.5 - i * 0.07) * o} />; })}{q < 1 && <g opacity={u > 0.9 ? 0 : o}><Ball x={1210 + 1000 * q} y={924 - 1150 * q + 420 * q * q} r={26} a={q * 30} c={['#ffffff', '#fff2d6', '#c9b28a', '#4a4640']} /></g>}{u > 0.88 && <g opacity={ss(0.88, 0.97, u)}><Ball x={1210} y={924} r={26} a={0} c={['#ffffff', '#fff2d6', '#c9b28a', '#4a4640']} /></g>}</g>; })()}
        <path d="M1202 952H1218L1213 990H1207Z" fill="#e6b968" /><path d={blades(5, 90, 980, 1460, 1000, 34, t, 4, 3)} fill="#6a5a34" opacity={0.8} />{A(30, (i) => { const k = (u - 0.47 - (i % 4) * 0.01) / 0.3, a = -0.3 - (i / 30) * 1.3; return k > 0 && k < 1 && <rect key={i} x={1190 + Math.cos(a) * (100 + i * 13) * k * 2} y={980 + Math.sin(a) * 320 * k + 380 * k * k} width={5} height={13} fill="#c9a860" transform={`rotate(${i * 40 + k * 400} ${1190 + Math.cos(a) * (100 + i * 13) * k * 2} ${980 + Math.sin(a) * 320 * k + 380 * k * k})`} opacity={1 - k} />; })}
      </svg>
    </AbsoluteFill>
  );
};
