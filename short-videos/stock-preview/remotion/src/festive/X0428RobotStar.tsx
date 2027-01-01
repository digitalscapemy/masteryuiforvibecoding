import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const ss = (a: number, b: number, v: number) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };
const mod = (v: number, m = 1) => ((v % m) + m) % m;
const rng = (seed: number, n: number, fn: (r: () => number, i: number) => any): any[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => fn(r, i)); };
const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const mix = (a: string, b: string, k: number) => { const p = (c: string, i: number) => c.length < 5 ? parseInt(c[1 + i] + c[1 + i], 16) : parseInt(c.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), clamp(k))).toString(16).padStart(2, '0')).join(''); };
const f1 = (n: number) => Math.round(n * 100) / 100;
const poly = (p: number[][], close = true) => 'M' + p.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L') + (close ? 'Z' : '');
const star = (x: number, y: number, r: number, n = 5, k = 0.42, a = -90) => poly(ar(n * 2, (i) => { const q = ((a + (i * 180) / n) * Math.PI) / 180, R = i % 2 ? r * k : r; return [x + Math.cos(q) * R, y + Math.sin(q) * R]; }));
const Svg: React.FC<{bg?: string; children?: React.ReactNode}> = ({bg, children}) => (
  <AbsoluteFill style={{background: bg}}>
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs>
        <radialGradient id="hi" cx="0.34" cy="0.28" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.85" /><stop offset="0.25" stopColor="#fff" stopOpacity="0.3" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
        <radialGradient id="sh" cx="0.4" cy="0.35" r="0.68"><stop offset="0.35" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0a0620" stopOpacity="0.55" /></radialGradient>
        <radialGradient id="sd"><stop offset="0" stopColor="#05030f" stopOpacity="0.55" /><stop offset="0.6" stopColor="#05030f" stopOpacity="0.22" /><stop offset="1" stopColor="#05030f" stopOpacity="0" /></radialGradient>
      </defs>
      {children}
    </svg>
  </AbsoluteFill>
);
const Glow: React.FC<{x: number; y: number; r: number; c: string; o?: number; ry?: number}> = ({x, y, r, c, o = 1, ry}) => <g opacity={o}><radialGradient id={'g' + c.slice(1)}><stop offset="0" stopColor={c} stopOpacity="0.95" /><stop offset="0.18" stopColor={c} stopOpacity="0.55" /><stop offset="0.5" stopColor={c} stopOpacity="0.16" /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#g${c.slice(1)})`} /></g>;

export const X0428RobotStar: React.FC = () => {
  const t = useT(), k = ss(0.06, 0.34, t) * (1 - ss(0.62, 0.92, t)), on = ss(0.35, 0.42, t) * (1 - ss(0.56, 0.62, t)), held = true, ext = lerp(40, 420, k), TX = 1380, rx = lerp(900, 1010, ss(0, 0.2, t) * (1 - ss(0.75, 1, t))), hy = 690 - ext, tilt = lerp(4, 16, k) + wave(t, 2) * 2, bl = pulse(t, 0.2, 0.012) + pulse(t, 0.8, 0.012), armA = lerp(30, -32, k);
  const hx = rx + 30 + k * 16, sx = lerp(rx + 210, TX, k), sy = lerp(640, 176, k);
  return (
    <Svg bg="#bfe8d6">
      <rect width={W} height={H} fill="#c6ecdb" /><rect x={0} y={880} width={W} height={200} fill="#8fd0b8" /><rect y={872} width={W} height={10} fill="#fff" opacity={0.6} />
      <rect x={170} y={170} width={430} height={430} rx={215} fill="#fff" /><rect x={190} y={190} width={390} height={390} rx={195} fill="#4f7fb8" /><clipPath id="wi"><rect x={190} y={190} width={390} height={390} rx={195} /></clipPath><g clipPath="url(#wi)"><circle cx={470} cy={290} r={46} fill="#fff3c4" /><path d="M150 520L300 380L420 500L520 420L640 540V600H150Z" fill="#e9f4ff" />{rng(4, 32, (r, i) => <circle key={i} cx={f1(190 + r() * 390 + wave(t, 1, r()) * 10)} cy={f1(180 + mod(r() + t * (1 + i % 2)) * 410)} r={f1(3 + r() * 5)} fill="#fff" />)}</g><path d="M385 190V580M190 385H580" stroke="#fff" strokeWidth={14} />
      <ellipse cx={TX} cy={930} rx={250} ry={26} fill="#5fae94" opacity={0.6} /><path d={`M${TX - 62} 830H${TX + 62}L${TX + 48} 930H${TX - 48}Z`} fill="#e7474e" /><path d={`M${TX} 830H${TX + 62}L${TX + 48} 930H${TX}Z`} fill="#bf3240" />
      {[[850, 230, 250], [700, 190, 230], [560, 150, 210], [430, 108, 190]].map(([y, w, h], i) => <g key={i}><path d={`M${TX} ${y - h}L${TX + w} ${y - 14}Q${TX + w} ${y} ${TX + w - 18} ${y}H${TX - w + 18}Q${TX - w} ${y} ${TX - w} ${y - 14}Z`} fill={i % 2 ? '#2f9d78' : '#27876a'} /><path d={`M${TX} ${y - h}L${TX + w} ${y - 14}Q${TX + w} ${y} ${TX + w - 18} ${y}H${TX}Z`} fill="#13584a" opacity={0.3} /></g>)}
      {rng(5, 22, (r, i) => { const y = 340 + (i / 22) * 480, w = (y - 240) * 0.34, x = TX + (r() - 0.5) * 1.7 * w, c = ['#ffcf4d', '#ff6a5f', '#fff', '#7fd1ff'][i % 4]; return <g key={i}><circle cx={f1(x)} cy={f1(y)} r={f1(30 + 10 * wave(t, 3, i * 0.2))} fill={c} opacity={f1(on * 0.28)} /><circle cx={f1(x)} cy={f1(y)} r={16} fill={mix(mix(c, '#1f6b56', 0.18), '#ffffff', on * 0.25)} /><circle cx={f1(x - 5)} cy={f1(y - 5)} r={4.5} fill="#fff" opacity={0.8} /></g>; })}
      <ellipse cx={rx} cy={930} rx={190} ry={22} fill="#5fae94" opacity={0.6} />
      {[-82, 82].map((x) => <g key={x} transform={`translate(${f1(rx + x)} 890) rotate(${f1((rx - 900) * 1.35)})`}><circle r={44} fill="#2b3a55" /><circle r={23} fill="#dfe8f5" />{ar(3, (i) => <rect key={i} x={-5} y={-22} width={10} height={44} fill="#8fa2bf" transform={`rotate(${i * 60})`} />)}</g>)}
      <rect x={f1(rx - 130)} y={660} width={260} height={210} rx={44} fill="#ff7b66" /><path d={`M${f1(rx + 20)} 660H${f1(rx + 86)}A44 44 0 0 1 ${f1(rx + 130)} 704V826A44 44 0 0 1 ${f1(rx + 86)} 870H${f1(rx + 20)}Z`} fill="#dd5650" /><rect x={f1(rx - 92)} y={710} width={122} height={84} rx={16} fill="#fff" /><path d={`M${f1(rx - 32)} 782C${f1(rx - 92)} 744 ${f1(rx - 62)} 712 ${f1(rx - 32)} 738C${f1(rx - 2)} 712 ${f1(rx + 28)} 744 ${f1(rx - 32)} 782Z`} fill="#ff5470" opacity={f1(0.6 + 0.4 * wave(t, 6))} />{[0, 1, 2].map((i) => <circle key={i} cx={f1(rx + 62)} cy={730 + i * 30} r={10} fill={['#ffe27a', '#8ff0c2', '#8fd0ff'][i]} opacity={wave(t, 3, i / 3) > 0 ? 1 : 0.4} />)}
      {ar(6, (i) => { const y0 = lerp(672, hy + 40, i / 6), y1 = lerp(672, hy + 40, (i + 1) / 6), x = lerp(rx, hx, (i + 0.5) / 6), w = 60 - i * 5; return <g key={i}><rect x={f1(x - w / 2)} y={f1(y1)} width={w} height={f1(y0 - y1 + 4)} fill={i % 2 ? '#9fb2cd' : '#c3d1e5'} /><rect x={f1(x - w / 2 - 4)} y={f1(y1 - 5)} width={w + 8} height={10} rx={5} fill="#6f84a4" /></g>; })}
      {(() => { const s0 = [rx + 116, 712], gx = sx - lerp(20, 84, k), gy = sy + lerp(50, 38, k), mx = (s0[0] + gx) / 2 + 50 * (1 - k) - k * 20, my = (s0[1] + gy) / 2 + 60 * (1 - k); return <g fill="none" strokeLinecap="round"><path d={`M${f1(s0[0])} ${s0[1]}Q${f1(mx)} ${f1(my)} ${f1(gx)} ${f1(gy)}`} stroke="#6f84a4" strokeWidth={28} /><path d={`M${f1(s0[0])} ${s0[1]}Q${f1(mx)} ${f1(my)} ${f1(gx)} ${f1(gy)}`} stroke="#c3d1e5" strokeWidth={18} strokeDasharray="12 9" /><path d={`M${f1(gx)} ${f1(gy)}l10 -34M${f1(gx)} ${f1(gy)}l38 -8`} stroke="#2b3a55" strokeWidth={15} /></g>; })()}
      <path d={`M${f1(rx - 118)} 712Q${f1(rx - 200)} ${f1(740 + armA)} ${f1(rx - 196)} ${f1(800 + armA * 1.6)}`} stroke="#6f84a4" strokeWidth={26} strokeLinecap="round" fill="none" />
      <g transform={`translate(${f1(hx)} ${f1(hy)}) rotate(${f1(-tilt * 0.4)})`}><path d="M0 -84V-130" stroke="#6f84a4" strokeWidth={10} /><circle cy={-140} r={17} fill="#ffd35c" /><rect x={-128} y={-84} width={256} height={160} rx={62} fill="#ff7b66" /><rect x={-104} y={-60} width={208} height={112} rx={46} fill="#24314d" />{[-44, 44].map((x) => <rect key={x} x={x - 20} y={f1(-28 + 22 * bl)} width={40} height={f1(Math.max(6, 48 * (1 - bl)))} rx={18} fill="#8ff0e0" />)}<path d={`M-20 ${30 - 4 * on}Q0 ${34 + 14 * on} 20 ${30 - 4 * on}`} stroke="#8ff0e0" strokeWidth={7} fill="none" strokeLinecap="round" />{[-138, 138].map((x) => <rect key={x} x={x - 14} y={-34} width={28} height={60} rx={12} fill="#dd5650" />)}</g>
      {held && <g><Glow x={sx} y={sy} r={lerp(90, 380, on)} c="#ffe48a" o={0.45 + 0.5 * on} />{on > 0.05 && ar(12, (i) => { const a = i * TAU / 12 + t * TAU / 12 * 2; return <path key={i} d={`M${f1(sx + Math.cos(a) * 92)} ${f1(sy + Math.sin(a) * 92)}L${f1(sx + Math.cos(a) * (92 + 60 * on))} ${f1(sy + Math.sin(a) * (92 + 60 * on))}`} stroke="#ffc93c" strokeWidth={9} strokeLinecap="round" opacity={f1(on)} />; })}<path d={star(sx, sy, 70, 5, 0.48, -90 + lerp(-30, 0, k))} fill="#ffc93c" stroke="#ffc93c" strokeWidth={12} strokeLinejoin="round" /><path d={star(sx - 4, sy - 4, 38, 5, 0.48, -90 + lerp(-30, 0, k))} fill="#fff0ad" /></g>}
    </Svg>
  );
};
