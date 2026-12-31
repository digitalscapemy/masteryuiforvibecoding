import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Bilik gelap: bandar di luar terputus bekalan, tetapi bateri sandaran mengekalkan satu rak pelayan hidup. */
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const r0 = mulberry32(185);
const BD = Array.from({length: 17}, (_, i) => ({x: 990 + i * 58, w: 46 + r0() * 34, h: 120 + r0() * 330, s: i + 2, d: r0()}));
const ST = Array.from({length: 60}, () => ({x: 960 + r0() * 900, y: 130 + r0() * 380, s: 0.8 + r0() * 1.8, p: r0()}));

export const Y185UpsNight: React.FC = () => {
  const t = useT();
  const dark = ss(0.16, 0.22, t) - ss(0.84, 0.92, t), lv = 1 - 0.72 * ss(0.2, 0.82, t) + 0.72 * ss(0.86, 1, t), city = (d: number) => 1 - (ss(0.13 + d * 0.1, 0.15 + d * 0.1, t) - ss(0.82 + d * 0.1, 0.84 + d * 0.1, t));
  const bat = dark > 0.5, col = bat ? '#5dffa0' : '#63d4ff';
  return (
    <AbsoluteFill style={{background: '#0a1020'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c2a48" /><stop offset="1" stopColor="#0b1224" /></linearGradient><linearGradient id="nk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1434" /><stop offset="1" stopColor="#38508c" /></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#18233c" /><stop offset="1" stopColor="#070b16" /></linearGradient>
          <radialGradient id="gl"><stop offset="0" stopColor={col} stopOpacity=".5" /><stop offset="1" stopColor={col} stopOpacity="0" /></radialGradient><linearGradient id="rk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#36435e" /><stop offset=".12" stopColor="#222c42" /><stop offset="1" stopColor="#121929" /></linearGradient><linearGradient id="mn" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb8ff" stopOpacity=".3" /><stop offset="1" stopColor="#9fb8ff" stopOpacity="0" /></linearGradient><clipPath id="wn"><rect x={960} y={120} width={860} height={620} /></clipPath>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {/* tingkap */}
        <g clipPath="url(#wn)"><rect x={960} y={120} width={860} height={620} fill="url(#nk)" />{ST.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s} fill="#fff" opacity={(0.2 + 0.8 * dark) * (0.6 + 0.35 * wave(t, 2, s.p))} />)}<circle cx={1640} cy={230} r={50} fill="#f4f0dc" /><circle cx={1620} cy={218} r={44} fill="#152249" opacity={0.92} />
          <rect x={960} y={560} width={860} height={200} fill="#ffb45a" opacity={0.2 * (1 - dark)} />
          {BD.map((b, i) => { const q = mulberry32(b.s), c = Math.floor((b.w - 8) / 13), r = Math.floor((b.h - 12) / 20), on = city(b.d); return <g key={i}><rect x={b.x} y={740 - b.h} width={b.w} height={b.h + 10} fill={i % 2 ? '#0f1935' : '#16224a'} />{Array.from({length: c * r}, (_, k) => { const p = q(); return p > 0.42 ? <rect key={k} x={b.x + 7 + (k % c) * 13} y={750 - b.h + Math.floor(k / c) * 20} width={7} height={10} fill={p > 0.8 ? '#ffe2a0' : '#ffc05e'} opacity={on * 0.95} /> : null; })}</g>; })}</g>
        <path fillRule="evenodd" d="M930 90H1850V770H930ZM960 120V740H1820V120Z" fill="#2c3b5e" /><path d="M1390 120V740M960 420H1820" stroke="#2c3b5e" strokeWidth={16} /><path d="M900 770H1880V800H900Z" fill="#3a4c74" />
        <rect y={860} width={W} height={220} fill="url(#fl)" /><path d="M960 860L520 1080H1280L1820 860Z" fill="url(#mn)" opacity={0.7} />
        {/* cahaya rak */}
        <ellipse cx={420} cy={560} rx={680} ry={620} fill="url(#gl)" opacity={0.55 + 0.35 * dark + 0.05 * wave(t, 4)} /><ellipse cx={420} cy={950} rx={560} ry={90} fill="url(#gl)" opacity={0.8} />
        {/* rak */}
        <path d="M230 130H600V900H230Z" fill="url(#rk)" /><path d="M600 130L660 160V880L600 900Z" fill="#0c1220" /><rect x={250} y={152} width={330} height={726} rx={6} fill="#0a0f1b" />
        {Array.from({length: 11}, (_, i) => <g key={i}><rect x={262} y={166 + i * 62} width={306} height={50} rx={5} fill="#1c2740" /><rect x={262} y={166 + i * 62} width={306} height={4} rx={2} fill="#435479" />{Array.from({length: 6}, (_, k) => <rect key={k} x={276 + k * 25} y={180 + i * 62} width={16} height={24} rx={2} fill="#0b111f" />)}{Array.from({length: 5}, (_, k) => <circle key={k} cx={446 + k * 25} cy={192 + i * 62} r={6.4} fill={(i + k) % 9 === 0 ? '#ffcf5a' : col} opacity={0.22 + 0.78 * Math.max(0, wave(t, 3 + ((i + k) % 5), i * 0.21 + k * 0.17))} />)}</g>)}
        {/* bateri UPS */}
        <g transform="translate(800 690)"><ellipse cx={0} cy={230} rx={150} ry={22} fill="#04070e" opacity={0.7} /><path d="M-110 -40H110V222H-110Z" fill="#26334f" /><path d="M110 -40L138 -24V210L110 222Z" fill="#111828" /><path d="M-110 -40H110V-28H-110Z" fill="#4d608a" /><rect x={-34} y={-62} width={68} height={24} rx={6} fill="#4d608a" />
          <rect x={-76} y={-6} width={152} height={176} rx={14} fill="#0a0f1b" stroke="#4d608a" strokeWidth={5} />{Array.from({length: 5}, (_, i) => { const on = lv * 5 - i; return <rect key={i} x={-60} y={132 - i * 32} width={120} height={24} rx={6} fill={lv < 0.42 ? '#ffb84a' : '#5dffa0'} opacity={0.1 + 0.9 * Math.min(1, Math.max(0, on)) * (bat && Math.ceil(lv * 5) - 1 === i ? 0.7 + 0.3 * wave(t, 12) : 1)} />; })}
          <circle cx={-66} cy={198} r={9} fill={bat ? '#5dffa0' : '#2b3a59'} /><circle cx={-38} cy={198} r={9} fill={bat ? '#2b3a59' : '#63d4ff'} /><path d="M52 184L38 202H50L44 216L62 196H50Z" fill={bat ? '#ffcf5a' : '#4d608a'} /></g>
        {/* kabel */}
        <path d="M690 860C660 940 560 960 520 900" fill="none" stroke="#04070e" strokeWidth={24} /><path d="M690 860C660 940 560 960 520 900" fill="none" stroke={bat ? '#2f9c68' : '#33456b'} strokeWidth={15} /><path d="M690 860C660 940 560 960 520 900" fill="none" stroke="#d8ffe8" strokeWidth={7} strokeDasharray="18 42" strokeDashoffset={-t * 1200} strokeLinecap="round" opacity={dark} />
        <path d="M914 850C980 930 1060 900 1100 850V806" fill="none" stroke="#04070e" strokeWidth={22} /><path d="M914 850C980 930 1060 900 1100 850V806" fill="none" stroke="#33456b" strokeWidth={13} /><path d="M914 850C980 930 1060 900 1100 850V806" fill="none" stroke="#bfeaff" strokeWidth={6} strokeDasharray="16 44" strokeDashoffset={t * 1200} strokeLinecap="round" opacity={1 - dark} /><rect x={1070} y={776} width={60} height={56} rx={8} fill="#4d608a" />
        <rect width={W} height={H} fill="#04070e" opacity={dark * 0.16} />
      </svg>
    </AbsoluteFill>
  );
};
