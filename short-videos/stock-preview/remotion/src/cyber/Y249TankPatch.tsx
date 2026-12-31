import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Gouache: tangki data retak menyembur, pita pelekat terbentang menutup rekahan dan semburan berhenti. */
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const R = mulberry32(249);
const BIT = Array.from({length: 54}, () => ({p: R(), k: 6 + Math.floor(R() * 3), a: (R() - 0.5) * 0.8, v: 0.7 + R() * 0.5, s: 13 + R() * 17, r: R() * 90, c: Math.floor(R() * 3)}));
const ST = Array.from({length: 120}, () => ({x: R() * W, y: R() * 850, l: 60 + R() * 180, c: R()}));
const FLOAT = Array.from({length: 26}, () => ({x: R() * 2 - 1, y: R(), s: 26 + R() * 22, r: R() * 90, p: R(), c: Math.floor(R() * 3)}));
const X = 1290, C3 = ['#fff3d9', '#ffd166', '#ff8a70'];

export const Y249TankPatch: React.FC = () => {
  const t = useT();
  // 0-.34 bocor; .34-.44 pita pertama; .44-.54 pita kedua; .54-.82 selamat; .82-.95 pita tertanggal; bocor semula
  const a1 = ss((t - 0.34) / 0.1) - ss((t - 0.86) / 0.09), a2 = ss((t - 0.44) / 0.1) - ss((t - 0.8) / 0.09), jet = 1 - ss((t - 0.41) / 0.08) + ss((t - 0.9) / 0.08), J = Math.min(1, Math.max(0, jet));
  const lv = 330 + 60 * (0.5 - 0.5 * Math.cos(6.2832 * (t - 0.18))) * 0 + 34 * (ss(t / 0.42) - ss((t - 0.5) / 0.35)), ok = Math.min(1, Math.max(0, a2));
  const JX = X - 150, JY = 600;
  const tape = (k: number, w: number) => { const L = -w / 2, e = L + w * k; return k > 0.004 ? <g><path d={`M${L} -46L${L + 9} -34L${L} -22L${L + 9} -10L${L} 2L${L + 9} 14L${L} 26L${L + 9} 38L${L} 46H${e}V-46Z`} fill="#6b2a2a" opacity={0.28} transform="translate(7 10)" /><path d={`M${L} -46L${L + 9} -34L${L} -22L${L + 9} -10L${L} 2L${L + 9} 14L${L} 26L${L + 9} 38L${L} 46H${e}${k > 0.99 ? 'l-9 -12l9 -12l-9 -12l9 -12l-9 -12l9 -12l-9 -10l9 -10' : 'V-46'}Z`} fill="#fff0cf" /><path d={`M${L + 14} -30H${e - 12}M${L + 14} 32H${e - 12}`} stroke="#e6c98f" strokeWidth={5} opacity={k > 0.15 ? 1 : 0} />{k < 0.99 ? <g transform={`translate(${e} 0)`}><rect x={-14} y={-50} width={34} height={100} rx={15} fill="#e9d3a2" /><rect x={-4} y={-50} width={34} height={100} rx={15} fill="#fff7e2" /><path d="M4 -34V34" stroke="#e6c98f" strokeWidth={5} /></g> : null}</g> : null; };
  return (
    <AbsoluteFill style={{background: '#2a8f8a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#2f9a93" />
        {ST.map((s, i) => <path key={i} d={`M${s.x} ${s.y}h${s.l}`} stroke={s.c > 0.5 ? '#3aa89f' : '#28887f'} strokeWidth={34} opacity={0.4} strokeLinecap="round" />)}
        <path d="M0 850H1920V1080H0Z" fill="#d9654f" /><path d="M0 850H1920V872H0Z" fill="#ef8168" />{[930, 1000].map((y, i) => <path key={y} d={`M${i * 160} ${y}H${900 + i * 400}M${1100 + i * 500} ${y}H1920`} stroke="#bd4d3b" strokeWidth={9} strokeLinecap="round" />)}
        {/* paip dinding */}
        <path d={`M${X + 220} 250H1920M${X + 220} 760H1920`} stroke="#1c6a66" strokeWidth={48} /><path d={`M${X + 220} 238H1920M${X + 220} 748H1920`} stroke="#5cc4b8" strokeWidth={12} />{[1640, 1800].map((x) => <g key={x}><rect x={x} y={216} width={26} height={68} rx={6} fill="#ffd166" /><rect x={x} y={726} width={26} height={68} rx={6} fill="#ffd166" /></g>)}
        {/* lopak */}
        <ellipse cx={JX - 450} cy={962} rx={250 + 60 * J} ry={36 + 8 * J} fill="#a83e30" opacity={0.5} /><ellipse cx={JX - 450} cy={954} rx={236 + 60 * J} ry={32 + 8 * J} fill="#5cc4e0" /><ellipse cx={JX - 480} cy={946} rx={130} ry={12} fill="#b8ecf5" opacity={0.8} />
        {[[-590, 948], [-500, 968], [-390, 950], [-310, 966]].map(([x, y], i) => <rect key={i} x={-14} y={-14} width={28} height={28} rx={4} transform={`translate(${JX + x} ${y + 3 * wave(t, 3, i * 0.2)}) rotate(${i * 27})`} fill={C3[i % 3]} />)}
        {/* tangki */}
        <ellipse cx={X + 10} cy={944} rx={280} ry={36} fill="#a83e30" opacity={0.6} /><path d={`M${X - 170} 870h60v74h-60zM${X + 110} 870h60v74h-60z`} fill="#163f4a" />
        <path d={`M${X - 220} 230Q${X - 220} 140 ${X} 136Q${X + 220} 140 ${X + 220} 230V830Q${X + 220} 900 ${X} 904Q${X - 220} 900 ${X - 220} 830Z`} fill="#1f5b69" /><path d={`M${X - 176} 262Q${X - 170} 196 ${X} 192Q${X + 170} 196 ${X + 176} 262V806Q${X + 170} 856 ${X} 860Q${X - 170} 856 ${X - 176} 806Z`} fill="#cdeff2" />
        <clipPath id="tk"><path d={`M${X - 176} 262Q${X - 170} 196 ${X} 192Q${X + 170} 196 ${X + 176} 262V806Q${X + 170} 856 ${X} 860Q${X - 170} 856 ${X - 176} 806Z`} /></clipPath>
        <g clipPath="url(#tk)"><path d={`M${X - 190} ${lv}C${X - 90} ${lv - 14 * wave(t, 3)} ${X + 90} ${lv + 14 * wave(t, 3)} ${X + 190} ${lv}V880H${X - 190}Z`} fill="#4fb8d6" /><path d={`M${X - 190} ${lv + 200}C${X - 90} ${lv + 180} ${X + 90} ${lv + 230} ${X + 190} ${lv + 200}V880H${X - 190}Z`} fill="#3a9fc4" /><path d={`M${X - 190} ${lv}C${X - 90} ${lv - 14 * wave(t, 3)} ${X + 90} ${lv + 14 * wave(t, 3)} ${X + 190} ${lv}`} stroke="#e4f9fb" strokeWidth={12} fill="none" />
          {FLOAT.map((f, i) => <rect key={i} x={-f.s / 2} y={-f.s / 2} width={f.s} height={f.s} rx={5} transform={`translate(${X + f.x * 145 + 10 * wave(t, 1, f.p)} ${lv + 50 + f.y * (760 - lv) + 12 * wave(t, 2, f.p)}) rotate(${f.r + 12 * wave(t, 1, f.p)})`} fill={C3[f.c]} />)}</g>
        <path d={`M${X - 140} 290V720`} stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.8} /><path d={`M${X - 140} 760V776`} stroke="#fff" strokeWidth={24} strokeLinecap="round" opacity={0.8} />
        <path d={`M${X - 226} 236H${X + 226}M${X - 226} 830H${X + 226}`} stroke="#163f4a" strokeWidth={26} strokeLinecap="round" />{[-190, -95, 0, 95, 190].map((d) => <g key={d}><circle cx={X + d} cy={236} r={6} fill="#ffd166" /><circle cx={X + d} cy={830} r={6} fill="#ffd166" /></g>)}
        <g transform={`translate(${X} 110)`}><rect x={-60} y={-6} width={120} height={40} rx={10} fill="#163f4a" /><circle cy={-18} r={26} fill={ok > 0.5 ? '#7be08a' : '#ff6a55'} /><circle cx={-8} cy={-26} r={8} fill="#fff" opacity={0.7} /><circle cy={-18} r={44 + 6 * wave(t, 6)} fill="none" stroke={ok > 0.5 ? '#7be08a' : '#ff6a55'} strokeWidth={5} opacity={0.4 + 0.3 * wave(t, 6)} /></g>
        {/* rekahan */}
        <path d={`M${JX - 34} ${JY - 118}L${JX - 8} ${JY - 66}L${JX - 32} ${JY - 34}L${JX + 14} ${JY + 6}L${JX - 18} ${JY + 40}L${JX + 12} ${JY + 98}`} stroke="#12323b" strokeWidth={13} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M${JX - 8} ${JY - 66}L${JX + 34} ${JY - 84}M${JX + 14} ${JY + 6}L${JX + 58} ${JY - 10}M${JX - 18} ${JY + 40}L${JX - 52} ${JY + 66}`} stroke="#12323b" strokeWidth={8} strokeLinecap="round" />
        {/* semburan */}
        {J > 0.01 ? <g><path d={`M${JX - 4} ${JY - 34}C${JX - 200} ${JY - 90 + 10 * wave(t, 8)} ${JX - 380} ${JY + 20} ${JX - 470 * (0.4 + 0.6 * J)} ${JY + 350 * J}L${JX - 380 * (0.4 + 0.6 * J)} ${JY + 350 * J}C${JX - 300} ${JY + 80} ${JX - 160} ${JY + 10 + 10 * wave(t, 9)} ${JX - 4} ${JY + 34}Z`} fill="#7fd3e8" opacity={0.9 * J} /><path d={`M${JX - 4} ${JY - 12}C${JX - 190} ${JY - 50} ${JX - 350} ${JY + 60} ${JX - 430 * (0.4 + 0.6 * J)} ${JY + 340 * J}`} stroke="#e4f9fb" strokeWidth={13 * J} fill="none" strokeLinecap="round" />
          {BIT.map((b, i) => { const u = (b.p + t * b.k) % 1, x = JX - 460 * b.v * u, y = JY - 90 * u + 440 * u * u + b.a * 190 * u, s = b.s * J * Math.min(1, u * 7, (1 - u) * 6); return <rect key={i} x={-s / 2} y={-s / 2} width={s} height={s} rx={3} transform={`translate(${x} ${y}) rotate(${b.r - 300 * u})`} fill={C3[b.c]} />; })}</g> : null}
        {/* pita */}
        <g transform={`translate(${JX - 4} ${JY - 8}) rotate(-34)`}>{tape(a1, 330)}</g><g transform={`translate(${JX - 4} ${JY - 8}) rotate(36)`}>{tape(a2, 330)}</g>
        {ok > 0.98 ? [0, 1, 2, 3].map((i) => { const u = Math.min(1, Math.max(0, (t - 0.55 - i * 0.02) / 0.12)), s = Math.sin(Math.PI * u) * 1.2; return <path key={i} transform={`translate(${JX + [-190, 150, -130, 110][i]} ${JY + [-130, -160, 140, 130][i]}) scale(${s})`} d="M0 -30Q4 -4 30 0Q4 4 0 30Q-4 4 -30 0Q-4 -4 0 -30Z" fill="#fff3d9" />; }) : null}
      </svg>
    </AbsoluteFill>
  );
};
