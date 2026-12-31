import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kabinet kayu tiga puluh pintu: pintu membuka bergilir melintasi grid, menampakkan ruang bercahaya dan objek kecil. */
const X0 = 760, Y0 = 118, CW = 172, CH = 164, PW = 146, PH = 138;
const ss = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const COL = ['#9fd8c0', '#f7efe0', '#f2a98f', '#5fae9c', '#f6cf7e'], ACC = ['#2f7a68', '#c9735a', '#8f3f34', '#fdf3dc', '#a8631f'];
const rn = mulberry32(7);
const CELL = Array.from({length: 30}, (_, i) => ({c: (i * 2 + Math.floor(i / 6)) % 5, m: Math.floor(rn() * 5), o: (i * 7) % 6, r: rn()}));
const GRAIN = Array.from({length: 60}, () => ({y: rn() * H, x: rn() * W, l: 160 + rn() * 500, o: 0.08 + rn() * 0.16}));
const Item: React.FC<{k: number; t: number; p: number}> = ({k, t, p}) => {
  const s = wave(t, 3, p) * 6;
  if (k === 0) return <g transform={`rotate(${s} 0 -60)`}><path d="M0 -62V-34" stroke="#6b3a14" strokeWidth={3} /><path d="M-14 -34H14L24 -14L16 34H-16L-24 -14Z" fill="#c8762c" /><path d="M-9 -26H9L15 -12L10 26H-10L-15 -12Z" fill="#fff2ae" /></g>;
  if (k === 1) return <path transform={`rotate(${s * 2})`} d="M14 -42A44 44 0 1 0 14 42A35 35 0 1 1 14 -42Z" fill="#fff6d2" />;
  if (k === 2) return <g transform="translate(0 22)">{[[-22, 8], [20, 8], [0, -10], [0, 12]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20 - 20})`}><ellipse rx={24} ry={13} fill="#6b2a12" /><path d="M-13 -4Q0 -10 14 -3" stroke="#e59a58" strokeWidth={3} fill="none" /></g>)}</g>;
  if (k === 3) return <path transform={`rotate(${s * 3})`} d="M0 -44L11 -13L44 0L11 13L0 44L-11 13L-44 0L-11 -13Z" fill="#fffbe4" />;
  if (k === 4) return <g transform={`translate(0 6) rotate(${s})`}><path d="M0 -40L38 6L0 46L-38 6Z" fill="#5fa857" /><path d="M-25 -9L13 30M-12 -25L25 12M25 -9L-13 30M12 -25L-25 12" stroke="#d8f0a0" strokeWidth={6} /></g>;
  return <g transform="translate(0 40)"><path d="M-22 0V-50H22V0Z" fill="#fff6d2" /><path d="M-24 -50C-26 -74 -8 -78 0 -94C8 -78 26 -74 24 -50Z" fill="#2f8f7c" /><path d="M-8 0V-20A8 9 0 0 1 8 -20V0Z" fill="#6b3a14" /></g>;
};

export const M275ThirtyDoors: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dff0e6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eaf6ee" /><stop offset="1" stopColor="#b8dccb" /></linearGradient>
          <linearGradient id="wd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f0c792" /><stop offset="1" stopColor="#c88f56" /></linearGradient>
          <radialGradient id="in" cx="0.5" cy="0.55" r="0.7"><stop offset="0" stopColor="#ffe28a" /><stop offset="0.6" stopColor="#f29a3a" /><stop offset="1" stopColor="#9c4a17" /></radialGradient>
          <radialGradient id="gl"><stop offset="0" stopColor="#ffdc8a" stopOpacity="0.75" /><stop offset="1" stopColor="#ffdc8a" stopOpacity="0" /></radialGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8fc4b0" /><stop offset="1" stopColor="#6aa592" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" /><rect y={1006} width={W} height={80} fill="url(#tb)" />
        {/* bayang + kabinet */}
        <path d={`M${X0 - 40} ${Y0 - 30}H${X0 + CW * 6 + 62}V1010H${X0 - 6}Z`} fill="#3d7a68" opacity={0.28} transform="translate(26 22)" />
        <path d={`M${X0 - 40} 1006V${Y0 - 8}C${X0 + 130} ${Y0 - 20} ${X0 + 420} ${Y0 - 40} ${X0 + CW * 3} ${Y0 - 98}C${X0 + CW * 6 - 420} ${Y0 - 40} ${X0 + CW * 6 - 130} ${Y0 - 20} ${X0 + CW * 6 + 40} ${Y0 - 8}V1006Z`} fill="url(#wd)" stroke="#a56c38" strokeWidth={4} />
        {GRAIN.filter((g) => g.x > X0 - 30 && g.x + g.l < X0 + CW * 6 + 30).map((g, i) => <path key={i} d={`M${g.x} ${g.y}q${g.l / 2} 8 ${g.l} 0`} stroke="#8f5525" strokeWidth={2.4} fill="none" opacity={g.y > Y0 ? g.o : 0} />)}
        <path transform={`translate(${X0 + CW * 3 + 5} ${Y0 - 46})`} d="M9 -26A24 24 0 1 0 9 14A19 19 0 1 1 9 -26Z" fill="#a8631f" />
        {CELL.map((d, i) => {
          const c = i % 6, r = Math.floor(i / 6), x = X0 + c * CW + (CW - PW) / 2, y = Y0 + 8 + r * CH + (CH - PH) / 2, ph = (c * 0.075 + r * 0.05 + 0.02), q = (((t - ph + 0.16) % 1) + 1) % 1, o = ss(q / 0.13) * (1 - ss((q - 0.42) / 0.14)), a = o * 1.62;
          const co = Math.cos(a), si = Math.sin(a), k = 1 + 0.32 * si, ex = PW * co * k, ey = (PH * (k - 1)) / 2;
          return <g key={i} transform={`translate(${x} ${y})`}>
            <rect x={-7} y={-7} width={PW + 14} height={PH + 14} rx={7} fill="#a56c38" /><rect width={PW} height={PH} fill="#5a2c10" />
            {o > 0.001 && <><rect width={PW} height={PH} fill="url(#in)" /><path d={`M0 0H${PW}L${PW - 20} 16H20ZM0 0L20 16V${PH - 20}L0 ${PH}Z`} fill="#6b2f0e" opacity={0.45} /><path d={`M0 ${PH}L20 ${PH - 20}H${PW - 20}L${PW} ${PH}Z`} fill="#ffe9a8" opacity={0.6} /><g transform={`translate(${PW / 2} ${PH / 2 + 2}) scale(${0.72 + 0.28 * o})`}><Item k={d.o} t={t} p={d.r} /></g><circle cx={PW / 2} cy={PH / 2} r={150} fill="url(#gl)" opacity={0.5 * o} /></>}
            {/* pintu berengsel kiri */}
            <path d={`M0 0L${ex} ${-ey}V${PH + ey}L0 ${PH}Z`} fill={co > 0 ? COL[d.c] : '#d9a66c'} stroke="#5a2c10" strokeOpacity={0.35} strokeWidth={2} /><path d={`M0 0L${ex} ${-ey}V${PH + ey}L0 ${PH}Z`} fill={co > 0 ? '#3a1c08' : '#ffcf7a'} opacity={co > 0 ? 0.28 * si : 0.25} />
            {co > 0.05 && <g transform={`matrix(${co * k} ${-ey / PW} 0 1 0 0)`}><rect x={13} y={13} width={PW - 26} height={PH - 26} rx={6} fill="none" stroke={ACC[d.c]} strokeWidth={3} opacity={0.6} /><g transform={`translate(${PW / 2} ${PH / 2})`} fill={ACC[d.c]}>{d.m === 0 && <path d="M0 -36L10 -10L36 0L10 10L0 36L-10 10L-36 0L-10 -10Z" />}{d.m === 1 && <><rect x={-23} y={-23} width={46} height={46} /><rect x={-23} y={-23} width={46} height={46} transform="rotate(45)" /><circle r={12} fill={COL[d.c]} /></>}{d.m === 2 && [0, 60, 120, 180, 240, 300].map((w) => <path key={w} transform={`rotate(${w})`} d="M0 -4C11 -14 9 -30 0 -38C-9 -30 -11 -14 0 -4Z" />)}{d.m === 3 && <path d="M9 -32A34 34 0 1 0 9 32A27 27 0 1 1 9 -32Z" />}{d.m === 4 && [[0, -20], [20, 0], [0, 20], [-20, 0]].map(([u, v], j) => <path key={j} transform={`translate(${u} ${v})`} d="M0 -15L15 0L0 15L-15 0Z" />)}</g><circle cx={PW - 17} cy={PH / 2} r={6} fill="#a8631f" /><circle cx={PW - 18} cy={PH / 2 - 2} r={2} fill="#fff" /></g>}
          </g>;
        })}
        {/* benda di atas meja kiri: tanglung mini dan kiub kayu */}
        <g transform="translate(330 1006)"><ellipse cy={4} rx={230} ry={14} fill="#2f6a58" opacity={0.35} /><rect x={-150} y={-96} width={96} height={96} rx={10} fill="#f2a98f" /><rect x={-40} y={-96} width={96} height={96} rx={10} fill="#f6cf7e" /><rect x={-96} y={-192} width={96} height={96} rx={10} fill="#f7efe0" transform={`rotate(${wave(t, 1) * 1.6} -48 -96)`} /><path transform="translate(-48 -144)" d="M8 -28A30 30 0 1 0 8 28A24 24 0 1 1 8 -28Z" fill="#c9735a" /><path transform="translate(-102 -48)" d="M0 -30L8 -8L30 0L8 8L0 30L-8 8L-30 0L-8 -8Z" fill="#fdf3dc" /><path transform="translate(8 -48)" d="M0 -30L30 0L0 30L-30 0Z" fill="#a8631f" /><circle cx={118} cy={-40} r={40} fill="#5fae9c" /><path d="M84 -58A40 40 0 0 1 130 -78" stroke="#dff3e6" strokeWidth={6} fill="none" strokeLinecap="round" /></g>
      </svg>
    </AbsoluteFill>
  );
};
