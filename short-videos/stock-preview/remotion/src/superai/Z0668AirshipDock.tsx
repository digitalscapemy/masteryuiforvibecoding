import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W, wave} from '../lib';

/** kapal udara kargo berlabuh pada menara tambat | kapal datang pergi, lif kargo */
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0 -> 1 antara a..b, kekal, 1 -> 0 antara c..d. */
const trap = (x: number, a: number, b: number, c: number, d: number) => ss(a, b, x) * (1 - ss(c, d, x));
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Gelapkan (k<0) atau cerahkan (k>0) warna hex. */
const sh = (h: string, k: number) => '#' + rgb(h).map((v) => Math.round(Math.max(0, Math.min(255, k < 0 ? v * (1 + k) : v + (255 - v) * k))).toString(16).padStart(2, '0')).join('');
const cm = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * Math.min(1, Math.max(0, k))).toString(16).padStart(2, '0')).join(''); };
const N = (n: number) => Array.from({length: n}, (_, i) => i);
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Bg: React.FC<{c: string[]; r?: [number, number, number]; id?: string; a?: number}> = ({c, r, id = 'bg', a = 0}) => (
  <>
    <defs>{r ? <radialGradient id={id} gradientUnits="userSpaceOnUse" cx={r[0]} cy={r[1]} r={r[2]}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>
      : <linearGradient id={id} x1={0} y1={0} x2={a} y2={1}>{c.map((k, i) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>}</defs>
    <rect x={-5} y={-5} width={W + 10} height={H + 10} fill={`url(#${id})`} />
  </>
);
/** Bayang sentuh lembut. */
const Sd: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.4, c = '#000000'}) => {
  const id = `s${c.slice(1)}`;
  return <><defs><radialGradient id={id}><stop offset={0} stopColor={c} /><stop offset={0.5} stopColor={c} stopOpacity={0.55} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient></defs><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} opacity={o} /></>;
};
/** Unjuran isometrik: x ke kanan bawah, y ke kiri bawah, z ke atas. */
const ISO = {x: W / 2, y: H / 2, s: 1};
const iso = (x: number, y: number, z = 0) => [ISO.x + (x - y) * 0.866 * ISO.s, ISO.y + ((x + y) * 0.5 - z) * ISO.s];
const ip = (p: number[][]) => pl(p.map((a) => iso(a[0], a[1], a[2] ?? 0)));
/** Kotak isometrik: sudut belakang (x,y,z), saiz w (x) d (y) h (z). */
const Bx: React.FC<{x: number; y: number; z?: number; w: number; d: number; h: number; c: string; l?: string; r?: string; o?: number}> = ({x, y, z = 0, w, d, h, c, l, r, o}) => (
  <g opacity={o}>
    <path d={ip([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={l ?? sh(c, -0.16)} />
    <path d={ip([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={r ?? sh(c, -0.34)} />
    <path d={ip([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={c} />
  </g>
);
/** Silinder isometrik. */
const Cy: React.FC<{x: number; y: number; z?: number; r: number; h: number; c: string; top?: string; o?: number}> = ({x, y, z = 0, r, h, c, top, o}) => { const [cx, cy] = iso(x, y, z), [, ty] = iso(x, y, z + h), rx = r * 1.225 * ISO.s, ry = rx * 0.577, id = `cy${c.slice(1)}`; return <g opacity={o}><defs><linearGradient id={id}><stop offset={0} stopColor={sh(c, -0.12)} /><stop offset={0.35} stopColor={sh(c, 0.12)} /><stop offset={1} stopColor={sh(c, -0.42)} /></linearGradient></defs><path d={`M${cx - rx} ${ty}L${cx - rx} ${cy}A${rx} ${ry} 0 0 0 ${cx + rx} ${cy}L${cx + rx} ${ty}Z`} fill={`url(#${id})`} /><ellipse cx={cx} cy={ty} rx={rx} ry={ry} fill={top ?? sh(c, 0.18)} /></g>; };

ISO.x = 960; ISO.y = 640; ISO.s = 1;
const S0: React.FC = () => {
  const t = useT();
const k = trap(t, 0.02, 0.32, 0.64, 0.96), ax = -620 * (1 - k) * -1, sx = 830 - 20 * k + (1 - k) * 260, sy = 300 - (1 - k) * 150 + 6 * wave(t, 3), c1 = trap(t, 0.36, 0.48, 0.5, 0.62), q = ss(0.36, 0.6, t), rot = 360 * 30 * t; void ax;
const el = (m: number) => `M${-330 * m} 0C${-300 * m} ${-118 * m} ${230 * m} ${-150 * m} ${330 * m} ${-10 * m}C${260 * m} ${120 * m} ${-270 * m} ${130 * m} ${-330 * m} 0Z`;
return <>
  <Bg c={['#bfeae6', '#e2f6ee', '#fff1dc']} />{[[240, 250, 1], [1620, 190, 0.8], [1700, 820, 1.2], [160, 860, 1.1]].map(([x, y, s], i) => <g key={i} transform={`translate(${x + 30 * wave(t, 1, i * 0.3)} ${y}) scale(${s})`}><path d="M-120 20C-130 -14 -92 -32 -66 -22C-56 -60 -2 -66 14 -36C40 -54 78 -40 76 -12C104 -16 124 2 114 20Z" fill="#fff" opacity={0.9} /></g>)}
  <Sd x={960} y={900} rx={620} ry={90} c="#1d5a5a" o={0.25} />
  <path d={`M${iso(-330, 330)[0]} ${iso(-330, 330)[1]}L${iso(330, 330)[0]} ${iso(330, 330)[1]}L${iso(330, -330)[0]} ${iso(330, -330)[1]}V${iso(330, -330)[1] + 40}L${iso(260, 200)[0]} ${iso(260, 200)[1] + 120}L${iso(330, 330)[0] - 40} ${iso(330, 330)[1] + 130}L${iso(200, 300)[0]} ${iso(200, 300)[1] + 100}L${iso(-330, 330)[0]} ${iso(-330, 330)[1] + 46}Z`} fill="#8a6a4c" />
  <Bx x={-330} y={-330} z={-34} w={660} d={660} h={34} c="#8fd0a0" l="#6fb088" r="#5a9a78" /><path d={ip([[-280, -280], [280, -280], [280, 280], [-280, 280]])} fill="#dfe7e4" />
  {N(7).map((i) => <path key={i} d={ip([[-280 + i * 80, 200], [-250 + i * 80, 200], [-250 + i * 80, 214], [-280 + i * 80, 214]])} fill="#ffb03b" />)}
  <Bx x={-270} y={-270} w={210} d={170} h={110} c="#2fa39a" /><path d={ip([[-240, -99.5, 0], [-180, -99.5, 0], [-180, -99.5, 70], [-240, -99.5, 70]])} fill="#124f50" /><path d={ip([[-150, -99.5, 0], [-90, -99.5, 0], [-90, -99.5, 70], [-150, -99.5, 70]])} fill="#124f50" /><Bx x={-270} y={-270} z={110} w={210} d={40} h={26} c="#45bdb2" />
  {N(6).map((i) => <Bx key={i} x={-250 + (i % 3) * 74} y={60 + Math.floor(i / 3) * 0} z={Math.floor(i / 3) * 44} w={66} d={36} h={42} c={['#f2803c', '#ffcf5a', '#3f8fc9', '#f4f6f4', '#f2803c', '#2fa39a'][i]} />)}
  {[[-300, 290], [-300, 180], [290, -300], [180, -300]].map(([x, y], i) => { const p = iso(x, y, 0); return <g key={i}><path d={`M${p[0]} ${p[1]}v-30`} stroke="#7a5a3a" strokeWidth={8} /><path d={`M${p[0] - 24} ${p[1] - 20}L${p[0] + 2 * wave(t, 2, i * 0.2)} ${p[1] - 92}L${p[0] + 24} ${p[1] - 20}Z`} fill="#3f9a6a" /></g>; })}
  <Cy x={110} y={-90} r={74} h={26} c="#c9d5d2" /><Cy x={110} y={-90} z={26} r={26} h={330} c="#f4f6f4" />{N(5).map((i) => <Cy key={i} x={110} y={-90} z={70 + i * 60} r={27} h={12} c="#f2803c" />)}<Cy x={110} y={-90} z={356} r={44} h={24} c="#2fa39a" /><circle cx={iso(110, -90, 395)[0]} cy={iso(110, -90, 395)[1]} r={13} fill={cm('#8a2f16', '#ffe08a', pulse(t * 5, 0.5, 0.2))} />
  {(() => { const z = mix(300, 0, q) * (c1 > 0 || t < 0.6 ? 1 : 1), show = t > 0.34 && t < 0.64 ? 1 : 0, o = ss(0.34, 0.37, t) * (1 - ss(0.61, 0.64, t)); return show ? <g opacity={o}><Bx x={0} y={70} z={z} w={66} d={36} h={42} c="#3f8fc9" /><path d={`M${iso(33, 88, z + 42)[0]} ${iso(33, 88, z + 42)[1]}V${sy + 110}`} stroke="#33555a" strokeWidth={4} /></g> : null; })()}
  <g transform={`translate(${sx} ${sy}) rotate(${-4 + 3 * (1 - k)})`}><path d="M-250 -40L-370 -130H-310L-210 -50ZM-250 40L-370 120H-310L-210 50Z" fill="#c9561f" /><path d={el(1)} fill="#f2803c" /><path d="M-330 0C-270 130 260 120 330 -10C200 50 -200 60 -330 0Z" fill="#c9561f" opacity={0.75} /><path d="M-322 -12C-200 -100 180 -126 322 -22M-328 0C-160 -40 160 -50 330 -10" stroke="#ffc49a" strokeWidth={6} fill="none" /><path d="M-250 -72C-100 -128 120 -132 230 -84" stroke="#fff" strokeWidth={12} strokeLinecap="round" fill="none" opacity={0.6} /><path d="M-110 92H110L90 134Q86 142 74 142H-76Q-88 142 -92 134Z" fill="#f4f6f4" />{N(5).map((i) => <rect key={i} x={-82 + i * 34} y={102} width={22} height={18} rx={4} fill="#2f8f9a" />)}{[-150, 150].map((x, i) => <g key={i} transform={`translate(${x} 104)`}><rect x={-26} y={-12} width={44} height={24} rx={11} fill="#33555a" /><ellipse cx={-30} rx={5} ry={34 * Math.abs(Math.cos(rot * Math.PI / 180)) + 4} fill="#fff" opacity={0.85} /></g>)}</g>
</>;
};

export const Z0668AirshipDock: React.FC = () => {
  
  return <AbsoluteFill><svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}><S0 /></svg></AbsoluteFill>;
};
