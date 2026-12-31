import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ruang solat konkrit moden: celah siling dan dinding menjatuhkan jalur cahaya yang menyapu lantai ikut matahari. */
// kamera titik lenyap satu; ruang: x -6..6, y 0..5, z 2.6..14
const F = 900, VX = 1040, VY = 560, EY = 1.75;
const P = (x: number, y: number, z: number) => [VX + (x * F) / z, VY - ((y - EY) * F) / z];
const poly = (...p: [number, number, number][]) => 'M' + p.map((q) => P(...q).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const X = 5.4, Y = 5.2, Z0 = 1.6, Z1 = 13;
const SLIT = Array.from({length: 9}, (_, i) => 3 + i * 1.12); // z celah siling melintang di sebelah kanan
const NO = (() => { const r = mulberry32(4); return Array.from({length: 700}, () => [r() * W, r() * H, 1 + r() * 2.4, r()]); })();
const HOLE = Array.from({length: 40}, (_, i) => i);
const DU = (() => { const r = mulberry32(14); return Array.from({length: 70}, () => ({x: r(), y: r(), p: r(), s: 1 + r() * 2.6, k: 1 + Math.floor(r() * 2)})); })();
const COL = [4, 6.6, 9.2, 11.8];

export const M038ModernMosque: React.FC = () => {
  const t = useT();
  const s = wave(t, 1), sx = 5.2 + s * 1.7, sz = 1.6 * wave(t, 1, 0.12); // arah jatuh cahaya: dari dinding kanan ke lantai
  const beamF = (z: number, w: number) => { // cahaya melalui celah menegak dinding kanan: atas y=4.6 bawah y=.3
    const hit = (y: number): [number, number] => [X - (y / 4.6) * sx * 1.35, (y / 4.6) * sz * 1.4]; const a = hit(0.25), b = hit(4.7);
    return {fl: poly([a[0], 0.001, z + a[1]], [a[0], 0.001, z + w + a[1]], [Math.max(-X, b[0]), 0.001, z + w + b[1]], [Math.max(-X, b[0]), 0.001, z + b[1]]), b, z, w};
  };
  return (
    <AbsoluteFill style={{background: '#8d8a86'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="fl" gradientUnits="userSpaceOnUse" x1="0" y1="680" x2="0" y2="1080"><stop offset="0" stopColor="#7d766f" /><stop offset="1" stopColor="#58524d" /></linearGradient>
          <linearGradient id="lw" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="640" y2="0"><stop offset="0" stopColor="#a39d96" /><stop offset="1" stopColor="#8a847d" /></linearGradient>
          <linearGradient id="rw" gradientUnits="userSpaceOnUse" x1="1420" y1="0" x2="1920" y2="0"><stop offset="0" stopColor="#7b746e" /><stop offset="1" stopColor="#4c4743" /></linearGradient>
          <linearGradient id="cl" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="330"><stop offset="0" stopColor="#5b5651" /><stop offset="1" stopColor="#7d7771" /></linearGradient>
          <linearGradient id="bk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c9beae" /><stop offset="1" stopColor="#a99d8e" /></linearGradient>
          <linearGradient id="nb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff2cf" /><stop offset="1" stopColor="#f0b763" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffe3aa" stopOpacity="0.8" /><stop offset="1" stopColor="#ffe3aa" stopOpacity="0" /></radialGradient>
          <linearGradient id="bm" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9bd" stopOpacity="0.42" /><stop offset="1" stopColor="#ffe9bd" stopOpacity="0.03" /></linearGradient>
          <linearGradient id="lt" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff6da" /><stop offset="1" stopColor="#ffcf85" /></linearGradient>
          <clipPath id="cf"><path d={poly([-X, 0, Z0], [X, 0, Z0], [X, 0, Z1], [-X, 0, Z1])} /></clipPath><clipPath id="cw"><path d={poly([-X, 0, Z0], [-X, Y, Z0], [-X, Y, Z1], [-X, 0, Z1])} /></clipPath>
        </defs>
        <path d={poly([-X, Y, Z0], [X, Y, Z0], [X, Y, Z1], [-X, Y, Z1])} fill="url(#cl)" /><path d={poly([-X, 0, Z0], [X, 0, Z0], [X, 0, Z1], [-X, 0, Z1])} fill="url(#fl)" /><path d={poly([-X, 0, Z0], [-X, Y, Z0], [-X, Y, Z1], [-X, 0, Z1])} fill="url(#lw)" /><path d={poly([X, 0, Z0], [X, Y, Z0], [X, Y, Z1], [X, 0, Z1])} fill="url(#rw)" /><path d={poly([-X, 0, Z1], [X, 0, Z1], [X, Y, Z1], [-X, Y, Z1])} fill="url(#bk)" />
        {/* sambungan panel konkrit + lubang acuan */}
        <g stroke="#5b554f" strokeWidth={2.2} opacity={0.42} fill="none">{[2.2, 3.4, 5, 7, 9.4, 12].map((z) => <path key={z} d={`M${P(-X, 0, z)}L${P(-X, Y, z)}L${P(X, Y, z)}`} />)}{[1.75, 3.5].map((y) => <path key={y} d={`M${P(-X, y, Z0)}L${P(-X, y, Z1)}L${P(X, y, Z1)}`} />)}{[-3.6, -1.8, 1.8, 3.6].map((x) => <path key={x} d={`M${P(x, 0, Z1)}L${P(x, Y, Z1)}L${P(x, Y, Z0)}`} />)}</g>
        {HOLE.map((i) => { const z = [2.7, 4.2, 6, 8.2, 10.6][i % 5], y = [0.6, 1.3, 2.3, 3.1, 4, 4.7, 0.9, 2.7][Math.floor(i / 5)], [px, py] = P(-X, y, z); return <ellipse key={i} cx={px} cy={py} rx={16 / z} ry={26 / z} fill="#4b4641" opacity={0.6} />; })}
        {/* mihrab: ceruk melengkung bercahaya */}
        <circle cx={P(0, 1.6, Z1)[0]} cy={P(0, 1.9, Z1)[1]} r={260} fill="url(#gl)" opacity={0.8 + 0.12 * wave(t, 1, 0.3)} />
        {(() => { const [cx, b] = P(0, 0, Z1), k = F / Z1; return <g><path d={`M${cx - 1.35 * k} ${b}V${b - 2.4 * k}A${1.35 * k} ${1.35 * k} 0 0 1 ${cx + 1.35 * k} ${b - 2.4 * k}V${b}Z`} fill="#8b7f70" /><path d={`M${cx - 1.15 * k} ${b}V${b - 2.4 * k}A${1.15 * k} ${1.15 * k} 0 0 1 ${cx + 1.15 * k} ${b - 2.4 * k}V${b}Z`} fill="url(#nb)" /><path d={`M${cx + 0.2 * k} ${b}V${b - 3.5 * k}A${1.15 * k} ${1.15 * k} 0 0 1 ${cx + 1.15 * k} ${b - 2.4 * k}V${b}Z`} fill="#d99a4c" opacity={0.5} />{[-0.75, -0.35, 0.05, 0.45, 0.8].map((x) => <path key={x} d={`M${cx + x * k} ${b}V${b - 3.2 * k}`} stroke="#fff6da" strokeWidth={2} opacity={0.45} />)}</g>; })()}
        {/* celah menegak dinding kanan + pancaran */}
        {SLIT.map((z) => <path key={z} d={poly([X, 0.2, z], [X, 4.7, z], [X, 4.7, z + 0.34], [X, 0.2, z + 0.34])} fill="#fff8e2" />)}
        <g clipPath="url(#cf)">
          {/* saf sejadah: jalur halus lantai */}
          {[3.2, 4.4, 5.6, 6.8, 8, 9.2, 10.4, 11.6].map((z, i) => <path key={z} d={poly([-X, 0, z], [X, 0, z], [X, 0, z + 0.9], [-X, 0, z + 0.9])} fill={i % 2 ? '#3f5a5c' : '#486668'} opacity={0.85} />)}
          {[3.2, 4.4, 5.6, 6.8, 8, 9.2, 10.4, 11.6].map((z) => <path key={z} d={poly([-X, 0, z + 0.8], [X, 0, z + 0.8], [X, 0, z + 0.84], [-X, 0, z + 0.84])} fill="#d9b46c" />)}
          {SLIT.map((z) => <path key={z} d={beamF(z, 0.34).fl} fill="url(#lt)" opacity={0.86} style={{mixBlendMode: 'soft-light'}} />)}{SLIT.map((z) => <path key={z} d={beamF(z, 0.34).fl} fill="url(#lt)" opacity={0.5} />)}
        </g>
        {/* cahaya memanjat dinding kiri bila sudut rendah */}
        <g clipPath="url(#cw)">{SLIT.map((z) => { const kx = sx * 1.35 / 4.6, y0 = Math.max(0, 0), top = 4.7 - (2 * X) / kx, dz = ((2 * X) / kx) * (sz * 1.4 / 4.6); return top > 0 && <path key={z} d={poly([-X, y0, z + dz], [-X, top, z + dz], [-X, top, z + dz + 0.34], [-X, y0, z + dz + 0.34])} fill="#ffdf9f" opacity={0.8} />; })}</g>
        {/* isipadu pancaran */}
        {SLIT.map((z, i) => { const b = beamF(z, 0.34).b, bx = Math.max(-X, b[0]), yy = bx === -X ? 4.7 - (2 * X) / (sx * 1.35 / 4.6) : 0; return <path key={i} d={poly([X, 4.7, z + 0.17], [X, 0.25, z + 0.17], [X - 0.25 * sx * 1.35 / 4.6, 0, z + 0.17], [bx, 0, z + b[1]], [bx, Math.max(0, yy), z + b[1]])} fill="url(#bm)" opacity={0.42} />; })}
        {/* tiang papak kiri */}
        {COL.slice().reverse().map((z) => <g key={z}><path d={poly([-3.5, 0, z], [-3.05, 0, z], [-3.05, Y, z], [-3.5, Y, z])} fill="#b3aca3" /><path d={poly([-3.05, 0, z], [-3.05, 0, z + 0.9], [-3.05, Y, z + 0.9], [-3.05, Y, z])} fill="#d9cbb4" /><path d={poly([-3.05, 0, z], [-3.05, 0, z + 0.9], [-3.05, 2.2 + s * 1.1, z + 0.9], [-3.05, 2.2 + s * 1.1, z])} fill="#ffdc9c" opacity={0.75} /><path d={poly([-3.5, 0, z], [-3.05, 0, z], [-4.9, 0, z + 0.9], [-5.3, 0, z + 0.9])} fill="#2c2825" opacity={0.42} /></g>)}
        {/* cincin lampu tergantung */}
        {(() => { const [cx, cy] = P(0.4, 3.7, 6.5), k = F / 6.5, a = 1.2 * wave(t, 2); return <g transform={`rotate(${a} ${cx} ${P(0, Y, 6.5)[1]})`}><path d={`M${cx - 1.5 * k} ${cy}L${cx} ${P(0, Y, 6.5)[1]}L${cx + 1.5 * k} ${cy}`} stroke="#2c2825" strokeWidth={2} fill="none" /><ellipse cx={cx} cy={cy} rx={1.55 * k} ry={0.36 * k} fill="none" stroke="#2c2825" strokeWidth={13} /><ellipse cx={cx} cy={cy + 3} rx={1.55 * k} ry={0.36 * k} fill="none" stroke="#ffe7b4" strokeWidth={5} /></g>; })()}
        {/* rehal di depan */}
        {DU.map((d, i) => <circle key={i} cx={620 + d.x * 1240 + 26 * wave(t, 1, d.p)} cy={120 + d.y * 780 + 20 * wave(t, d.k, d.p + 0.3)} r={d.s} fill="#fff1cf" opacity={0.4 + 0.35 * wave(t, 2, d.p * 3)} />)}
        {NO.map((n, i) => <circle key={i} cx={n[0]} cy={n[1]} r={n[2]} fill={n[3] > 0.5 ? '#fff' : '#1d1a18'} opacity={0.06} />)}
      </svg>
    </AbsoluteFill>
  );
};
