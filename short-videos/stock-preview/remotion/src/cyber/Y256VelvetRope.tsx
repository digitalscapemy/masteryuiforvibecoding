import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Robot penjaga pintu kelab: paket beratur di tali baldu, yang bersih dibenarkan masuk, yang merah ditolak keluar. */
const ss = (u: number) => { const x = Math.min(1, Math.max(0, u)); return x * x * (3 - 2 * x); };
const N = 4, GAP = 210, DOOR = 1560, CHK = 1130;
const KIND = [0, 1, 0, 0]; // 1 = ditolak
const COL = [['#ffd06b', '#e0a33a'], ['#ff6f61', '#c8403a'], ['#6fd3c4', '#3aa394'], ['#a9b7ff', '#6f80dd']];
const Pack: React.FC<{c: number; bad: boolean; w: number}> = ({c, bad, w}) => (
  <g transform={`rotate(${w * 4})`}><path d={`M-30 -14L${-30 + w * 12} 20M30 -14L${30 + w * -12} 20`} stroke="#3b1230" strokeWidth={13} strokeLinecap="round" /><rect x={-62} y={-134} width={124} height={122} rx={14} fill={COL[c][0]} /><rect x={-62} y={-44} width={124} height={32} rx={12} fill={COL[c][1]} /><rect x={-14} y={-134} width={28} height={122} fill={COL[c][1]} opacity={0.6} />
    <g transform="translate(0 -88)"><circle r={33} fill="#fff6ea" />{bad ? <path d="M-13 -13L13 13M13 -13L-13 13" stroke="#c8403a" strokeWidth={10} strokeLinecap="round" /> : <path d="M-14 1L-4 12L15 -11" stroke="#2f9a7d" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>{bad ? <path d="M-46 -134L-58 -164M46 -134L58 -164" stroke="#c8403a" strokeWidth={12} strokeLinecap="round" /> : null}</g>
);
const Post: React.FC<{x: number; s?: number}> = ({x, s = 1}) => <g transform={`translate(${x} 938) scale(${s})`}><ellipse cy={2} rx={44} ry={11} fill="#8a5a12" /><path d="M-9 0V-176H9V0Z" fill="#f4bf4a" /><path d="M-9 0V-176H-3V0Z" fill="#ffe7a6" /><circle cy={-190} r={19} fill="#f4bf4a" /><circle cx={-5} cy={-196} r={6} fill="#fff3cf" /></g>;

export const Y256VelvetRope: React.FC = () => {
  const t = useT(), f = t * N, i0 = Math.floor(f), c = f - i0, bad = KIND[i0 % N] === 1;
  // 0-.3 giliran maju ke pemeriksa, .3-.6 imbas, .6-1 masuk/ditolak
  const adv = ss(c / 0.3), scan = c > 0.3 && c < 0.62 ? (c - 0.3) / 0.32 : -1, res = Math.max(0, (c - 0.62) / 0.38), wk = Math.sin(c * 6.2832 * 3);
  const lift = bad ? 0 : ss(res * 4) - ss((res - 0.8) * 5), arm = scan >= 0 ? Math.sin(Math.PI * scan) : 0, push = bad ? ss(res * 5) - ss((res - 0.45) * 3) : 0;
  return (
    <AbsoluteFill style={{background: '#7a1636'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="lt" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe08a" stopOpacity="0.5" /><stop offset="1" stopColor="#ffe08a" stopOpacity="0" /></linearGradient><linearGradient id="dr" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#ffb75e" /></linearGradient></defs>
        <rect width={W} height={H} fill="#8c1d42" />{Array.from({length: 20}, (_, i) => <rect key={i} x={i * 100} width={50} height={860} fill="#821839" />)}
        <path d="M0 610H1920V640H0Z" fill="#f4bf4a" /><path d="M0 640H1920V860H0Z" fill="#5c0f2b" />{Array.from({length: 10}, (_, i) => <rect key={i} x={i * 200 + 18} y={664} width={164} height={170} rx={6} fill="none" stroke="#8c1d42" strokeWidth={9} />)}
        {[260, 760, 1220].map((x, i) => <g key={x}><path d={`M${x - 46} 300L${x - 210} 860H${x + 210}L${x + 46} 300Z`} fill="url(#lt)" opacity={0.6} /><path d={`M${x} 236V262M${x - 42} 262H${x + 42}L${x + 58} 306H${x - 58}Z`} stroke="#5c0f2b" strokeWidth={7} fill="#f4bf4a" /><ellipse cx={x} cy={306} rx={50} ry={9} fill="#fff3cf" opacity={0.85 + 0.15 * wave(t, 3, i * 0.3)} /></g>)}
        {/* pintu kelab */}
        <path d="M1380 950V330A190 190 0 0 1 1760 330V950Z" fill="#f4bf4a" /><path d="M1408 950V334A162 162 0 0 1 1732 334V950Z" fill="#2c0a1c" /><path d="M1428 950V338A142 142 0 0 1 1712 338V950Z" fill="url(#dr)" />{[0, 1, 2].map((i) => { const u = (t * 4 + i / 3) % 1; return <path key={i} transform={`translate(1570 ${640}) scale(${0.3 + u * 0.75})`} d="M-140 310V-300A140 140 0 0 1 140 -300V310" fill="none" stroke="#ff8a4a" strokeWidth={12} opacity={(1 - u) * 0.6} />; })}
        {Array.from({length: 17}, (_, i) => { const a = Math.PI + (i / 16) * Math.PI; return <circle key={i} cx={1570 + Math.cos(a) * 176} cy={332 + Math.sin(a) * 176} r={10} fill={(i + Math.floor(t * 24)) % 3 ? '#fff3cf' : '#ff8a4a'} />; })}
        <path d="M0 860H1920V1080H0Z" fill="#3b1230" /><path d="M0 930H1712L1800 1040H0Z" fill="#d3304f" /><path d="M0 930H1712L1722 944H0Z" fill="#ff6f7d" /><path d="M0 1026H1789L1800 1040H0Z" fill="#a31f3c" />
        {/* tiang belakang + tali */}
        {[150, 430, 710, 960].map((x) => <Post key={x} x={x} s={0.9} />)}{[[150, 430], [430, 710], [710, 960]].map(([a, b], i) => <path key={i} d={`M${a} 776Q${(a + b) / 2} ${884 + 5 * wave(t, 2, i * 0.3)} ${b} 776`} stroke="#e8415f" strokeWidth={20} fill="none" strokeLinecap="round" />)}
        {/* barisan paket */}
        {Array.from({length: 7}, (_, k) => { const id = i0 + k, kind = id % N, x = CHK - (k + 1 - adv) * GAP; return x > -120 ? <g key={k} transform={`translate(${x} ${968 - Math.abs(c < 0.3 ? wk : 0) * 12})`}><Pack c={kind} bad={KIND[kind] === 1} w={c < 0.3 ? wk : 0} /></g> : null; }).slice(1)}
        {(() => { const kind = i0 % N; let x = CHK - (1 - adv) * GAP, y = 968, s = 1, r = 0; if (res > 0) { if (bad) { x = CHK - 60 * res; y = 968 - 560 * Math.sin(Math.min(1, res * 1.1) * 1.9) * 0.9 + 420 * res * res; x = CHK - 900 * res; r = -720 * res; s = 1; } else { x = CHK + (DOOR - CHK) * ss(res * 1.15); y = 968 - Math.abs(wk) * 12 - 20 * ss(res * 1.3); s = 1 - 0.35 * ss((res - 0.55) / 0.45); } } else y -= Math.abs(c < 0.3 ? wk : 0) * 12; const o = res > 0.82 ? (1 - res) / 0.18 : 1; return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={bad ? 1 : o}><g transform={bad && res > 0 ? 'translate(0 70)' : ''}><Pack c={kind} bad={bad} w={res > 0 && !bad ? wk : c < 0.3 ? wk : 0} /></g></g>; })()}
        {scan >= 0 ? <g><path d={`M1290 640L${CHK - 74} ${840 + 130 * Math.sin(scan * 6.28)}V${850 + 130 * Math.sin(scan * 6.28)}Z`} fill={bad && scan > 0.6 ? '#ff5a4d' : '#7dffd4'} opacity={0.6} /><path d={`M${CHK - 74} ${845 + 130 * Math.sin(scan * 6.28) * 0.9}H${CHK + 74}`} stroke={bad && scan > 0.6 ? '#ff5a4d' : '#7dffd4'} strokeWidth={8} strokeLinecap="round" /></g> : null}
        {/* robot penjaga */}
        <ellipse cx={1330} cy={1000} rx={130} ry={16} fill="#5c0f2b" opacity={0.7} />
        <g transform="translate(1330 1000)"><path d="M-54 0H-8L-14 -170H-50ZM54 0H8L14 -170H50Z" fill="#141a33" /><path d="M-66 0C-66 -26 -8 -26 -6 0ZM66 0C66 -26 8 -26 6 0Z" fill="#0b0f22" />
          <path d="M-104 -400C-104 -430 -80 -440 -50 -440H50C80 -440 104 -430 104 -400L88 -150H-88Z" fill="#1f2949" /><path d="M-26 -440L0 -350L26 -440Z" fill="#fff6ea" /><path d="M-26 -440L-58 -430L0 -300L58 -430L26 -440L0 -350Z" fill="#141a33" /><path d="M-24 -432L0 -420L24 -432V-404L0 -416L-24 -404Z" fill="#e8415f" /><circle cy={-262} r={6} fill="#f4bf4a" /><circle cy={-220} r={6} fill="#f4bf4a" /><path d="M46 -356L62 -362L78 -356L75 -336L62 -326L49 -336Z" fill="#f4bf4a" />
          <path d="M98 -396C140 -340 130 -280 92 -250" stroke="#1f2949" strokeWidth={50} fill="none" strokeLinecap="round" /><circle cx={86} cy={-246} r={26} fill="#b9c4dd" />
          <g transform={`translate(0 -470) rotate(${bad && c > 0.45 ? 7 * Math.sin(c * 40) * (c < 0.75 ? 1 : 0) : -3})`}><rect x={-30} y={-8} width={60} height={40} fill="#8f9bb8" /><rect x={-82} y={-126} width={164} height={128} rx={34} fill="#b9c4dd" /><rect x={-82} y={-126} width={164} height={40} rx={20} fill="#dbe3f2" /><rect x={-72} y={-88} width={144} height={46} rx={20} fill="#0b0f22" /><path d={`M-58 -65H58`} stroke={bad && c > 0.5 ? '#ff5a4d' : '#7dffd4'} strokeWidth={13} strokeLinecap="round" strokeDasharray="26 120" strokeDashoffset={-45 - 45 * Math.sin(t * 6.2832 * 4)} /><path d={bad && c > 0.5 ? 'M-22 -14Q0 -28 22 -14' : 'M-24 -22H24'} stroke="#5f6b8c" strokeWidth={8} fill="none" strokeLinecap="round" /><circle cx={-84} cy={-60} r={15} fill="#8f9bb8" /><circle cx={84} cy={-60} r={15} fill="#8f9bb8" /></g>
          <path d={`M-98 -396C${-150 - 20 * arm} ${-370 + 20 * push} ${-150 - 30 * push} ${-330 - 40 * arm} ${-108 - 60 * arm - 90 * push} ${-270 - 90 * arm - 20 * push}`} stroke="#1f2949" strokeWidth={50} fill="none" strokeLinecap="round" /><g transform={`translate(${-108 - 60 * arm - 90 * push} ${-270 - 90 * arm - 20 * push})`}><circle r={27} fill="#b9c4dd" />{scan >= 0 ? <path d="M-50 -14H10V14H-50Z" fill="#f4bf4a" /> : null}</g></g>
        {/* tali pintu yang terangkat */}
        <path d={`M1232 776Q${1330 - 40 * lift} ${884 - 60 * lift} ${1420 - 120 * lift} ${776 + 100 * lift}`} stroke="#e8415f" strokeWidth={20} fill="none" strokeLinecap="round" opacity={1} /><Post x={1232} /><Post x={1428} />
      </svg>
    </AbsoluteFill>
  );
};
