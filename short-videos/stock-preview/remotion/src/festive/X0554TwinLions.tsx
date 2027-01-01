import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

const ar = (n: number, fn: (i: number) => any): any[] => Array.from({length: n}, (_, i) => fn(i));
const f1 = (n: number) => Math.round(n * 100) / 100;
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
const Rg: React.FC<{id: string; s: [number, string, number?][]; a?: number[]; u?: boolean}> = ({id, s, a = [0.5, 0.5, 0.5], u}) => <radialGradient id={id} cx={a[0]} cy={a[1]} r={a[2]} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{s.map(([o, c, p], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={p ?? 1} />)}</radialGradient>;
const Full: React.FC<{f: string; o?: number}> = ({f, o}) => <rect width={W} height={H} fill={f} opacity={o} />;

export const X0554TwinLions: React.FC = () => {
  const t = useT(), b = Math.abs(wave(t, 2)) * 46, bx = wave(t, 1) * 60, R = '#d8282f', G = '#f6b83c', C = '#fff0d8';
  const lion = (p: number) => { const c = (0.5 + 0.5 * wave(t, 2, p)) * 26, hd = wave(t, 2, p + 0.1) * 7; return <g><g filter="url(#ps)"><path d={`M-330 -150C-420 -190 -440 -300 -360 -350C-320 -372 -280 -340 -300 -306C-316 -290 -340 -300 -336 -316C-380 -290 -370 -220 -290 -210Z`} fill={G} transform={`rotate(${f1(wave(t, 2, p) * 8)} -310 -170)`} /><path d={`M-340 0C-350 -60 -330 -90 -340 -150C-340 -260 -200 -300 -60 ${f1(-270 + c)}C60 ${f1(-250 + c)} 120 ${f1(-200 + c)} 130 -120C140 -60 190 -40 200 0H60C50 -50 20 -80 -60 -84C-130 -88 -170 -70 -180 0Z`} fill={R} /></g>{[[-240, -170, 52], [-110, -180 + c * 0.6, 46], [10, -160 + c * 0.8, 38]].map(([x, y, r], i) => <g key={i} fill="none" stroke={G} strokeWidth={9} strokeLinecap="round"><path d={`M${x - r} ${f1(y + 10)}C${x - r} ${f1(y - r)} ${x + r} ${f1(y - r)} ${x + r * 0.9} ${f1(y + 8)}C${x + r * 0.7} ${f1(y + r * 0.8)} ${x - r * 0.4} ${f1(y + r * 0.7)} ${x - r * 0.34} ${f1(y + 4)}C${x - r * 0.2} ${f1(y - r * 0.3)} ${x + r * 0.3} ${f1(y - r * 0.2)} ${x + r * 0.2} ${f1(y + 6)}`} /></g>)}{[-320, -286, -252, 80, 114, 148].map((x, i) => <path key={x} d={`M${x} -14l17 -36l17 36Z`} fill={G} />)}
    <g transform={`translate(110 ${f1(-250 + c)}) rotate(${f1(hd)})`}><g filter="url(#ps)"><path d={ar(13, (i) => { const a = (i / 13) * TAU, x = Math.cos(a) * 128, y = Math.sin(a) * 124; return `M${f1(x + 50)} ${f1(y)}a50 50 0 1 0 -100 0a50 50 0 1 0 100 0Z`; }).join('')} fill={G} /></g>{ar(13, (i) => { const a = (i / 13) * TAU, x = Math.cos(a) * 130, y = Math.sin(a) * 126; return <path key={i} d={`M${f1(x - 22)} ${f1(y)}a22 22 0 1 1 22 22a12 12 0 1 1 0 -20`} stroke={R} strokeWidth={7} fill="none" strokeLinecap="round" />; })}<g filter="url(#ps)"><path d="M-110 10C-116 -90 -40 -126 30 -116C100 -106 120 -60 138 -26C176 -24 180 26 150 40L60 48L140 70C130 110 60 116 20 104C-60 120 -106 80 -110 10Z" fill={R} /></g><path d="M60 48L150 42L132 66Z" fill="#7a101c" /><path d="M80 47l9 15l10 -16l10 15l10 -17Z" fill={C} /><circle cx={44} cy={-36} r={38} fill={C} /><circle cx={54} cy={-34} r={20} fill="#3a0c14" /><path d="M-4 -74C16 -104 76 -104 96 -66C64 -84 30 -84 -4 -74Z" fill={G} /><path d="M-70 24C-76 -20 -20 -24 -18 14C-20 40 -50 36 -48 18" stroke={G} strokeWidth={9} fill="none" strokeLinecap="round" /><circle cx={152} cy={-8} r={13} fill={G} /><path d="M-60 -96L-90 -160L-20 -118Z" fill={R} stroke={G} strokeWidth={8} /></g></g>; };
  return (
    <Svg bg="#8f1520">
      <defs><filter id="ps" x="-10%" y="-10%" width="125%" height="130%"><feDropShadow dx="7" dy="10" stdDeviation="5" floodColor="#3a0410" floodOpacity="0.5" /></filter><Rg id="bg" a={[0.5, 0.6, 0.75]} s={[[0, '#e8503c'], [0.6, '#b81e2a'], [1, '#7c0f1c']]} /></defs><Full f="url(#bg)" /><circle cx={960} cy={620} r={400} fill="#f6c45c" opacity={0.9} filter="url(#ps)" />{ar(32, (i) => <path key={i} d="M0 -350L10 -326H-10Z" fill="#c8303a" transform={`translate(960 620) rotate(${f1(i * 11.25 + t * 11.25)})`} />)}
      {[[-60, 560, 1.3, 0], [1980, 560, -1.3, 0]].map(([x, y, s], i) => <g key={i} transform={`translate(${f1(x + wave(t, 1) * 14 * Math.sign(-s) * -1)} ${y}) scale(${s} 1.3)`} filter="url(#ps)"><path d="M-60 90V-40C0 -90 70 -60 76 -10C130 -40 190 0 176 50C230 40 250 90 210 90Z" fill="#a8192a" /><path d="M-60 60C-20 20 40 20 30 60M90 70C90 30 150 30 150 66" stroke="#f6b83c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
      <g filter="url(#ps)"><path d="M0 920H1920V1080H0Z" fill="#a8192a" /></g><path d="M0 920H1920V944H0Z" fill="#f6b83c" />{ar(17, (i) => <path key={i} d={`M${i * 120} 1080V1010a60 52 0 0 1 120 0V1080`} fill="none" stroke="#f6b83c" strokeWidth={6} opacity={0.55} />)}
      <g transform="translate(450 920) scale(1.02)">{lion(0)}</g><g transform="translate(1470 920) scale(-1.02 1.02)">{lion(0.5)}</g>
      <g transform={`translate(${f1(960 + bx)} ${f1(800 - b * 2.2)})`}><path d={`M-70 30C${f1(-150 + wave(t, 2) * 20)} 60 -160 ${f1(100 + wave(t, 2, 0.2) * 20)} -210 90M70 30C${f1(150 + wave(t, 2) * 20)} 60 160 ${f1(100 - wave(t, 2, 0.2) * 20)} 210 90`} stroke={R} strokeWidth={17} fill="none" strokeLinecap="round" /><g filter="url(#ps)"><circle r={92} fill={R} /></g><g transform={`rotate(${f1(t * 720)})`}>{ar(6, (i) => <g key={i} transform={`rotate(${i * 60})`}><path d="M0 0C-26 -30 -26 -62 0 -86C26 -62 26 -30 0 0Z" fill={G} /><path d="M0 -20C-10 -34 -10 -52 0 -64C10 -52 10 -34 0 -20Z" fill={R} /></g>)}<circle r={19} fill={C} /></g></g>
      {[[-1, 0], [1, 0]].map(([s], i) => <g key={i} transform={`translate(${960 + s * 560} ${f1(190 + wave(t, 1, 0.3) * 8)}) scale(${s} 1)`} filter="url(#ps)"><path d="M-130 40C-180 40 -180 -24 -128 -26C-126 -80 -40 -86 -20 -36C20 -64 80 -40 72 6C110 0 124 40 90 40Z" fill="#d83a34" /><path d="M-90 14C-90 -22 -36 -22 -40 14M0 18C0 -12 44 -10 42 18" stroke="#f6b83c" strokeWidth={8} fill="none" strokeLinecap="round" /></g>)}
    </Svg>
  );
};
