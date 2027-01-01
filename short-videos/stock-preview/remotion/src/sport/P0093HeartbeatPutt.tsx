import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W} from '../lib';

/** Garis denyutan jantung mengalir ke bola yang menghampiri cawan; degupan mengecil sebelum masuk. */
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
/** Kain bendera berkibar: tiang di x=0, lebar w (negatif = kiri), tinggi h; tri = panji segi tiga. */
const flagD = (w: number, h: number, t: number, k = 2, am = 10, tri = false, ph = 0) => { const P: string[] = [], Q: string[] = []; for (let i = 0; i <= 14; i++) { const u = i / 14, y = am * Math.pow(u, 0.8) * Math.sin(TAU * (k * t - u * 1.15 + ph)), x = w * (u - 0.03 * u * Math.cos(TAU * (k * t - u + ph))); P.push(`${x.toFixed(1)} ${(y + (tri ? u * h * 0.5 : 0)).toFixed(1)}`); Q.unshift(`${x.toFixed(1)} ${(y * 0.9 + h - (tri ? u * h * 0.5 : 0)).toFixed(1)}`); } return `M${P.join('L')}L${Q.join('L')}Z`; };
const ecg = (v: number) => { const p = fr(v), g = (c: number, w: number, a: number) => a * Math.exp(-(((p - c) / w) ** 2)); return g(0.2, 0.03, -22) + g(0.34, 0.013, 36) + g(0.4, 0.017, -230) + g(0.455, 0.017, 110) + g(0.64, 0.045, -46); };
const Y = (x: number) => 640 + ecg(x / 300 + 0.06) * (1 - ss(900, 1400, x) * 0.96);

export const P0093HeartbeatPutt: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.52), k = ss(0, 0.8, u) * 0.3 + cl(u / 0.8) * 0.7, hx = lp(-60, 1540, k), fall = ss(0.78, 0.83, u), fd = 1 - ss(0.88, 0.99, u), beat = Math.max(0, -ecg(hx / 300 + 0.06) / 230) * (1 - ss(900, 1400, hx));
  const d = (a: number, b: number) => { let s = ''; for (let x = a; x <= b; x += 4) s += `${s ? 'L' : 'M'}${x} ${Y(x).toFixed(1)}`; return s || 'M-99 0'; };
  return (
    <AbsoluteFill style={{background: '#0b0f16'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><RG id="b" cx={0.6} cy={0.55} r={0.8} c={['#1a2634', '#0e141e', '#07090e']} /><RG id="g" c={['#ff4f6acc', '#ff4f6a00']} /><LG id="l" u={[Math.min(hx - 900, 0), 0, hx, 0]} c={['#ff4f6a55', '#ff5f76', '#ff9a8a']} /></defs><rect width={W} height={H} fill="url(#b)" />{A(33, (i) => <path key={i} d={`M${i * 60} 0V1080`} stroke="#5f7f9a" strokeWidth={i % 5 ? 1 : 2} opacity={0.08} />)}{A(19, (i) => <path key={i} d={`M0 ${i * 60 - 20}H1920`} stroke="#5f7f9a" strokeWidth={i % 5 ? 1 : 2} opacity={0.08} />)}
        <circle cx={960} cy={560} r={420 + 60 * beat} fill="none" stroke="#ff4f6a" strokeWidth={3} opacity={0.16 * beat} /><path d={d(-60, 1540)} stroke="#3a4a5c" strokeWidth={4} fill="none" strokeDasharray="3 12" /><path d="M1600 664H1980" stroke="#3ddc84" strokeWidth={9} strokeLinecap="round" /><path d="M1500 664H1508" stroke="#3ddc84" strokeWidth={9} strokeLinecap="round" />
        <g opacity={fd} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d(-60, hx)} stroke="#ff4f6a" strokeWidth={32} opacity={0.13} /><path d={d(-60, hx)} stroke="#ff4f6a" strokeWidth={17} opacity={0.3} /><path d={d(-60, hx)} stroke="url(#l)" strokeWidth={9} /><path d={d(Math.max(-60, hx - 260), hx)} stroke="#fff" strokeWidth={4} opacity={0.8} /></g>
        <path d="M1512 664V800H1596V664" stroke="#3ddc84" strokeWidth={9} fill="none" strokeLinejoin="round" /><path d="M1554 796V330" stroke="#e9f4ee" strokeWidth={9} strokeLinecap="round" /><path d={flagD(170, 100, t, 2, 15)} transform={`translate(1558 334)`} fill="none" stroke="#ff5f76" strokeWidth={9} strokeLinejoin="round" /><path d={`M1640 420`} />
        {(() => { const q = pulse(u, 0.86, 0.06); return <g transform="translate(1690 560)" opacity={Math.min(1, q * 1.3)}><path transform={`scale(${0.6 + 0.9 * q})`} d="M0 46C-90 -14 -62 -74 -26 -66Q-6 -62 0 -40Q6 -62 26 -66C62 -74 90 -14 0 46Z" fill="#ff4f6a" /></g>; })()}
        {u < 0.85 && <g opacity={1 - ss(0.82, 0.85, u)}><circle cx={hx} cy={Y(hx) - 24 + fall * 120} r={90 + 50 * beat} fill="url(#g)" opacity={0.6} /><Ball x={hx + 14 * fall} y={Y(hx) - 24 + fall * 130} r={31 + 6 * beat} a={k * 42} c={['#ffffff', '#ffeef0', '#d6a9b2', '#6a3f50']} /></g>}
      </svg>
    </AbsoluteFill>
  );
};
