// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const pl = (P: number[][], z = 1) => 'M' + P.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const rg = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const pol = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
const LG: React.FC<{id: string; s: any[][]; h?: boolean; u?: number[]}> = ({id, s, h, u}) => <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0, y1: 0, x2: h ? 1 : 0, y2: h ? 0 : 1})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</linearGradient>;
const RG: React.FC<{id: string; s: any[][]; c?: number[]; u?: number[]}> = ({id, s, c = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', cx: u[0], cy: u[1], r: u[2]} : {cx: c[0], cy: c[1], r: c[2]})}>{s.map((q, i) => <stop key={i} offset={q[0]} stopColor={q[1]} stopOpacity={q[2] ?? 1} />)}</radialGradient>;
const hs = (x: number, y: number) => { let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const X = 960, Y = 820;
/** buku terbuka dengan kerajaan kertas bangkit: menara naik dan lipat. */
export const Z1000PopupKingdom: React.FC = () => {
  const t = useT();
  const up = (p) => { const u = fr(t + p); return ss(0.06, 0.36, u) * (1 - ss(0.64, 0.94, u)); };
  const Pp = ({x, y, k, ch}) => <g transform={`translate(${x} ${y}) skewX(${(1 - k) * 34}) scale(1 ${0.06 + 0.94 * k * (1 + 0.05 * Math.sin(Math.PI * k * 3) * (1 - k))})`}>{ch}</g>;
  const Tw = ({w, h, c, d, r: rf}) => <g><path d={`M${-w / 2} 0V${-h}H${w / 2}V0Z`} fill={c} /><path d={`M${w * 0.12} 0V${-h}H${w / 2}V0Z`} fill={d} /><path d={`M${-w / 2 - 8} ${-h}v-24h${w * 0.24}v12h${w * 0.2}v-12h${w * 0.24}v12h${w * 0.2}v-12h${w * 0.12 + 16}v24Z`} fill={d} /><path d={`M${-w * 0.42} ${-h - 20}L0 ${-h - w * 1.35}L${w * 0.42} ${-h - 20}Z`} fill={rf} /><path d={`M0 ${-h - w * 1.35}L${w * 0.42} ${-h - 20}H${w * 0.06}Z`} fill="#1c2c5c" opacity={0.25} />{rg(Math.max(1, Math.floor(h / 76)), (i) => <path key={i} d={`M-10 ${-h + 62 + i * 70}v-24q10 -16 20 0v24Z`} fill="#ffe39a" />)}<path d={`M${-w / 2 + 3} 0V${-h}`} stroke="#fff" strokeWidth={4} opacity={0.5} /></g>;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><RG id="bg" u={[960, 620, 1150]} s={[[0, '#4f6fb0'], [0.5, '#26396f'], [1, '#111a3c']]} /><RG id="g" u={[960, 760, 720]} s={[[0, '#ffe6b0', 0.85], [0.4, '#ffc99a', 0.35], [1, '#ffc99a', 0]]} /><LG id="p1" h s={[[0, '#fff3e0'], [0.85, '#f7d8bc'], [1, '#c99a80']]} /><LG id="p2" h s={[[0, '#c99a80'], [0.15, '#f7d8bc'], [1, '#fff3e0']]} /></defs>
        <rect width={W} height={H} fill="url(#bg)" />{rg(60, (i) => <circle key={i} cx={hs(i, 1) * W} cy={hs(i, 2) * 620} r={1.5 + 2.5 * hs(i, 3)} fill="#fff" opacity={0.5 + 0.4 * wave(t, 1 + (i % 3), hs(i, 4))} />)}<path d="M0 880H1920V1080H0Z" fill="#4a2f3f" /><path d="M0 880H1920V892H0Z" fill="#7a5060" />{rg(4, (i) => <path key={i} d={`M0 ${930 + i * 44}Q600 ${918 + i * 44} 1200 ${934 + i * 44}T1920 ${926 + i * 44}`} stroke="#2f1c2a" strokeWidth={3} fill="none" opacity={0.6} />)}
        {/* buku */}<path d="M300 1010L420 800H1500L1620 1010Q1290 1040 960 1018Q630 1040 300 1010Z" fill="#1c1222" opacity={0.5} transform="translate(0 22)" /><path d="M290 1000L412 790H1508L1630 1000L1612 1030Q1290 1052 960 1032Q630 1052 308 1030Z" fill="#a83f4f" />{[10, 5, 0].map((d) => <g key={d}><path d={`M320 ${990 + d}L430 ${782 + d}Q700 ${752 + d} 960 ${790 + d}V${1014 + d}Q640 ${970 + d} 320 ${990 + d}Z`} fill={d ? '#d8b498' : 'url(#p1)'} /><path d={`M1600 ${990 + d}L1490 ${782 + d}Q1220 ${752 + d} 960 ${790 + d}V${1014 + d}Q1280 ${970 + d} 1600 ${990 + d}Z`} fill={d ? '#d8b498' : 'url(#p2)'} /></g>)}
        <circle cx={960} cy={760} r={720} fill="url(#g)" opacity={0.45 + 0.4 * up(0) + 0.05 * wave(t, 3)} />
        {/* lapisan pop-up, belakang ke depan */}
        <Pp x={960} y={792} k={up(0)} ch={<g><path d="M-430 0L-330 -170L-250 -90L-130 -270L0 -120L120 -300L250 -110L340 -200L440 0Z" fill="#7f9fd8" /><path d="M-130 -270L0 -120L-60 0L-100 -130ZM120 -300L250 -110L200 0L150 -140Z" fill="#5f7fc0" /><path d="M-160 -226L-130 -270L-98 -232L-120 -214L-136 -232ZM88 -252L120 -300L152 -252L128 -230L110 -250Z" fill="#fff" /></g>} />
        <Pp x={760} y={812} k={up(-0.03)} ch={<Tw w={82} h={230} c="#f7c4b0" d="#e09a88" r="#3f6fc0" />} /><Pp x={1160} y={812} k={up(-0.05)} ch={<Tw w={82} h={270} c="#f7c4b0" d="#e09a88" r="#3f6fc0" />} /><Pp x={960} y={822} k={up(-0.02)} ch={<Tw w={130} h={350} c="#ffdcc4" d="#f0b49c" r="#c94f5f" />} /><Pp x={866} y={834} k={up(-0.06)} ch={<Tw w={70} h={190} c="#ffe8d4" d="#f4c4ac" r="#3f6fc0" />} /><Pp x={1058} y={834} k={up(-0.07)} ch={<Tw w={70} h={160} c="#ffe8d4" d="#f4c4ac" r="#3f6fc0" />} />
        <Pp x={960} y={860} k={up(-0.08)} ch={<g><path d="M-270 0V-110h30v-20h30v20h30v-20h30v20h30v-20h30v20h180v-20h30v20h30v-20h30v20h30v-20h30v20h30V0Z" fill="#ffd0b8" /><path d="M-44 0V-62Q0 -120 44 -62V0Z" fill="#6b3a4f" /><path d="M-44 0V-62Q0 -120 44 -62V0M-22 -84V0M0 -92V0M22 -84V0" stroke="#ffe39a" strokeWidth={4} fill="none" />{[-210, -130, 130, 210].map((a) => <path key={a} d={`M${a - 12} -36v-26q12 -18 24 0v26Z`} fill="#ffe39a" />)}</g>} />
        {[[560, 850, -0.04, 1], [640, 890, -0.09, 0.8], [1290, 846, -0.05, 1.05], [1380, 884, -0.1, 0.85], [470, 900, -0.11, 0.9], [1470, 910, -0.12, 0.8]].map(([x, y, p, s], i) => <Pp key={i} x={x} y={y} k={up(p)} ch={<g transform={`scale(${s})`}><rect x={-8} y={-44} width={16} height={44} fill="#8a5a50" />{[0, 1, 2].map((j) => <path key={j} d={`M0 ${-180 + j * 44}L${34 + j * 12} ${-112 + j * 44}H${-34 - j * 12}Z`} fill={['#5fb0a8', '#4f9c98', '#3f8888'][j]} />)}</g>} />)}
        <Pp x={960} y={930} k={up(-0.13)} ch={<g><path d="M-400 0Q-340 -60 -260 -40Q-190 -84 -110 -44Q-30 -70 40 -40Q120 -84 200 -42Q290 -70 400 0Z" fill="#8fc4b0" /><path d="M-400 0Q-340 -60 -260 -40Q-190 -84 -110 -44" stroke="#fff" strokeWidth={4} fill="none" opacity={0.6} /></g>} />
        {/* awan/bintang pada tali kertas */}{[[650, 400, 0.05, 1], [1290, 350, 0.1, -1], [980, 250, 0.15, 1]].map(([x, y, p, s], i) => { const k = up(-p), yy = lp(800, y, k); return <g key={i} opacity={ss(0.04, 0.25, k)}><path d={`M${x} 800V${yy}`} stroke="#fff3e0" strokeWidth={4} opacity={0.6} /><g transform={`translate(${x} ${yy}) scale(${0.3 + 0.7 * k}) rotate(${5 * wave(t, 2, i / 3)})`}>{i === 2 ? <path d={pl(rg(10, (j) => pol(0, 0, j % 2 ? 24 : 54, j * TAU / 10 - Math.PI / 2)))} fill="#ffe08a" /> : <path d="M-90 28a34 34 0 0 1 8 -66a50 50 0 0 1 92 -12a40 40 0 0 1 66 26a28 28 0 0 1 0 52Z" fill="#fff8f0" />}</g></g>; })}{rg(34, (i) => { const k = fr(t + hs(i, 11)), a = (hs(i, 12) - 0.5) * 900; return <path key={i} d="M0 -10Q1 -1 10 0Q1 1 0 10Q-1 1 -10 0Q-1 -1 0 -10Z" fill="#ffe9b0" opacity={Math.sin(Math.PI * k) * (0.35 + 0.65 * up(0))} transform={`translate(${960 + a * (0.5 + 0.6 * k)} ${880 - 640 * k}) scale(${0.6 + hs(i, 13)})`} />; })}
      </svg>
    </AbsoluteFill>
  );
};
