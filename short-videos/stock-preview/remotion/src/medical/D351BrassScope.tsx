import React from 'react';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Still life: mikroskop loyang antik sisi, roda fokus berputar, tiub naik turun, cahaya cermin menyuluh slaid. */
const r = mulberry32(351);
const DU = Array.from({length: 70}, () => [900 + r() * 900, 60 + r() * 860, 1.5 + r() * 3.5, r()]);
const BK = [[90, 120, 340], [240, 76, 420], [330, 96, 300], [440, 60, 380], [510, 110, 440], [640, 70, 330]];

export const D351BrassScope: React.FC = () => {
  const t = useT(), f = 26 * wave(t, 1), wh = 150 * wave(t, 1);
  const knob = (x: number, y: number, R: number, a: number) => <g transform={`translate(${x} ${y})`}><circle cx={6} cy={9} r={R + 4} fill="#0d0a06" opacity={0.5} /><circle r={R} fill="url(#kn)" /><g transform={`rotate(${a})`}>{Array.from({length: 24}, (_, i) => <path key={i} d={`M0 ${-R + 2}V${-R + 12}`} transform={`rotate(${i * 15})`} stroke="#4f3510" strokeWidth={4} />)}<circle r={R * 0.62} fill="none" stroke="#5f4115" strokeWidth={4} /><circle cy={-R * 0.4} r={R * 0.1} fill="#4f3510" /></g><circle r={R * 0.24} fill="#f7dc98" /></g>;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <radialGradient id="a" cx="0.68" cy="0.42" r="0.8"><stop offset="0" stopColor="#3f6a55" /><stop offset="0.5" stopColor="#1b3a30" /><stop offset="1" stopColor="#081712" /></radialGradient>
        <linearGradient id="b"><stop offset="0" stopColor="#4a3110" /><stop offset="0.16" stopColor="#c8923a" /><stop offset="0.3" stopColor="#fff0b8" /><stop offset="0.46" stopColor="#d9a548" /><stop offset="0.8" stopColor="#7a5218" /><stop offset="1" stopColor="#c08a38" /></linearGradient><linearGradient id="bv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9a8" /><stop offset="0.3" stopColor="#d09a40" /><stop offset="1" stopColor="#5f3f12" /></linearGradient>
        <radialGradient id="kn" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#fff0b8" /><stop offset="0.45" stopColor="#d09a40" /><stop offset="1" stopColor="#54380f" /></radialGradient><linearGradient id="bl"><stop offset="0" stopColor="#0a0b0c" /><stop offset="0.3" stopColor="#5a6064" /><stop offset="1" stopColor="#0a0b0c" /></linearGradient>
        <linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a26" /><stop offset="1" stopColor="#2a160a" /></linearGradient><linearGradient id="ry" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#fff3c0" stopOpacity="0.75" /><stop offset="1" stopColor="#fff3c0" stopOpacity="0.1" /></linearGradient><linearGradient id="ln" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3c0" stopOpacity="0.42" /><stop offset="1" stopColor="#fff3c0" stopOpacity="0" /></linearGradient>
        <radialGradient id="sh"><stop offset="0" stopColor="#0a0502" stopOpacity="0.8" /><stop offset="1" stopColor="#0a0502" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#a)" />
      {BK.map(([x, w, h], i) => <g key={i} opacity={0.42}><rect x={x} y={890 - h} width={w} height={h} rx={6} fill={['#5a2f22', '#24503f', '#6b5320', '#2f3f52', '#4a2438', '#3d4a2a'][i]} /><path d={`M${x} ${890 - h + 46}h${w}M${x} ${890 - 60}h${w}`} stroke="#c8923a" strokeWidth={5} opacity={0.7} /></g>)}
      <path d="M1920 0H1560L560 900H1320L1920 420Z" fill="url(#ln)" opacity={0.75 + 0.2 * wave(t, 1)} />
      <rect y={890} width={W} height={190} fill="url(#tb)" />{Array.from({length: 11}, (_, i) => <path key={i} d={`M0 ${902 + i * 17}Q600 ${896 + i * 17 + (i % 3) * 6} 1200 ${904 + i * 17}T${W} ${900 + i * 17}`} stroke={i % 2 ? '#1c0e05' : '#a86c3a'} strokeWidth={2.5} fill="none" opacity={0.4} />)}
      <ellipse cx={1220} cy={972} rx={440} ry={46} fill="url(#sh)" />
      {/* tapak */}
      <path d="M930 960Q930 910 990 902L1130 880H1330L1470 902Q1520 912 1520 960Q1520 976 1500 976H950Q930 976 930 960Z" fill="url(#bv)" /><path d="M960 934Q966 918 1000 914L1134 894H1326" stroke="#fff3c8" strokeWidth={5} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d="M1290 890C1320 780 1440 760 1450 610C1460 450 1390 330 1250 300L1236 380C1330 400 1366 480 1360 600C1352 700 1230 740 1206 890Z" fill="url(#b)" /><path d="M1262 330C1380 360 1420 480 1412 610C1404 720 1290 770 1262 880" stroke="#fff3c8" strokeWidth={7} fill="none" opacity={0.6} strokeLinecap="round" />
      {/* cermin */}
      <g transform={`translate(1060 838) rotate(${-34 + 5 * wave(t, 1)})`}><path d="M0 0V40" stroke="#8a6020" strokeWidth={14} /><ellipse rx={76} ry={19} fill="url(#bv)" /><ellipse cy={-5} rx={64} ry={12} fill="#fffbe6" /></g><path d="M1130 850L1080 880" stroke="#8a6020" strokeWidth={16} />
      <path d={`M1002 838L1034 690H1096L1128 824Z`} fill="url(#ry)" opacity={0.7 + 0.2 * wave(t, 1)} />
      {/* pentas */}
      <rect x={930} y={672} width={420} height={30} rx={8} fill="url(#bl)" /><rect x={930} y={672} width={420} height={6} rx={3} fill="#aab4b8" opacity={0.8} /><path d="M1046 702h40l-8 40h-24Z" fill="url(#b)" />
      <g transform={`translate(${14 * wave(t, 1, 0.25)} 0)`}><rect x={960} y={660} width={220} height={11} rx={3} fill="#cfeee6" opacity={0.9} /><rect x={1034} y={655} width={62} height={7} fill="#ff9fb8" /><rect x={1034} y={655} width={62} height={7} fill="#fffbe0" opacity={0.5 + 0.4 * wave(t, 2)} /></g>
      <path d="M980 672V642Q980 630 1000 634L1030 652" stroke="#d09a40" strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* tiub bergerak */}
      <g transform={`translate(1065 ${f})`}>
        <path d="M70 330H230V420H70Z" fill="url(#bv)" /><rect x={-52} y={250} width={104} height={240} fill="url(#b)" /><rect x={-60} y={280} width={120} height={18} fill="url(#kn)" /><rect x={-60} y={440} width={120} height={18} fill="url(#kn)" />
        <rect x={-42} y={110} width={84} height={150} fill="url(#b)" /><rect x={-36} y={66} width={72} height={48} fill="url(#b)" /><path d="M-52 40H52L40 72H-40Z" fill="url(#bl)" /><ellipse cy={40} rx={52} ry={9} fill="#2f3538" /><ellipse cy={40} rx={34} ry={5} fill="#a8d8c8" />
        <path d="M-58 490H58L44 526H-44Z" fill="url(#b)" /><rect x={-32} y={526} width={64} height={56} fill="url(#b)" /><rect x={-24} y={582} width={48} height={22} fill="url(#bl)" /><path d="M-16 604H16L10 622H-10Z" fill="url(#b)" /><path d={`M-10 622L-26 ${658 - f}H26L10 622Z`} fill="#fff3c0" opacity={0.45} />
        <g transform="translate(-46 516) rotate(56)"><rect x={-24} y={0} width={48} height={70} fill="url(#b)" /><rect x={-18} y={70} width={36} height={20} fill="url(#bl)" /></g>
      </g>
      {knob(1290, 400, 62, wh)}{knob(1392, 560, 40, -wh * 2)}
      {/* botol kaca + slaid kotak */}
      <g transform="translate(1690 950)"><ellipse cy={6} rx={130} ry={20} fill="url(#sh)" /><path d="M-66 0V-150Q-66 -186 -26 -196V-236H26V-196Q66 -186 66 -150V0Z" fill="#8fd6b8" opacity={0.42} stroke="#cfeee6" strokeWidth={3} /><path d={`M-60 -4V${-92 + 3 * wave(t, 2)}H60V-4Z`} fill="#d8742a" opacity={0.7} /><rect x={-34} y={-262} width={68} height={34} rx={8} fill="#6b4a26" /><path d="M-46 -146V-20" stroke="#fff" strokeWidth={8} opacity={0.6} strokeLinecap="round" /></g>
      {DU.map(([x, y, s, p], i) => <circle key={i} cx={x + 26 * wave(t, 1, p)} cy={y + 30 * wave(t, 1, p + 0.3)} r={s} fill="#fff3c0" opacity={0.2 + 0.2 * wave(t, 2, p)} />)}
    </svg>
  );
};
