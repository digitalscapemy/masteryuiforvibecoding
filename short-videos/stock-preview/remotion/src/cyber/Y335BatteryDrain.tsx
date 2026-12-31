import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bank kuasa lut sinar: enam sel cecair limau disedut keluar ke kabel merah, kemudian diisi semula. */
const BUB = (() => { const r = mulberry32(3); return Array.from({length: 60}, () => ({c: Math.floor(r() * 6), x: (r() - 0.5) * 2, p: r(), s: 3 + r() * 7, k: 2 + Math.floor(r() * 3)})); })();
const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export const Y335BatteryDrain: React.FC = () => {
  const t = useT(), lv = (i: number) => 0.06 + 0.86 * (1 - ss(0.06 + (5 - i) * 0.065, 0.2 + (5 - i) * 0.065, t) + ss(0.62 + i * 0.045, 0.74 + i * 0.045, t));
  const X = 560, CW = 164, TOP = 330, HH = 420, drain = ss(0.04, 0.1, t) * (1 - ss(0.54, 0.6, t)), fill = ss(0.6, 0.65, t) * (1 - ss(0.95, 1, t)), tot = Array.from({length: 6}, (_, i) => lv(i)).reduce((a, b) => a + b, 0) / 6;
  const cab = 'M560 610C460 610 420 700 330 690S220 560 120 590S20 700 -60 690', inn = 'M1610 470C1720 470 1740 380 1820 380H1960';
  return (
    <AbsoluteFill style={{background: '#dfeef0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f4fafa" /><stop offset="0.6" stopColor="#cfe3e6" /><stop offset="1" stopColor="#a9c6cc" /></linearGradient>
          <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b9d2d6" /><stop offset="1" stopColor="#8fb0b7" /></linearGradient>
          <linearGradient id="gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.75" /><stop offset="0.2" stopColor="#e8f7f8" stopOpacity="0.25" /><stop offset="0.8" stopColor="#b9d8dc" stopOpacity="0.28" /><stop offset="1" stopColor="#fff" stopOpacity="0.7" /></linearGradient>
          <linearGradient id="lm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7fbf1a" /><stop offset="0.3" stopColor="#d6f75a" /><stop offset="0.6" stopColor="#a4e02a" /><stop offset="1" stopColor="#5f9a12" /></linearGradient>
          <linearGradient id="rd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b3122c" /><stop offset="0.3" stopColor="#ff7a8a" /><stop offset="0.6" stopColor="#ee2a48" /><stop offset="1" stopColor="#8f0c22" /></linearGradient>
          <linearGradient id="mt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7fafb" /><stop offset="0.45" stopColor="#aebcc2" /><stop offset="0.55" stopColor="#82949c" /><stop offset="1" stopColor="#dbe5e8" /></linearGradient>
          <linearGradient id="sh2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.55" /><stop offset="0.35" stopColor="#fff" stopOpacity="0.05" /><stop offset="1" stopColor="#5f8a92" stopOpacity="0.28" /></linearGradient>
          <radialGradient id="gw"><stop offset="0" stopColor="#c9f53a" stopOpacity="0.75" /><stop offset="1" stopColor="#c9f53a" stopOpacity="0" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#23454d" stopOpacity="0.5" /><stop offset="1" stopColor="#23454d" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><path d="M0 800H1920V1080H0Z" fill="url(#tb)" /><path d="M0 802H1920" stroke="#fff" strokeWidth={4} opacity={0.75} />
        {Array.from({length: 12}, (_, i) => <path key={i} d={`M${960 + (i - 5.5) * 190} 802L${960 + (i - 5.5) * 330} 1080`} stroke="#fff" strokeWidth={2} opacity={0.22} />)}
        <circle cx={1080} cy={540} r={720} fill="url(#gw)" opacity={tot * 0.6} /><ellipse cx={1085} cy={846} rx={640} ry={56} fill="url(#sh)" /><ellipse cx={1085} cy={880} rx={520} ry={40} fill="url(#gw)" opacity={tot * 0.7} />
        {/* kabel */}
        {[[cab, '#ee2a48', drain, 1], [inn, '#8ed11f', fill, 1]].map(([d, c, o, s], i) => <g key={i} fill="none" strokeLinecap="round"><path d={d as string} stroke="#23454d" strokeWidth={36} opacity={0.2} transform="translate(6 22)" /><path d={d as string} stroke="#eef6f7" strokeWidth={34} /><path d={d as string} stroke="#c3d6da" strokeWidth={22} /><path d={d as string} stroke={c as string} strokeWidth={17} opacity={o as number} strokeDasharray="70 34" strokeDashoffset={(i ? 1 : -1) * +(s as number) * t * 104 * 12} /><path d={d as string} stroke="#fff" strokeWidth={5} transform="translate(0 -9)" opacity={0.8} /></g>)}
        <rect x={500} y={574} width={80} height={72} rx={12} fill="url(#mt)" /><rect x={1590} y={434} width={80} height={72} rx={12} fill="url(#mt)" />
        {/* badan belakang */}
        <rect x={X} y={TOP - 60} width={1050} height={HH + 150} rx={74} fill="url(#gl)" /><rect x={X} y={TOP - 60} width={1050} height={HH + 150} rx={74} fill="none" stroke="#fff" strokeWidth={7} />
        {/* bar litar atas & bawah */}
        <rect x={X + 34} y={TOP - 34} width={982} height={34} rx={10} fill="#2f7d6a" /><rect x={X + 34} y={TOP + HH + 26} width={982} height={34} rx={10} fill="#2f7d6a" />{Array.from({length: 24}, (_, i) => <rect key={i} x={X + 54 + i * 40} y={TOP + (i % 2 ? HH + 35 : -26)} width={22} height={14} rx={3} fill={i % 5 === 0 ? '#ffd76a' : '#184b40'} />)}
        {Array.from({length: 6}, (_, i) => {
          const x = X + 42 + i * CW, l = lv(i), low = l < 0.3, y = TOP + 30 + (HH - 40) * (1 - l), w = CW - 22, a = 7 * (drain + fill) + 3, wv = Array.from({length: 13}, (_, j) => `${x + (j / 12) * w} ${y + a * Math.sin(j * 0.9 + 6.283 * (3 * t + i * 0.2))}`).join('L');
          return <g key={i}><rect x={x + w / 2 - 26} y={TOP - 6} width={52} height={22} rx={6} fill="url(#mt)" /><clipPath id={`c${i}`}><rect x={x} y={TOP + 12} width={w} height={HH} rx={34} /></clipPath><rect x={x} y={TOP + 12} width={w} height={HH} rx={34} fill="#fff" opacity={0.35} />
            <g clipPath={`url(#c${i})`}><path d={`M${wv}V${TOP + HH + 30}H${x}Z`} fill={low ? 'url(#rd)' : 'url(#lm)'} /><ellipse cx={x + w / 2} cy={y} rx={w / 2} ry={10} fill={low ? '#ffb3bd' : '#eaffa0'} opacity={0.8} />
              {BUB.filter((b) => b.c === i).map((b, j) => { const k = (t * b.k + b.p) % 1, by = TOP + HH - k * (TOP + HH - y); return <circle key={j} cx={x + w / 2 + b.x * w * 0.36} cy={by} r={b.s * Math.min(1, (1 - k) * 5) * Math.min(1, k * 8)} fill="#fff" opacity={0.6} />; })}</g>
            <rect x={x} y={TOP + 12} width={w} height={HH} rx={34} fill="none" stroke="#fff" strokeWidth={5} opacity={0.9} /><rect x={x + 14} y={TOP + 40} width={14} height={HH - 70} rx={7} fill="#fff" opacity={0.6} /><rect x={x + w - 20} y={TOP + 60} width={6} height={HH - 130} rx={3} fill="#fff" opacity={0.4} />
            <circle cx={x + w / 2} cy={TOP + HH + 43} r={8} fill={low ? '#ff3b55' : '#d6f75a'} opacity={low ? 0.6 + 0.4 * wave(t, 10) : 1} /></g>;
        })}
        <rect x={X} y={TOP - 60} width={1050} height={HH + 150} rx={74} fill="url(#sh2)" /><path d={`M${X + 70} ${TOP - 44}H${X + 760}L${X + 520} ${TOP + 60}H${X + 26}Q${X + 20} ${TOP - 30} ${X + 70} ${TOP - 44}Z`} fill="#fff" opacity={0.28} />
      </svg>
    </AbsoluteFill>
  );
};
