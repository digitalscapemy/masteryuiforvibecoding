import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Sarang labah-labah berembun antara tangkai gandum, lawan cahaya pagi; titis embun beralih satu jarak sepanjang benang. */
const CX = 1230, CY = 500, N = 24, RINGS = 17;
const r = mulberry32(405);
const spokes = Array.from({length: N}, (_, i) => { const a = ((i + (r() - 0.5) * 0.35) / N) * TAU; return {a, j: Array.from({length: RINGS}, () => (r() - 0.5) * 7)}; });
const bok = Array.from({length: 34}, () => ({x: r() * W, y: 180 + r() * 760, s: 30 + r() * 105, o: 0.1 + r() * 0.32, p: r(), w: r() > 0.5}));
const stalks = [{x: 700, h: 1010, l: -40, s: 1}, {x: 1790, h: 1050, l: 60, s: 1.05}, {x: 590, h: 760, l: -90, s: 0.78}, {x: 1890, h: 800, l: 30, s: 0.8}, {x: 1040, h: 330, l: -30, s: 0.62}, {x: 1530, h: 360, l: 20, s: 0.66}];

export const F405SpiderWebDew: React.FC = () => {
  const t = useT();
  const move = (x: number, y: number): [number, number] => {
    const d = Math.hypot(x - CX, y - CY) / 470, k = Math.max(0, 1 - d * d * 0.8);
    return [x + k * (16 * wave(t, 2, y / 1800) + 5 * wave(t, 5, x / 900)), y + k * (9 * wave(t, 2, 0.2 + x / 1600) + 4 * wave(t, 3, y / 700))];
  };
  const at = (i: number, k: number) => { const s = spokes[i % N], rad = 40 + (k / RINGS) * 390 + s.j[k % RINGS]; return move(CX + Math.cos(s.a) * rad, CY + Math.sin(s.a) * rad); };
  let threads = '', big: React.ReactNode[] = [];
  const small: string[] = ['', '', ''];
  for (let k = 0; k < RINGS; k++) for (let i = 0; i < N; i++) {
    const a = at(i, k), b = at(i + 1, k), mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, sag = 0.045 + k * 0.002;
    const qx = mx + (CX - mx) * sag, qy = my + (CY - my) * sag + 2 + k * 0.35;
    threads += `M${a[0].toFixed(1)} ${a[1].toFixed(1)}Q${qx.toFixed(1)} ${qy.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    const len = Math.hypot(a[0] - b[0], a[1] - b[1]), n = Math.max(2, Math.round((18 + k * 7) / 9));
    void len;
    for (let q = 0; q < n; q++) {
      const u = (q + ((t * 2 + k * 0.37) % 1)) / n, v = 1 - u, x = v * v * a[0] + 2 * v * u * qx + u * u * b[0], y = v * v * a[1] + 2 * v * u * qy + u * u * b[1];
      const s = 2.1 + 1.1 * Math.sin(u * Math.PI), sh = Math.max(0, wave(t, 2, -(x + y) / 900)), c = sh > 0.75 ? 2 : sh > 0.25 ? 1 : 0;
      small[c] += `M${(x - s).toFixed(1)} ${y.toFixed(1)}a${s.toFixed(1)} ${s.toFixed(1)} 0 1 0 ${(2 * s).toFixed(1)} 0a${s.toFixed(1)} ${s.toFixed(1)} 0 1 0 ${(-2 * s).toFixed(1)} 0`;
    }
    if (k > 4 && (i * 7 + k * 5) % 13 === 0) { const s = 7 + ((i * k) % 5) * 1.3; big.push(<g key={`${i}-${k}`} transform={`translate(${qx} ${(a[1] + b[1]) / 4 + qy / 2 + s * 0.8})`}><circle r={s * 2.6} fill="url(#hal)" opacity={0.35 + 0.35 * wave(t, 2, i * 0.17)} /><path d={`M0 ${-s * 1.25}C${s * 0.8} ${-s * 0.5} ${s} 0 ${s} ${s * 0.25}A${s} ${s} 0 0 1 ${-s} ${s * 0.25}C${-s} 0 ${-s * 0.8} ${-s * 0.5} 0 ${-s * 1.25}Z`} fill="url(#dew)" /><circle cx={-s * 0.32} cy={-s * 0.2} r={s * 0.24} fill="#fff" /></g>); }
  }
  const stalkX = (i: number, y: number) => { const s = stalks[i], tx = s.l + wave(t, 2, i * 0.23) * 14, f = (1090 - y) / s.h; let u = f; for (let q = 0; q < 6; q++) u -= (1.2 * u * (1 - u) + u * u - f) / (1.2 - 0.4 * u); return s.x + 0.2 * tx * u * (1 - u) + tx * u * u; };
  const end = (a: number): [number, number] => {
    const c = Math.cos(a), s = Math.sin(a);
    if (Math.abs(c) > 0.7) { const y = CY + (s / Math.abs(c)) * 540; return [stalkX(c < 0 ? 0 : 1, y), y]; }
    return s < 0 ? [CX + (c / s) * -540, -40] : [CX + (c / s) * 620, 1120];
  };
  const ray = spokes.map((s) => { const a = move(CX + Math.cos(s.a) * 12, CY + Math.sin(s.a) * 12), m = move(CX + Math.cos(s.a) * 250, CY + Math.sin(s.a) * 250), b = end(s.a); return `M${a}Q${m} ${b}`; }).join('');
  const hub = move(CX, CY);
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stopColor="#1d2f28" /><stop offset="0.45" stopColor="#5d6a36" /><stop offset="0.75" stopColor="#7d6a2c" /><stop offset="1" stopColor="#1a2414" /></linearGradient>
          <radialGradient id="sun" cx="0.74" cy="0.3" r="0.6"><stop offset="0" stopColor="#ffeeb0" stopOpacity="0.95" /><stop offset="0.28" stopColor="#f7c663" stopOpacity="0.6" /><stop offset="1" stopColor="#d99a3a" stopOpacity="0" /></radialGradient>
          <radialGradient id="bk"><stop offset="0" stopColor="#ffe9a6" stopOpacity="0.75" /><stop offset="0.82" stopColor="#ffd876" stopOpacity="0.6" /><stop offset="0.93" stopColor="#fff0bd" stopOpacity="0.8" /><stop offset="1" stopColor="#ffd876" stopOpacity="0" /></radialGradient>
          <radialGradient id="bk2"><stop offset="0" stopColor="#a9c36a" stopOpacity="0.6" /><stop offset="0.8" stopColor="#8fae55" stopOpacity="0.45" /><stop offset="1" stopColor="#8fae55" stopOpacity="0" /></radialGradient>
          <radialGradient id="hal"><stop offset="0" stopColor="#fff6cf" /><stop offset="1" stopColor="#fff0b0" stopOpacity="0" /></radialGradient>
          <linearGradient id="dew" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b5626" stopOpacity="0.85" /><stop offset="0.6" stopColor="#f1cf73" /><stop offset="1" stopColor="#fff9dc" /></linearGradient>
          <linearGradient id="dk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#0c140d" stopOpacity="0.78" /><stop offset="0.45" stopColor="#0c140d" stopOpacity="0.15" /><stop offset="1" stopColor="#0c140d" stopOpacity="0" /></linearGradient>
          <linearGradient id="st" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#241d0c" /><stop offset="0.7" stopColor="#6d5720" /><stop offset="1" stopColor="#f3cf74" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#sun)" />
        {bok.map((b, i) => <circle key={i} cx={b.x + wave(t, 1, b.p) * 18} cy={b.y + wave(t, 1, b.p + 0.3) * 12} r={b.s} fill={`url(#${b.w ? 'bk' : 'bk2'})`} opacity={(b.o + 0.08 * wave(t, 2, b.p)) * (b.x < 600 ? 0.45 : 1)} />)}
        <rect width={W} height={H} fill="url(#dk)" />
        {stalks.map((s, i) => {
          const sw = wave(t, 2, i * 0.23) * 14, tx = s.l + sw, ty = -s.h;
          return (
            <g key={i} transform={`translate(${s.x} 1090)`}>
              <path d={`M-5 0Q${tx * 0.1 - 4} ${ty * 0.6} ${tx} ${ty}Q${tx * 0.1 + 5} ${ty * 0.6} 6 0Z`} fill="url(#st)" stroke="url(#st)" strokeWidth={4} />
              <path d={`M2 ${ty * 0.42}C${60 * s.s} ${ty * 0.55} ${130 * s.s + sw} ${ty * 0.5} ${190 * s.s + sw} ${ty * 0.36}C${120 * s.s} ${ty * 0.46} ${60 * s.s} ${ty * 0.48} 2 ${ty * 0.38}Z`} fill="#3a3a17" stroke="#d9b45c" strokeWidth={1.5} />
              <g transform={`translate(${tx} ${ty}) rotate(${s.l * 0.13 + sw * 0.3}) scale(${s.s})`}>
                {Array.from({length: 9}, (_, k) => [-1, 1].map((d) => <g key={`${k}${d}`} transform={`translate(${d * 9} ${-k * 21}) rotate(${d * 22})`}><path d="M0 8C-13 -6 -10 -26 0 -36C10 -26 13 -6 0 8Z" fill={d > 0 ? '#b98a36' : '#4a3714'} /><path d={`M0 -34L${d * 6} ${-110 + k * 2}`} stroke={d > 0 ? '#f6d684' : '#7e6226'} strokeWidth={2} /></g>))}
                <path d="M0 -180C-10 -196 -7 -212 0 -222C7 -212 10 -196 0 -180Z" fill="#c99a42" />
              </g>
            </g>
          );
        })}
        <path d={ray} stroke="#ffeebc" strokeOpacity={0.62} strokeWidth={1.7} fill="none" /><path d={threads} stroke="#fff3cd" strokeOpacity={0.5} strokeWidth={1.3} fill="none" />
        <path d={small[0]} fill="#d8b765" opacity={0.75} /><path d={small[1]} fill="#ffe9a8" opacity={0.92} /><path d={small[2]} fill="#fffdf0" />
        {big}
        <g transform={`translate(${hub[0]} ${hub[1]}) rotate(${8 + wave(t, 2) * 3})`}>
          {[-1, 1].map((d) => [[-60, -74, -26, -128], [-56, -26, -92, -70], [-50, 26, -84, 74], [-44, 66, -40, 132]].map(([a, b, c, e], i) => <path key={`${d}${i}`} d={`M0 ${-10 + i * 8}Q${-d * a} ${b} ${-d * c + wave(t, 4, i * 0.2) * 2} ${e}`} stroke="#1a0f06" strokeWidth={6} fill="none" strokeLinecap="round" />))}
          <ellipse cy={36} rx={32} ry={42} fill="#2a1708" /><path d="M0 0C12 18 12 48 0 76C-12 48 -12 18 0 0Z" fill="#d39a37" /><path d="M24 14C34 34 30 56 16 70" stroke="#ffdf8e" strokeWidth={4} fill="none" strokeLinecap="round" /><ellipse cy={-16} rx={17} ry={20} fill="#3b220c" />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
