import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, useT, wave} from '../lib';

/** van penghantaran beriben gergasi | jalan bergulir, reben berkibar | pinggir bandar | sisi | retro poster | kuning mustard, biru | atas */
/** Campuran dua warna hex. */
const mix = (a: string, b: string, k: number) => { const p = (q: string) => { const s = q.length === 4 ? q.replace(/\w/g, '$&$&') : q; return [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); }, A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * Math.max(0, Math.min(1, k))).toString(16).padStart(2, '0')).join(''); };
const md = (v: number) => ((v % 1) + 1) % 1;
const pl = (p: number[][], z = true) => 'M' + p.map((a) => `${a[0].toFixed(1)} ${a[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');
const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;
/** Bayang sentuh. */
const Sh: React.FC<{x: number; y: number; r: number; k?: number; o?: number; c?: string}> = ({x, y, r, k = 0.16, o = 0.35, c = '#000000'}) => <g opacity={o}><radialGradient id={'sh' + c.slice(1)}><stop offset="0" stopColor={c} /><stop offset="0.5" stopColor={c} stopOpacity={0.6} /><stop offset="1" stopColor={c} stopOpacity={0} /></radialGradient><ellipse cx={x} cy={y} rx={r} ry={r * k} fill={`url(#sh${c.slice(1)})`} /></g>;
/** Simpul reben rata dua gelung dengan ekor. */
const Bow: React.FC<{x: number; y: number; s: number; c: string; f?: number; a?: number; tail?: boolean}> = ({x, y, s, c, f = 0, a = 0, tail = true}) => { const d = mix(c, '#20061c', 0.3), l = mix(c, '#ffffff', 0.28); return <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{tail && <><path d={`M-4 4C-20 30 ${-34 + f * 8} 50 ${-46 + f * 14} 88L${-30 + f * 14} 80L${-16 + f * 14} 96C${-8 + f * 6} 60 4 30 6 6Z`} fill={d} /><path d={`M4 4C20 30 ${34 + f * 8} 50 ${46 + f * 14} 88L${30 + f * 14} 80L${16 + f * 14} 96C${8 + f * 6} 60 -4 30 -6 6Z`} fill={mix(c, '#20061c', 0.18)} /></>}{[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${f * 4 * k})`}><path d="M0 0C20 -46 84 -66 96 -34C106 -4 92 34 66 30C40 26 16 12 0 0Z" fill={c} /><path d="M6 -2C34 -18 66 -18 78 -6C70 12 44 12 6 2Z" fill={d} /><path d="M18 -22C40 -44 74 -50 84 -34C66 -38 42 -32 18 -22Z" fill={l} /></g>)}<path d="M-15 -14Q0 -20 15 -14Q20 0 15 14Q0 20 -15 14Q-20 0 -15 -14Z" fill={c} /><path d="M-9 -11Q-13 0 -9 11M2 -13Q-2 0 2 13" stroke={d} strokeWidth={2.5} fill="none" /></g>; };


export const C0261BowVan: React.FC = () => {
  const t = useT();
const a = t * 360 * 9, bob = wave(t, 10) * 3;
  const H1 = ({x, c, c2}: {x: number; c: string; c2: string}) => <g transform={`translate(${x} 0)`}><rect x={0} y={560} width={260} height={230} fill={c} /><path d="M-24 566L130 440L284 566Z" fill={c2} /><rect x={196} y={450} width={32} height={80} fill={c2} /><rect x={36} y={610} width={62} height={62} fill="#fff3cf" /><path d="M67 610v62M36 641h62" stroke={c2} strokeWidth={5} /><rect x={160} y={650} width={62} height={140} fill={c2} /><circle cx={210} cy={720} r={5} fill="#fff3cf" /></g>;
  return <AbsoluteFill><Svg>
    <rect width={W} height={H} fill="#f6e7c8" /><circle cx={1480} cy={330} r={170} fill="#f0b43c" /><path d="M0 560H1920V800H0Z" fill="#a9c6bb" opacity={0.5} />
    {[[200, 170, 1.1], [820, 120, 0.9], [1700, 190, 1]].map((c, i) => <path key={i} transform={`translate(${c[0] + wave(t, 1, i * 0.3) * 40} ${c[1]}) scale(${c[2]})`} d="M-130 0H130A30 30 0 0 0 104 -38A58 58 0 0 0 0 -60A44 44 0 0 0 -76 -36A34 34 0 0 0 -130 0Z" fill="#fff8e6" />)}
    <g transform={`translate(${-t * 1200} 0)`}>{[0, 1, 2].map((k) => <g key={k} transform={`translate(${k * 1200} 0)`}><H1 x={40} c="#5d9a94" c2="#2d5b6b" /><H1 x={640} c="#e88b5a" c2="#a8432f" />{[[420, 1], [520, 0.8], [1030, 1.1]].map((p, i) => <g key={i} transform={`translate(${p[0]} 790) scale(${p[1]})`}><rect x={-9} y={-110} width={18} height={110} fill="#6b4630" /><ellipse cy={-180} rx={66} ry={104} fill="#3f7a5c" /><path d="M0 -284A66 104 0 0 1 0 -76Z" fill="#2f6150" /></g>)}</g>)}</g>
    <rect y={786} width={W} height={60} fill="#cdb98e" /><rect y={840} width={W} height={240} fill="#3c4a55" /><rect y={840} width={W} height={10} fill="#e9dcb8" /><g transform={`translate(${-md(t * 9) * 320} 0)`}>{Array.from({length: 8}, (_, i) => <rect key={i} x={i * 320} y={978} width={170} height={16} fill="#f0b43c" />)}</g>
    <Sh x={880} y={940} r={560} k={0.06} o={0.6} c="#10161c" />
    <g transform={`translate(880 ${bob})`}>
      <path d="M-470 890V520Q-470 470 -420 470H250Q300 470 330 510L430 650Q500 664 506 720V890Z" fill="#e8a628" /><path d="M-470 720H506V890H-470Z" fill="#c9811c" /><path d="M-470 706H504V728H-470Z" fill="#fff3cf" /><path d="M240 520H300L388 650H240Z" fill="#bfe0dc" /><path d="M256 520H282L366 650H336Z" fill="#fff" opacity={0.45} /><path d="M218 500V880" stroke="#a86a14" strokeWidth={6} /><rect x={244} y={744} width={50} height={12} rx={6} fill="#7a4a10" /><circle cx={476} cy={752} r={25} fill="#fff6d0" stroke="#a86a14" strokeWidth={6} /><path d={pl([[500, 738], [980, 690], [980, 860], [500, 766]])} fill="#fff6d0" opacity={0.22} /><rect x={470} y={846} width={56} height={34} rx={10} fill="#dfe5e2" /><rect x={-494} y={846} width={56} height={34} rx={10} fill="#dfe5e2" />
      <rect x={-190} y={470} width={90} height={420} fill="#d33a32" /><rect x={-122} y={470} width={22} height={420} fill="#9e2226" /><path d="M-190 466H-100V480H-190Z" fill="#ef6a58" />
      <g transform="translate(-145 440)"><path d={`M-10 0C-120 ${20 + wave(t, 6) * 16} -220 ${-30 + wave(t, 6, 0.15) * 26} -330 ${10 + wave(t, 6, 0.3) * 40}L-318 ${62 + wave(t, 6, 0.3) * 40}C-220 ${24 + wave(t, 6, 0.15) * 26} -120 ${72 + wave(t, 6) * 16} 0 20Z`} fill="#9e2226" /><path d={`M-10 -6C-110 ${-20 + wave(t, 6, 0.4) * 16} -190 ${-80 + wave(t, 6, 0.55) * 24} -280 ${-60 + wave(t, 6, 0.7) * 34}L-286 ${-8 + wave(t, 6, 0.7) * 34}C-190 ${-30 + wave(t, 6, 0.55) * 24} -110 ${34 + wave(t, 6, 0.4) * 16} 0 18Z`} fill="#b92c2c" /><Bow x={0} y={0} s={2} c="#d33a32" f={wave(t, 6)} tail={false} /></g>
      {[-290, 340].map((x) => <g key={x} transform={`translate(${x} 890)`}><path d="M-96 0A96 96 0 0 1 96 0Z" fill="#7a4a10" /><circle r={80} fill="#20272d" /><circle r={48} fill="#e6e0cc" /><g transform={`rotate(${a})`}>{[0, 1, 2, 3, 4].map((j) => <path key={j} d="M-7 -18L0 -42L7 -18Z" fill="#8a8674" transform={`rotate(${j * 72})`} />)}<circle r={14} fill="#d33a32" /></g></g>)}</g>
    {[0, 1, 2, 3].map((i) => { const u = md(t * 6 + i / 4); return <circle key={i} cx={360 - u * 220} cy={880 - u * 30} r={12 + u * 34} fill="#fff8e6" opacity={(1 - u) * 0.6} />; })}
  </Svg></AbsoluteFill>;
};
