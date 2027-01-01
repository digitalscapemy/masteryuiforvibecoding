import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Gelung penuh 360: bola meluncur, naik gelung dengan kelajuan berubah, keluar ke cawan; papan anak panah menyala. */
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (v: number) => ((v % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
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
const LX = 980, LY = 500, R = 290, G = 790;
const pt = (u: number): [number, number, number] => { if (u < 0.3) { const k = u / 0.3, x = lp(-80, LX, k ** 1.1); return [x, G, 0]; } if (u < 0.66) { const k = (u - 0.3) / 0.36, a = TAU * (k - 0.09 * Math.sin(TAU * k) * -1); return [LX + Math.sin(a) * R, LY + Math.cos(a) * R, -a]; } const k = cl((u - 0.66) / 0.2); return [lp(LX, 1660, 1 - (1 - k) ** 1.3), G, -TAU]; };

export const P0120LoopMini: React.FC = () => {
  const t = useT();
  const u = fr(t + 0.5), [x, y, a] = pt(u), nx = -Math.sin(-a), ny = -Math.cos(a), r = 40, dr = ss(0.855, 0.89, u), bx = x + nx * r * 1.25 * (1) , by = y + ny * r * 1.25 + dr * 110;
  return (
    <AbsoluteFill style={{background: '#17b3ac'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <rect width={W} height={H} fill="#17b3ac" /><circle cx={LX} cy={LY} r={470} fill="#3fc9bf" /><circle cx={LX} cy={LY} r={470 + 20 * wave(t, 2)} fill="none" stroke="#7fe3d9" strokeWidth={9} strokeDasharray="30 40" strokeDashoffset={-t * 70 * 8} />{A(16, (i) => <rect key={i} x={(i * 277) % W} y={60 + ((i * 139) % 560)} width={40 + (i % 3) * 30} height={11} rx={6} fill="#0f8f8c" opacity={0.5} transform={`translate(${fr(t * 1 + i * 0.13) * 300 - 150} 0)`} />)}
        <path d="M0 860H1920V1080H0Z" fill="#0b5f66" /><path d="M0 860H1920V884H0Z" fill="#0f8f8c" />{A(13, (i) => <path key={i} d={`M${i * 160 - 30} 884H${i * 160 + 50}L${i * 160 + 10} 1080H${i * 160 - 70}Z`} fill="#0f7f80" opacity={0.5} />)}{[260, 560, LX - 190, LX + 190, 1420].map((q) => <path key={q} d={`M${q - 14} 830H${q + 14}V880H${q - 14}Z`} fill="#083f48" />)}
        {[LX - 250, LX + 250].map((q, i) => <path key={q} d={`M${q - 13} 860L${LX + (i ? 1 : -1) * 205} ${LY - 205}L${LX + (i ? 1 : -1) * 226} ${LY - 190}L${q + 17} 860Z`} fill="#083f48" />)}
        <circle cx={LX} cy={LY} r={R + 15} fill="none" stroke="#c4421c" strokeWidth={42} /><circle cx={LX} cy={LY} r={R + 15} fill="none" stroke="#ff7a2e" strokeWidth={30} /><circle cx={LX} cy={LY} r={R + 7} fill="none" stroke="#ffb06b" strokeWidth={7} />{A(24, (i) => { const g = (i / 24) * TAU; return <circle key={i} cx={LX + Math.sin(g) * (R + 19)} cy={LY + Math.cos(g) * (R + 19)} r={6} fill="#ffe9c4" opacity={0.4 + 0.6 * Math.max(0, wave(t, 4, -i / 12))} />; })}
        <path d={`M-20 ${G}H1620V${G + 42}H-20Z`} fill="#c4421c" /><path d={`M-20 ${G}H1620V${G + 30}H-20Z`} fill="#ff7a2e" /><path d={`M-20 ${G}H1620V${G + 8}H-20Z`} fill="#ffb06b" /><path d={`M1716 ${G}H1940V${G + 42}H1716Z`} fill="#c4421c" /><path d={`M1716 ${G}H1940V${G + 30}H1716Z`} fill="#ff7a2e" /><path d={`M1620 ${G}V${G + 100}H1716V${G}`} fill="#083f48" stroke="#fff" strokeWidth={9} /><rect x={1663} y={420} width={10} height={G + 90 - 420} fill="#fff" /><path d={flagD(170, 104, t, 2, 15, true)} transform="translate(1673 424)" fill="#ffd23f" />
        {A(5, (i) => { const k = Math.max(0, wave(t, 3, -i * 0.12)); return <path key={i} d={`M${120 + i * 100} 680l44 34l-44 34h-34l44 -34l-44 -34Z`} fill="#fff" opacity={0.2 + 0.8 * k} />; })}
        {A(11, (i) => { const v = u - (i + 1) * 0.011; if (v < 0 || u > 0.87) return null; const [px, py, pa] = pt(v); return <circle key={i} cx={px - Math.sin(-pa) * r * 1.25} cy={py - Math.cos(pa) * r * 1.25} r={r - i * 3} fill="#fff" opacity={0.3 - i * 0.026} />; })}{u < 0.9 && <g opacity={1 - ss(0.88, 0.9, u)}><Ball x={bx} y={by} r={r} a={u * 70} /></g>}
        {A(14, (i) => { const k = (u - 0.89) / 0.11, g = -Math.PI * ((i + 0.5) / 14); return k > 0 && k < 1 && <path key={i} transform={`translate(${1668 + Math.cos(g) * 330 * k} ${770 + Math.sin(g) * 380 * k + 180 * k * k}) rotate(${i * 40 + k * 300})`} d={i % 2 ? 'M-12 -18H12V18H-12Z' : 'M0 -18A18 18 0 1 1 -0.100 -18Z'} fill={['#ffd23f', '#ff7a2e', '#fff', '#7fe3d9'][i % 4]} opacity={1 - k} />; })}
      </svg>
    </AbsoluteFill>
  );
};
