import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Neon: beri jatuh melalui satah laser; yang rosak ditolak jet udara ke laluan sebelah, yang baik terus ke bakul. */
const X0 = 1010, CW = 74, COLS = 8, LY = 430, JY = 560;
const B = (() => { const r = mulberry32(480); return Array.from({length: 72}, (_, i) => ({c: i % COLS, p: (Math.floor(i / COLS) + r() * 0.7) / 9, bad: r() < 0.2, s: 0.82 + r() * 0.34, a: r() * 360, k: r()})); })();
const Berry: React.FC<{bad: boolean; hot: number}> = ({bad, hot}) => bad
  ? <g><circle r={34} fill="url(#gm)" /><path d="M-24 4C-28 -14 -14 -26 2 -24C20 -26 28 -8 22 8C18 24 4 22 -4 26C-14 24 -22 16 -24 4Z" fill="#2a0620" stroke="#ff4fb0" strokeWidth={4.5} /><path d="M-10 -8L8 8M8 -8L-10 8" stroke="#ff9fd4" strokeWidth={4.5} strokeLinecap="round" /></g>
  : <g><circle r={34} fill="url(#gc)" opacity={0.7 + 0.3 * hot} /><circle r={25} fill="#04202e" stroke="#4ff0ff" strokeWidth={4.5} /><path d="M0 -13L4 -4L13 -4L6 3L9 12L0 7L-9 12L-6 3L-13 -4L-4 -4Z" fill="none" stroke="#b6fbff" strokeWidth={3} strokeLinejoin="round" /></g>;

export const F480OpticalSorter: React.FC = () => {
  const t = useT(), scan = (t * 12) % 1;
  const it = B.map((b, i) => {
    const q = (b.p + t * 2) % 1, y = -60 + q * 1230, x = X0 + b.c * CW, d = Math.max(0, y - JY), push = b.bad ? -(1 - Math.exp(-d / 190)) * (300 + b.c * CW * 0.98) : 0;
    return {i, b, x: x + push + 5 * Math.sin(b.a), y, hot: Math.exp(-(((y - LY) / 34) ** 2)), jet: b.bad ? Math.exp(-(((y - JY - 26) / 46) ** 2)) : 0, a: b.a + 360 * q * (b.k > 0.5 ? 1 : -1) + (b.bad ? -d * 0.8 : 0)};
  });
  return (
    <AbsoluteFill style={{background: '#05060f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="bg" cx="0.66" cy="0.42" r="0.8"><stop offset="0" stopColor="#15204a" /><stop offset="0.5" stopColor="#0a0f28" /><stop offset="1" stopColor="#04050c" /></radialGradient>
          <radialGradient id="gc"><stop offset="0.5" stopColor="#1fc8ff" stopOpacity="0.55" /><stop offset="1" stopColor="#1fc8ff" stopOpacity="0" /></radialGradient><radialGradient id="gm"><stop offset="0.5" stopColor="#ff2f9e" stopOpacity="0.6" /><stop offset="1" stopColor="#ff2f9e" stopOpacity="0" /></radialGradient>
          <linearGradient id="ls" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7dff9a" stopOpacity="0" /><stop offset="0.5" stopColor="#7dff9a" stopOpacity="0.5" /><stop offset="1" stopColor="#7dff9a" stopOpacity="0" /></linearGradient>
          <linearGradient id="jt" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#ff6fc0" stopOpacity="0" /></linearGradient>
          <linearGradient id="bn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0b1838" stopOpacity="0.6" /><stop offset="1" stopColor="#122a5c" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 33}, (_, i) => <path key={i} d={`M${i * 60} 0V1080`} stroke="#3a5bd0" strokeWidth={1.2} opacity={0.12} />)}{Array.from({length: 19}, (_, i) => <path key={i} d={`M0 ${i * 60}H1920`} stroke="#3a5bd0" strokeWidth={1.2} opacity={0.12} />)}
        {/* pelongsor atas */}
        {[-1, 1].map((d) => { const x = d < 0 ? X0 - 60 : X0 + (COLS - 1) * CW + 60; return <g key={d}><path d={`M${x + d * 90} -10L${x} 150V330`} stroke="#3f6bff" strokeWidth={20} fill="none" opacity={0.25} strokeLinejoin="round" /><path d={`M${x + d * 90} -10L${x} 150V330`} stroke="#9fb8ff" strokeWidth={6} fill="none" strokeLinejoin="round" /></g>; })}
        {Array.from({length: COLS + 1}, (_, i) => <path key={i} d={`M${X0 - 37 + i * CW} 160V326`} stroke="#3f6bff" strokeWidth={3} opacity={0.4} />)}
        {/* kamera laser kiri kanan */}
        {[-1, 1].map((d) => { const x = d < 0 ? X0 - 130 : X0 + (COLS - 1) * CW + 130; return <g key={d} transform={`translate(${x} ${LY}) scale(${d} 1)`}><rect x={-4} y={-46} width={92} height={92} rx={14} fill="#07261a" stroke="#7dff9a" strokeWidth={6} /><circle cx={32} r={24} fill="none" stroke="#7dff9a" strokeWidth={5} /><circle cx={32} r={9 + 3 * wave(t, 6)} fill="#d4ffdd" /><path d="M-4 -14L-32 -24V24L-4 14" fill="none" stroke="#7dff9a" strokeWidth={6} strokeLinejoin="round" /></g>; })}
        <rect x={X0 - 98} y={LY - 46} width={(COLS - 1) * CW + 196} height={92} fill="url(#ls)" opacity={0.75 + 0.2 * wave(t, 12)} /><path d={`M${X0 - 98} ${LY}H${X0 + (COLS - 1) * CW + 98}`} stroke="#e6ffec" strokeWidth={4.5} /><circle cx={X0 - 98 + scan * ((COLS - 1) * CW + 196)} cy={LY} r={13 * Math.sin(Math.PI * scan)} fill="#fff" />
        {/* jet udara */}
        {Array.from({length: 1}, () => <g key="j"><rect x={X0 + (COLS - 1) * CW + 100} y={JY - 34} width={110} height={120} rx={12} fill="#240a26" stroke="#ff4fb0" strokeWidth={6} />{[0, 1, 2].map((i) => <path key={i} d={`M${X0 + (COLS - 1) * CW + 100} ${JY - 6 + i * 32}h-34`} stroke="#ff4fb0" strokeWidth={10} strokeLinecap="round" />)}</g>)}
        {it.filter((o) => o.jet > 0.05).map((o) => <path key={o.i} d={`M${X0 + (COLS - 1) * CW + 60} ${o.y - 5}L${o.x + 30} ${o.y - 16}V${o.y + 16}L${X0 + (COLS - 1) * CW + 60} ${o.y + 5}Z`} fill="url(#jt)" opacity={o.jet} />)}
        {/* beri */}
        {it.map((o) => <g key={o.i} transform={`translate(${o.x} ${o.y})`}>{o.y > 330 && <path d={`M0 -30V${-30 - 60 * o.b.s}`} stroke={o.b.bad ? '#ff4fb0' : '#4ff0ff'} strokeWidth={3} opacity={o.b.bad && o.y > JY ? 0 : 0.3} strokeLinecap="round" />}<g transform={`rotate(${o.a}) scale(${o.b.s * (1 + 0.14 * o.hot)})`}><Berry bad={o.b.bad} hot={o.hot} /></g>{o.hot > 0.06 && <g opacity={o.hot}>{[0, 90, 180, 270].map((a) => <path key={a} d="M-42 -26V-42H-26" transform={`rotate(${a})`} stroke={o.b.bad ? '#ff9fd4' : '#b8ffc8'} strokeWidth={5} fill="none" strokeLinecap="round" />)}</g>}</g>)}
        {/* tong */}
        {[[X0 - 52, (COLS - 1) * CW + 104, '#4ff0ff'], [X0 - 420, 300, '#ff4fb0']].map(([x, w, c], i) => <g key={i}><path d={`M${x} 930L${(x as number) + 26} 1100H${(x as number) + (w as number) - 26}L${(x as number) + (w as number)} 930Z`} fill="url(#bn)" /><path d={`M${(x as number) - 14} 930H${(x as number) + (w as number) + 14}M${x} 930L${(x as number) + 26} 1100M${(x as number) + (w as number)} 930L${(x as number) + (w as number) - 26} 1100`} stroke={c as string} strokeWidth={18} opacity={0.22} strokeLinecap="round" /><path d={`M${(x as number) - 14} 930H${(x as number) + (w as number) + 14}M${x} 930L${(x as number) + 26} 1100M${(x as number) + (w as number)} 930L${(x as number) + (w as number) - 26} 1100`} stroke={c as string} strokeWidth={6} strokeLinecap="round" />
          <g transform={`translate(${(x as number) + (w as number) / 2} 1010)`}>{i === 0 ? <path d="M-34 0L-10 24L38 -26" stroke="#4ff0ff" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-24 -24L24 24M24 -24L-24 24" stroke="#ff4fb0" strokeWidth={11} strokeLinecap="round" />}</g></g>)}
        {/* gelombang data tenang kiri */}
        {[0, 1, 2].map((k) => <path key={k} d={'M' + Array.from({length: 41}, (_, i) => `${60 + i * 11} ${900 + k * 34 + 13 * Math.sin(TAU * (i / 20 + t * (k + 1))) * Math.sin((Math.PI * i) / 40)}`).join('L')} stroke={['#4ff0ff', '#7dff9a', '#ff4fb0'][k]} strokeWidth={3} fill="none" opacity={0.4} />)}
      </svg>
    </AbsoluteFill>
  );
};
