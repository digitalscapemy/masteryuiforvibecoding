import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Keratan rentas kiosk pengecas awam: kuasa hijau naik ke telefon, data merah disedut turun ke kotak tersembunyi. */
const rr = (x: number, y: number, w: number, h: number, r: number) => ({x, y, width: w, height: h, rx: r});
const CABLES = [
  {p: 'M330 470V570C330 640 440 620 440 700V760', x: 330}, {p: 'M560 470V560C560 640 540 640 540 700V760', x: 560}, {p: 'M790 470V570C790 640 640 620 640 700V760', x: 790},
];

export const Y322JuiceJacking: React.FC = () => {
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#dfe7ee'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#eef4f8" /><stop offset="1" stopColor="#b9c8d6" /></linearGradient>
          <linearGradient id="cs" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#3f5f7d" /><stop offset="0.5" stopColor="#5d82a3" /><stop offset="1" stopColor="#2c465f" /></linearGradient>
          <linearGradient id="cav" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1a2b3c" /><stop offset="1" stopColor="#0d1722" /></linearGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb1c2" /><stop offset="1" stopColor="#7c90a3" /></linearGradient>
          <radialGradient id="rg"><stop offset="0" stopColor="#ff2f4e" stopOpacity="0.8" /><stop offset="1" stopColor="#ff2f4e" stopOpacity="0" /></radialGradient>
          <radialGradient id="sh"><stop offset="0" stopColor="#22364a" stopOpacity="0.6" /><stop offset="1" stopColor="#22364a" stopOpacity="0" /></radialGradient>
          <pattern id="hatch" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="16" height="16" fill="#f0b63c" /><rect width="8" height="16" fill="#e39a25" /></pattern>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {/* terminal: tingkap besar, kapal terbang lalu, bangku */}
        {[1020, 1330, 1640].map((x) => <g key={x}><rect {...rr(x, 110, 280, 500, 10)} fill="#cfe6f2" /><path d={`M${x} 610V430Q${x + 140} 390 ${x + 280} 430V610Z`} fill="#a9cbdc" /></g>)}
        <g clipPath="url(#wins)"><g transform={`translate(${-300 + ((t * 1) % 1) * 1700 + 800} ${330 - 110 * t})`} opacity={Math.sin(Math.PI * t) ** 0.4}><path d="M-120 0Q-130 -20 -96 -22H80Q126 -20 138 0Q120 16 76 16H-90ZM-110 -14L-146 -62H-118L-70 -18ZM-20 4L-86 62H-56L46 8Z" fill="#fff" /><path d="M-70 -8H70" stroke="#5d82a3" strokeWidth={5} strokeDasharray="7 9" /></g></g>
        <clipPath id="wins">{[1020, 1330, 1640].map((x) => <rect key={x} {...rr(x, 110, 280, 500, 10)} />)}</clipPath>
        <rect y={880} width={W} height={200} fill="url(#fl)" /><path d="M0 882H1920" stroke="#dbe6ee" strokeWidth={5} /><path d="M1020 940H1920M960 1010H1920" stroke="#fff" strokeWidth={3} opacity={0.3} />
        <g><ellipse cx={1500} cy={905} rx={390} ry={20} fill="url(#sh)" />{[0, 1, 2].map((i) => <g key={i}><rect {...rr(1180 + i * 216, 650, 196, 116, 20)} fill="#5a7f9e" /><rect {...rr(1180 + i * 216, 762, 196, 40, 14)} fill="#3f5f7d" /><rect {...rr(1192 + i * 216, 660, 172, 16, 8)} fill="#8fb0c9" /></g>)}<path d="M1190 818H1810M1240 818V896M1760 818V896" stroke="#334a5e" strokeWidth={14} strokeLinecap="round" /></g>
        {/* kiosk */}
        <ellipse cx={560} cy={1010} rx={520} ry={40} fill="url(#sh)" />
        <path d="M130 500H990V980Q990 1006 964 1006H156Q130 1006 130 980Z" fill="url(#cs)" /><rect {...rr(96, 468, 928, 52, 16)} fill="#eef4f8" /><rect {...rr(96, 504, 928, 16, 8)} fill="#9fb4c6" />
        <rect {...rr(166, 550, 788, 420, 22)} fill="url(#hatch)" /><rect {...rr(182, 566, 756, 388, 14)} fill="url(#cav)" />
        <path d="M182 850H938" stroke="#2f4a63" strokeWidth={4} strokeDasharray="14 10" />
        {/* bekalan kuasa */}
        <g><rect {...rr(214, 760, 470, 72, 10)} fill="#27415a" stroke="#4d7393" strokeWidth={4} />{Array.from({length: 13}, (_, i) => <rect key={i} x={234 + i * 34} y={776} width={20} height={40} rx={4} fill="#4be08f" opacity={0.25 + 0.75 * Math.max(0, wave(t, 3, -i / 13))} />)}<path d="M684 796H820V566" stroke="#4be08f" strokeWidth={9} fill="none" /></g>
        {/* kotak jahat tersembunyi */}
        <circle cx={420} cy={906} r={240} fill="url(#rg)" opacity={0.45 + 0.15 * wave(t, 4)} />
        <g><rect {...rr(300, 872, 260, 70, 12)} fill="#1a0c18" stroke="#ff2f4e" strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={332 + i * 24} cy={892} r={6} fill="#ff2f4e" opacity={0.3 + 0.7 * Math.max(0, wave(t, 8, i * 0.23))} />)}<rect {...rr(326, 910, 208, 18, 9)} fill="#3d1022" /><rect {...rr(326, 910, 208 * ((t * 2) % 1), 18, 9)} fill="#ff5a72" opacity={Math.min(1, (1 - ((t * 2) % 1)) * 8)} /><path d="M490 886h40v12h-40z" fill="#ff8a9b" /></g>
        <path d="M560 906H760Q800 906 800 880V850" stroke="#ff2f4e" strokeWidth={7} fill="none" strokeDasharray="20 14" strokeDashoffset={-t * 34 * 10} />
        {/* kabel: teras berlapis */}
        {CABLES.map((c, i) => <g key={i}><path d={c.p} stroke="#0a1118" strokeWidth={42} fill="none" /><path d={c.p} stroke="#dfe7ee" strokeWidth={34} fill="none" /><path d={c.p} stroke="#17283a" strokeWidth={24} fill="none" />
          <path d={c.p} stroke="#4be08f" strokeWidth={8} fill="none" transform="translate(-6 0)" strokeDasharray="22 18" strokeDashoffset={t * 40 * 12} strokeLinecap="round" /><path d={c.p} stroke="#ff2f4e" strokeWidth={8} fill="none" transform="translate(6 0)" strokeDasharray="8 24" strokeDashoffset={-t * 32 * 16} strokeLinecap="round" /></g>)}
        {[440, 540, 640].map((x, i) => <path key={x} d={`M${x + 6} 760V846Q${x + 6} 872 ${430 + i * 26} 872`} stroke="#ff2f4e" strokeWidth={6} fill="none" strokeDasharray="8 24" strokeDashoffset={-t * 32 * 16} strokeLinecap="round" />)}
        {/* telefon di atas kiosk */}
        {CABLES.map((c, i) => { const lv = (t + i * 0.33) % 1, f = Math.min(1, lv * 1.15), o = lv > 0.93 ? (1 - lv) / 0.07 : Math.min(1, lv * 20); return (
          <g key={i} transform={`translate(${c.x} 0)`}><rect {...rr(-15, 420, 30, 50, 5)} fill="#dfe7ee" stroke="#7f95a8" strokeWidth={3} /><rect {...rr(-88, 100, 176, 326, 30)} fill={['#1f2f44', '#f4f0ea', '#d96b52'][i]} /><rect {...rr(-76, 112, 152, 302, 21)} fill="#0e1b2a" /><rect {...rr(-24, 121, 48, 12, 6)} fill={['#1f2f44', '#223548', '#223548'][i]} />
            <rect {...rr(-46, 176, 92, 132, 14)} fill="none" stroke="#dff7ea" strokeWidth={6} /><rect {...rr(-16, 164, 32, 12, 4)} fill="#dff7ea" /><rect x={-37} y={299 - 114 * f} width={74} height={114 * f} rx={7} fill="#4be08f" opacity={0.95 * o} /><path d="M8 196L-22 250H-3L-10 292L24 236H4Z" fill="#fff" />
            {[0, 1, 2, 3].map((k) => { const q = (t * 4 + k / 4 + i * 0.17) % 1; return <rect key={k} x={-48 + k * 28} y={326 + q * 78} width={14} height={18} rx={3} fill="#ff5a72" opacity={Math.sin(Math.PI * q)} />; })}
          </g>); })}
      </svg>
    </AbsoluteFill>
  );
};
