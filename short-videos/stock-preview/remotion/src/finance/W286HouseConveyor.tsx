import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Tali sawat kilang membawa rumah; lengan penolak menyingkir rumah merah ke pelongsor, pengimbas berkelip. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const N = 4, GP = 380, CL = [['#ffb24a', '#e08a24', '#7a4fc0'], ['#8fe0c4', '#5bb898', '#e0563f']];
const Hs: React.FC<{c: string[]; bad: boolean}> = ({c, bad}) => <g><rect x={-86} y={-104} width={172} height={104} fill={c[0]} /><rect x={40} y={-104} width={46} height={104} fill={c[1]} /><path d="M-114 -98L0 -188L114 -98Z" fill={c[2]} /><path d="M0 -188L114 -98H40Z" fill="#000" opacity={0.16} /><rect x={-74} y={-180} width={28} height={50} fill={c[1]} /><rect x={-66} y={-76} width={44} height={40} fill="#fff" /><path d="M-44 -76v40M-66 -56h44" stroke={c[1]} strokeWidth={6} /><path d="M-6 0V-62H32V0Z" fill={c[2]} /><circle cx={24} cy={-30} r={4} fill="#fff" />{bad && <path d="M56 -100l-14 28l18 16l-16 30l12 24" stroke="#4a2f7a" strokeWidth={6} fill="none" />}</g>;
const Gr: React.FC<{x: number; y: number; r: number; a: number; c: string}> = ({x, y, r, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{seq(10).map((i) => <rect key={i} x={-r * 0.15} y={-r * 1.17} width={r * 0.3} height={r * 0.3} rx={5} fill={c} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={c} /><circle r={r * 0.42} fill="#6a45b0" />{[0, 72, 144, 216, 288].map((q) => <circle key={q} cx={r * 0.7} r={r * 0.12} fill="#6a45b0" transform={`rotate(${q})`} />)}</g>;

export const W286HouseConveyor: React.FC = () => {
  const t = useT();
  const T = t * N, k = Math.floor(T), f = fr(T), mv = f, bs = GP * mv, PSH = 1180;
  const pq = (x: number) => Math.exp(-(((x - PSH) / 60) ** 2)), odd = (i: number) => (((i - k) % 2) + 2) % 2 === 1;
  let push = 0; seq(9).forEach((i) => { const x = -300 + i * GP + bs; if (odd(i)) push = Math.max(push, ss(PSH - 90, PSH, x) * (1 - ss(PSH + 60, PSH + 210, x))); });
  let sc = 0; seq(9).forEach((i) => { const x = -300 + i * GP + bs; if (Math.abs(x - 620) < 110) sc = odd(i) ? 2 : 1; });
  return (
    <AbsoluteFill style={{background: '#8a5fd0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#9a72e0', '#7348bd')}{L('bm', 1, '#ffffff 0 .75', '#ffffff 1 .08')}{L('mt', 1, '#4a2f86', '#33206a')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />{seq(6).map((i) => <g key={i}><rect x={60 + i * 320} y={150} width={220} height={250} rx={14} fill="#fff" opacity={0.08} /><path d={`M${170 + i * 320} 150v250M${60 + i * 320} 275h220`} stroke="#6a45b0" strokeWidth={9} opacity={0.4} /></g>)}
        <path d="M0 60H1920" stroke="#5a3a9e" strokeWidth={34} /><path d="M330 60V470M330 200H40M1560 60V330H1920" stroke="#5a3a9e" strokeWidth={30} fill="none" strokeLinejoin="round" /><Gr x={1720} y={560} r={96} a={t * 360} c="#b795f0" /><Gr x={1872} y={452} r={66} a={-t * 540 + 18} c="#ffb24a" />
        <g><path d="M520 470V300Q520 262 558 262H682Q720 262 720 300V470H660V400H580V470Z" fill="url(#mt)" /><rect x={556} y={292} width={128} height={62} rx={12} fill="#1f1450" />{sc === 2 ? <path d="M602 306l36 34M638 306l-36 34" stroke="#ff6a55" strokeWidth={11} strokeLinecap="round" /> : sc === 1 ? <path d="M600 324l14 14l28 -30" stroke="#8fffc4" strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : seq(3).map((i) => <circle key={i} cx={594 + i * 26} cy={323} r={6} fill="#b795f0" opacity={0.4 + 0.6 * Math.max(0, wave(t, 8, -i * 0.15))} />)}<path d="M584 404H656L760 786H480Z" fill={sc === 2 ? '#ff6a55' : sc === 1 ? '#8fffc4' : '#ffffff'} opacity={sc ? 0.32 : 0.12} /></g>
        <path d="M1060 906L1010 1080H1370L1320 906Z" fill="#33206a" /><path d="M1084 906L1048 1080H1332L1296 906Z" fill="#1f1450" />
        {seq(9).map((i) => { const x = -300 + i * GP + bs, b = odd(i), out = b ? ss(PSH - 10, PSH + 150, x) : 0; if (x > 2100 || out >= 1) return null; const xx = b && x > PSH - 10 ? PSH - 10 + (x - PSH + 10) * 0.12 : x; return out > 0 ? null : <g key={i} transform={`translate(${xx} 792)`}><Hs c={CL[b ? 1 : 0]} bad={b} /></g>; })}
        <rect x={-20} y={790} width={1960} height={34} fill="#33206a" /><g transform={`translate(${fr(T * GP / 76) * 76 - 76} 0)`}>{seq(28).map((i) => <rect key={i} x={i * 76} y={792} width={10} height={12} fill="#b795f0" />)}</g><rect x={-20} y={824} width={1960} height={60} fill="#5a3a9e" />{seq(17).map((i) => <g key={i} transform={`translate(${i * 120 + 10} 854) rotate(${t * 360 * 9})`}><circle r={24} fill="#b795f0" /><circle r={9} fill="#33206a" /><path d="M-20 0H-9M9 0H20" stroke="#33206a" strokeWidth={5} /></g>)}<rect x={-20} y={884} width={1960} height={14} fill="#33206a" />{[180, 700, 1700].map((x) => <path key={x} d={`M${x} 898V1080H${x + 60}V898Z`} fill="#4a2f86" />)}
        {seq(9).map((i) => { const x = -300 + i * GP + bs, b = odd(i), out = b ? ss(PSH - 10, PSH + 150, x) : 0; if (!b || out <= 0 || out >= 1) return null; return <g key={i} transform={`translate(${PSH - 10 + out * 20} ${792 + out * out * 400 - Math.sin(out * Math.PI) * 26}) rotate(${out * 38}) scale(${1 + out * 0.12})`}><Hs c={CL[1]} bad /></g>; })}
        <path d="M1010 1080L1046 960H1334L1370 1080Z" fill="#6a45b0" /><path d="M1046 960H1334" stroke="#ffb24a" strokeWidth={13} /><path d="M1150 1006l40 40l40 -40" stroke="#ffb24a" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <g><rect x={1130} y={430} width={100} height={80} rx={12} fill="url(#mt)" /><rect x={1164} y={490} width={32} height={60 + push * 108} fill="#b795f0" /><rect x={1164} y={490} width={11} height={60 + push * 108} fill="#dcc9ff" /><rect x={1110} y={540 + push * 108} width={140} height={30} rx={11} fill="#ffb24a" /><path d="M1180 430V60" stroke="#5a3a9e" strokeWidth={34} /><circle cx={1180} cy={458} r={11} fill={push > 0.2 ? '#ff6a55' : '#8fffc4'} /></g>
        {[230, 860, 1420].map((x, i) => <g key={x}><path d={`M${x} 77v90`} stroke="#33206a" strokeWidth={7} /><path d={`M${x - 46} 196Q${x - 40} 160 ${x} 160T${x + 46} 196Z`} fill="#ffb24a" /><path d={`M${x - 40} 198H${x + 40}L${x + 190} 780H${x - 190}Z`} fill="url(#bm)" opacity={0.12 + 0.02 * wave(t, 3, i * 0.3)} /></g>)}
      </svg>
    </AbsoluteFill>
  );
};
