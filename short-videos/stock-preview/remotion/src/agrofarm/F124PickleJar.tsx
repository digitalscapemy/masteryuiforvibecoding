import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Jeruk mangga dalam balang bercahaya dari belakang: kepingan dan cili melayang, buih naik. Ruang teks kiri. */
const JX = 1290, L = 262, T0 = 250, B0 = 985;
const JAR = `M${JX - 190} 176C${JX - 190} 222 ${JX - L} 226 ${JX - L} 316V${B0 - 60}Q${JX - L} ${B0} ${JX - L + 62} ${B0}H${JX + L - 62}Q${JX + L} ${B0} ${JX + L} ${B0 - 60}V316C${JX + L} 226 ${JX + 190} 222 ${JX + 190} 176Z`;
const Slice: React.FC<{k: number}> = ({k}) => (
  <g><path d="M-84 20C-70 -34 -10 -58 44 -46C76 -38 92 -14 88 6C46 -14 -20 -6 -56 40C-70 46 -86 36 -84 20Z" fill={['#e9d45c', '#dfe07a', '#f2c94a'][k % 3]} opacity={0.94} /><path d="M-84 20C-70 -34 -10 -58 44 -46C76 -38 92 -14 88 6C82 -16 64 -30 40 -35C-6 -44 -58 -22 -72 30C-80 32 -84 28 -84 20Z" fill="#7fa83a" /><path d="M-52 22C-28 -8 14 -22 52 -16M-34 14C-14 -8 18 -16 40 -14" stroke="#fffbd0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.75} /></g>
);
const Chili: React.FC<{g?: boolean}> = ({g}) => <g><path d="M-6 -62C14 -62 24 -30 16 8C10 38 -8 62 -26 72C-14 48 -14 20 -18 -12C-22 -38 -20 -58 -6 -62Z" fill={g ? '#6fae3a' : '#e0301e'} /><path d="M4 -54C16 -34 14 0 4 26" stroke="#fff" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.5} /><path d="M-18 -58C-10 -70 6 -70 10 -58C2 -52 -10 -52 -18 -58Z" fill="#4f7d2a" /><path d="M-4 -64C-2 -80 6 -88 14 -92" stroke="#4f7d2a" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;
const Garlic: React.FC = () => <g><path d="M0 -40C22 -30 30 4 18 26C8 38 -14 38 -22 26C-32 4 -18 -28 0 -40Z" fill="#fff6dc" /><path d="M4 -30C16 -10 16 10 10 26M-8 -24C-18 -4 -16 12 -12 26" stroke="#dcc894" strokeWidth={3} fill="none" /></g>;
type It = {x: number; y: number; k: number; s: number; r: number; p: number; z: number; tp: number; n: number};
const IT: It[] = (() => { const r = mulberry32(21), o: It[] = []; for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) { const q = j * 4 + i; o.push({x: -168 + i * 112 + (j % 2) * 30 - 15 + (r() - 0.5) * 30, y: 404 + j * 82 + (r() - 0.5) * 30, k: q, s: 0.72 + r() * 0.26, r: r() * 360, p: r(), z: r(), tp: q % 6 === 2 ? 1 : q % 9 === 4 ? 2 : q % 11 === 6 ? 3 : 0, n: r() > 0.5 ? 1 : -1}); } return o.sort((a, b) => a.z - b.z); })();
const BU = (() => { const r = mulberry32(5); return Array.from({length: 60}, () => ({x: (r() - 0.5) * 460, p: r(), k: 1 + Math.floor(r() * 2), r: 3 + r() * 8, w: r()})); })();
const SEEDS = (() => { const r = mulberry32(15); return Array.from({length: 46}, () => ({x: (r() - 0.5) * 440, y: 390 + r() * 560, p: r(), c: r()})); })();

export const F124PickleJar: React.FC = () => {
  const t = useT(), sy = 322, surf = 'M' + Array.from({length: 27}, (_, i) => { const x = -L + 14 + (i / 26) * (2 * L - 28); return `${JX + x} ${(sy + Math.sin(TAU * (x / 262 - 2 * t)) * 3.6 + Math.sin(TAU * (x / 140 + 3 * t)) * 1.8).toFixed(2)}`; }).join('L');
  return (
    <AbsoluteFill style={{background: '#8a4a22'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.67" cy="0.5" r="0.85"><stop offset="0" stopColor="#fff0b4" /><stop offset="0.28" stopColor="#f3b65c" /><stop offset="0.62" stopColor="#a35a2a" /><stop offset="1" stopColor="#4a2417" /></radialGradient>
          <linearGradient id="br" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fbf2a4" stopOpacity="0.86" /><stop offset="0.6" stopColor="#f3d86a" stopOpacity="0.82" /><stop offset="1" stopColor="#dca434" stopOpacity="0.92" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#6a3d17" stopOpacity="0.62" /><stop offset="0.07" stopColor="#fff" stopOpacity="0.6" /><stop offset="0.2" stopColor="#fff" stopOpacity="0.03" /><stop offset="0.82" stopColor="#fff" stopOpacity="0" /><stop offset="0.94" stopColor="#fff" stopOpacity="0.45" /><stop offset="1" stopColor="#5a3012" stopOpacity="0.68" /></linearGradient>
          <linearGradient id="ld" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7d6a4c" /><stop offset="0.22" stopColor="#f5e9c8" /><stop offset="0.5" stopColor="#b9a47a" /><stop offset="1" stopColor="#5b4a30" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8d4f28" /><stop offset="1" stopColor="#3a1c10" /></linearGradient>
          <radialGradient id="ca"><stop offset="0" stopColor="#ffe58a" stopOpacity="0.85" /><stop offset="1" stopColor="#ffb84a" stopOpacity="0" /></radialGradient>
          <clipPath id="jc"><path d={JAR} /></clipPath><clipPath id="lq"><path d={`${surf}V${B0 + 10}H${JX - L}Z`} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {[[260, 240, 120], [520, 520, 70], [760, 180, 90], [140, 640, 80], [1750, 260, 120], [880, 640, 60]].map(([x, y, r], i) => <circle key={i} cx={x + wave(t, 1, i * 0.19) * 14} cy={y} r={r} fill="#ffd98a" opacity={0.1 + 0.04 * wave(t, 2, i * 0.23)} />)}
        <path d={`M0 900H${W}V${H}H0Z`} fill="url(#tb)" /><path d={`M0 900H${W}`} stroke="#e39a56" strokeWidth={4} opacity={0.6} />{[930, 968, 1020].map((y, i) => <path key={y} d={`M0 ${y}C500 ${y - 10} 1300 ${y + 12} ${W} ${y - 4}`} stroke="#2a130a" strokeWidth={3} fill="none" opacity={0.35 + i * 0.05} />)}
        <ellipse cx={JX} cy={1000} rx={390} ry={44} fill="#1e0c06" opacity={0.55} /><ellipse cx={JX - 60 + wave(t, 1) * 12} cy={1024} rx={300} ry={40} fill="url(#ca)" opacity={0.8 + 0.2 * wave(t, 2)} />
        <path d={JAR} fill="#fff3c0" opacity={0.2} />
        <g clipPath="url(#jc)">
          <path d={`${surf}V${B0 + 10}H${JX - L}Z`} fill="url(#br)" />
          <g clipPath="url(#lq)">
            <ellipse cx={JX} cy={620} rx={200} ry={330} fill="#fffbd2" opacity={0.35} />
            {IT.map((o, i) => { const dp = 0.72 + o.z * 0.36; return <g key={i} transform={`translate(${JX + o.x + wave(t, 1, o.p) * 20} ${o.y + wave(t, 1, o.p + 0.25) * 17 + 34}) rotate(${o.r + o.n * 20 * wave(t, 1, o.p + 0.1)}) scale(${o.s * dp * (0.86 + 0.14 * wave(t, 1, o.p + 0.4))} ${o.s * dp})`} opacity={0.62 + o.z * 0.38}>{o.tp === 0 ? <Slice k={o.k} /> : o.tp === 1 ? <Chili /> : o.tp === 2 ? <Chili g /> : <Garlic />}</g>; })}
            {SEEDS.map((s, i) => <ellipse key={i} cx={JX + s.x + wave(t, 1, s.p) * 24} cy={s.y + wave(t, 1, s.p + 0.3) * 26} rx={6} ry={4.5} transform={`rotate(${s.c * 180} ${JX + s.x} ${s.y})`} fill={s.c > 0.5 ? '#6b3b14' : '#c98a2c'} />)}
            {BU.map((b, i) => { const u = (b.p + t * b.k) % 1; return <circle key={i} cx={JX + b.x + Math.sin(TAU * (u * 3 + b.w)) * 9} cy={B0 - 20 - u * (B0 - sy - 20)} r={b.r * Math.min(1, u * 6) * Math.min(1, (1 - u) * 14)} fill="#fff" fillOpacity={0.3} stroke="#fffde0" strokeWidth={2} />; })}
          </g>
          <path d={surf} stroke="#fffde0" strokeWidth={7} fill="none" opacity={0.95} />
        </g>
        <path d={JAR} fill="url(#gl)" stroke="#fff6d6" strokeWidth={4} strokeOpacity={0.7} />
        <path d={`M${JX - L + 34} 350V${B0 - 120}`} stroke="#fff" strokeWidth={20} strokeLinecap="round" opacity={0.62} /><path d={`M${JX - L + 66} 380V640`} stroke="#fff" strokeWidth={7} strokeLinecap="round" opacity={0.5} /><path d={`M${JX + L - 30} 420V${B0 - 180}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.45} />
        {/* penutup + dawai */}
        <path d={`M${JX - 212} 120Q${JX} 96 ${JX + 212} 120V176Q${JX} 200 ${JX - 212} 176Z`} fill="url(#ld)" />{Array.from({length: 26}, (_, i) => <path key={i} d={`M${JX - 200 + i * 16} ${122 - Math.sin((i / 25) * Math.PI) * 10}V${176 + Math.sin((i / 25) * Math.PI) * 10}`} stroke="#4d3d24" strokeWidth={3} opacity={0.35} />)}<ellipse cx={JX} cy={118} rx={212} ry={24} fill="#d9c79c" /><ellipse cx={JX} cy={116} rx={180} ry={17} fill="#efe0b8" />
        {/* cili dan bawang di meja */}
        <g transform="translate(930 948) rotate(76) scale(1.15)"><Chili /></g><g transform="translate(1660 960) rotate(-64) scale(1.2)"><Chili /></g><g transform="translate(1750 948) scale(1.2)"><Garlic /></g><g transform="translate(800 962) rotate(12) scale(1)"><Slice k={0} /></g>
      </svg>
    </AbsoluteFill>
  );
};
