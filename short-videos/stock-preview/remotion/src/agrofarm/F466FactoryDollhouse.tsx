import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Keratan rentas kilang sos tomato: tomato naik tangga sawat, dibasuh, dimasak, dan keluar sebagai botol. */
const INK = '#3b1f2b';
const Tom: React.FC<{x: number; y: number; a?: number; s?: number}> = ({x, y, a = 0, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><circle r={20} fill="#e23a2c" /><path d="M-13 -4A13 13 0 0 1 -3 -13" stroke="#ff9a86" strokeWidth={5} strokeLinecap="round" fill="none" /><path d="M0 -14L-11 -21L-3 -20L0 -28L4 -20L12 -21Z" fill="#2f8a4a" /></g>;
const Bottle: React.FC<{x: number; y: number; f: number; cap: boolean}> = ({x, y, f, cap}) => (
  <g transform={`translate(${x} ${y})`}><path d="M-19 0V-54C-19 -68 -9 -72 -8 -84V-98H8V-84C9 -72 19 -68 19 -54V0Z" fill="#e6f5f3" opacity={0.75} /><clipPath id={`b${Math.round(x * 10)}`}><path d="M-17 -2V-54C-17 -67 -7 -72 -6 -84V-96H6V-84C7 -72 17 -67 17 -54V-2Z" /></clipPath><rect clipPath={`url(#b${Math.round(x * 10)})`} x={-20} y={-94 * f} width={40} height={94 * f + 2} fill="#d92f25" /><rect x={-19} y={-44} width={38} height={26} fill="#fff3d9" opacity={f > 0.95 ? 1 : 0.7} /><circle cy={-31} r={7} fill="#e23a2c" /><path d="M-3 -38h6" stroke="#2f8a4a" strokeWidth={4} /><path d="M-13 -52V-8" stroke="#fff" strokeWidth={4} opacity={0.6} strokeLinecap="round" />{cap && <rect x={-10} y={-108} width={20} height={15} rx={3} fill="#2f8a4a" />}</g>
);
const Gear: React.FC<{x: number; y: number; r: number; a: number; c: string}> = ({x, y, r, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{Array.from({length: 8}, (_, i) => <rect key={i} x={-6} y={-r - 8} width={12} height={16} rx={2} fill={c} transform={`rotate(${i * 45})`} />)}<circle r={r} fill={c} /><circle r={r * 0.45} fill="#ffe9c7" /></g>;
const sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };
const path = (P: [number, number][], u: number): [number, number] => { const L = P.slice(1).map((p, i) => Math.hypot(p[0] - P[i][0], p[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); let d = u * T; for (let i = 0; i < L.length; i++) { if (d <= L[i]) return [P[i][0] + ((P[i + 1][0] - P[i][0]) * d) / L[i], P[i][1] + ((P[i + 1][1] - P[i][1]) * d) / L[i]]; d -= L[i]; } return P[P.length - 1]; };
const STARS = (() => { const r = mulberry32(6); return Array.from({length: 26}, () => [r() * 760, r() * 420, r()] as const); })();

export const F466FactoryDollhouse: React.FC = () => {
  const t = useT(), X = 740, F1 = 372, F2 = 640, F3 = 930;
  const route: [number, number][] = [[560, 905], [700, 330], [960, 330], [1050, 330], [1190, 330]];
  const st = (t * 8) % 1, mv = sm((st - 0.5) / 0.5), fl = sm(st / 0.42), D = 92;
  return (
    <AbsoluteFill style={{background: '#8fd3d1'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#64bfc6" /><stop offset="1" stopColor="#d5f0dd" /></linearGradient>
          <linearGradient id="ro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9c7" /><stop offset="1" stopColor="#ffd3a1" /></linearGradient>
          <linearGradient id="ro2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7c7a0" /><stop offset="1" stopColor="#ee9f7d" /></linearGradient>
          <linearGradient id="ro3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bfe3d6" /><stop offset="1" stopColor="#8cc8bf" /></linearGradient>
          <linearGradient id="cu"><stop offset="0" stopColor="#b5522e" /><stop offset="0.3" stopColor="#ffb98a" /><stop offset="0.6" stopColor="#d9743f" /><stop offset="1" stopColor="#8a3a20" /></linearGradient>
          <linearGradient id="lamp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fffbe0" stopOpacity="0.75" /><stop offset="1" stopColor="#fffbe0" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />
        {STARS.map(([x, y, p], i) => i < 5 && <g key={i} transform={`translate(${60 + i * 150 + 40 * wave(t, 1, p)} ${120 + (i % 3) * 120})`}><path d="M-70 16C-76 -4 -44 -16 -30 -8C-20 -36 26 -34 34 -10C58 -18 80 0 70 16Z" fill="#fff" opacity={0.65} /></g>)}
        <path d="M0 830C160 780 330 790 520 820C700 846 820 800 1000 800H1920V1080H0Z" fill="#79b77d" /><path d="M0 900C200 870 420 890 640 900H1920V1080H0Z" fill="#4f9360" />
        {/* barisan tomato di ladang */}
        {Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${50 + i * 74} ${880 - (i % 2) * 10})`}><path d="M0 14V-70" stroke="#8a5a35" strokeWidth={5} /><path d={`M0 -70C${-30 + 3 * wave(t, 1, i * 0.2)} -66 -34 -30 -22 0H22C34 -30 ${30 + 3 * wave(t, 1, i * 0.2)} -66 0 -70Z`} fill="#357a48" /><circle cx={-10} cy={-38} r={8} fill="#e23a2c" /><circle cx={11} cy={-22} r={8} fill="#e23a2c" /><circle cx={6} cy={-52} r={6} fill="#ff8a4a" /></g>)}
        {/* bangunan */}
        <path d={`M${X - 26} 960V168L${X + 170} 78V168L${X + 366} 78V168L${X + 562} 78V168L${X + 758} 78V168L${X + 954} 78V168L${X + 1106} 98V960Z`} fill={INK} opacity={0.18} transform="translate(16 12)" />
        <path d={`M${X - 26} 960V168L${X + 170} 78V168L${X + 366} 78V168L${X + 562} 78V168L${X + 758} 78V168L${X + 954} 78V168L${X + 1106} 98V960Z`} fill="#b8433a" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${X + 20 + i * 196} 158L${X + 156 + i * 196} 96V158Z`} fill="#bfe9ec" />)}
        <rect x={X + 860} y={-10} width={90} height={170} fill="#94342f" /><rect x={X + 850} y={-10} width={110} height={24} fill="#d9604f" />
        <rect x={X} y={176} width={1060} height={196} fill="url(#ro)" /><rect x={X} y={394} width={1060} height={246} fill="url(#ro2)" /><rect x={X} y={662} width={1060} height={268} fill="url(#ro3)" />
        {[F1, F2, F3].map((y) => <g key={y}><rect x={X - 26} y={y} width={1112} height={22} fill="#7c2d2b" /><rect x={X - 26} y={y} width={1112} height={6} fill="#e98a6e" /></g>)}
        {/* jubin dinding tingkat bawah */}
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M${X + i * 42} 662V790`} stroke="#fff" strokeWidth={2} opacity={0.3} />)}{[700, 745, 790].map((y) => <path key={y} d={`M${X} ${y}H${X + 1060}`} stroke="#fff" strokeWidth={2} opacity={0.3} />)}
        {/* tingkap & lampu */}
        {[[X + 420, 440], [X + 620, 440], [X + 820, 440]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={110} height={90} rx={8} fill="#fff" /><rect x={x + 8} y={y + 8} width={94} height={74} fill="#9fdde4" /><path d={`M${x + 55} ${y + 8}v74M${x + 8} ${y + 45}h94`} stroke="#fff" strokeWidth={6} /></g>)}
        {[[X + 150, 662], [X + 370, 662], [X + 900, 662], [X + 640, 176], [X + 200, 394]].map(([x, y], i) => { const a = 3 * wave(t, 2, i * 0.2); return <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 0V30" stroke={INK} strokeWidth={4} /><path d="M-26 40L-90 190H90L26 40Z" fill="url(#lamp)" /><path d="M-26 44C-24 22 24 22 26 44Z" fill="#2f8a4a" /><ellipse cy={44} rx={18} ry={6} fill="#fffbe0" /></g>; })}
        {/* sawat naik dari ladang */}
        <path d="M530 930L690 350" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M530 930L690 350" stroke="#6d7f8c" strokeWidth={22} strokeLinecap="round" />{Array.from({length: 14}, (_, i) => { const u = ((i + t * 28) / 14) % 1; return <path key={i} d="M-22 0H22" transform={`translate(${534 + 156 * u} ${916 - 566 * u}) rotate(-74) rotate(90)`} stroke="#c9d6de" strokeWidth={6} strokeLinecap="round" />; })}
        <path d="M430 850H590L566 930H456Z" fill="#a8683c" /><path d="M430 850H590M440 880H582M450 906H574" stroke="#e0a469" strokeWidth={7} />{[[450, 842], [482, 836], [514, 842], [546, 836], [572, 844], [498, 818], [530, 816]].map(([x, y], i) => <Tom key={i} x={x} y={y} a={i * 40} s={0.95} />)}
        {/* tingkat atas: sawat dan basuh */}
        <rect x={690} y={350} width={500} height={16} rx={8} fill={INK} /><rect x={700} y={353} width={480} height={5} fill="#c9d6de" />{Array.from({length: 7}, (_, i) => <circle key={i} cx={720 + i * 74} cy={360} r={9} fill="#6d7f8c" stroke={INK} strokeWidth={3} />)}
        {Array.from({length: 16}, (_, i) => { const u = (i + t * 16) / 16 % 1, [x, y] = path(route, u), over = Math.max(0, x - 1160); return <Tom key={i} x={x} y={y + (u < 0.62 ? -6 : 0) + over} a={u * 1400} s={Math.min(1, u * 14)} />; })}
        <path d="M850 210H1010V250H850Z" fill="#6d7f8c" /><path d="M930 176V212" stroke="#6d7f8c" strokeWidth={16} />{Array.from({length: 8}, (_, i) => [0, 0.5].map((p) => { const q = (p + i * 0.13 + t * 12) % 1; return <path key={`${i}${p}`} d={`M${862 + i * 19 - q * 4} ${254 + q * 84}v14`} stroke="#5bbcdf" strokeWidth={5} strokeLinecap="round" opacity={Math.sin(Math.PI * q)} />; }))}
        {/* corong turun ke kuali */}
        <path d="M1160 300H1330L1276 366V420H1214V366Z" fill="#d6e2e6" stroke={INK} strokeWidth={5} /><path d="M1180 312L1222 362V410" stroke="#fff" strokeWidth={7} fill="none" /><Gear x={1420} y={300} r={34} a={t * 360 * 2} c="#f2b233" /><Gear x={1482} y={262} r={26} a={-t * 360 * 2 + 22} c="#6d7f8c" />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${1580 + i * 66} 372)`}><rect x={-28} y={-64 - (i % 2) * 34} width={56} height={64 + (i % 2) * 34} fill={['#e0a469', '#c98a50', '#e0a469'][i]} /><path d={`M-28 ${-34}h56`} stroke="#a8683c" strokeWidth={5} /></g>)}
        {/* tingkat tengah: kuali kuprum */}
        <rect x={1100} y={600} width={290} height={40} fill={INK} />{Array.from({length: 7}, (_, i) => { const h = 34 + 12 * wave(t, 6 + (i % 3), i * 0.23); return <path key={i} d={`M${1124 + i * 40} 622C${1116 + i * 40} ${622 - h * 0.5} ${1136 + i * 40} ${622 - h * 0.5} ${1132 + i * 40} ${622 - h}C${1152 + i * 40} ${622 - h * 0.5} ${1150 + i * 40} 612 ${1148 + i * 40} 622Z`} fill={i % 2 ? '#ff9a2e' : '#ffce4a'} />; })}
        <path d="M1106 440H1384V510C1384 570 1330 590 1245 590C1160 590 1106 570 1106 510Z" fill="url(#cu)" stroke={INK} strokeWidth={5} /><path d={`M1112 ${452 + 3 * wave(t, 3)}q34 -10 67 0t67 0t67 0t67 0V478H1112Z`} fill="#d92f25" /><rect x={1096} y={430} width={298} height={16} rx={8} fill="#ffcf9f" stroke={INK} strokeWidth={4} />
        {Array.from({length: 7}, (_, i) => { const q = (i / 7 + t * 4) % 1; return <circle key={i} cx={1130 + ((i * 83) % 230)} cy={452 - q * 10} r={11 * Math.sin(Math.PI * q)} fill="#ff6a4d" />; })}
        <path d={`M1240 400V560`} stroke="#d6e2e6" strokeWidth={0} />
        {Array.from({length: 5}, (_, i) => { const q = (i / 5 + t * 2) % 1; return <circle key={i} cx={1320 + 18 * wave(t, 2, i * 0.2) + i * 8} cy={424 - q * 26} r={8 + q * 16} fill="#fff" opacity={0.4 * Math.sin(Math.PI * q)} />; })}
        {/* paip kuali ke bawah */}
        <path d="M1390 540H1450V760" stroke={INK} strokeWidth={34} fill="none" strokeLinejoin="round" /><path d="M1390 540H1450V760" stroke="#e98a6e" strokeWidth={22} fill="none" strokeLinejoin="round" /><path d="M1390 540H1450V760" stroke="#d92f25" strokeWidth={10} fill="none" strokeDasharray="26 14" strokeDashoffset={-t * 40 * 14} />
        <g transform="translate(1560 520)"><rect x={-60} y={-30} width={300} height={150} rx={12} fill="#6d7f8c" stroke={INK} strokeWidth={5} /><circle cx={0} cy={30} r={36} fill="#fff3d9" stroke={INK} strokeWidth={5} /><path d="M-4 0L0 -26L4 0Z" fill="#d92f25" transform={`translate(0 30) rotate(${70 * wave(t, 1)})`} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={80 + i * 38} cy={0} r={11} fill={['#ffce4a', '#57c785', '#ff6a4d', '#57c785'][i]} opacity={0.55 + 0.45 * wave(t, 3, i * 0.25)} />)}{[0, 1, 2, 3, 4, 5].map((i) => { const h = 34 * (0.55 + 0.4 * wave(t, 2, i * 0.17)); return <rect key={i} x={70 + i * 24} y={92 - h} width={14} height={h} fill="#bfe9ec" />; })}</g>
        {[[770, 560], [850, 560], [810, 490]].map(([x, y], i) => <g key={i}><rect x={x} y={y} width={76} height={80} fill="#fff3d9" /><rect x={x} y={y} width={76} height={80} fill="none" stroke="#d9a06a" strokeWidth={5} /><circle cx={x + 38} cy={y + 42} r={17} fill="#e23a2c" /><path d={`M${x + 30} ${y + 24}h16`} stroke="#2f8a4a" strokeWidth={6} strokeLinecap="round" /></g>)}
        {/* tingkat bawah: pengisian */}
        <rect x={X} y={880} width={1060} height={20} fill={INK} /><rect x={X} y={883} width={1060} height={6} fill="#c9d6de" />{Array.from({length: 13}, (_, i) => <g key={i}><rect x={X + 30 + i * 84} y={898} width={9} height={32} fill="#6d7f8c" /></g>)}
        <clipPath id="rm"><rect x={X} y={660} width={1060} height={260} /></clipPath><g clipPath="url(#rm)">{Array.from({length: 13}, (_, i) => { const b = 1450 + (5 - i) * D, x = b - mv * D; return x > X - 10 && x < 1920 && <Bottle key={i} x={x} y={880} f={b > 1451 ? 0.02 : b === 1450 ? Math.max(0.02, fl) : 1} cap={b < 1280} />; })}</g>
        <rect x={1412} y={740} width={76} height={30} rx={6} fill="#6d7f8c" stroke={INK} strokeWidth={4} /><rect x={1443} y={768} width={14} height={14} fill={INK} />{st < 0.44 && st > 0.02 && <rect x={1446} y={782} width={8} height={98 - 94 * fl} fill="#d92f25" />}
        <g transform={`translate(1266 ${706 + 48 * (st < 0.5 ? Math.sin(Math.PI * st * 2) : 0)})`}><rect x={-9} y={-44} width={18} height={56} fill="#d6e2e6" stroke={INK} strokeWidth={4} /><rect x={-19} y={8} width={38} height={14} rx={4} fill="#f2b233" stroke={INK} strokeWidth={4} /></g>
        <rect x={1220} y={662} width={92} height={36} fill="#f2b233" stroke={INK} strokeWidth={4} />
        <path d={`M${X} 662V930`} stroke="#7c2d2b" strokeWidth={0} /><rect x={X - 26} y={770} width={28} height={112} fill={INK} />
        {/* asap cerobong */}
        {Array.from({length: 6}, (_, i) => { const q = (i / 6 + t) % 1; return <circle key={i} cx={X + 905 - q * 130 + 12 * wave(t, 2, i * 0.2)} cy={20 - q * 70} r={20 + 44 * q} fill="#fff" opacity={0.55 * Math.sin(Math.PI * q)} />; })}
      </svg>
    </AbsoluteFill>
  );
};
