import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gua matang keju: rak dua sisi ke satu titik lenyap, lampu gantung berayun dan cahaya bergerak atas roda keju. */
const VX = 960, VY = 500, FL = 900;
const pj = (x: number, y: number, z: number) => { const k = FL / z; return [VX + x * k, VY + y * k, k] as const; };
const LAMPS = [700, 1300, 1900, 2500, 3100];
const RIND = [['#f3c355', '#c98a26', '#ffe39a'], ['#e9a83c', '#a9691b', '#ffd27a'], ['#d8b98a', '#97734a', '#f4dfb9'], ['#c9722f', '#823f17', '#f0a35e'], ['#efe2c2', '#ad9a74', '#fff8e4']];
const CH = (() => { const r = mulberry32(21), o: {sd: number; lv: number; z: number; c: number; r: number; h: number; st: number}[] = [];
  for (let zi = 12; zi >= 0; zi--) for (const sd of [-1, 1]) for (let lv = 0; lv < 5; lv++) { if (r() < 0.05) continue; o.push({sd, lv, z: 600 + zi * 215, c: Math.floor(r() * 5), r: 84 + r() * 10, h: 48 + r() * 14, st: r() < 0.24 ? 2 : 1}); }
  return o; })();
const STONES = (() => { const r = mulberry32(33); return Array.from({length: 26}, (_, i) => Array.from({length: 15}, (_, j) => ({a: Math.PI + ((j + (i % 2) * 0.5 + (r() - 0.5) * 0.2) / 14.5) * Math.PI, v: r()}))); })();
const LV = [-330, -200, -70, 60, 190];
const mix = (a: string, b: string, k: number) => { const p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return `rgb(${[1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * k)).join(',')})`; };

export const F005CheeseCave: React.FC = () => {
  const t = useT();
  const sw = LAMPS.map((_, i) => wave(t, 2, i * 0.17)); // ayunan
  const lit = (x: number, y: number, z: number) => { let s = 0; LAMPS.forEach((lz, i) => { const lx = sw[i] * 90, d = Math.hypot(x - lx, y + 300, (z - lz) * 0.8); s += 1 / (1 + (d / 270) ** 2.4); }); return Math.min(1, s * 1.35); };
  const arch = (z: number, r: number) => { const o: string[] = []; for (let i = 0; i <= 30; i++) { const a = Math.PI + (i / 30) * Math.PI; const [x, y] = pj(Math.cos(a) * r, Math.sin(a) * r * 0.95 - 90, z); o.push(`${x.toFixed(1)} ${y.toFixed(1)}`); } return o; };
  const zs = Array.from({length: 26}, (_, i) => 380 * 1.105 ** i);
  return (
    <AbsoluteFill style={{background: '#130d0a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f5lamp"><stop offset="0" stopColor="#fff6d6" /><stop offset="0.12" stopColor="#ffdf95" stopOpacity="0.85" /><stop offset="0.45" stopColor="#ffb24d" stopOpacity="0.25" /><stop offset="1" stopColor="#ff9a33" stopOpacity="0" /></radialGradient>
          <radialGradient id="f5pool"><stop offset="0" stopColor="#ffcf80" stopOpacity="0.7" /><stop offset="1" stopColor="#ffb454" stopOpacity="0" /></radialGradient>
          <radialGradient id="f5vig" cx="0.5" cy="0.46" r="0.75"><stop offset="0.5" stopColor="#0c0705" stopOpacity="0" /><stop offset="1" stopColor="#0c0705" stopOpacity="0.8" /></radialGradient>
          <linearGradient id="f5cone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe2a0" stopOpacity="0.4" /><stop offset="1" stopColor="#ffc970" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#1d1410" />
        {/* bongkah batu gua */}
        {STONES.slice(0, 25).map((row, i) => 24 - i).map((i) => { const z0 = zs[i], z1 = zs[i + 1], zm = (z0 + z1) / 2; return (
          <g key={i}>{STONES[i].map((s, j) => { const da = Math.PI / 14.5, a0 = s.a, a1 = s.a + da * 0.98, q = (a: number, z: number, r = 640) => { const [x, y] = pj(Math.cos(a) * r, Math.sin(a) * r * 0.95 - 90, z); return `${x.toFixed(1)} ${y.toFixed(1)}`; };
            const m = (a0 + a1) / 2, l = lit(Math.cos(m) * 600, Math.sin(m) * 560 - 60, zm) * (0.72 + 0.28 * s.v);
            return <path key={j} d={`M${q(a0, z0)}L${q((a0 + a1) / 2, z0, 652)}L${q(a1, z0)}L${q(a1, z1)}L${q(a0, z1)}Z`} fill={mix('#1f1612', '#c08a55', l * (0.75 + s.v * 0.25))} stroke="#120b08" strokeWidth={Math.max(1, 6 * FL / z0 * 0.7)} strokeLinejoin="round" />; })}</g>); })}
        {/* lantai papak batu */}
        {zs.slice(0, 25).map((_, i) => 24 - i).map((i) => { const z0 = zs[i], z1 = zs[i + 1]; return Array.from({length: 7}, (_, j) => { const x0 = -640 + j * 183 + (i % 2) * 50 - 50, x1 = x0 + 183, a = pj(x0, 330, z0), b = pj(x1, 330, z0), c = pj(x1, 330, z1), d = pj(x0, 330, z1); const l = lit((x0 + x1) / 2, 60, (z0 + z1) / 2); return <path key={`${i}-${j}`} d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}L${d[0]} ${d[1]}Z`} fill={mix('#241811', '#a8794a', l * (0.8 + 0.2 * ((i * 7 + j * 3) % 5) / 5))} stroke="#160e0a" strokeWidth={Math.max(0.8, 4 * FL / z0)} />; }); })}
        <ellipse cx={VX} cy={VY + 14} rx={104} ry={120} fill="#ffb95c" opacity={0.18} />
        {LAMPS.map((z, i) => { const [x, y, k] = pj(sw[i] * 130, 330, z); return <ellipse key={i} cx={x} cy={y} rx={230 * k} ry={52 * k} fill="url(#f5pool)" />; }).reverse()}
        {/* rak + keju, jauh ke dekat */}
        {CH.map((c, i) => {
          const x = c.sd * 395, y = LV[c.lv], [px, py, k] = pj(x, y, c.z), l = lit(x - c.sd * 90, y, c.z), col = RIND[c.c], rx = c.r * k, ry = rx * Math.max(0.05, Math.min(0.42, Math.abs(y - c.h) / c.z * 1.05)), below = y > 0;
          const bodyL = mix('#20120a', col[1], 0.25 + 0.75 * l), bodyH = mix('#2c1a0d', col[0], 0.2 + 0.8 * l), topC = mix('#2c1a0d', col[2], 0.2 + 0.8 * l);
          const board = (() => { const z0 = c.z - 108, z1 = c.z + 108, a = pj(c.sd * 292, y + 2, z0), b = pj(c.sd * 292, y + 2, z1), e = pj(c.sd * 292, y + 20, z1), f = pj(c.sd * 292, y + 20, z0), g = pj(c.sd * 520, y + 2, z0), h = pj(c.sd * 520, y + 2, z1); return <g><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${h[0]} ${h[1]}L${g[0]} ${g[1]}Z`} fill={mix('#1d120b', '#9a6638', l * 0.8)} /><path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${e[0]} ${e[1]}L${f[0]} ${f[1]}Z`} fill={mix('#1a0f08', '#b97b43', l)} /></g>; })();
          return (
            <g key={i}>{board}
              <ellipse cx={px} cy={py} rx={rx * 1.06} ry={ry * 1.1 + 3 * k} fill="#0e0704" opacity={0.55} />
              {Array.from({length: c.st}, (_, q) => { const hh = c.h * k * 0.98, yb = py - q * hh, yt = yb - hh, bul = 9 * k; return <g key={q}>
                <path d={`M${px - rx} ${yt}C${px - rx - bul} ${yt + hh * 0.3} ${px - rx - bul} ${yb - hh * 0.3} ${px - rx} ${yb}A${rx} ${ry} 0 0 0 ${px + rx} ${yb}C${px + rx + bul} ${yb - hh * 0.3} ${px + rx + bul} ${yt + hh * 0.3} ${px + rx} ${yt}Z`} fill={`url(#f5r${i})`} />
                {q === 0 ? <defs><linearGradient id={`f5r${i}`} x1={c.sd > 0 ? 0 : 1} x2={c.sd > 0 ? 1 : 0}><stop offset="0" stopColor={bodyL} /><stop offset="0.16" stopColor={bodyH} /><stop offset="0.38" stopColor={topC} /><stop offset="0.7" stopColor={bodyL} /><stop offset="1" stopColor={mix('#20120a', col[1], 0.12 + 0.3 * l)} /></linearGradient></defs> : null}
                {below ? <><ellipse cx={px} cy={yt} rx={rx} ry={ry} fill={topC} /><ellipse cx={px} cy={yt} rx={rx * 0.8} ry={ry * 0.8} fill="none" stroke={bodyL} strokeWidth={2.4 * k} opacity={0.6} /></> : <path d={`M${px - rx} ${yt}A${rx} ${ry} 0 0 0 ${px + rx} ${yt}`} stroke={topC} strokeWidth={3 * k} fill="none" opacity={0.8} />}
              </g>; })}
              {c.lv === 4 ? (() => { const z0 = c.z - 108, a = pj(c.sd * 290, -470, z0), b = pj(c.sd * 290, 330, z0); return <path d={`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`} stroke={mix('#1a0f08', '#b0733c', lit(c.sd * 290, 0, z0))} strokeWidth={26 * a[2]} />; })() : null}
            </g>); })}
        {/* lampu */}
        {LAMPS.map((_, i) => LAMPS.length - 1 - i).map((i) => { const z = LAMPS[i], a = pj(0, -690, z), [x, y, k] = pj(sw[i] * 90, -330 + Math.abs(sw[i]) * 14, z), an = -sw[i] * 14; return (
          <g key={i}><path d={`M${a[0]} ${a[1]}L${x} ${y}`} stroke="#0b0605" strokeWidth={6 * k} />
            <g transform={`translate(${x} ${y}) rotate(${an}) scale(${k})`}><path d="M-60 26L-230 560H230L60 26Z" fill="url(#f5cone)" /><path d="M-14 -26H14L66 26H-66Z" fill="#2a201c" /><path d="M-14 -26H2L-30 26H-66Z" fill="#6d5140" /><circle cy={30} r={210} fill="url(#f5lamp)" opacity={0.9} /><ellipse cy={28} rx={26} ry={20} fill="#fffbe8" /></g></g>); })}
        {Array.from({length: 40}, (_, i) => { const x = (i * 397) % W, y0 = (i * 233) % 800; return <circle key={i} cx={x + 30 * wave(t, 1, i * 0.13)} cy={y0 + 60 + 20 * wave(t, 1, i * 0.31)} r={1.5 + (i % 3)} fill="#ffe2ab" opacity={0.28 + 0.26 * Math.sin(TAU * (2 * t + i * 0.37))} />; })}
        <rect width={W} height={H} fill="url(#f5vig)" />
      </svg>
    </AbsoluteFill>
  );
};
