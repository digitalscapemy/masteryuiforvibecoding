import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {mod, rnd, arr, F, Shuttle, Racket, rally, swing, Grain, Svg, LG, RG} from './bm';

export const P0419LighthouseIslandHall: React.FC = () => {
  const t = useT(), a = TAU * t, sw = Math.cos(a), vis = Math.max(0.05, Math.abs(sw)), dir = sw > 0 ? 1 : -1, back = Math.sin(a) > 0;
  const seaD = (y: number, am: number, k: number, p: number) => `M0 ${H}` + arr(49, (i) => `L${i * 40} ${F(y + am * wave(t, k, -i / 12 + p) + am * 0.5 * wave(t, k + 1, i / 9))}`).join('') + `L${W} ${H}Z`;
  const beam = (o: number) => <path d={`M1330 262L${1330 + dir * 1900 * vis} ${60 - 60 * (1 - vis)}V${500 + 60 * (1 - vis)}Z`} fill="url(#bm)" opacity={o * (0.35 + 0.65 * vis)} />;
  return (
    <AbsoluteFill><Svg>
      <defs><LG id="s" s={[[0, '#071a33'], [0.6, '#14426b'], [1, '#2b6f93']]} /><LG id="bm" x1={dir > 0 ? 0 : 1} x2={dir > 0 ? 1 : 0} y2={0} s={[[0, '#fff3c0', 0.9], [1, '#fff3c0', 0]]} /><RG id="lg" s={[[0, '#fffbe6', 1], [0.2, '#ffe28a', 0.7], [1, '#ffcf5a', 0]]} /><LG id="in" s={[[0, '#ffdf9a'], [1, '#ffb257']]} /><LG id="rk" s={[[0, '#4a5f74'], [1, '#1b2c40']]} /></defs>
      <rect width={W} height={H} fill="url(#s)" />
      {arr(70, (i) => { const q = rnd(i + 1); return <circle key={i} cx={q() * W} cy={q() * 560} r={1 + q() * 1.8} fill="#dff1ff" opacity={0.4 + 0.35 * wave(t, 1 + (i % 3), q())} />; })}
      <circle cx={250} cy={170} r={50} fill="#eaf6ff" opacity={0.9} /><path d={seaD(760, 9, 1, 0.2)} fill="#1b5578" />
      {back && beam(0.78 - 0.22 * Math.sin(a))}
      <path d="M520 830C560 740 660 700 760 690L1220 660C1330 640 1420 660 1480 720C1560 770 1590 800 1620 850V1000H500Z" fill="url(#rk)" />
      <path d="M1290 660L1302 320H1358L1370 660Z" fill="#f4f6f7" /><path d="M1299 420L1302 340H1358L1361 420ZM1294 560L1297 490H1363L1366 560Z" fill="#d84a3c" /><path d="M1334 660V320H1358L1370 660Z" fill="#0a2036" opacity={0.25} /><rect x={1284} y={306} width={92} height={16} rx={3} fill="#22384e" /><rect x={1304} y={226} width={52} height={80} fill="#ffe9a5" /><path d="M1304 226V306M1322 226V306M1338 226V306M1356 226V306" stroke="#22384e" strokeWidth={4} /><path d="M1296 228L1330 190L1364 228Z" fill="#d84a3c" />
      <circle cx={1330} cy={264} r={150} fill="url(#lg)" opacity={0.75 + 0.25 * Math.max(0, -Math.sin(a))} />
      {/* keratan rentas dewan */}
      <path d="M640 700V470C640 400 760 360 900 360C1040 360 1160 400 1160 470V690Z" fill="#dfe7ea" /><path d="M660 690V476C660 416 780 380 900 380C1020 380 1140 416 1140 476V680Z" fill="url(#in)" />
      <path d="M660 690L1140 680V662H660Z" fill="#2a8a68" /><path d="M700 664H1100" stroke="#fff" strokeWidth={4} /><path d={arr(7, (i) => `M${690 + i * 70} 662V${420 + Math.abs(i - 3) * 9}`).join('')} stroke="#e0913a" strokeWidth={5} opacity={0.6} /><path d="M660 476Q900 380 1140 476" stroke="#b56a24" strokeWidth={7} fill="none" />
      {[760, 900, 1040].map((x, i) => <g key={i}><path d={`M${x} ${398 + Math.abs(i - 1) * 10}V430`} stroke="#7a4a1a" strokeWidth={3} /><ellipse cx={x} cy={434} rx={22} ry={7} fill="#fffbe0" /><path d={`M${x - 22} 436L${x - 70} 662H${x + 70}L${x + 22} 436Z`} fill="#fff8d0" opacity={0.35 + 0.1 * wave(t, 2, i / 3)} /></g>)}
      <path d={arr(6, (i) => `M900 ${610 + i * 7}h-16v44`).join('')} stroke="none" /><rect x={896} y={604} width={8} height={60} fill="#3a4a50" /><rect x={888} y={600} width={24} height={8} fill="#fff" />
      {(() => { const r = rally(t, 6, 720, 1080, 622, 150); return <g><Racket x={714} y={600} s={0.19} rot={-30 + 40 * swing(t, 6, 0)} n={8} sw={3} /><Racket x={1086} y={600} s={0.19} rot={30 - 40 * swing(t, 6, 1)} n={8} sw={3} pal={{fr: '#2f6fd6'}} /><Shuttle x={r.x} y={r.y} s={0.42} rot={r.rot} spin={t * TAU * 2} /></g>; })()}
      <path d="M640 700V470C640 400 760 360 900 360C1040 360 1160 400 1160 470V690" fill="none" stroke="#f7fafb" strokeWidth={14} />
      {!back && beam(0.78 - 0.22 * Math.sin(a))}
      <path d={seaD(846, 13, 2, 0)} fill="#12405f" />{arr(9, (i) => { const u = mod(t * 2 + i / 9), x = 520 + i * 130; return <g key={i} opacity={Math.sin(Math.PI * u) * 0.9}>{arr(5, (j) => <circle key={j} cx={x + (j - 2) * (14 + ((i * 7) % 5) * 4) * (0.3 + u)} cy={856 - Math.sin(Math.PI * u) * (20 + ((j * 5 + i * 3) % 7) * 11)} r={3 + ((i + j * 3) % 4) * 1.6} fill="#eaf8ff" />)}</g>; })}
      <path d={seaD(930, 16, 1, 0.5)} fill="#0c2f49" /><path d={seaD(1010, 14, 2, 0.3)} fill="#082339" />
    </Svg><Grain a={0.05} /></AbsoluteFill>
  );
};
