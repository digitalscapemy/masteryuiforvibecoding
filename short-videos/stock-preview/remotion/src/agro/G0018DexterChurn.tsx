import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Tanah liat: anak kecil Dexter melompat di sebelah tong susu, susu memercik. */
const FP = R(3, 60, (r) => [r(), r(), r()]);
const Clay: React.FC<{d: string; c: string; id: string}> = ({d, c, id}) => <g><path d={d} fill="#1c3a30" opacity={0.22} transform="translate(12 16)" /><path d={d} fill={c} /><path d={d} fill="url(#hl)" /><clipPath id={'c' + id}><path d={d} /></clipPath><g clipPath={`url(#c${id})`}><path d={d} fill="none" stroke="#000" strokeWidth={26} opacity={0.14} transform="translate(-9 -12)" /><path d={d} fill="none" stroke="#fff" strokeWidth={12} opacity={0.28} transform="translate(8 9)" /></g></g>;
export const G0018DexterChurn: React.FC = () => {
  const t0 = useT(), t = Math.floor(t0 * 600 / 1) / 600, k = 5, u = (t * k) % 1, air = u > 0.25 && u < 0.85 ? Math.sin(((u - 0.25) / 0.6) * Math.PI) : 0, sq = u < 0.25 ? Math.sin((u / 0.25) * Math.PI) : u > 0.85 ? Math.sin(((u - 0.85) / 0.15) * Math.PI) * 0.4 : 0;
  const y = -air * 170, sx = 1 + sq * 0.1 - air * 0.03, sy = 1 - sq * 0.14 + air * 0.05, f = air * 46, sp = (i: number) => { const v = ((u - 0.86 + 1) % 1); return v < 0.5 ? v * 2 : 1; };
  return (
    <AbsoluteFill style={{background: '#a9dcc3'}}><Svg>
      <defs>{rg('hl', [[0, '#fff', 0.42], [0.5, '#fff', 0.06], [1, '#000', 0.16]], 0.35, 0.22, 0.85)}{rg('bg', [[0, '#cdeedd'], [1, '#86c6a8']], 0.4, 0.4, 0.8)}{lg('fl', [[0, '#f5cf8e'], [1, '#e0ab5e']])}{rg('ss', [[0, '#5f3f18', 0.55], [1, '#5f3f18', 0]])}</defs>
      <rect width={W} height={H} fill="url(#bg)" />{FP.slice(0, 40).map(([a, b, c], i) => <ellipse key={i} cx={a * W} cy={b * 740} rx={60 + c * 90} ry={24 + c * 20} fill="none" stroke="#fff" strokeWidth={6} opacity={0.1} transform={`rotate(${c * 90} ${a * W} ${b * 740})`} />)}
      <rect y={770} width={W} height={310} fill="url(#fl)" /><path d="M0 770C400 760 900 782 1920 768V790H0Z" fill="#fff" opacity={0.25} />
      <ellipse cx={700} cy={948} rx={330 * (1 - air * 0.3)} ry={42} fill="url(#ss)" opacity={1 - air * 0.45} /><ellipse cx={1240} cy={940} rx={250} ry={40} fill="url(#ss)" />
      <Clay id="ch" d={sm([1100, 930, 1096, 640, 1120, 560, 1190, 510, 1196, 450, 1296, 450, 1302, 510, 1370, 560, 1394, 640, 1390, 930, 1245, 946])} c="#c9d3d6" />
      <Clay id="ha" d={tube([1112, 610, 1050, 590, 1056, 530, 1150, 540], [13, 13, 13, 11])} c="#9fb0b6" /><Clay id="hb" d={tube([1378, 610, 1440, 590, 1434, 530, 1340, 540], [13, 13, 13, 11])} c="#9fb0b6" /><Clay id="cb" d="M1092 690Q1245 716 1398 690V728Q1245 754 1092 728Z" c="#9fb0b6" /><Clay id="c2" d={sm([1180, 460, 1245, 440, 1310, 460, 1300, 486, 1245, 494, 1190, 486])} c="#b7c4c8" />
      <g transform={`translate(${wave(t, k) * 3} ${-air * 26}) rotate(${air * 5} 1245 440)`}><Clay id="ld" d={sm([1170, 444, 1200, 404, 1245, 392, 1290, 404, 1320, 444, 1245, 458])} c="#dfe7e9" /><Clay id="kb" d={sm([1222, 396, 1230, 366, 1260, 366, 1268, 396])} c="#9fb0b6" /></g>
      {[[-60, 1], [30, 1.3], [90, 0.8], [-20, 1.5]].map(([dx, m], i) => { const v = sp(i); return <g key={i} transform={`translate(${1245 + dx * (1 + v * 1.6)} ${430 - Math.sin(v * Math.PI) * 190 * m + v * v * 180}) scale(${v >= 1 ? 0 : 1 - v * 0.5})`}><circle r={24} fill="#fff" /><circle r={24} fill="url(#hl)" /></g>; })}
      <g transform={`translate(700 ${940 + y}) scale(${sx} ${sy}) rotate(${air * -7})`}>
        {[[-150, 1], [110, 1]].map(([x], i) => <Clay key={i} id={'lf' + i} d={tube([x, -130, x - f * 0.6, -70, x + (i ? f : -f), -8 - f * 0.5], [40, 32, 36])} c="#1f2022" />)}
        <path d={tube([-240, -240, -300, -260 - f, -330, -190 - f * 1.6], [15, 12, 26])} fill="#2b2c2f" />
        <Clay id="bd" d={sm([-240, -270, -120, -330, 60, -320, 190, -300, 220, -190, 160, -90, -20, -60, -190, -80, -256, -170])} c="#2e2f33" />
        {[[-200, 0], [60, 0]].map(([x], i) => <g key={i}><Clay id={'ln' + i} d={tube([x, -120, x + f * 0.5, -60, x + (i ? f * 1.2 : -f * 0.8), -4 - f * 0.4], [44, 34, 38])} c="#2e2f33" /></g>)}
        <Clay id="ud" d={sm([-110, -84, -40, -70, -50, -30, -90, -28])} c="#f0a9a0" />
        <g transform={`rotate(${-air * 10 + sq * 8} 180 -270)`}>
          <Clay id="h1" d={tube([196, -410, 180, -470, 214, -500], [19, 15, 7])} c="#f5e6c3" /><Clay id="h2" d={tube([300, -410, 326, -470, 296, -504], [19, 15, 7])} c="#f5e6c3" />
          <Clay id="e1" d={sm([160, -376, 80, -400 - f * 0.7, 56, -360 - f * 0.7, 110, -326, 166, -330])} c="#2e2f33" /><Clay id="e2" d={sm([330, -376, 410, -400 - f * 0.7, 434, -360 - f * 0.7, 380, -326, 326, -330])} c="#2e2f33" />
          <Clay id="hd" d={sm([150, -380, 246, -430, 342, -380, 362, -280, 330, -190, 246, -160, 160, -190, 130, -280])} c="#34353a" /><Clay id="mz" d={sm([160, -236, 246, -262, 332, -236, 340, -186, 246, -150, 152, -186])} c="#f2b6a6" />
          {[200, 292].map((x) => <g key={x}><ellipse cx={x} cy={-310} rx={27} ry={30} fill="#fff" /><circle cx={x + 3} cy={-306 - air * 8} r={17} fill="#17130f" /><circle cx={x - 3} cy={-314 - air * 8} r={6} fill="#fff" /></g>)}<ellipse cx={212} cy={-210} rx={11} ry={8} fill="#8a4438" /><ellipse cx={280} cy={-210} rx={11} ry={8} fill="#8a4438" /><path d="M206 -182Q246 -162 286 -182" stroke="#8a4438" strokeWidth={8} fill="none" strokeLinecap="round" />
          <path d="M150 -170Q246 -110 342 -170" stroke="#d9453b" strokeWidth={28} fill="none" strokeLinecap="round" /><g transform={`rotate(${Math.sin(u * TAU) * 20} 246 -132)`}><Clay id="bl" d={sm([216, -130, 276, -130, 292, -76, 246, -64, 200, -76])} c="#f2b92f" /><circle cx={246} cy={-66} r={10} fill="#8a5a10" /></g>
        </g>
      </g>
      {[[150, 930, 1], [330, 1000, 0.8], [980, 1010, 0.9], [1540, 960, 1.1], [1780, 1010, 1]].map(([x, y2, s], i) => <g key={i} transform={`translate(${x} ${y2}) scale(${s})`}>{[-28, 0, 28].map((a) => <path key={a} transform={`rotate(${a + wave(t, 2, i * 0.2) * 5})`} d="M-10 0Q-14 -50 0 -86Q14 -50 10 0Z" fill={a ? '#5fae5a' : '#7cc46c'} stroke="#3f8a45" strokeWidth={4} />)}</g>)}
    </Svg></AbsoluteFill>
  );
};
