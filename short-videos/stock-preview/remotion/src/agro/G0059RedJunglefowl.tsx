import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Gouache tropika: ayam hutan merah berkokok di atas tunggul, bulu leher mengembang, cahaya hutan. */
const FR = R(4, 40, (r) => [r(), r(), r(), r()]);
const HK = R(6, 84, (r, i) => { const a = i / 84; return [a, r(), r()]; });
export const G0059RedJunglefowl: React.FC = () => {
  const t = useT(), cr = gate(t * 2, 0.12, 0.26, 0.56, 0.72), vib = cr * wave(t, 24) * 1.5, nk = -cr * 16 + wave(t, 2) * 2;
  const leaf = (x: number, y: number, a: number, s: number, c: string, d: string, k: number) => <g key={k} transform={`translate(${x} ${y}) rotate(${a + wave(t, 1, k * 0.13) * 4}) scale(${s})`}><path d="M0 0C60 -90 200 -120 380 -40C240 40 90 60 0 0Z" fill={c} /><path d="M0 0C120 -40 240 -50 380 -40M70 -22l40 -46M130 -36l44 -46M196 -44l44 -36M90 -26l50 40M156 -40l54 36M224 -46l50 26" stroke={d} strokeWidth={6} fill="none" strokeLinecap="round" /></g>;
  return (
    <AbsoluteFill style={{background: '#123a2c'}}><Svg>
      <defs>{lg('b', [[0, '#e9d98a'], [0.35, '#6fa35a'], [1, '#14402f']], 0.3, 1)}{rg('su', [[0, '#fff7c9', 0.9], [1, '#fff7c9', 0]])}{lg('tk', [[0, '#8a6a48'], [1, '#3a2a1e']])}</defs><rect width={W} height={H} fill="url(#b)" /><circle cx={520} cy={150} r={560} fill="url(#su)" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${420 + i * 70} -40L${-120 + i * 330 + wave(t, 1, i * 0.2) * 30} 1100H${40 + i * 360 + wave(t, 1, i * 0.2) * 30}L${470 + i * 70} -40Z`} fill="#fff7c9" opacity={0.1} />)}
      {FR.map(([a, b, c, d], i) => <g key={i}><path d={`M${a * W - 20} 1080C${a * W - 10} 700 ${a * W - 30 + d * 40} 300 ${a * W} -20H${a * W + 26 + c * 20}C${a * W + d * 40} 300 ${a * W + 10} 700 ${a * W + 20 + c * 20} 1080Z`} fill={['#2f6b45', '#3f7f4f', '#235239'][i % 3]} opacity={0.35 + b * 0.3} />{[200, 380, 560, 740, 900].map((y) => <path key={y} d={`M${a * W - 20} ${y + b * 60}h${40 + c * 20}`} stroke="#1a4532" strokeWidth={5} opacity={0.4} />)}</g>)}
      {leaf(-60, 700, -40, 1.5, '#2f7a4a', '#4f9a5f', 1)}{leaf(1960, 360, 200, 1.6, '#2a6b43', '#4f9a5f', 2)}{leaf(1960, 700, 170, 1.4, '#1f5a3a', '#3f8a55', 3)}{leaf(-80, 980, -24, 1.7, '#1a4f34', '#3f8a55', 4)}
      <path d={sm([940, 1100, 960, 900, 950, 820, 1100, 790, 1340, 790, 1430, 830, 1420, 920, 1460, 1100])} fill="url(#tk)" /><ellipse cx={1190} cy={822} rx={236} ry={38} fill="#c9a06b" /><ellipse cx={1190} cy={822} rx={170} ry={25} fill="none" stroke="#8a6a48" strokeWidth={5} /><ellipse cx={1190} cy={822} rx={90} ry={13} fill="none" stroke="#8a6a48" strokeWidth={5} /><path d={sm([960, 860, 1010, 836, 1060, 880, 1040, 960, 980, 980])} fill="#5f9a4a" />
      <g transform="translate(1190 824)">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const s = wave(t, 2, -i * 0.06) * 10; return <path key={i} d={tube([-120, -250, -230 - i * 6, -400 + i * 14 + s, -350 - i * 4, -400 + i * 46 + s, -410 + i * 14, -270 + i * 46 + s, -404 + i * 30, -150 + i * 34 + s], [22, 30, 30, 22, 4])} fill={['#0f2f33', '#17494a', '#1f6b5f', '#123a40', '#2a7f6b', '#17494a', '#0f2f33'][i]} />; })}
        {[[-20, 0], [56, 1]].map(([x], i) => <g key={i}><path d={`M${x} -150L${x + 6} -14`} stroke="#8f9aa0" strokeWidth={20} /><path d={`M${x + 6} -16L${x + 70} 6M${x + 6} -16L${x + 30} 12M${x + 6} -16L${x - 40} 4`} stroke="#8f9aa0" strokeWidth={14} strokeLinecap="round" /><path d={`M${x} -80l-22 10`} stroke="#8f9aa0" strokeWidth={10} strokeLinecap="round" /></g>)}
        <path d={sm([-150, -250, -80, -330, 30, -350, 130, -360, 180, -290, 150, -190, 60, -130, -60, -140, -130, -190])} fill="#16262a" />{R(8, 46, (r, i) => <path key={i} d={tube([-150 + r() * 140, -330 + r() * 50, -170 + r() * 80, -250 + r() * 30, -200 + r() * 90, -190 + r() * 40], [7, 8, 2])} fill={['#d9481f', '#f0742b', '#a52f16'][i % 3]} />)}
        <path d={sm([-90, -290, 20, -310, 90, -260, 60, -180, -30, -160, -100, -210])} fill="#7a2416" /><path d={sm([-70, -230, 20, -230, 76, -236, 40, -180, -30, -164])} fill="#1f6b5f" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-70 + i * 34} -280q24 24 46 0`} stroke="#d9481f" strokeWidth={7} fill="none" strokeLinecap="round" />)}
        <g transform={`rotate(${nk} 110 -310)`}>
          <path d={sm([60, -320, 90, -440, 130, -520, 190, -530, 220, -470, 200, -380, 170, -290])} fill="#d9481f" />{HK.map(([a, q, z], i) => { const x = 86 + a * 110 - q * 10, y = -480 + q * 40, sp = (a - 0.5) * (70 + cr * 90), l = 150 + z * 60; return <path key={i} d={tube([x, y, x + sp * 0.4, y + l * 0.5, x + sp + wave(t, 2, a) * 5 - 20, y + l], [6, 9, 2])} fill={['#f7a52b', '#f0742b', '#ffd05a', '#d9481f'][i % 4]} />; })}
          <g transform={`rotate(${vib} 180 -520)`}><path d={sm([120, -500, 130, -570, 180, -600, 230, -580, 236, -530, 200, -490])} fill="#e0323a" /><path d={sm([126, -566, 110, -626, 142, -612, 150, -664, 178, -622, 206, -662, 212, -606, 244, -616, 234, -570, 180, -586])} fill="#e8212e" /><ellipse cx={156} cy={-522} rx={15} ry={19} fill="#fff" />
            <path d={tube([228, -560, 262, -574 - cr * 16, 292, -572 - cr * 26], [14, 10, 2])} fill="#e9c98a" /><path d={tube([226, -540, 256, -538 + cr * 20, 280, -536 + cr * 34], [10, 8, 2])} fill="#c9a05f" />{cr > 0.1 && <path d={`M232 -550L268 ${-566 - cr * 10}L264 ${-540 + cr * 20}Z`} fill="#8a1a22" />}<path d={sm([204, -520, 236, -522, 246, -460, 222, -436, 202, -470])} fill="#e8212e" /><circle cx={196} cy={-556} r={13} fill="#f7a52b" /><circle cx={198} cy={-556} r={7} fill="#14100c" /></g></g>
      </g>
      {[0, 1, 2].map((i) => { const u = (t * 6 + i / 3) % 1; return <path key={i} transform="translate(1480 210) rotate(-28)" d={`M${40 + u * 200} ${-40 - u * 90}Q${80 + u * 260} 0 ${40 + u * 200} ${40 + u * 90}`} stroke="#fff3c4" strokeWidth={13 * (1 - u)} fill="none" strokeLinecap="round" opacity={cr} />; })}
      {R(11, 22, (r, i) => { const u = (t + r()) % 1, q = r(); return <circle key={i} cx={r() * W + wave(t, 1, q) * 60} cy={1000 - u * 900} r={3 + r() * 6} fill="#fff7c9" opacity={Math.sin(u * Math.PI) * 0.7} />; })}
      {leaf(200, 1120, -62, 1.3, '#12402c', '#2f7a4a', 5)}{leaf(1700, 1140, -120, 1.3, '#12402c', '#2f7a4a', 6)}
    </Svg></AbsoluteFill>
  );
};
