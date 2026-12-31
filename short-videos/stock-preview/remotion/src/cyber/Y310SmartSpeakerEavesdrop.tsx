import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Risograph dua warna: pembesar suara pintar menyerap gelombang bunyi bilik; cincin LED berputar. */
const PAPER = '#f6efe0', PINK = '#ff5f7e', BLUE = '#2a45b8', MIX = '#5b2a86';
const GRAIN = (() => { const r = mulberry32(2); return [0, 1].map(() => Array.from({length: 420}, () => `M${(r() * W).toFixed(0)} ${(r() * H).toFixed(0)}h${(1 + r() * 3).toFixed(1)}v${(1 + r() * 3).toFixed(1)}h-3z`).join('')); })();
const CX = 640, TOP = 300, BOT = 900, RX = 215, RY = 62;
const MESH = (() => { const o: [number, number, number, number][] = []; for (let j = 0; j < 27; j++) for (let i = 0; i < 25; i++) { const a = Math.PI * ((i + (j % 2) * 0.5) / 25); const x = -Math.cos(a) * RX * 0.985, y = Math.sin(a) * RY; o.push([x, TOP + 40 + j * 20.6 + y, Math.sin(a), Math.cos(a)]); } return o; })();

export const Y310SmartSpeakerEavesdrop: React.FC = () => {
  const t = useT();
  const arc = (r: number, amp: number, ph: number) => Array.from({length: 61}, (_, i) => { const a = -1.12 + (i / 60) * 2.24, q = r + amp * Math.sin(i * 0.9 + TAU * (4 * t + ph)) * Math.cos(a * 1.4); return `${i ? 'L' : 'M'}${(CX + 60 + Math.cos(a) * q).toFixed(1)} ${(600 + Math.sin(a) * q * 0.92).toFixed(1)}`; }).join('');
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="dp" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><circle cx="8" cy="8" r="4.4" fill={PINK} /></pattern><pattern id="db" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)"><circle cx="7" cy="7" r="3" fill={BLUE} /></pattern><clipPath id="b"><path d={`M${CX - RX} ${TOP}V${BOT}A${RX} ${RY} 0 0 0 ${CX + RX} ${BOT}V${TOP}A${RX} ${RY} 0 0 0 ${CX - RX} ${TOP}Z`} /></clipPath></defs>
        <rect width={W} height={H} fill={PAPER} />
        <circle cx={CX - 20} cy={560} r={470} fill={PINK} opacity={0.9} /><circle cx={CX - 20} cy={560} r={530 + 10 * wave(t, 1)} fill="none" stroke={PINK} strokeWidth={10} strokeDasharray="4 26" strokeLinecap="round" transform={`rotate(${t * 360 / 1} ${CX - 20} 560)`} />
        {/* rak */}
        <rect y={930} width={W} height={150} fill={BLUE} /><rect y={930} width={W} height={18} fill={MIX} /><path d="M0 976H1920M0 1020H1920" stroke={PAPER} strokeWidth={3} opacity={0.35} /><rect x={170} y={944} width={940} height={136} fill="url(#dp)" opacity={0.55} />
        {/* gelombang masuk */}
        {Array.from({length: 7}, (_, i) => { const k = (t * 3 + i / 7) % 1, r = 1180 - k * 960, o = Math.min(1, k * 5) * Math.min(1, (1 - k) * 5); return <path key={i} d={arc(r, 16 * (1 - k) + 3, i * 0.37)} fill="none" stroke={i % 2 ? PINK : BLUE} strokeWidth={(6 + 14 * k) * o + 0.01} strokeLinecap="round" />; })}
        {/* titik suara tersedut */}
        {Array.from({length: 26}, (_, i) => { const k = (t * 2 + i / 26 * 7) % 1, a = -0.95 + ((i * 0.618) % 1) * 1.9 + 0.5 * k, r = 1160 - k * 920; return <circle key={i} cx={CX + 60 + Math.cos(a) * r} cy={600 + Math.sin(a) * r * 0.9} r={(7 + (i % 4) * 4) * Math.sin(Math.PI * k)} fill={i % 3 ? BLUE : PINK} />; })}
        {/* badan */}
        <ellipse cx={CX + 40} cy={946} rx={270} ry={34} fill={MIX} />
        <g clipPath="url(#b)">
          <rect x={CX - RX} y={TOP - 70} width={RX * 2} height={BOT - TOP + 160} fill={BLUE} /><rect x={CX + 60} y={TOP - 70} width={RX} height={BOT - TOP + 160} fill={MIX} opacity={0.7} />
          {MESH.map(([x, y, s, c], i) => { const w = 0.62 + 0.38 * Math.sin(TAU * (3 * t) + Math.hypot(x - 150, y - 600) * 0.035); return <ellipse key={i} cx={CX + x} cy={y} rx={6.6 * s * w + 0.4} ry={6.4 * w} fill={c < -0.62 ? '#8fa5ff' : c > 0.45 ? '#c0689f' : PAPER} />; })}
          <path d={`M${CX - RX} ${BOT - 22}A${RX} ${RY} 0 0 0 ${CX + RX} ${BOT - 22}V${BOT + 80}H${CX - RX}Z`} fill="#1b2d80" />
        </g>
        <ellipse cx={CX} cy={TOP} rx={RX} ry={RY} fill="#1b2d80" /><ellipse cx={CX} cy={TOP - 5} rx={RX - 16} ry={RY - 8} fill={MIX} />
        {Array.from({length: 40}, (_, i) => { const a = (i / 40) * TAU, l = Math.max(0, Math.cos(a - TAU * 2 * t)) ** 3; return <ellipse key={i} cx={CX + Math.cos(a) * (RX - 32)} cy={TOP - 5 + Math.sin(a) * (RY - 15)} rx={6 + 6 * l} ry={3.4 + 3 * l} fill={l > 0.25 ? '#fff' : PINK} opacity={0.35 + 0.65 * l} />; })}
        <g fill={PINK} transform={`translate(${CX} ${TOP - 6}) scale(1 0.36)`}><circle r={13} /><circle cx={-70} r={13} /><circle cx={70} r={13} /></g>
        {/* daun riso */}
        <g transform="translate(196 930)">{[-46, -22, 4, 28].map((a, i) => <g key={a} transform={`rotate(${a + 3 * wave(t, 2, i * 0.2)})`}><path d="M0 0C-60 -110 -40 -260 0 -330C40 -260 60 -110 0 0Z" fill={i % 2 ? BLUE : MIX} /><path d="M0 -20V-290M0 -90L26 -130M0 -90L-26 -130M0 -160L28 -200M0 -160L-28 -200" stroke={PAPER} strokeWidth={5} fill="none" /></g>)}<path d="M-80 -90H80L62 10H-62Z" fill={PINK} /><path d="M-80 -90H80L62 10H-62Z" fill="url(#db)" /></g>
        <path d={GRAIN[0]} fill={PAPER} opacity={0.75} /><path d={GRAIN[1]} fill={BLUE} opacity={0.22} />
      </svg>
    </AbsoluteFill>
  );
};
