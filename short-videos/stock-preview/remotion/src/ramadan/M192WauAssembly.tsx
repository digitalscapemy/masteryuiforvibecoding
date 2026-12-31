import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Wau bulan: rangka buluh, kertas hitam, potongan merah dan emas berlapis dalam ruang 3D, terpisah lalu melekat. */
const sm = (v: number) => v * v * (3 - 2 * v);
const WING = 'M0 -70C90 -150 260 -190 430 -120C360 -20 200 60 0 46C-200 60 -360 -20 -430 -120C-260 -190 -90 -150 0 -70Z';
const TAIL = 'M0 150C70 150 104 190 100 236C190 222 262 170 290 90C320 250 190 390 0 390C-190 390 -320 250 -290 90C-262 170 -190 222 -100 236C-104 190 -70 150 0 150Z';
const SPINE = 'M-16 -270C-30 -180 -40 -90 -34 0C-30 70 -24 120 -30 170H30C24 120 30 70 34 0C40 -90 30 -180 16 -270C8 -296 -8 -296 -16 -270Z';
const CL = (() => { const r = mulberry32(5); return Array.from({length: 7}, (_, i) => ({x: r() * W, y: 120 + i * 140, s: 0.7 + r() * 0.8, p: r(), c: ['#f6a27a', '#f8bd8d', '#f28d72', '#fbd3a4'][i % 4]})); })();
const flower = (n: number, r: number, c1: string, c2: string) => <g>{Array.from({length: n}, (_, i) => <path key={i} transform={`rotate(${(i * 360) / n})`} d={`M0 ${-r * 0.2}C${-r * 0.42} ${-r * 0.5} ${-r * 0.3} ${-r * 0.9} 0 ${-r}C${r * 0.3} ${-r * 0.9} ${r * 0.42} ${-r * 0.5} 0 ${-r * 0.2}Z`} fill={c1} />)}<circle r={r * 0.26} fill={c2} /></g>;

export const M192WauAssembly: React.FC = () => {
  const t = useT(), e = sm(0.5 + 0.5 * Math.cos(TAU * t)), ry = -26 + wave(t, 1, 0.1) * 15, rx = 10 + wave(t, 1, 0.35) * 6;
  /** Unjuran affine setiap lapisan (bukan CSS 3D: lapisan GPU boleh hilang semasa render video). */
  const rad = Math.PI / 180, ax = rx * rad, ay = ry * rad, az = wave(t, 1, 0.6) * 3 * rad;
  const rotv = (x: number, y: number, z: number) => { const x1 = x * Math.cos(az) - y * Math.sin(az), y1 = x * Math.sin(az) + y * Math.cos(az), x2 = x1 * Math.cos(ay) + z * Math.sin(ay), z2 = -x1 * Math.sin(ay) + z * Math.cos(ay); return [x2, y1 * Math.cos(ax) - z2 * Math.sin(ax), y1 * Math.sin(ax) + z2 * Math.cos(ax)]; };
  const Layer: React.FC<{z: number; children: React.ReactNode}> = ({z, children}) => { const o = rotv(0, 0, z), s = 1900 / (1900 - o[2]), u = rotv(1, 0, 0), v = rotv(0, 1, 0), m = `matrix(${u[0] * s} ${u[1] * s} ${v[0] * s} ${v[1] * s} ${o[0] * s} ${o[1] * s})`; return <><g transform={`translate(4 11) ${m}`} opacity={0.34} style={{filter: 'brightness(0)'}}>{children}</g><g transform={m}>{children}</g></>; };
  const d = 92 * e + 3;
  const mir = (f: React.ReactNode) => <>{f}<g transform="scale(-1 1)">{f}</g></>;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg,#5b2a6b 0%,#c24d6a 42%,#f59a6b 78%,#ffd08f 100%)', overflow: 'hidden'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <circle cx={420} cy={800} r={150} fill="#ffe7b0" opacity={0.55} />
        {CL.map((c, i) => <g key={i} transform={`translate(${c.x + wave(t, 1, c.p) * 36} ${c.y}) scale(${c.s})`} opacity={0.32 + i * 0.06}><path d="M-230 34C-250 0 -200 -26 -160 -14C-140 -66 -60 -70 -30 -30C0 -66 80 -60 96 -14C140 -36 200 -14 196 20C230 24 236 40 210 44H-200C-220 44 -228 40 -230 34Z" fill="#5a1838" opacity={0.3} transform="translate(8 13)" /><path d="M-230 34C-250 0 -200 -26 -160 -14C-140 -66 -60 -70 -30 -30C0 -66 80 -60 96 -14C140 -36 200 -14 196 20C230 24 236 40 210 44H-200C-220 44 -228 40 -230 34Z" fill={c.c} /></g>)}
        {/* bukit papercut */}
        <path d="M0 960C200 860 380 930 560 900S900 800 1120 890S1600 960 1920 850V1080H0Z" fill="#a1385c" /><path d="M0 1010C260 930 460 1010 740 980S1300 940 1920 990V1080H0Z" fill="#5c1c45" />{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${90 + i * 74 + (i % 2) * 20} ${984 - (i % 3) * 9}) scale(${0.7 + (i % 3) * 0.2})`} stroke="#3a0f30" fill="none"><path d="M0 10C4 -40 -2 -80 6 -120" strokeWidth={7} />{[-150, -115, -80, -50, -20, 15].map((a) => <path key={a} transform={`translate(6 -120) rotate(${a + wave(t, 1, i / 7) * 4})`} d="M0 0Q30 -14 58 12" strokeWidth={8} strokeLinecap="round" />)}</g>)}
        <path d={`M1240 ${620 + wave(t, 1) * 14}C1000 820 700 900 420 1080`} stroke="#ffe7c0" strokeWidth={3} fill="none" opacity={0.75} />
      </svg>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <g transform={`translate(1270 ${540 + wave(t, 1) * 14})`}>
          <Layer z={-d * 2}><g stroke="#d9a860" fill="none" strokeLinecap="round"><path d={WING} strokeWidth={11} /><path d={TAIL} strokeWidth={11} /><path d="M0 -300V400M-330 -110C-120 -30 120 -30 330 -110" strokeWidth={13} /><path d="M-180 -330C-90 -380 90 -380 180 -330" strokeWidth={14} /><path d={`M-180 -330Q0 ${-318 + wave(t, 10) * 9} 180 -330`} stroke="#fff3d6" strokeWidth={4} /><path d="M0 -300V-364" strokeWidth={12} /></g><path d="M0 -300V400M-330 -110C-120 -30 120 -30 330 -110" stroke="#f7d79c" strokeWidth={4} fill="none" /></Layer>
          <Layer z={-d}><path d={WING} fill="#23131f" /><path d={TAIL} fill="#23131f" /><path d={SPINE} fill="#23131f" /></Layer>
          <Layer z={0}><path d={WING} fill="none" stroke="#e8b23e" strokeWidth={12} transform="translate(0 -8) scale(.93 .86)" /><path d={TAIL} fill="none" stroke="#e8b23e" strokeWidth={11} transform="translate(0 34) scale(.91)" />{mir(<><path d="M50 -44C120 -96 230 -126 350 -106C290 -50 180 -4 50 6Z" fill="#c9202f" /><path d="M96 246C180 238 244 190 272 130C280 250 160 356 20 366C70 340 92 300 96 246Z" fill="#c9202f" /></>)}<path d={SPINE} fill="#e8b23e" transform="scale(.7 .92)" /></Layer>
          <Layer z={d}>{mir(<><path d="M60 -30C110 -40 130 -70 170 -66C200 -64 210 -40 190 -30C176 -22 164 -34 172 -44M190 -84C230 -96 270 -110 320 -102M96 -6C140 -10 190 -24 230 -50" stroke="#ffd76a" strokeWidth={9} fill="none" strokeLinecap="round" /><g transform="translate(238 -88)">{flower(8, 33, '#ffd76a', '#c9202f')}</g><g transform="translate(120 -58)">{flower(6, 27, '#ff8a4c', '#ffd76a')}</g><path d="M250 180C236 260 170 320 80 344M226 236l26 6M190 286l22 18M140 322l12 24" stroke="#ffd76a" strokeWidth={9} fill="none" strokeLinecap="round" /></>)}</Layer>
          <Layer z={d * 2}><g transform="translate(0 -16)">{flower(12, 62, '#fff0c4', '#c9202f')}{flower(8, 34, '#ff8a4c', '#ffd76a')}</g><g transform="translate(0 -168)">{flower(8, 36, '#ffd76a', '#c9202f')}</g><g transform="translate(0 296)">{flower(10, 56, '#fff0c4', '#c9202f')}{flower(8, 28, '#ff8a4c', '#ffd76a')}</g>{[-430, 430].map((x) => <g key={x} transform={`translate(${x} -122) rotate(${wave(t, 2) * 8})`}>{[-2, -1, 0, 1, 2].map((k) => <path key={k} d={`M0 0Q${k * 8} 34 ${k * 12} 74`} stroke={k % 2 ? '#ffd76a' : '#c9202f'} strokeWidth={7} fill="none" strokeLinecap="round" />)}<circle r={12} fill="#fff0c4" /></g>)}</Layer>
        </g>
      </svg>
    </AbsoluteFill>
  );
};
