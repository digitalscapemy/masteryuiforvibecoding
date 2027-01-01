import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const R = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const fr = (x: number) => ((x % 1) + 1) % 1;
const hp = (u: number) => Math.sin(Math.PI * u);
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const wl = (x0: number, x1: number, n: number, f: (x: number) => number) => Array.from({length: n + 1}, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)}`; }).join('');
const Sv: React.FC<{bg: string; children: React.ReactNode}> = ({bg, children}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{background: bg}}>{children}</svg>;
const G: React.FC<{id: string; c: string[]; r?: boolean; h?: boolean; u?: string}> = ({id, c, r, h, u}) => { const s = c.map((k, i) => { const [a, o, q] = k.split(' '); return <stop key={i} offset={q ?? i / (c.length - 1)} stopColor={a} stopOpacity={o ?? 1} />; }); return r ? <radialGradient id={id} cx={u?.split(' ')[0]} cy={u?.split(' ')[1]} r={u?.split(' ')[2]}>{s}</radialGradient> : <linearGradient id={id} x1="0" y1="0" x2={h ? 1 : 0} y2={h ? 0 : 1}>{s}</linearGradient>; };
/** 3D tanah liat: bola retak bergilir, tunas keluar, kemudian tunas surut dan bola tertutup semula. */
const r = mulberry32(13), BL = [[1240, 720, 210, 0], [1640, 800, 150, 0.33], [890, 850, 130, 0.62], [1500, 560, 92, 0.82], [1030, 590, 84, 0.45]].map(([x, y, s, p], n) => ({x, y, s, p, sd: R(40, () => { const a = r() * TAU, q = Math.sqrt(r()) * 0.9; return [Math.cos(a) * q, Math.sin(a) * q, 0.03 + r() * 0.05, r()]; }), cr: R(5, (i) => { let a = -Math.PI / 2 + (i - 2) * 0.55, q = 0.1; let d = `M0 -0.62`; for (let k = 0; k < 5; k++) { q += 0.17 + r() * 0.06; a += (r() - 0.5) * 0.5; d += `L${(Math.cos(a) * q * 0.9).toFixed(3)} ${(-0.62 + (1 + Math.sin(a)) * 0.2 + q * 0.75 * Math.abs(Math.sin(a * 0.5 + 1))).toFixed(3)}`; } return d; }), n})).sort((a, b) => a.y - b.y);
export const G0663SeedBall: React.FC = () => {
  const t = useT();
  return (
    <Sv bg="#e8c79a">
      <defs><G id="b" c={['#f9e6c4', '#f0cfa0 1 .55', '#dba56c']} /><G id="bl" r c={['#e9b98a', '#c98a5a 1 .4', '#98583a 1 .8', '#6b3a28']} u="0.35 0.28 0.85" /><G id="sh" r c={['#5f3218 .6', '#5f3218 0']} /><G id="lf" c={['#b7ec6a', '#5fb83c']} /><G id="ld" c={['#8fd44e', '#3a9438']} /></defs>
      <rect width={W} height={H} fill="url(#b)" /><circle cx={420} cy={300} r={300} fill="#fff3d6" opacity={0.5} />
      <path d={wl(-10, W + 10, 40, (x) => 500 + 14 * Math.sin(x / 160)) + 'V1090H-10Z'} fill="#d09a62" /><path d={wl(-10, W + 10, 40, (x) => 560 + 10 * Math.sin(x / 210 + 1)) + 'V1090H-10Z'} fill="#c68c55" />
      {/* retakan tanah perspektif */}
      {R(70, (i) => { const y = 590 + ((i * 97) % 480), k = (y - 480) / 600, x = (i * 283) % W, a = (i * 1.7) % 6; return <path key={i} d={`M${x} ${y}l${70 * k * Math.cos(a)} ${26 * k * Math.sin(a)}l${60 * k * Math.cos(a + 0.8)} ${24 * k * Math.sin(a + 0.8)}m${-60 * k * Math.cos(a + 0.8)} ${-24 * k * Math.sin(a + 0.8)}l${50 * k * Math.cos(a - 1)} ${22 * k * Math.sin(a - 1)}`} stroke="#8a5430" strokeWidth={2 + 5 * k} strokeLinejoin="round" strokeLinecap="round" fill="none" opacity={0.55} />; })}
      {BL.map((b) => { const u = fr(t + b.p), op = ss(0.05, 0.24, u) * (1 - ss(0.86, 0.98, u)), g = ss(0.16, 0.55, u) * (1 - ss(0.8, 0.95, u)), wob = 2 * wave(t, 6, b.p) * hp(Math.min(1, u * 5)); const s = b.s; return <g key={b.n}>
        <ellipse cx={b.x + s * 0.16} cy={b.y + s * 0.86} rx={s * 1.35} ry={s * 0.3} fill="url(#sh)" />
        {/* tunas di belakang cangkang */}
        <g transform={`translate(${b.x} ${b.y - s * 0.5}) rotate(${wob})`}>{[[0, 1, 0], [-0.34, 0.78, -14], [0.32, 0.86, 13], [-0.12, 0.6, -30], [0.16, 0.56, 32]].map(([dx, h, a], i) => { const hh = h * s * 1.85 * ss(0, 1, Math.max(0, g * 1.25 - i * 0.05)), sw = 4 * wave(t, 2, i * 0.2 + b.p); return hh > 2 ? <g key={i} transform={`translate(${dx * s} ${s * 0.1}) rotate(${a + sw})`}><path d={`M0 0Q${s * 0.05} ${-hh * 0.5} 0 ${-hh}`} stroke="#d6f0a0" strokeWidth={s * 0.085} fill="none" strokeLinecap="round" /><g transform={`translate(0 ${-hh}) scale(${Math.min(1, hh / s) * (0.55 + 0.45 * h)})`}><path d={`M0 0C${-s * 0.5} ${s * 0.04} ${-s * 0.66} ${-s * 0.26} ${-s * 0.62} ${-s * 0.42}C${-s * 0.3} ${-s * 0.42} ${-s * 0.04} ${-s * 0.3} 0 0Z`} fill="url(#lf)" /><path d={`M0 0C${s * 0.5} ${s * 0.04} ${s * 0.66} ${-s * 0.26} ${s * 0.62} ${-s * 0.42}C${s * 0.3} ${-s * 0.42} ${s * 0.04} ${-s * 0.3} 0 0Z`} fill="url(#ld)" /><path d={`M0 0Q${-s * 0.3} ${-s * 0.14} ${-s * 0.54} ${-s * 0.36}M0 0Q${s * 0.3} ${-s * 0.14} ${s * 0.54} ${-s * 0.36}`} stroke="#e4f9b4" strokeWidth={s * 0.022} fill="none" /></g></g> : null; })}</g>
        {/* bola */}
        <g transform={`translate(${b.x} ${b.y}) rotate(${wob}) scale(${s})`}><circle r={1} fill="url(#bl)" /><path d={`M${-0.6 * op} -0.84Q0 ${-0.84 + 0.5 * op} ${0.6 * op} -0.84Q0 ${-1.02 - 0.05 * op} ${-0.6 * op} -0.84Z`} fill="#3a1a10" />{b.sd.map((q, i) => <ellipse key={i} cx={q[0]} cy={q[1]} rx={q[2]} ry={q[2] * 0.6} fill={['#f5dca8', '#4a2a1c', '#d9a441', '#8f9a4c'][Math.floor(q[3] * 4)]} transform={`rotate(${q[3] * 180} ${q[0]} ${q[1]})`} opacity={0.85} />)}
          {b.cr.map((d, i) => <path key={i} d={d} stroke="#3a1a10" strokeWidth={0.02 + 0.035 * op} fill="none" strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.min(1, op * 1.1)} 2`} opacity={op > 0.02 ? 1 : 0} />)}<ellipse cx={-0.38} cy={-0.46} rx={0.26} ry={0.15} fill="#fff" opacity={0.28} transform="rotate(-38 -0.38 -0.46)" /></g>
        {R(7, (i) => { const q = Math.max(0, Math.min(1, (u - 0.07 - i * 0.008) / 0.16)), a = -2.5 + i * 0.3; return q > 0 && q < 1 ? <circle key={i} cx={b.x + Math.cos(a) * s * (0.6 + 0.9 * q)} cy={b.y - s * 0.6 + Math.sin(a) * s * 0.7 * q + s * 1.1 * q * q} r={s * 0.055 * (1 - q * 0.5)} fill="#a8643f" opacity={1 - q} /> : null; })}</g>; })}
    </Sv>
  );
};
