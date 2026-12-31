import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ombak gergasi menggulung dan dhow, gaya cetak blok kayu. */
type P = [number, number];
const cat = (p: P[], u: number): P => { const n = p.length - 1, x = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(x), f = x - i, g = (k: number) => p[Math.min(n, Math.max(0, k))], [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
  return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)) as P; };
const NAVY = '#17355f', INK = '#10233f', CREAM = '#f6ecd4';
export const M308DhowGreatWave: React.FC = () => {
  const t = useT(), c = wave(t, 1), c2 = wave(t, 1, 0.2), r = mulberry32(14);
  const mv = (p: P, k: number): P => [p[0] + c * 26 * k + c2 * 8, p[1] - c * 22 * k];
  const out: P[] = ([[-80, 760], [60, 560], [220, 350], [430, 180], [660, 112], [860, 150], [980, 270], [1010, 400]] as P[]).map((p, i) => mv(p, (i / 7) * 1.5));
  const inn: P[] = ([[-80, 1120], [240, 1000], [420, 860], [520, 690], [590, 540], [700, 430], [840, 390], [1010, 400]] as P[]).map((p, i) => mv(p, (i / 7) * 1.5));
  const at = (u: number, v: number): P => { const a = cat(out, u), b = cat(inn, u); return [a[0] + (b[0] - a[0]) * v, a[1] + (b[1] - a[1]) * v]; };
  const line = (v: number, a = 0, b = 1) => Array.from({length: 41}, (_, i) => at(a + ((b - a) * i) / 40, v).map((q) => q.toFixed(1)).join(' ')).join('L');
  const body = `M${line(0)}L${Array.from({length: 41}, (_, i) => at(1 - i / 40, 1).map((q) => q.toFixed(1)).join(' ')).join('L')}Z`;
  const band = (y: number, amp: number, len: number, k: number, dir: number) => { let d = `M-20 ${H + 20}`; for (let x = -20; x <= W + 20; x += 12) { const q = x / len - dir * k * t; d += `L${x} ${(y - amp * Math.abs(Math.sin(Math.PI * q)) ** 1.6 + amp * 0.5 * Math.sin(TAU * (x / 1920 + t))).toFixed(1)}`; } return d + `L${W + 20} ${H + 20}Z`; };
  const foam = Array.from({length: 44}, (_, i) => ({u: 0.36 + (i / 43) * 0.64, s: 14 + r() * 22, o: r()}));
  const bx = 1420, by = 730 - c2 * 40, tilt = wave(t, 1, 0.45) * 9 - 3;
  return (
    <AbsoluteFill style={{background: CREAM}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fa6a4" /><stop offset="0.3" stopColor="#dfd4b4" /><stop offset="0.7" stopColor={CREAM} /></linearGradient>
          <filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.42" numOctaves="2" seed="4" /><feColorMatrix values="0 0 0 0 0.2  0 0 0 0 0.12  0 0 0 0 0.05  0 0 0 1.1 -0.42" /></filter>
        </defs>
        <rect width={W} height={H} fill="url(#s)" />
        <circle cx={1500} cy={250} r={96} fill="#d9583b" />
        {[[1180, 190, 300], [1600, 330, 340], [1330, 380, 220]].map(([x, y, w], i) => <g key={i} transform={`translate(${wave(t, 1, i * 0.3) * 26} 0)`} fill={CREAM} stroke={INK} strokeWidth={3}><path d={`M${x} ${y}h${w}a17 17 0 0 1 0 34h-${w * 0.3}a13 13 0 0 0 0 26h-${w * 0.5}a14 14 0 0 1 0 -28h-${w * 0.2}a16 16 0 0 1 0 -32Z`} /></g>)}
        {/* gunung jauh */}
        <path d="M1020 700L1230 560L1300 590L1420 520L1560 610L1650 580L1940 720V800H1020Z" fill="#8fa6a4" stroke={INK} strokeWidth={3} /><path d="M1230 560L1260 640L1300 590M1420 520L1440 620L1500 572M1650 580L1690 660" stroke={INK} strokeWidth={3} fill="none" opacity={0.6} />
        <path d={band(720, 34, 160, 1, 1)} fill="#6f97a5" stroke={INK} strokeWidth={4} /><path d={band(770, 46, 240, 1, -1)} fill="#3f6f91" stroke={INK} strokeWidth={4} />
        {/* dhow */}
        <g transform={`translate(${bx} ${by}) rotate(${tilt})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
          <path d="M-30 -10L-6 -330L8 -330L14 -10Z" fill="#8a5a36" />
          <path d={`M-186 -96L150 -430C${120 + c * 16} -300 ${150 + c * 20} -170 170 -64C60 -50 -80 -60 -186 -96Z`} fill="#fbf3df" />
          {[0.25, 0.45, 0.65, 0.83].map((u) => <path key={u} d={`M${-186 + 336 * u} ${-96 - 334 * u}Q${-110 + 270 * u + c * 9} ${-70 - 140 * u} ${-186 + 356 * u} ${-92 + 28 * u}`} stroke="#b9ab88" strokeWidth={3.5} fill="none" />)}
          <path d="M-204 -78L164 -446" stroke="#5c3a24" strokeWidth={11} /><path d={`M150 -430q40 ${-14 + c2 * 14} 84 ${c2 * 16}q-34 16 -84 20Z`} fill="#d9583b" />
          <path d="M-262 -58C-190 -20 120 -20 206 -96L236 -92C222 0 150 60 40 66H-110C-190 60 -240 10 -262 -58Z" fill="#a5653a" /><path d="M-250 -30C-180 8 130 4 226 -58" fill="none" stroke="#f0c987" strokeWidth={9} /><path d="M-232 0C-160 34 120 32 206 -20M-200 32C-130 52 90 52 160 20" fill="none" strokeWidth={3} />
          <path d="M170 -84h52v-34h-46Z" fill="#17355f" />{[-120, -60, 0, 60].map((x) => <rect key={x} x={x} y={-22} width={18} height={14} fill="#f0c987" strokeWidth={3} />)}
        </g>
        <path d={band(850, 60, 320, 1, 1)} fill="#2d5b85" stroke={INK} strokeWidth={5} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={band(884 + i * 15, 60 - i * 5, 320, 1, 1).replace(/L\d+ \d+Z$/, '').replace(/^M-20 \d+L/, 'M')} fill="none" stroke="#a9c9cf" strokeWidth={3} opacity={0.6 - i * 0.06} />)}
        {/* ombak besar */}
        <path d={body} fill={NAVY} stroke={INK} strokeWidth={8} />
        {[0.14, 0.27, 0.4, 0.53, 0.66, 0.79, 0.9].map((v, i) => { const wd = i % 2 ? 24 : 11; return <path key={v} d={`M${line(v, 0, 0.97 - i * 0.012)}`} fill="none" stroke={i % 2 ? '#4f86a8' : '#cfe0da'} strokeWidth={wd} strokeLinecap="round" strokeDasharray={i % 2 ? undefined : '240 26 90 34'} strokeDashoffset={-390 * t} />; })}
        {/* buih */}
        {[1, 0].map((o) => foam.map((f, i) => { const [x, y] = at(f.u, 0.02 + f.o * 0.05), e = o ? 5 : 0; return <circle key={`${o}${i}`} cx={x} cy={y} r={f.s * (0.75 + f.u * 0.75) + e + wave(t, 2, i * 0.13) * 3} fill={o ? INK : CREAM} />; }))}
        {foam.filter((_, i) => i % 2 === 0 && i > 8).map((f, i) => { const [x, y] = at(f.u, 0.06), l = 58 + 64 * f.u + wave(t, 2, i * 0.09) * 12, a = 96 - f.u * 34 + (f.o - 0.5) * 40; return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d={`M-10 -19C${l * 0.4} -22 ${l * 0.8} -10 ${l} 16C${l * 0.86} 12 ${l * 0.72} 10 ${l * 0.62} 14C${l * 0.72} 22 ${l * 0.7} 32 ${l * 0.62} 40C${l * 0.52} 24 ${l * 0.3} 18 -10 19Z`} fill={CREAM} stroke={INK} strokeWidth={4} /></g>); })}
        {foam.map((f, i) => { const [x, y] = at(f.u, 0.03 + f.o * 0.05); return <circle key={i} cx={x} cy={y} r={f.s * 0.62} fill={CREAM} />; })}
        {Array.from({length: 40}, (_, i) => { const u = (i * 0.618 + t * (1 + (i % 2))) % 1, x = 900 + (i % 10) * 26 + u * 170 + c * 30, y = 250 + ((i * 37) % 90) + u * u * 470; return <circle key={i} cx={x} cy={y} r={(4 + (i % 4) * 2.4) * Math.sin(u * Math.PI)} fill={CREAM} stroke={INK} strokeWidth={2} />; })}
        <path d={band(980, 74, 384, 1, -1)} fill={NAVY} stroke={INK} strokeWidth={6} />
        {[0, 1, 2].map((i) => <path key={i} d={band(1012 + i * 24, 66 - i * 6, 384, 1, -1).replace(/L\d+ \d+Z$/, '').replace(/^M-20 \d+L/, 'M')} fill="none" stroke={i % 2 ? '#4f86a8' : '#cfe0da'} strokeWidth={i % 2 ? 10 : 5} />)}
        <rect width={W} height={H} filter="url(#gr)" opacity={0.28} />
        <rect x={14} y={14} width={W - 28} height={H - 28} fill="none" stroke={CREAM} strokeWidth={30} /><rect x={30} y={30} width={W - 60} height={H - 60} fill="none" stroke={INK} strokeWidth={4} />
      </svg>
    </AbsoluteFill>
  );
};
