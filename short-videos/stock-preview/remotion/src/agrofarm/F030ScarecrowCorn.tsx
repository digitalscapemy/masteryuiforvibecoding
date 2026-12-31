import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Boneka felt: orang-orangan jerami tanpa muka di ladang jagung, baju berkibar, gagak hinggap di lengan. */
const F: React.FC<{d: string; c: string; st?: string; dash?: boolean; sh?: number}> = ({d, c, st = '#fff', dash = true, sh = 8}) => <g><path d={d} fill="#1b1430" opacity={0.28} transform={`translate(${sh * 0.8} ${sh * 1.3})`} /><path d={d} fill={c} /><path d={d} fill="url(#f30z)" />{dash ? <path d={d} fill="none" stroke={st} strokeWidth={3.500} strokeDasharray="13 9" strokeLinecap="round" opacity={0.6} style={{transformBox: 'fill-box', transformOrigin: 'center', transform: 'scale(0.93)'}} /> : null}</g>;
const CORN = (() => { const r = mulberry32(30); return [0, 1, 2].map((row) => Array.from({length: 13 - row}, (_, i) => ({x: (i + 0.5) * (W / (13 - row)) + (r() - 0.5) * 50, s: 0.62 + row * 0.24 + r() * 0.1, p: r()}))); })();
const STAR = (() => { const r = mulberry32(6); return Array.from({length: 26}, () => ({x: r() * W, y: r() * 420, s: 6 + r() * 9, p: r()})); })();

const Corn: React.FC<{t: number; p: number; k: number}> = ({t, p, k}) => { const g = [['#2f6a66', '#3f7f74'], ['#3f8a5a', '#56a566'], ['#4f9a4a', '#6fba55']][k], s = 3.200 * wave(t, 2, p); return (
  <g transform={`rotate(${s})`}><F d="M-13 40C-9 -120 -9 -260 -5 -420H9C11 -260 13 -120 15 40Z" c={g[0]} dash={false} />
    {[[-60, -70, -1], [-140, 64, 1], [-220, -58, -1], [-300, 52, 1]].map(([y, a, d], i) => <g key={i} transform={`translate(0 ${y}) rotate(${a * 0.25 + 3 * wave(t, 2, p + i * 0.14)})`}><F d={`M0 14C${d * 40} -50 ${d * 110} -84 ${d * 176} -30C${d * 120} -44 ${d * 60} -14 0 32Z`} c={g[i % 2]} st="#d9f0a6" /></g>)}
    <g transform={`translate(26 -210) rotate(${18 + 2 * wave(t, 2, p + 0.2)})`}><F d="M0 60C-30 40 -34 -50 0 -96C34 -50 30 40 0 60Z" c="#ffc440" dash={false} />{[-50, -28, -6, 16, 36].map((y) => [-12, 2, 14].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={6} fill="#f09a1e" opacity={0.7} />))}<F d="M-4 74C-42 50 -40 0 -26 -30C-20 10 -10 30 0 40C10 30 20 10 28 -26C40 4 40 50 4 74Z" c={g[1]} st="#d9f0a6" /></g>
    {[-34, -14, 8, 28].map((a) => <path key={a} d="M2 -410Q4 -450 0 -486" stroke="#f2c469" strokeWidth={9} strokeLinecap="round" fill="none" transform={`rotate(${a + 2 * wave(t, 2, p)} 2 -414)`} />)}</g>); };

export const F030ScarecrowCorn: React.FC = () => {
  const t = useT(), sw = 2.600 * wave(t, 1), fl = (p: number, a = 12) => a * wave(t, 4, p);
  const hop = Math.max(0, Math.sin(TAU * 2 * t)) ** 2 * 34 * (t % 0.5 < 0.25 ? 1 : 0), pk = 24 * Math.max(0, Math.sin(TAU * 3 * t)) ** 6, wg = 26 * Math.abs(wave(t, 10)) * (hop / 34);
  return (
    <AbsoluteFill style={{background: '#2c3a7a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="f30s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#26306e" /><stop offset="0.5" stopColor="#6a4f8e" /><stop offset="0.8" stopColor="#f08a55" /><stop offset="1" stopColor="#ffc06a" /></linearGradient>
          <pattern id="f30z" width={90} height={90} patternUnits="userSpaceOnUse">{Array.from({length: 80}, (_, i) => <path key={i} d={`M${(i * 47) % 90} ${(i * 29 + i * i) % 90}q${(i % 5) - 2} ${(i % 7) - 3} ${(i % 9) - 4} ${(i % 4) - 2}`} stroke={i % 2 ? '#fff' : '#1b1430'} strokeWidth={1.500} fill="none" opacity={0.2} strokeLinecap="round" />)}</pattern>
        </defs>
        <rect width={W} height={H} fill="url(#f30s)" /><rect width={W} height={H} fill="url(#f30z)" />
        {STAR.map((s, i) => <path key={i} transform={`translate(${s.x} ${s.y}) rotate(${20 * wave(t, 1, s.p)}) scale(${0.8 + 0.3 * wave(t, 2, s.p)})`} d={`M0 ${-s.s}L${s.s * 0.28} ${-s.s * 0.28}L${s.s} 0L${s.s * 0.28} ${s.s * 0.28}L0 ${s.s}L${-s.s * 0.28} ${s.s * 0.28}L${-s.s} 0L${-s.s * 0.28} ${-s.s * 0.28}Z`} fill="#ffe7a8" />)}
        {/* bulan + awan gantung bertali */}
        <g transform={`rotate(${1.500 * wave(t, 1, 0.2)} 420 -200)`}><path d="M420 -10V170" stroke="#f6e3b8" strokeWidth={3} /><F d="M420 160A110 110 0 1 1 330 330A92 92 0 0 0 420 160Z" c="#ffe39a" st="#d9973c" /></g>
        {[[850, 230, 0.9, 0.1], [170, 420, 0.7, 0.5], [1740, 190, 1, 0.8]].map(([x, y, s, p], i) => <g key={i} transform={`rotate(${1.300 * wave(t, 1, p)} ${x} -300)`}><path d={`M${x - 40} -10V${y - 20}M${x + 50} -10V${y - 20}`} stroke="#f6e3b8" strokeWidth={2.500} /><g transform={`translate(${x} ${y}) scale(${s})`}><F d="M-140 40C-180 30 -170 -26 -126 -22C-116 -74 -40 -78 -22 -40C10 -72 86 -56 84 -12C134 -20 152 34 110 40Z" c={i % 2 ? '#a88cc4' : '#c9a6d8'} /></g></g>)}
        <F d="M-20 690C200 600 420 640 640 664C900 690 1100 610 1360 622C1600 634 1760 600 1950 640V1100H-20Z" c="#a35a6e" st="#ffd2a0" />
        <F d="M-20 770C300 710 620 760 900 752C1240 742 1600 700 1950 750V1100H-20Z" c="#5a4a78" st="#ffd2a0" />
        <g transform="translate(0 40)">{CORN[0].map((c, i) => c.x > 1080 && c.x < 1560 ? null : <g key={i} transform={`translate(${c.x} 880) scale(${c.s})`}><Corn t={t} p={c.p} k={0} /></g>)}</g>
        {/* orang-orangan */}
        <g transform={`translate(1320 1010) rotate(${sw})`}>
          <F d="M-17 60L-13 -760H13L17 60Z" c="#8a5a3a" dash={false} /><F d="M-370 -556L370 -572L372 -544L-368 -526Z" c="#9a6842" dash={false} />
          {[[-366, 1], [366, -1]].map(([x, d], i) => [-26, -10, 8, 24].map((a, k) => <path key={i + '-' + k} d={`M${x} -548Q${x - d * 34} ${-544 + a} ${x - d * 74} ${-540 + a * 2.2 + 5 * wave(t, 4, k * 0.2 + i * 0.3)}`} stroke={k % 2 ? '#f0bd5a' : '#d99a38'} strokeWidth={11} strokeLinecap="round" fill="none" />))}
          {/* baju */}
          <F d={`M-120 -620C-60 -646 60 -646 120 -620L330 -606C344 -570 340 -520 326 -488L140 -470L148 ${-200 + fl(0.1, 7)}Q96 ${-170 + fl(0.3)} 50 ${-196 + fl(0.45)}Q0 ${-166 + fl(0.6)} -50 ${-194 + fl(0.75)}Q-100 ${-168 + fl(0.9)} -150 ${-202 + fl(0.05, 7)}L-138 -470L-324 -486C-340 -520 -342 -570 -330 -604Z`} c="#d9503f" />
          {[-90, 0, 90].map((x) => <path key={x} d={`M${x} -626Q${x * 1.050} -400 ${x * 1.150} ${-200 + fl(0.2 + x / 300, 9)}`} stroke="#8c2a35" strokeWidth={13} fill="none" opacity={0.6} />)}{[-540, -430, -320].map((y) => <path key={y} d={`M-140 ${y}Q0 ${y + 12} 142 ${y}`} stroke="#ffb36a" strokeWidth={11} fill="none" opacity={0.6} />)}
          <g transform={`rotate(${4 * wave(t, 2)} 64 -400)`}><F d="M30 -430H104V-352H30Z" c="#4a72b8" st="#ffe39a" /></g><F d="M-104 -350L-40 -358L-34 -296L-98 -290Z" c="#e9a43c" st="#7a3a1c" />
          {[-585, -500, -415].map((y) => <circle key={y} cy={y} r={11} fill="#ffe39a" stroke="#7a3a1c" strokeWidth={3} />)}
          {[-120, -80, -40, 0, 40, 80, 120].map((x, i) => <path key={x} d={`M${x} -200Q${x + 5} -160 ${x * 1.100 + fl(i * 0.13, 9)} ${-122 - (i % 2) * 20}`} stroke={i % 2 ? '#f0bd5a' : '#d99a38'} strokeWidth={11} strokeLinecap="round" fill="none" />)}
          {/* skaf */}
          <g transform={`rotate(${5 * wave(t, 3)} 0 -630)`}><F d={`M40 -640C90 -620 120 -560 ${150 + fl(0.2)} ${-470 + fl(0.4)}L${96 + fl(0.2)} ${-450 + fl(0.5)}C80 -530 60 -580 20 -606Z`} c="#f0a23c" st="#fff3cf" /></g><F d="M-92 -660C-40 -634 40 -634 92 -660L86 -606C40 -584 -40 -584 -86 -606Z" c="#f0a23c" st="#fff3cf" />
          {/* kepala guni tanpa muka + topi */}
          <g transform={`rotate(${3.500 * wave(t, 1, 0.2)} 0 -650)`}><F d="M-84 -652C-120 -720 -110 -820 0 -826C110 -820 120 -720 84 -652C40 -632 -40 -632 -84 -652Z" c="#e2bd84" st="#a8743c" />{[-56, -30, 30, 58].map((x, i) => <path key={x} d={`M${x} -800q${x * 0.3} 40 ${x * 0.5} ${62 + (i % 2) * 14}`} stroke={i % 2 ? '#f0bd5a' : '#d99a38'} strokeWidth={10} strokeLinecap="round" fill="none" />)}<path d="M10 -760L34 -700M4 -742l24 -10M14 -716l22 -10" stroke="#a8743c" strokeWidth={5} strokeLinecap="round" />
            <F d="M-190 -796C-110 -826 110 -834 196 -800C150 -770 -140 -764 -190 -796Z" c="#7a4a34" st="#e9b57a" /><F d="M-98 -806C-90 -880 -60 -950 14 -972C50 -950 86 -880 102 -810C50 -796 -50 -794 -98 -806Z" c="#8f5a3c" st="#e9b57a" /><F d="M-100 -838C-40 -822 50 -822 100 -840L104 -808C50 -796 -50 -794 -99 -806Z" c="#4a72b8" st="#ffe39a" /></g>
          {/* gagak */}
          <g transform={`translate(-250 ${-562 - hop}) rotate(${pk * 0.6})`}><path d="M-10 0V20M12 0V20" stroke="#f0a23c" strokeWidth={6} opacity={hop > 2 ? 1 : 1} /><F d="M64 -8C40 20 -30 16 -50 -26C-66 -60 -50 -100 -18 -104C14 -104 26 -80 34 -58C52 -48 60 -30 64 -8Z" c="#2a2448" st="#8c84c0" /><F d="M-50 -88L-92 -70L-48 -64Z" c="#f0a23c" dash={false} sh={3} /><circle cx={-30} cy={-82} r={8} fill="#fff" /><circle cx={-32} cy={-82} r={4} fill="#111" /><F d="M50 -20L112 6L56 14Z" c="#2a2448" dash={false} sh={4} /><g transform={`rotate(${-wg * 2} 4 -48)`}><F d="M-6 -56C24 -58 52 -30 58 2C28 8 -4 -10 -6 -56Z" c="#443a72" st="#8c84c0" sh={4} /></g></g>
        </g>
        {CORN[1].map((c, i) => c.x > 1130 && c.x < 1530 ? null : <g key={i} transform={`translate(${c.x} 1010) scale(${c.s * 0.92})`}><Corn t={t} p={c.p} k={1} /></g>)}
        <F d="M-20 1000C300 976 700 1010 1000 996C1300 984 1600 1006 1950 988V1100H-20Z" c="#3a2f58" st="#ffd2a0" />
        {CORN[2].map((c, i) => c.x > 1040 && c.x < 1600 ? null : <g key={i} transform={`translate(${c.x} 1130) scale(${c.s * (c.x < 900 ? 0.68 : 0.85)})`}><Corn t={t} p={c.p} k={2} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
