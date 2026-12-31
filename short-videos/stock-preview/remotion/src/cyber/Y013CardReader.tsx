import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** Kad akses menghampiri pembaca dinding, gelombang bertukar, lampu hijau, pintu kaca menggelongsor. */
export const Y013CardReader: React.FC = () => {
  const t = useT();
  const near = ss(0.06, 0.26, t) - ss(0.5, 0.7, t), ok = ss(0.3, 0.33, t) - ss(0.74, 0.8, t), door = ss(0.38, 0.56, t) - ss(0.78, 0.96, t);
  const led = ok > 0.5 ? '#2fe08a' : '#ff5a3d';
  return (
    <AbsoluteFill style={{background: '#f4e7d1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="gls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#cfeaf0" stopOpacity="0.85" /><stop offset="1" stopColor="#7fb9cf" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="cd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff9d4a" /><stop offset="1" stopColor="#ef6a2c" /></linearGradient>
          <clipPath id="dr"><rect x={1130} y={120} width={650} height={790} /></clipPath>
        </defs>
        <rect width={W} height={910} fill="#f4e7d1" /><rect width={W} height={910} fill="#eddbbd" opacity={0.5} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 220} y={60} width={196} height={790} rx={6} fill="#f9efdd" opacity={0.75} />)}
        <rect y={905} width={W} height={175} fill="#24375e" /><rect y={905} width={W} height={12} fill="#3f5a8f" /><path d="M1130 917H1780L1900 1080H1010Z" fill="#35507f" opacity={0.7} /><path d="M1130 917H1780L1840 1000H1070Z" fill="#ffe2a4" opacity={0.5 * door} />
        {/* bilik dalam */}
        <rect x={1100} y={90} width={710} height={820} fill="#182746" />
        <g clipPath="url(#dr)">
          <rect x={1130} y={120} width={650} height={790} fill="#ffcf73" /><rect x={1130} y={730} width={650} height={180} fill="#e9a54a" />
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1180 + i * 200} 260)`}><rect width={160} height={500} rx={10} fill="#2b4478" />{Array.from({length: 9}, (_, k) => <g key={k}><rect x={14} y={20 + k * 52} width={132} height={36} rx={6} fill="#1b2d55" /><circle cx={34} cy={38 + k * 52} r={6} fill={wave(t, 3 + ((k * 7 + i * 3) % 5), k * 0.17 + i * 0.3) > 0 ? '#5ff0b0' : '#2a6b6b'} /><rect x={56} y={34 + k * 52} width={74} height={7} rx={3} fill="#4668a8" /></g>)}</g>)}
          {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 300 * door} 0)`}><rect x={s < 0 ? 1130 : 1455} y={120} width={325} height={790} fill="url(#gls)" /><rect x={s < 0 ? 1138 : 1463} y={128} width={309} height={774} fill="none" stroke="#24375e" strokeWidth={16} /><path d={`M${s < 0 ? 1180 : 1505} 560L${s < 0 ? 1380 : 1705} 240M${s < 0 ? 1240 : 1565} 580L${s < 0 ? 1400 : 1725} 330`} stroke="#fff" strokeWidth={14} opacity={0.55} strokeLinecap="round" /><rect x={s < 0 ? 1412 : 1482} y={440} width={14} height={170} rx={7} fill="#24375e" /></g>)}
        </g>
        <rect x={1115} y={105} width={680} height={805} fill="none" stroke="#24375e" strokeWidth={30} /><circle cx={1455} cy={62} r={18} fill={led} /><circle cx={1455} cy={62} r={34} fill={led} opacity={0.25} />
        {/* pembaca */}
        <rect x={768} y={392} width={230} height={340} rx={36} fill="#c9b08a" opacity={0.6} /><rect x={750} y={372} width={230} height={340} rx={36} fill="#24375e" /><rect x={766} y={388} width={198} height={308} rx={26} fill="#30497b" />
        <rect x={790} y={410} width={150} height={16} rx={8} fill={led} /><rect x={780} y={400} width={170} height={36} rx={18} fill={led} opacity={0.25 + 0.15 * wave(t, 6)} />
        <g transform="translate(865 570)" fill="none" stroke={ok > 0.5 ? '#2fe08a' : '#ffd38a'} strokeWidth={14} strokeLinecap="round">
          {ok > 0.5 ? <path d="M-46 4L-12 38L50 -34" stroke="#2fe08a" strokeWidth={20} strokeLinejoin="round" /> : [28, 58, 88].map((q, i) => <path key={q} d={`M${-q * 0.72} ${q * 0.4 + 10}A${q} ${q} 0 0 1 ${-q * 0.72} ${-q * 0.4 - 10}`} transform="translate(46 0)" opacity={0.35 + 0.65 * Math.max(0, wave(t, 6, -i * 0.16))} />)}
        </g>
        {/* kad */}
        <g transform={`translate(${300 + 235 * near} ${640 - 50 * near + wave(t, 2) * 8}) rotate(${-14 + 10 * near})`}>
          <rect x={-168} y={-96} width={336} height={216} rx={26} fill="#c9b08a" opacity={0.55} transform="translate(16 20)" /><rect x={-168} y={-108} width={336} height={216} rx={26} fill="url(#cd)" />
          <path d="M-168 20C-60 -40 40 90 168 10V82Q168 108 142 108H-142Q-168 108 -168 82Z" fill="#ffd38a" opacity={0.55} /><rect x={-134} y={-74} width={72} height={54} rx={10} fill="#ffe7b0" /><path d="M-134 -47H-62M-110 -74V-20M-86 -74V-20" stroke="#c98e35" strokeWidth={4} />
          <g fill="#fff"><rect x={-134} y={26} width={150} height={14} rx={7} /><rect x={-134} y={54} width={96} height={14} rx={7} opacity={0.7} /></g><g transform="translate(108 -46)" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round">{[12, 26, 40].map((q) => <path key={q} d={`M${-10} ${-q}A${q} ${q} 0 0 1 ${-10} ${q}`} transform="translate(-16 0)" />)}</g>
        </g>
        {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1, o = near * (1 - ok) * Math.sin(Math.PI * u); return <path key={i} d={`M${716 - u * 20} ${510 - 20 * i}q-${26 + i * 4} ${60 + 20 * i} 0 ${120 + 40 * i}`} fill="none" stroke="#ef6a2c" strokeWidth={9} strokeLinecap="round" opacity={o} />; })}
        {/* pokok */}
        <g transform="translate(120 905)"><path d="M-56 -120H56L40 0H-40Z" fill="#ef6a2c" /><path d="M-56 -120H56L52 -92H-52Z" fill="#c94f1c" />{[-62, -38, -14, 12, 36, 60].map((a, i) => <g key={a} transform={`translate(0 -116) rotate(${a + wave(t, 1, i * 0.13) * 3})`}><path d={`M0 0C-30 -70 -26 -150 0 ${-200 - (i % 2) * 40}C26 -150 30 -70 0 0Z`} fill={i % 2 ? '#2f8f6e' : '#1f6f58'} /><path d="M0 0V-180" stroke="#8fd3b0" strokeWidth={3} opacity={0.6} /></g>)}</g>
      </svg>
    </AbsoluteFill>
  );
};
