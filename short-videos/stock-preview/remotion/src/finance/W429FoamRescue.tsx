import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik glossy: pemadam api menyembur buih memadam carta bar yang terbakar. */
const S = (x: number) => 1 / (1 + Math.exp(-x));
const OX = 1260, OY = 600, U = 62;
const P = (x: number, y: number, z = 0): [number, number] => [OX + (x - y) * U * 0.87, OY + (x + y) * U * 0.5 - z * U];
const pl = (...p: [number, number][]) => 'M' + p.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const Bar: React.FC<{x: number; y: number; h: number; c: string[]; s?: number}> = ({x, y, h, c, s = 1.2}) => <g><path d={pl(P(x, y + s), P(x + s, y + s), P(x + s, y + s, h), P(x, y + s, h))} fill={c[1]} /><path d={pl(P(x + s, y), P(x + s, y + s), P(x + s, y + s, h), P(x + s, y, h))} fill={c[2]} /><path d={pl(P(x, y, h), P(x + s, y, h), P(x + s, y + s, h), P(x, y + s, h))} fill={c[0]} /><path d={`M${P(x + 0.12, y + s, h - 0.2)}L${P(x + 0.12, y + s, 0.2)}`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.35} /></g>;
const BARS = [{x: -3.2, y: -1, h: 4.6}, {x: -1.5, y: -1, h: 3.5}, {x: 0.2, y: -1, h: 2.5}, {x: 1.9, y: -1, h: 1.5}];
const FOAM = (() => { const r = mulberry32(6); return Array.from({length: 74}, () => ({b: Math.floor(r() * 4), u: r(), v: r(), s: 15 + r() * 26, d: r()})); })();
const JET = (() => { const r = mulberry32(7); return Array.from({length: 60}, () => ({p: r(), a: r() - 0.5, s: 8 + r() * 15, g: r()})); })();
const fl = (x: number, y: number, h: number, w: number, k: number) => `M${x - w} ${y}C${x - w * 1.2} ${y - h * 0.4} ${x - w * 0.3 + k} ${y - h * 0.5} ${x + k * 1.6} ${y - h}C${x + w * 0.4 + k} ${y - h * 0.55} ${x + w * 1.3} ${y - h * 0.4} ${x + w} ${y}Q${x} ${y + w * 0.5} ${x - w} ${y}Z`;
export const W429FoamRescue: React.FC = () => {
  const t = useT(), on = S((t - 0.2) * 70) * (1 - S((t - 0.68) * 60)), sweep = Math.min(1, Math.max(0, (t - 0.22) / 0.42));
  const fire = (i: number) => (1 - S((t - 0.28 - (3 - i) * 0.095) * 45)) + S((t - 0.9 - i * 0.012) * 90), foamO = (i: number) => S((t - 0.26 - (3 - i) * 0.095) * 40) * (1 - S((t - 0.86) * 60));
  const rec = on * (wave(t, 30) * 1.6 + 6), tgt = 3 - 3 * sweep, tb = BARS[Math.round(tgt)], tx = P(1.9 - 1.7 * 3 * sweep + 0.6, -0.4, 2 + 2.6 * sweep);
  const BS = P(-0.8, 6), nx = BS[0] + 200 - rec * 0.6 + 96, ny = BS[1] - 395 + 70; void tb;
  return (
    <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1fa3a3" /><stop offset="1" stopColor="#0c5a68" /></linearGradient><linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#ff7a66" /><stop offset="0.25" stopColor="#ffb3a3" /><stop offset="0.4" stopColor="#ef3b34" /><stop offset="1" stopColor="#8e1420" /></linearGradient><linearGradient id="gy" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8b95a5" /><stop offset="0.35" stopColor="#f4f7fa" /><stop offset="1" stopColor="#535e70" /></linearGradient><radialGradient id="fo" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#fff" /><stop offset="0.65" stopColor="#eef7f8" /><stop offset="1" stopColor="#b8d6da" /></radialGradient><radialGradient id="gl"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.7" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient></defs>
      <g><rect width={W} height={H} fill="url(#bg)" />
        <path d={pl(P(-5, -4, -0.7), P(7, -4, -0.7), P(7, 7.4, -0.7), P(-5, 7.4, -0.7))} fill="#05323c" opacity={0.4} transform="translate(0 40)" />
        <path d={pl(P(-5, 7.4), P(7, 7.4), P(7, 7.4, -0.6), P(-5, 7.4, -0.6))} fill="#a9c9cc" /><path d={pl(P(7, -4), P(7, 7.4), P(7, 7.4, -0.6), P(7, -4, -0.6))} fill="#7aa3aa" /><path d={pl(P(-5, -4), P(7, -4), P(7, 7.4), P(-5, 7.4))} fill="#eef7f6" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${P(-4 + i, -4)}L${P(-4 + i, 7.4)}M${P(-5, -3 + i)}L${P(7, -3 + i)}`} stroke="#cfe3e4" strokeWidth={2.5} />)}
        {BARS.map((b, i) => { const [x, y] = P(b.x + 0.6, b.y + 0.6); return <ellipse key={i} cx={x} cy={y} rx={200} ry={90} fill="url(#gl)" opacity={fire(i) * (0.6 + 0.2 * wave(t, 9, i * 0.2))} />; })}
        {BARS.map((b, i) => { const f = fire(i), top = P(b.x + 0.6, b.y + 0.6, b.h), fo = foamO(i); const c = [`rgb(${255 - 130 * fo},${110 + 90 * fo},${80 + 90 * fo})`, `rgb(${216 - 150 * fo},${60 + 100 * fo},${50 + 90 * fo})`, `rgb(${140 - 100 * fo},${26 + 84 * fo},${34 + 80 * fo})`]; return <g key={i}><Bar {...b} c={c} />
          {f > 0.02 && [-0.34, 0.34, 0].map((o, k) => { const h = (150 + 60 * wave(t, 7 + k * 2, i * 0.3 + k * 0.4)) * f, w = 34 * f, kx = wave(t, 5 + k, i * 0.2 + k * 0.3) * 14; return <g key={k}><path d={fl(top[0] + o * 90, top[1] + 12, h * 1.15, w * 1.25, kx)} fill="#ff5a1f" /><path d={fl(top[0] + o * 90, top[1] + 12, h * 0.75, w * 0.85, kx)} fill="#ffb02e" /><path d={fl(top[0] + o * 90, top[1] + 12, h * 0.42, w * 0.5, kx)} fill="#fff1a8" /></g>; })}
          {[0, 1].map((k) => { const u = (t * 4 + k / 2 + i * 0.23) % 1; return <circle key={k} cx={top[0] + u * 50} cy={top[1] - 130 - u * 170} r={(16 + u * 40)} fill="#0a3b45" opacity={0.35 * f * Math.sin(Math.PI * u)} />; })}
          {FOAM.filter((q) => q.b === i).map((q, k) => { const fr = q.u < 0.45, p = q.u < 0.45 ? P(b.x + q.v * 1.2, b.y + 1.2, b.h - q.u * 3.2 * Math.min(1, b.h / 3)) : q.u < 0.7 ? P(b.x + 1.2, b.y + q.v * 1.2, b.h - (q.u - 0.45) * 3) : P(b.x + q.v * 1.2, b.y + q.d * 1.2, b.h); const s = q.s * Math.min(1, Math.max(0, fo * 1.6 - q.d * 0.6)); return s > 1 ? <circle key={k} cx={p[0]} cy={p[1] + (fr ? 6 * fo : 0)} r={s * (1 + 0.05 * wave(t, 3, q.d))} fill="url(#fo)" /> : null; })}</g>; })}
        {/* semburan */}
        {JET.map((q, i) => { const u = (t * 9 + q.p) % 1, x = nx - 96 + (tx[0] - nx + 96) * u + q.a * 110 * u, y = ny - 70 + (tx[1] - ny + 70) * u - Math.sin(Math.PI * u) * 110 + q.a * 80 * u; return <circle key={i} cx={x} cy={y} r={q.s * (0.5 + 1.5 * u) * on} fill={q.g > 0.3 ? '#fff' : '#d9eef0'} opacity={0.95 - 0.35 * u} />; })}
        {/* pemadam */}
        <g transform={`translate(${BS[0] - rec} ${BS[1] - 200}) scale(-0.85 0.85)`}><ellipse cx={26} cy={236} rx={150} ry={40} fill="#0a4a55" opacity={0.35} /><path d="M-86 -60C-86 -110 86 -110 86 -60V200C86 240 -86 240 -86 200Z" fill="url(#rd)" /><path d="M-86 -30C-86 0 86 0 86 -30V-12C86 18 -86 18 -86 -12Z" fill="#fff" opacity={0.9} /><path d="M-58 -50V190" stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={0.45} /><path d="M-86 184C-86 226 86 226 86 184V204C86 244 -86 244 -86 204Z" fill="#6d0f1a" />
          <g transform="translate(6 86)"><circle r={42} fill="#fff" /><path d="M0 -30C24 -6 26 6 18 20C12 30 -12 30 -18 20C-26 6 -10 0 0 -30Z" fill="#ff7a2e" /><path d="M0 -4C10 8 10 14 6 20C2 24 -4 24 -8 18C-10 10 -4 6 0 -4Z" fill="#ffd34a" /></g>
          <path d="M-28 -96H28V-134H-28Z" fill="url(#gy)" /><path d="M-40 -134H60V-160H-40Z" fill="#2a3140" /><path d={`M20 -160L126 ${-184 + 14 * on}V${-164 + 14 * on}L20 -146Z`} fill="#3b4457" /><path d="M20 -140L120 -128V-110L20 -124Z" fill="#2a3140" /><circle cx={-52} cy={-118} r={24} fill="url(#gy)" /><circle cx={-52} cy={-118} r={17} fill="#fff" /><path d="M-52 -118L-42 -130" stroke="#ef3b34" strokeWidth={5} strokeLinecap="round" />
          <path d="M-36 -146C-140 -190 -190 -90 -140 0C-130 24 -110 30 -96 20" stroke="#1c2230" strokeWidth={0} fill="none" /><path d={`M-36 -148C-80 -190 -120 -200 -176 -222`} stroke="#1c2230" strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M-160 -238L-216 -262L-228 -226L-172 -204Z" fill="#1c2230" /><path d="M-60 -174C-90 -190 -120 -200 -150 -212" stroke="#5a657a" strokeWidth={5} fill="none" strokeLinecap="round" /></g>
      </g><path d="" strokeWidth={TAU} />
    </svg></AbsoluteFill>
  );
};
