import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** CSS 3D: kotak kadbod terbuka, sayur segar timbul keluar, kemudian masuk dan kotak tertutup semula. */
const ss = (t: number, a: number, b: number) => { const x = Math.min(1, Math.max(0, (t - a) / (b - a))); return x * x * (3 - 2 * x); };
const S = 420, HH = 300;
const kraft = (l: number) => `linear-gradient(${100 + l * 40}deg, hsl(31 47% ${l * 62}%), hsl(29 45% ${l * 53}%))`;
const Face: React.FC<{w: number; h: number; tf: string; l: number; children?: React.ReactNode; o?: string}> = ({w, h, tf, l, children, o = '50% 50%'}) => (
  <div style={{position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, transform: tf, transformOrigin: o, background: kraft(l), boxShadow: 'inset 0 0 40px rgba(90,45,10,0.22), inset 0 0 0 2px rgba(255,235,205,0.28)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
    <div style={{position: 'absolute', inset: 0, background: 'repeating-linear-gradient(90deg, rgba(80,40,10,0.05) 0 2px, transparent 2px 9px)'}} />{children}
  </div>
);
const Leafy: React.FC = () => <svg width={190} height={190} viewBox="-100 -100 200 200" style={{position: 'relative'}}><circle r={86} fill="none" stroke="#2f7a45" strokeWidth={8} /><path d="M-46 50C-60 -20 -10 -60 56 -54C62 14 20 62 -36 42" fill="#2f7a45" /><path d="M-54 62L34 -34M-20 24L-22 -14M4 0L2 -34M-14 20L26 18" stroke="#d9a468" strokeWidth={7} strokeLinecap="round" /></svg>;
type V = {x: number; z: number; up: number; s: number; r: number; d: React.ReactNode};
const VEG: V[] = [
  {x: -95, z: -70, up: 330, s: 1.25, r: -16, d: <g><path d="M-30 -60C-60 -110 -84 -120 -70 -160C-40 -150 -24 -120 -12 -70M0 -66C-20 -130 -10 -170 10 -190C30 -160 26 -110 12 -66M20 -60C40 -110 70 -130 92 -126C90 -90 60 -66 30 -54" fill="#3f9b4d" stroke="#2b7a3c" strokeWidth={5} strokeLinejoin="round" /><path d="M-42 -58C-50 10 -20 90 0 150C20 90 50 10 42 -58C24 -78 -24 -78 -42 -58Z" fill="#f58a26" /><path d="M-26 -50C-32 10 -14 70 -2 116C-6 60 -14 0 -10 -56Z" fill="#ffb25e" /><path d="M-40 -14h32M-6 20h38M-28 56h26M0 88h16" stroke="#c75f12" strokeWidth={6} strokeLinecap="round" /></g>},
  {x: 70, z: -90, up: 360, s: 1.2, r: 10, d: <g><path d="M-26 20C-30 80 -22 120 -10 140H22C34 110 34 70 28 20Z" fill="#a9d07a" /><path d="M-20 30C-20 80 -14 110 -4 134H6C-2 100 -4 60 0 30Z" fill="#cfe8a4" />{[[-62, -10, 44], [-34, -56, 48], [16, -70, 50], [60, -36, 46], [66, 8, 38], [0, -10, 56], [-20, 18, 38], [36, 16, 40]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? '#3a8f49' : '#2f7a3e'} />)}{Array.from({length: 26}, (_, i) => <circle key={i} cx={Math.cos(i * 2.4) * (12 + i * 3)} cy={-24 + Math.sin(i * 2.4) * (8 + i * 2)} r={8} fill="#63b765" opacity={0.75} />)}</g>},
  {x: -10, z: 0, up: 250, s: 1.3, r: 0, d: <g><path d="M0 -58C50 -84 96 -44 88 14C80 72 40 86 0 80C-40 86 -80 72 -88 14C-96 -44 -50 -84 0 -58Z" fill="#e23d2e" /><path d="M-66 -10C-64 -36 -46 -50 -26 -48" stroke="#ff9180" strokeWidth={13} fill="none" strokeLinecap="round" /><path d="M0 -58L-44 -66L-22 -46L-34 -18L0 -44L34 -18L22 -46L46 -68L8 -60L14 -92L-4 -90Z" fill="#2f8a45" /></g>},
  {x: -130, z: 40, up: 205, s: 1.05, r: -12, d: <g><path d="M-10 -84C-14 -100 -6 -116 8 -118L14 -104L10 -84Z" fill="#3f8f45" /><path d="M-54 -66C-30 -90 -10 -84 2 -78C18 -88 44 -88 60 -64C80 -26 60 60 34 80C18 90 10 84 2 80C-8 86 -22 88 -34 78C-62 54 -76 -28 -54 -66Z" fill="#f7c331" /><path d="M2 -78C-8 -30 -8 30 2 80M-44 -56C-54 -20 -46 36 -28 62" stroke="#dc9a12" strokeWidth={6} fill="none" /><path d="M24 -64C36 -40 36 -10 32 14" stroke="#fff0a8" strokeWidth={11} fill="none" strokeLinecap="round" /></g>},
  {x: 125, z: 50, up: 215, s: 1.1, r: 18, d: <g><path d="M-20 -72C-40 -92 -40 -108 -24 -122C-6 -110 4 -108 8 -124C28 -112 28 -90 18 -72" fill="#3f9b4d" /><path d="M-44 -62C-70 -20 -66 60 -20 104C-4 118 10 118 24 104C68 60 70 -20 44 -62C24 -84 -24 -84 -44 -62Z" fill="#6b3a8e" /><path d="M-34 -40C-46 0 -38 40 -16 74" stroke="#b98ad6" strokeWidth={12} fill="none" strokeLinecap="round" /></g>},
];

export const F459BoxUnfold: React.FC = () => {
  const t = useT(), op = ss(t, 0.06, 0.24) - ss(t, 0.76, 0.94), a1 = op * 128, a2 = (ss(t, 0.02, 0.18) - ss(t, 0.82, 0.98)) * 122;
  const ry = -32 + 9 * wave(t, 1), rx = -24 + 2 * wave(t, 1, 0.25), bounce = 10 * Math.exp(-(((t - 0.26) / 0.05) ** 2));
  const F = S / 2, wall = {l: 0.95, r: 0.78};
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 34% 38%, #d9efc2 0%, #a9d28c 42%, #6fae6b 100%)', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><radialGradient id="shd"><stop offset="0" stopColor="#1e4a26" stopOpacity="0.6" /><stop offset="0.55" stopColor="#1e4a26" stopOpacity="0.28" /><stop offset="1" stopColor="#1e4a26" stopOpacity="0" /></radialGradient></defs>
        <circle cx={690} cy={470} r={430} fill="#f3fbdf" opacity={0.42} /><circle cx={690} cy={470} r={330 + 10 * wave(t, 1)} fill="#fbffee" opacity={0.42} />
        {Array.from({length: 12}, (_, i) => { const a = i * 30 + t * 30, k = 470 + 14 * wave(t, 2, i / 12); return <g key={i} transform={`translate(690 470) rotate(${a}) translate(0 ${-k})`}><path d="M0 26C-16 6 -10 -18 0 -30C10 -18 16 6 0 26Z" fill="#4f9b55" opacity={0.6} /></g>; })}
        <ellipse cx={720} cy={905} rx={560} ry={96} fill="url(#shd)" />
      </svg>
      <div style={{position: 'absolute', inset: 0, perspective: 1900, perspectiveOrigin: '40% 38%'}}>
        <div style={{position: 'absolute', left: 690, top: 690, transformStyle: 'preserve-3d', transform: `translateY(${bounce}px) rotateX(${rx}deg) rotateY(${ry}deg)`}}>
          <Face w={S} h={S} l={0.6} tf={`translateY(${HH / 2}px) rotateX(90deg)`} />
          <Face w={S} h={HH} l={0.66} tf={`translateZ(${-F}px)`} /><Face w={S} h={HH} l={0.72} tf={`rotateY(90deg) translateZ(${-F}px)`} />
          {/* isi */}
          {VEG.map((v, i) => { const u = ss(t, 0.16 + i * 0.022, 0.36 + i * 0.022) - ss(t, 0.66 + i * 0.015, 0.84), ov = 1 + 0.08 * Math.exp(-(((t - 0.37 - i * 0.022) / 0.03) ** 2)); const y = 40 - u * v.up * ov + u * 12 * wave(t, 2, i * 0.2); return (
            <div key={i} style={{position: 'absolute', left: -170, top: -230, width: 340, height: 440, opacity: op > 0.02 ? 1 : 0, transform: `translate3d(${v.x}px, ${y}px, ${v.z}px) rotateY(${-ry}deg) rotateZ(${v.r + u * 5 * wave(t, 2, i * 0.27)}deg) scale(${v.s * (0.72 + 0.28 * u)})`}}><svg width={340} height={440} viewBox="-170 -230 340 440">{v.d}</svg></div>); })}
          <Face w={S} h={HH} l={wall.l} tf={`translateZ(${F}px)`}><Leafy /></Face>
          <Face w={S} h={HH} l={wall.r} tf={`rotateY(90deg) translateZ(${F}px)`}><svg width={150} height={150} viewBox="-75 -75 150 150" style={{position: 'relative', opacity: 0.8}}><path d="M-46 40V-20M-46 -46L-66 -18H-26ZM46 40V-20M46 -46L26 -18H66ZM-66 56H66" stroke="#7a4a22" strokeWidth={9} fill="#7a4a22" /></svg></Face>
          {/* penutup */}
          <div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(${F}px, ${-HH / 2}px, 0) rotateZ(${a1}deg)`}}><Face w={F} h={S} l={0.98} tf={`translateX(${-F / 2}px) rotateX(90deg)`} /></div>
          <div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(${-F}px, ${-HH / 2}px, 0) rotateZ(${-a1}deg)`}}><Face w={F} h={S} l={1.02} tf={`translateX(${F / 2}px) rotateX(90deg)`} /></div>
          <div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(0, ${-HH / 2 + 3}px, ${F}px) rotateX(${-a2}deg)`}}><Face w={S - 6} h={F} l={1.05} tf={`translateZ(${-F / 2}px) rotateX(90deg)`} /></div>
          <div style={{position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(0, ${-HH / 2 + 3}px, ${-F}px) rotateX(${a2}deg)`}}><Face w={S - 6} h={F} l={0.9} tf={`translateZ(${F / 2}px) rotateX(90deg)`} /></div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
