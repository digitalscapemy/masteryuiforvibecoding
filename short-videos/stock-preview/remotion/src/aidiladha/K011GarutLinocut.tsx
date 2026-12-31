import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Cetakan lino biri-biri Garut dari depan: sinaran berputar, urat ukiran berdenyut, tanduk tebal berlingkar. */
type Pt = [number, number];
const f1 = (n: number) => n.toFixed(1);
/** Lengkung licin (Catmull-Rom) melalui titik. */
const curve = (p: Pt[], closed = true) => {
  const n = p.length, g = (i: number) => (closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f1(p[0][0])} ${f1(p[0][1])}`;
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`;
  }
  return closed ? d + 'Z' : d;
};
/** Tiub berlainan tebal sepanjang titik (kaki, leher, tanduk, ekor). */
const tube = (p: Pt[], w: number[]) => {
  const l: Pt[] = [], r: Pt[] = [];
  p.forEach(([x, y], i) => {
    const a = p[Math.max(0, i - 1)], b = p[Math.min(p.length - 1, i + 1)], q = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const nx = (-(b[1] - a[1]) / q) * w[i] / 2, ny = ((b[0] - a[0]) / q) * w[i] / 2;
    l.push([x + nx, y + ny]); r.unshift([x - nx, y - ny]);
  });
  return curve([...l, ...r]);
};
const K = '#191412', R1 = '#d8391f', CR = '#f4e6c8';
const cut = (x: number, y: number, a: number, l: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); return `M${f1(x)} ${f1(y)}Q${f1(x + c * l * 0.5 - s * w)} ${f1(y + s * l * 0.5 + c * w)} ${f1(x + c * l)} ${f1(y + s * l)}Q${f1(x + c * l * 0.5 + s * w)} ${f1(y + s * l * 0.5 - c * w)} ${f1(x)} ${f1(y)}Z`; };
const HORN = (i: number): Pt => { const a = -2.5 + i * 0.4, r = 232 - i * 10.2; return [262 + Math.cos(a) * r, -150 + Math.sin(a) * r]; };
const CHEST = (() => { const r = mulberry32(3), o: {x: number; y: number; a: number; l: number; w: number; p: number}[] = []; for (let j = 0; j < 12; j++) for (let i = 0; i < 26; i++) { const u = (i + (j % 2) / 2) / 25 - 0.5, y = 120 + j * 50, x = u * (520 + j * 58); if (Math.abs(x) < 120 && y < 330) continue; o.push({x, y: y + Math.abs(u) * 130, a: Math.PI / 2 + u * -1.4 + (r() - 0.5) * 0.3, l: 40 + r() * 20, w: 6 + r() * 4, p: r()}); } return o; })();
export const K011GarutLinocut: React.FC = () => {
  const t = useT(), rays = 28, rot = (t * 360 * 4) / rays, bob = wave(t, 2) * 5;
  const head: Pt[] = [[60, -250], [140, -190], [158, -90], [132, 40], [104, 170], [96, 262], [56, 312]];
  const mirror = [...head, ...[...head].reverse().map(([x, y]): Pt => [-x, y])];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="gr" width="260" height="260" patternUnits="userSpaceOnUse">{Array.from({length: 90}, (_, i) => <circle key={i} cx={(i * 83) % 260} cy={(i * 149) % 260} r={0.8 + (i % 4) * 0.5} fill={CR} opacity={0.55} />)}</pattern><clipPath id="hc"><path d={curve(mirror)} /></clipPath></defs>
        <rect width={W} height={H} fill={CR} />
        <g transform={`translate(960 520) rotate(${rot})`}>{Array.from({length: rays}, (_, i) => { const a = (i / rays) * TAU, w = 0.062; const p = (q: number, r: number) => `${f1(Math.cos(q) * r)} ${f1(Math.sin(q) * r)}`; return <g key={i}><path d={`M${p(a - w * 0.5, 330)}L${p(a - w, 1300)}L${p(a + w, 1300)}L${p(a + w * 0.5, 330)}Z`} fill={R1} />{[0, 1, 2, 3].map((k) => <path key={k} d={cut(Math.cos(a + (k - 1.5) * 0.02) * (520 + k * 90), Math.sin(a + (k - 1.5) * 0.02) * (520 + k * 90), a, 120, 3.5)} fill={CR} />)}</g>; })}</g>
        <circle cx={960} cy={520} r={432 + 6 * wave(t, 2)} fill={R1} /><circle cx={960} cy={520} r={408} fill="none" stroke={CR} strokeWidth={7} strokeDasharray={`${(TAU * 408) / 60 - 14} 14`} strokeDashoffset={((t * TAU * 408) / 60) * 6} />
        {/* badan */}
        <g transform={`translate(960 ${560 + bob * 0.4})`}>
          <path d={`M-120 60C-300 130 -390 320 -430 640H430C390 320 300 130 120 60Z`} fill={K} />
          {CHEST.map((c, i) => <path key={i} d={cut(c.x, c.y, c.a + 0.12 * wave(t, 2, c.x / 900 + c.y / 700), c.l * (0.85 + 0.3 * wave(t, 2, c.y / 500 + c.p * 0.2)), c.w)} fill={CR} />)}
        </g>
        <g transform={`translate(960 ${480 + bob}) rotate(${wave(t, 1) * 1.6})`}>
          {[-1, 1].map((s) => (
            <g key={s} transform={`scale(${s} 1)`}>
              <path d={tube(Array.from({length: 19}, (_, i) => HORN(i)), Array.from({length: 19}, (_, i) => 150 - i * 7.4))} fill={K} stroke={CR} strokeWidth={9} />
              {Array.from({length: 40}, (_, i) => { const k = i * 0.44 + 0.5, [x, y] = HORN(k), a = -2.5 + k * 0.4, w = 56 - k * 2.9; return <path key={i} d={cut(x - Math.cos(a) * w * 0.85, y - Math.sin(a) * w * 0.85, a + 0.22, w * (1.35 + 0.16 * wave(t, 2, -i / 20)), 7 - k * 0.2)} fill={i % 4 === 0 ? R1 : CR} />; })}
              <g transform={`rotate(${wave(t, 3, s * 0.1) * 7} 130 -40)`}><path d={curve([[120, -70], [210, -50], [286, 14], [220, 34], [136, 0]])} fill={K} stroke={CR} strokeWidth={7} /><path d={curve([[156, -44], [214, -28], [252, 6], [206, 10], [160, -14]])} fill={R1} /></g>
            </g>
          ))}
          <path d={curve(mirror)} fill={K} stroke={CR} strokeWidth={9} />
          <g clipPath="url(#hc)">
            <path d="M-34 -240L34 -240L52 60L30 200H-30L-52 60Z" fill={CR} />
            {Array.from({length: 26}, (_, i) => { const y = -226 + i * 16; return <g key={i}>{[-1, 1].map((s) => <path key={s} d={cut(s * 60, y, s > 0 ? 0.5 : Math.PI - 0.5, 62 + 10 * wave(t, 2, i / 13), 4)} fill={CR} />)}{i < 25 && <path d={cut(-24 + (i % 3) * 10, y, 0.15, 26, 2.4)} fill={K} />}</g>; })}
            <path d="M-110 210C-60 180 60 180 110 210V340H-110Z" fill={R1} /><path d="M-14 250Q0 300 0 316M14 250Q0 300 0 316" stroke={K} strokeWidth={8} fill="none" /><path d="M-60 236q18 -16 36 6M60 236q-18 -16 -36 6" stroke={K} strokeWidth={13} fill="none" strokeLinecap="round" />
          </g>
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 104} -76)`}><path d="M-34 0Q0 -34 34 0Q0 26 -34 0Z" fill={CR} stroke={K} strokeWidth={5} /><circle r={14} cx={wave(t, 1) * 4} fill={K} /><circle cx={5 + wave(t, 1) * 4} cy={-5} r={4} fill={CR} /></g>)}
          {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={cut(i * 20, -262, Math.PI / 2 + i * 0.12, 96 - Math.abs(i) * 10 + 8 * wave(t, 3, i * 0.1), 13)} fill={K} stroke={CR} strokeWidth={4} />)}
        </g>
        {/* rumput ukiran bawah */}
        {Array.from({length: 48}, (_, i) => { const x = i * 41 + 4, l = 90 + ((i * 37) % 70) - Math.abs(i - 24) * -2.4; return <path key={i} d={cut(x, 1100, -Math.PI / 2 + 0.16 * wave(t, 2, i / 14) + ((i % 5) - 2) * 0.08, l, 16)} fill={i % 3 ? K : R1} stroke={CR} strokeWidth={4} />; })}
        <rect width={W} height={H} fill="url(#gr)" />
      </svg>
    </AbsoluteFill>
  );
};
