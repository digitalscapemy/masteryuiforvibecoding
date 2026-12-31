import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Makro bulu sayap itik kalis air: manik air bergolek sepanjang ranting bulu, membesar ketika menyerap titik kecil, kilau hijau biru beralih. */
const r = mulberry32(99);
/** Tangkai melintang dari kiri atas ke kanan bawah; u 0..1. */
const SH = (u: number): [number, number] => [-120 + u * 2160, 250 + u * 210 + 120 * Math.sin(u * 2.6)];
const slope = (u: number) => { const a = SH(u - 0.01), b = SH(u + 0.01); return Math.atan2(b[1] - a[1], b[0] - a[0]); };
type B = {u: number; s: 1 | -1; v: number; l: number};
const BARB: B[] = Array.from({length: 520}, (_, i): B => ({u: (i / 520) * 1.24 - 0.2, s: i % 2 ? 1 : -1, v: r(), l: 0.93 + r() * 0.12}));
/** Titik sepanjang barb: jarak q (px) dari tangkai. */
const bp = (u: number, s: number, q: number): [number, number] => { const p = SH(u), a = slope(u) + s * (0.72 + q / 2600), b = slope(u) + s * (0.72 + q / 1300); return [p[0] + Math.cos((a + b) / 2) * q, p[1] + Math.sin((a + b) / 2) * q]; };
const BD = BARB.map((b) => { const L = (b.s > 0 ? 1050 : 860) * b.l, p = [0, 0.33, 0.66, 1].map((k) => bp(b.u, b.s, L * k)); return `M${p[0].map((n) => n.toFixed(1)).join(' ')}C${p[1].map((n) => n.toFixed(1)).join(' ')} ${p[2].map((n) => n.toFixed(1)).join(' ')} ${p[3].map((n) => n.toFixed(1)).join(' ')}`; });
const BEAD = Array.from({length: 130}, () => { const s: 1 | -1 = r() > 0.3 ? 1 : -1; return {u: r() * 1.15 - 0.16, s, q: 40 + r() * (s > 0 ? 860 : 460), z: 4 + r() * r() * 26, ph: r()}; });
const ROLL = Array.from({length: 11}, (_, i) => ({u: -0.12 + i * 0.094 + r() * 0.03, z: 38 + r() * 30, ph: r(), k: 1 + (i % 2)}));
const mix = (a: number[], b: number[], u: number) => a.map((v, i) => Math.round(v + (b[i] - v) * u));
const PAL = [[8, 40, 58], [10, 92, 104], [28, 158, 128], [96, 206, 120], [40, 128, 190], [74, 74, 168], [8, 40, 58]];
const pal = (x: number) => { const u = (((x % 1) + 1) % 1) * (PAL.length - 1), i = Math.floor(u); return mix(PAL[i], PAL[i + 1], u - i); };

const Drop: React.FC<{x: number; y: number; z: number; a?: number; st?: number}> = ({x, y, z, a = 0, st = 1}) => (
  <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a})`}>
    <ellipse cx={z * 0.2} cy={z * 0.42} rx={z * 1.12 * st} ry={z * 0.86} fill="#02141c" opacity={0.45} transform={`rotate(${-a})`} />
    <g transform={`scale(${st} ${1 / Math.sqrt(st)})`}><circle r={z} fill="url(#dw)" /><circle r={z * 0.97} fill="none" stroke="#e6fff6" strokeWidth={Math.max(1, z * 0.05)} opacity={0.55} /></g>
    <g transform={`rotate(${-a})`}><path d={`M${-z * 0.5} ${z * 0.42}Q0 ${z * 0.98} ${z * 0.58} ${z * 0.34}Q${z * 0.1} ${z * 0.62} ${-z * 0.5} ${z * 0.42}Z`} fill="#d9fff0" opacity={0.8} /><ellipse cx={-z * 0.34} cy={-z * 0.42} rx={z * 0.3} ry={z * 0.17} fill="#fff" transform={`rotate(-32 ${-z * 0.34} ${-z * 0.42})`} opacity={0.95} /><circle cx={z * 0.1} cy={-z * 0.62} r={z * 0.07} fill="#fff" opacity={0.9} /></g>
  </g>
);

export const F099DropletFeather: React.FC = () => {
  const t = useT();
  const shaft = Array.from({length: 41}, (_, i) => SH(i / 34 - 0.1)), low = shaft.map((p) => `${p[0].toFixed(1)} ${(p[1] + 13).toFixed(1)}`), up = shaft.map((p) => `${p[0].toFixed(1)} ${(p[1] - 13).toFixed(1)}`);
  return (
    <AbsoluteFill style={{background: '#06222f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="dw" cx="0.42" cy="0.36" r="0.72"><stop offset="0" stopColor="#0a4a52" stopOpacity="0.72" /><stop offset="0.55" stopColor="#1f9a94" stopOpacity="0.45" /><stop offset="0.85" stopColor="#a5f5dc" stopOpacity="0.6" /><stop offset="1" stopColor="#f2fffa" stopOpacity="0.9" /></radialGradient>
          <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6e2" /><stop offset="0.5" stopColor="#d9c39a" /><stop offset="1" stopColor="#6b5638" /></linearGradient>
          <linearGradient id="lt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6fff8" stopOpacity="0.34" /><stop offset="0.4" stopColor="#e6fff8" stopOpacity="0" /><stop offset="1" stopColor="#020d14" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0.6" stopColor="#031019" stopOpacity="0" /><stop offset="1" stopColor="#031019" stopOpacity="0.72" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="#06222f" />
        {/* ranting bulu berkilau: warna beralih merentas bulu */}
        {BD.map((d, i) => { const b = BARB[i], c = pal(b.u * 1.1 + b.v * 0.08 - t + (b.s > 0 ? 0 : 0.18)), g = Math.pow(Math.max(0, wave(t, 2, -b.u * 1.3)), 3) * 0.3, k = (0.72 + b.v * 0.34) * (b.s > 0 ? 1 : 0.8); return <g key={i} fill="none"><path d={d} stroke={`rgb(${mix([0, 0, 0], c, 0.45 * k).join(',')})`} strokeWidth={13} /><path d={d} stroke={`rgb(${mix(c, [235, 255, 240], g).map((v) => Math.min(255, Math.round(v * k))).join(',')})`} strokeWidth={6.4} /><path d={d} stroke="#eafff6" strokeWidth={1.2} opacity={0.18 + g} transform="translate(-1 -2.4)" /></g>; })}
        {/* cangkuk halus melintang */}
        {Array.from({length: 26}, (_, k) => <path key={k} d={'M' + Array.from({length: 48}, (_, i) => bp(i / 40 - 0.18, 1, 34 + k * 40).map((n) => n.toFixed(1)).join(' ')).join('L')} stroke="#031a22" strokeWidth={2} strokeDasharray="2 5" opacity={0.4} fill="none" />)}
        <path d={'M' + low.join('L')} stroke="#021018" strokeWidth={34} opacity={0.45} fill="none" transform="translate(4 14)" /><path d={'M' + up.join('L') + 'L' + low.slice().reverse().join('L') + 'Z'} fill="url(#st)" /><path d={'M' + shaft.map((p) => `${p[0].toFixed(1)} ${(p[1] - 6).toFixed(1)}`).join('L')} stroke="#fffdf4" strokeWidth={5} opacity={0.8} fill="none" />
        {/* manik diam yang berdenyut halus */}
        {BEAD.map((b, i) => { const p = bp(b.u, b.s, b.q); return <Drop key={i} x={p[0]} y={p[1]} z={b.z * (1 + 0.05 * wave(t, 3, b.ph))} />; })}
        {/* manik bergolek ke bawah sepanjang barb: laju ikut kuasa dua, membesar */}
        {ROLL.map((b, i) => { const p = (t * b.k + b.ph) % 1, e = 0.28 * p + 0.72 * p * p, q = 20 + e * 1180, c = bp(b.u, 1, q), d = bp(b.u, 1, q + 8), a = (Math.atan2(d[1] - c[1], d[0] - c[0]) * 180) / Math.PI, z = b.z * Math.min(1, p * 9) * (0.72 + 0.5 * p + 0.05 * Math.sin(TAU * p * 9) * (1 - p)); return <g key={i}>{[1, 2, 3, 4].map((k) => { const w = Math.max(0, q - k * (34 + 90 * p)), s = bp(b.u, 1, w); return p > 0.12 && w > 20 ? <Drop key={k} x={s[0] + (k % 2 ? 4 : -4)} y={s[1]} z={(8 - k * 1.4) * Math.min(1, (p - 0.12) * 5)} /> : null; })}<Drop x={c[0]} y={c[1]} z={z} a={a} st={1 + 0.22 * p} /></g>; })}
        <rect width={W} height={H} fill="url(#lt)" /><rect width={W} height={H} fill="url(#bt)" />
      </svg>
    </AbsoluteFill>
  );
};
