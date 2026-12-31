import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mandala kaleidoskop: cincin cip, telefon, kamera dan jam berputar berlawanan arah; denyut merah merambat keluar. */
const NV = '#0c1a2e', AU = '#e2b354', TL = '#2aa6a0', CR = '#f4e6c4', RD = '#e2453f';
const polar = (a: number, r: number) => `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
const Ring: React.FC<{n: number; r: number; rot: number; pul: number; children: (hot: number, i: number) => React.ReactNode}> = ({n, r, rot, pul, children}) => <g transform={`rotate(${rot})`}>{Array.from({length: n}, (_, i) => <g key={i} transform={`rotate(${(i * 360) / n}) translate(0 ${-r})`}>{children(pul, i)}</g>)}</g>;

export const Y349DeviceMandala: React.FC = () => {
  const t = useT(), pl = (r: number) => Math.max(0, Math.cos(TAU * (2 * t - r / 1250))) ** 8, ln = {fill: 'none', stroke: AU, strokeWidth: 3.5, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
  const mixc = (h: number, c = AU) => (h > 0.4 ? RD : c);
  return (
    <AbsoluteFill style={{background: NV}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><radialGradient id="bg"><stop offset="0" stopColor="#1f4663" /><stop offset="0.45" stopColor="#12283f" /><stop offset="1" stopColor="#070f1c" /></radialGradient><radialGradient id="rg"><stop offset="0" stopColor={RD} stopOpacity="0.8" /><stop offset="1" stopColor={RD} stopOpacity="0" /></radialGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" />
        <g transform="translate(960 540)">
          {/* sinar latar */}
          <g transform={`rotate(${t * 15})`}>{Array.from({length: 48}, (_, i) => <path key={i} d={`M${polar((i / 48) * TAU, 500)}L${polar((i / 48) * TAU, 1130)}`} stroke={i % 2 ? TL : AU} strokeWidth={i % 2 ? 2 : 4} strokeDasharray={i % 2 ? '4 14' : '40 22 6 22'} opacity={0.35} />)}</g>
          {/* 6: awan + wifi, 12 besar di luar */}
          <Ring n={24} r={820} rot={-t * 30} pul={pl(820)}>{(h, i) => (i % 2 ? <g><path d="M-62 26C-92 20 -88 -22 -56 -22C-52 -58 6 -64 20 -34C54 -46 82 -8 56 18C50 28 -40 30 -62 26Z" fill="#17405a" stroke={mixc(h)} strokeWidth={4} /><path d="M0 10V-16M-13 -4L0 -17L13 -4" {...ln} stroke={CR} strokeWidth={5} /></g> : <g {...ln} stroke={mixc(h, TL)} strokeWidth={7}>{[0, 1, 2].map((k) => <path key={k} d={`M${-18 - k * 18} ${6 - k * 19}A${26 + k * 26} ${26 + k * 26} 0 0 1 ${18 + k * 18} ${6 - k * 19}`} />)}<circle cy={26} r={7} fill={mixc(h, TL)} stroke="none" /></g>)}</Ring>
          {/* 5: telefon */}
          <circle r={640} {...ln} opacity={0.6} /><circle r={626} {...ln} strokeDasharray="4 12.4" stroke={TL} />
          <Ring n={24} r={560} rot={t * 30} pul={pl(560)}>{(h, i) => <g><rect x={-32} y={-58} width={64} height={116} rx={13} fill={i % 2 ? '#1d5f6e' : '#27385c'} stroke={AU} strokeWidth={4} /><rect x={-23} y={-45} width={46} height={82} rx={5} fill={h > 0.4 ? RD : i % 2 ? TL : AU} opacity={0.35 + 0.6 * h} />{[0, 1, 2, 3].map((k) => <rect key={k} x={-15 + (k % 2) * 17} y={-34 + Math.floor(k / 2) * 19} width={12} height={12} rx={3} fill={CR} opacity={0.9} />)}<circle cy={47} r={4.5} fill={CR} /></g>}</Ring>
          <g transform={`rotate(${-t * 30})`}>{Array.from({length: 24}, (_, i) => { const a = (i / 24) * TAU, b = ((i + 1) / 24) * TAU, m = (a + b) / 2; return <path key={i} d={`M${polar(a, 474)}Q${polar(m, 424)} ${polar(b, 474)}Q${polar(m, 516)} ${polar(a, 474)}Z`} fill={i % 2 ? TL : AU} opacity={0.28 + 0.6 * pl(470)} stroke={AU} strokeWidth={2.5} />; })}</g>
          {/* 4: kamera */}
          <Ring n={12} r={380} rot={-t * 30} pul={pl(380)}>{(h) => <g><path d="M-62 -26H-30L-20 -42H20L30 -26H62Q70 -26 70 -18V36Q70 44 62 44H-62Q-70 44 -70 36V-18Q-70 -26 -62 -26Z" fill="#17304d" stroke={AU} strokeWidth={4} /><circle cy={8} r={28} fill="#0a1424" stroke={CR} strokeWidth={4} /><circle cy={8} r={16} fill={mixc(h, TL)} /><circle cx={-6} cy={1} r={5} fill="#fff" /><circle cx={52} cy={-12} r={5} fill={h > 0.4 ? '#fff' : AU} /></g>}</Ring>
          <circle r={306} {...ln} strokeWidth={5} /><circle r={294} {...ln} stroke={TL} strokeDasharray="14 9.1" strokeDashoffset={-t * 23.1 * 8} />
          {/* 3: jam pintar */}
          <Ring n={12} r={236} rot={t * 60} pul={pl(236)}>{(h, i) => <g><path d="M-17 -44H17L13 -28H-13ZM-17 44H17L13 28H-13Z" fill={TL} /><rect x={-28} y={-29} width={56} height={58} rx={16} fill="#0a1424" stroke={AU} strokeWidth={4} /><circle r={16} fill="none" stroke={mixc(h, i % 2 ? TL : AU)} strokeWidth={6} strokeDasharray="70 31" transform={`rotate(${t * 720 + (i % 2) * 180})`} strokeLinecap="round" /></g>}</Ring>
          {/* 2: kelopak litar */}
          <g transform={`rotate(${-t * 60})`}>{Array.from({length: 12}, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d="M0 -96C-26 -122 -24 -156 0 -178C24 -156 26 -122 0 -96Z" fill={i % 2 ? '#1d5f6e' : '#6b4d1c'} stroke={AU} strokeWidth={3.5} /><path d="M0 -104V-150" stroke={mixc(pl(140), CR)} strokeWidth={4} /><circle cy={-154} r={6} fill={mixc(pl(150), CR)} /></g>)}</g>
          {/* 1: cip pusat */}
          <circle r={230} fill="url(#rg)" opacity={0.25 + 0.6 * pl(0)} /><g transform={`rotate(${t * 90})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}>{[-36, -18, 0, 18, 36].map((x) => <rect key={x} x={x - 4} y={-86} width={8} height={24} rx={3} fill={AU} />)}</g>)}<rect x={-64} y={-64} width={128} height={128} rx={14} fill="#0a1424" stroke={AU} strokeWidth={5} /><rect x={-42} y={-42} width={84} height={84} rx={8} fill="none" stroke={TL} strokeWidth={4} /></g>
          <path d="M0 -26L20 -14V10L0 24L-20 10V-14Z" fill={mixc(pl(0))} transform={`scale(${1.05 + 0.12 * wave(t, 4)})`} />
        </g>
      </svg>
    </AbsoluteFill>
  );
};
