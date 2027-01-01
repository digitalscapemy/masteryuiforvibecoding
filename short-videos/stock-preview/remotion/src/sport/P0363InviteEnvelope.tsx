import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
/** Naik a→b, kekal, turun c→d. */
const hold = (t: number, a: number, b: number, c: number, d: number) => win(t, a, b) * (1 - win(t, c, d));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const LG = ({id, s, x = 0, y = 1, u, o}: A) => <linearGradient id={id} x1={0} y1={0} x2={x} y2={y} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {})}>{s.map((c: A, i: number) => <stop key={i} offset={Array.isArray(c) ? c[0] : i / (s.length - 1)} stopColor={Array.isArray(c) ? c[1] : c} stopOpacity={Array.isArray(c) ? c[2] ?? 1 : o ? o[i] : 1} />)}</linearGradient>;
const RG = ({id, s, o, c = [0.5, 0.5, 0.5]}: A) => <radialGradient id={id} cx={c[0]} cy={c[1]} r={c[2]}>{s.map((k: A, i: number) => <stop key={i} offset={Array.isArray(k) ? k[0] : i / (s.length - 1)} stopColor={Array.isArray(k) ? k[1] : k} stopOpacity={Array.isArray(k) ? k[2] ?? 1 : o ? o[i] : 1} />)}</radialGradient>;
const R = ({f, o, ...p}: A) => <rect x={0} y={0} width={W} height={H} fill={f} opacity={o} {...p} />;
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
const Ball = ({x = 0, y = 0, r = 40, c = '#d9f03a', a = 0, b = 0, n = 40, hole, flat, line, o}: A) => { const id = 'bl' + c.slice(1), d = holesD(x, y, r, a, b, n); return (
  <g opacity={o}>{!flat && <RG id={id} s={[mix(c, '#ffffff', 0.75), mix(c, '#ffffff', 0.15), c, mix(c, '#1a1408', 0.45)]} c={[0.36, 0.3, 0.75]} />}
    <circle cx={x} cy={y} r={r} fill={flat ? c : `url(#${id})`} stroke={line} strokeWidth={line ? r * 0.07 : 0} />
    {!flat && <path d={d} fill={mix(c, '#ffffff', 0.55)} transform={`translate(${r * 0.014} ${r * 0.02})`} />}
    <path d={d} fill={hole ?? mix(c, '#1c1a08', 0.72)} /></g>); };
/** Garis luar muka paddle (unit 1/10 inci, pusat muka = 0,0): standard, panjang, lebar. Pemegang ke bawah. */
const PADS = ['M-14 118C-20 104 -62 100 -74 78C-82 62 -80 -62 -76 -84C-70 -112 -46 -118 0 -118C46 -118 70 -112 76 -84C80 -62 82 62 74 78C62 100 20 104 14 118Z', 'M-14 128C-18 112 -52 108 -66 84C-74 68 -74 -84 -70 -106C-64 -128 -42 -132 0 -132C42 -132 64 -128 70 -106C74 -84 74 68 66 84C52 108 18 112 14 128Z', 'M-14 112C-22 98 -58 92 -76 62C-88 40 -88 -40 -76 -72C-64 -100 -40 -110 0 -110C40 -110 64 -100 76 -72C88 -40 88 40 76 62C58 92 22 98 14 112Z'];
const Paddle = ({x = 0, y = 0, s = 1, r = 0, sx = 1, c = '#2456d8', c2 = '#ffffff', edge = '#15181f', grip = '#22262e', v = 0, art = 'band', flat, line, children}: A) => { const id = `pd${c.slice(1)}`, k = `pc${v}`; return (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`}>{!flat && <LG id={id} s={[mix(c, '#ffffff', 0.28), c, mix(c, '#000000', 0.25)]} x={1} />}<clipPath id={k}><path d={PADS[v]} /></clipPath>
    <rect x={-15} y={104} width={30} height={118} rx={7} fill={grip} stroke={line} strokeWidth={line ? 5 : 0} /><path d={arr(7, (i: number) => `M-15 ${138 + i * 12}L15 ${128 + i * 12}`).join('')} stroke={mix(grip, '#ffffff', 0.22)} strokeWidth={2.5} /><rect x={-18} y={214} width={36} height={11} rx={5} fill={edge} /><rect x={-15} y={118} width={30} height={8} fill={c2} />
    <path d={PADS[v]} fill={flat ? c : `url(#${id})`} />
    <g clipPath={`url(#${k})`}>{art === 'band' ? <path d="M-90 30L90 -40V-10L-90 60ZM-90 74L90 4V14L-90 84Z" fill={c2} /> : art === 'ring' ? <><circle r={46} fill="none" stroke={c2} strokeWidth={14} /><circle r={16} fill={c2} /></> : art === 'split' ? <path d="M-90 -130H10L-30 130H-90Z" fill={c2} /> : art === 'chev' ? <path d="M-90 20L0 -50L90 20V50L0 -20L-90 50ZM-90 80L0 10L90 80V96L0 26L-90 96Z" fill={c2} /> : art === 'dots' ? <path d={arr(35, (i: number) => ell(-60 + (i % 5) * 30, -90 + Math.floor(i / 5) * 30, 7 - Math.floor(i / 5) * 0.8, 7 - Math.floor(i / 5) * 0.8)).join('')} fill={c2} /> : art === 'sun' ? <><circle cy={60} r={44} fill={c2} /><path d={arr(9, (i: number) => { const q = Math.PI * (1 + i / 8); return `M${Math.cos(q) * 56} ${60 + Math.sin(q) * 56}L${Math.cos(q) * 200} ${60 + Math.sin(q) * 200}`; }).join('')} stroke={c2} strokeWidth={9} /></> : null}{children}</g>
    <path d={PADS[v]} fill="none" stroke={edge} strokeWidth={7} /></g>); };

export const P0363InviteEnvelope = () => {
  const t = fr(useT() + 0.5), fo = hold(t, 0.05, 0.18, 0.84, 0.96), up = hold(t, 0.16, 0.36, 0.68, 0.86), pop = hold(t, 0.34, 0.48, 0.6, 0.7), CX = 960, EY = 560, cy = lerp(0, -330, up), PK = '#f7b9a4';
  return <S bg="#ffe1d0"><defs><LG id="bg" s={['#ffeadd', '#f9cdb8']} /></defs><R f="url(#bg)" /><path d={arr(30, (i: number) => `M${i * 110 - 900} 0L${i * 110 + 100} 1080`).join('')} stroke="#fff4ec" strokeWidth={26} opacity={0.35} /><ellipse cx={CX} cy={1010} rx={560} ry={34} fill="#c9785a" opacity={0.35} />
    <path d={`M${CX - 440} ${EY}H${CX + 440}V1000H${CX - 440}Z`} fill="#1f6f5a" /><path d={`M${CX - 440} ${EY}L${CX} ${EY + lerp(260, -270, fo)}L${CX + 440} ${EY}Z`} fill={fo > 0.5 ? '#2b8a70' : '#3fa588'} />{fo > 0.5 && <path d={`M${CX - 400} ${EY}L${CX} ${EY + lerp(260, -270, fo) + 26}L${CX + 400} ${EY}Z`} fill={PK} opacity={0.9} />}
    <g transform={`translate(0 ${cy})`}><path d={`M${CX - 400} ${EY + 20}H${CX + 400}V960H${CX - 400}Z`} fill="#8a4a34" opacity={0.2} transform="translate(0 10)" /><path d={`M${CX - 400} ${EY + 20}H${CX + 400}V960H${CX - 400}Z`} fill="#fffaf2" /><path d={`M${CX - 376} ${EY + 44}H${CX + 376}V936H${CX - 376}Z`} fill="none" stroke="#3fa588" strokeWidth={4} /><path d={`M${CX - 376} ${EY + 44}m0 60q60 0 60 -60M${CX + 376} ${EY + 44}m0 60q-60 0 -60 -60`} stroke="#3fa588" strokeWidth={4} fill="none" />
      <g transform={`translate(${CX} ${EY + 300})`}><path d={`M-260 0L-190 -110H190L260 0Z`} fill="#3f8fc0" transform={`scale(1 ${0.25 + 0.75 * pop})`} /><g transform={`scale(1 ${0.25 + 0.75 * pop})`}><path d="M-250 -6L-184 -104H184L250 -6ZM-70 -104L-96 -6M70 -104L96 -6M-216 -56H-84M84 -56H216" stroke="#fff" strokeWidth={6} fill="none" /><path d="M-70 -104H70L96 -6H-96Z" fill="#f2a65a" opacity={0.85} /></g>
        <g transform={`scale(1 ${Math.max(0.001, pop)})`}><path d="M-10 0V-74" stroke="#1f6f5a" strokeWidth={0} /><path d="M-6 -6L-4 -128H4L6 -6Z" fill="#1f6f5a" /><path d="M-15 -136h30v17h-30Z" fill="#fff" stroke="#1f6f5a" strokeWidth={3} />{[[-180, -70, '#f0705a', -14], [180, -70, '#3fa588', 14]].map(([x, y, c, r]: A, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r + 4 * wave(t, 3, i * 0.5)})`}><g transform="translate(5 6) scale(.62)" opacity={0.25}><path d={PADS[0]} /></g><Paddle s={0.62} c={c} flat edge="#fff" grip="#fff" art="band" /></g>)}<g transform={`translate(0 ${-196 - 16 * Math.abs(wave(t, 4))})`}><circle cx={4} cy={6} r={36} opacity={0.2} /><circle r={36} fill="#f8dd4a" stroke="#fff" strokeWidth={5} /><path d={holesD(0, 0, 32, 0.6, 0.4, 18, 0.16)} fill="#a8820f" /></g></g></g></g>
    <path d={`M${CX - 440} ${EY}L${CX - 30} 830Q${CX} 850 ${CX + 30} 830L${CX + 440} ${EY}V1000H${CX - 440}Z`} fill="#3fa588" /><path d={`M${CX - 440} 1000L${CX - 40} 790Q${CX} 770 ${CX + 40} 790L${CX + 440} 1000Z`} fill="#4fbb9a" /><path d={`M${CX - 440} ${EY}L${CX - 60} 808M${CX + 440} ${EY}L${CX + 60} 808`} stroke="#2b8a70" strokeWidth={4} opacity={0.6} />
    {fo < 0.5 && <g><path d={`M${CX - 440} ${EY}L${CX} ${EY + lerp(300, 0, fo * 2)}L${CX + 440} ${EY}Z`} fill="#5fcaa8" /><circle cx={CX} cy={EY + lerp(250, 0, fo * 2)} r={44 * (1 - fo * 2)} fill="#f0705a" /></g>}
    {[[190, 220, -18], [1740, 260, 16], [1700, 880, -10], [210, 850, 22]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y + 10 * wave(t, 1, i * 0.25)}) rotate(${r})`}>{i % 2 ? <><circle cx={5} cy={9} r={62} fill="#c9785a" opacity={0.25} /><Ball r={60} flat c="#f8dd4a" hole="#a8820f" a={i} b={0.5} n={26} hr={0.14} /></> : <path d="M-70 20C-40 -40 40 -50 76 -20C50 30 -20 46 -70 20ZM-66 18C-20 6 30 -8 70 -20" fill="#8fd0b4" stroke="#3fa588" strokeWidth={4} />}</g>)}</S>;
};
