import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Mesin kira wang kertas: helaian berkelip laju melalui kipas, timbunan atas menyusut dan bawah bertambah, tolok bar naik. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const Bill = ({x, y, w, h, k}: {x: number; y: number; w: number; h: number; k: number}) => <g><path d={`M${x} ${y}h${w}l${14} ${h}h${-w - 28}Z`} fill={k % 2 ? '#8fdc7a' : '#7acb68'} /><path d={`M${x + 16} ${y + h * 0.2}h${w - 32}l5 ${h * 0.6}h${-w + 22}Z`} fill="none" stroke="#3a8f4a" strokeWidth={3} /><ellipse cx={x + w / 2} cy={y + h / 2} rx={34} ry={h * 0.3} fill="#3a8f4a" /></g>;

export const W237NoteCounter: React.FC = () => {
  const t = useT();
  const run = ss(0.06, 0.1, t) - ss(0.7, 0.74, t), u = ss(0.08, 0.72, t) - ss(0.8, 0.96, t), up = 150 * (1 - u) + 16, dn = 16 + 134 * u, vib = run * wave(t, 60) * 2;
  return (
    <AbsoluteFill style={{background: '#dff0f2'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 2, '#e9f7f6', '#bfe0e4')}{L('bd', 0, '#f3f6f8', '#d6dee4 .5', '#a9b7c2')}{L('bk', 1, '#2f8f98', '#1d6a74')}{L('sc', 1, '#12343c', '#0a2228')}{G('sd', '#2a5a64 0 .45', '#2a5a64 1 0')}{L('dk', 1, '#24424c', '#12282f')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(8).map((i) => <circle key={i} cx={1500} cy={360} r={120 + i * 110} fill="none" stroke="#fff" strokeWidth={26} opacity={0.35 - i * 0.03} />)}
        <rect y={850} width={W} height={230} fill="#2f8f98" /><rect y={850} width={W} height={16} fill="#6fc4c9" /><path d="M0 980H1920V1080H0Z" fill="#247680" />
        <ellipse cx={680} cy={914} rx={560} ry={44} fill="url(#sd)" />
        <g transform={`translate(0 ${vib})`}>
          <path d="M330 250H1030L1076 420H284Z" fill="url(#bk)" /><path d="M356 230H1004L1024 290H336Z" fill="#1d6a74" />
          {seq(Math.round(up / 9)).map((i) => <g key={i}><Bill x={440 - i * 0.4} y={392 - i * 9} w={480} h={16} k={i} /></g>)}<g transform={`translate(0 ${392 - up})`}><Bill x={436} y={-62} w={488} h={76} k={1} /></g>
          <path d="M440 250h-26v150h40zM920 250h26v150h-40z" fill="#6fc4c9" />
          <path d="M250 410H1110Q1140 410 1144 440L1170 880Q1170 904 1146 904H214Q190 904 190 880L216 440Q220 410 250 410Z" fill="url(#bd)" /><path d="M250 410H1110Q1140 410 1144 440L1146 470H214L216 440Q220 410 250 410Z" fill="#fff" />
          <path d="M396 420H964L950 448H410Z" fill="#12282f" />
          <rect x={360} y={560} width={640} height={300} rx={22} fill="url(#dk)" />
          <g>{[480, 680, 880].map((x, k) => <g key={x} transform={`translate(${x} 610) rotate(${ss(0.06, 0.74, t) * 360 * 12 + k * 12})`}>{seq(10).map((i) => <path key={i} transform={`rotate(${i * 36})`} d="M0 0Q34 -10 58 12L52 18Q30 4 0 8Z" fill={i % 2 ? '#ffb43a' : '#e0912a'} />)}<circle r={15} fill="#f3f6f8" /></g>)}</g>
          {run > 0.02 && seq(5).map((i) => { const q = fr(t * 26 + i / 5); return <g key={i} opacity={run * Math.sin(q * Math.PI)} transform={`translate(0 ${640 + q * (180 - dn)})`}><Bill x={440} y={0} w={480} h={14 + Math.sin(q * Math.PI) * 44} k={i} /></g>; })}
          {seq(Math.round(dn / 9)).map((i) => <g key={i}><Bill x={438 - i * 0.4} y={836 - i * 9} w={484} h={16} k={i} /></g>)}<g transform={`translate(0 ${836 - dn})`}><Bill x={434} y={-30} w={492} h={44} k={0} /></g>
          <path d="M360 838H1000V842Q1000 860 978 860H382Q360 860 360 842Z" fill="#0a2228" />
          <rect x={240} y={486} width={420} height={54} rx={12} fill="url(#sc)" />{seq(16).map((i) => <rect key={i} x={254 + i * 25} y={498} width={17} height={30} rx={3} fill={i / 16 < u ? (i > 12 ? '#ff6a5a' : '#c8f04a') : '#1f4a54'} />)}
          {[0, 1, 2, 3].map((i) => <g key={i}><circle cx={740 + i * 78} cy={513} r={23} fill="#a9b7c2" /><circle cx={740 + i * 78} cy={510} r={21} fill={['#ff6a5a', '#fff', '#fff', '#c8f04a'][i]} /></g>)}<circle cx={1084} cy={513} r={12} fill={run > 0.5 ? '#c8f04a' : '#ff6a5a'} />
        </g>
        {[0, 1].map((i) => <g key={i} transform={`translate(${1290 + i * 270} ${884 + i * 40})`}><ellipse cx={90} cy={22} rx={170} ry={18} fill="#174f58" opacity={0.5} />{seq(9 - i * 3).map((k) => <g key={k}><Bill x={0} y={-k * 11} w={190} h={14} k={k} /></g>)}<g transform={`translate(0 ${-(9 - i * 3) * 11 - 30})`}><Bill x={4} y={0} w={182} h={44} k={1} /></g><path d={`M70 ${-(9 - i * 3) * 11 - 30}h48l4 44v${(9 - i * 3) * 11}h-56v-${(9 - i * 3) * 11}z`} fill="#fff" opacity={0.92} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
