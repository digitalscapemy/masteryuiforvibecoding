import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Poster retro 70-an: teksi kuning beroda syiling meluncur di jalan jalur pelangi; bandar dan awan berparalaks. */
const K = '#23131f', YE = '#ffc51f', YD = '#dd9312', PK = '#ff7fa0', CR = '#fff1d6', r = mulberry32(61), PER = 1920, G = 850;
const CT = [0, 1].map((k) => { const q = mulberry32(k + 9); let x = 0; const a: {x: number; w: number; h: number; t: number}[] = []; while (x < PER - 60) { const w = Math.min(PER - x, 90 + q() * 120); a.push({x, w, h: (k ? 150 : 250) + q() * (k ? 170 : 260), t: Math.floor(q() * 4)}); x += w; } if (PER - x > 0) a.push({x, w: PER - x, h: 200, t: 0}); return a; });
const GR = Array.from({length: 440}, () => ({x: r() * W, y: r() * H, s: 0.8 + r() * 2.2, k: r()}));
const Wh: React.FC<{x: number; a: number}> = ({x, a}) => <g transform={`translate(${x} ${G - 6})`}><circle r={104} fill={K} /><g transform={`rotate(${a})`}><circle r={86} fill={YE} /><circle r={86} fill="none" stroke={YD} strokeWidth={9} />{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -82V-72" stroke={YD} strokeWidth={6} transform={`rotate(${i * 15})`} />)}<circle r={62} fill="#ffdb6b" stroke={YD} strokeWidth={6} /><path d={Array.from({length: 10}, (_, i) => { const m = (i / 10) * TAU, d = i % 2 ? 20 : 46; return `${i ? 'L' : 'M'}${Math.sin(m) * d} ${-Math.cos(m) * d}`; }).join('') + 'Z'} fill={YD} /></g><path d="M-66 -40A78 78 0 0 1 -30 -70" stroke={CR} strokeWidth={11} fill="none" strokeLinecap="round" /></g>;

export const W197TaxiRun: React.FC = () => {
  const t = useT(), gx = t * PER * 2, a = 360 * 7 * t, b = wave(t, 8) * 5 + wave(t, 5) * 3, X = 930;
  return (
    <AbsoluteFill style={{background: PK}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <rect width={W} height={H} fill="#ff9db4" /><circle cx={1290} cy={430} r={390} fill="#ff8a5c" /><circle cx={1290} cy={430} r={318} fill="#ffb347" /><circle cx={1290} cy={430} r={246} fill="#ffd77a" /><circle cx={1290} cy={430} r={172} fill={CR} />
        {[[300, 150, 1.2], [980, 90, 0.8], [1720, 210, 1]].map(([x, y, s], i) => { const p = (((x - t * PER) % PER) + PER) % PER; return [0, -PER].map((d) => <path key={`${i}${d}`} transform={`translate(${p + d + 60} ${y}) scale(${s})`} d="M-190 26H200A28 28 0 0 0 150 -8A60 60 0 0 0 48 -34A78 78 0 0 0 -90 -22A46 46 0 0 0 -190 26Z" fill={CR} opacity={0.92} />); })}
        {CT.map((L, k) => [0, 1].map((m) => L.map((q, i) => { const x = q.x - ((gx * (k ? 1 : 0.5)) % PER) + m * PER, y = 740 - q.h; if (x > W || x + q.w < 0) return null; const c = k ? '#7a2f55' : '#d9577f'; return <g key={`${k}${m}${i}`}><rect x={x} y={y} width={q.w + 1} height={q.h + 20} fill={c} />{q.t === 1 && <path d={`M${x} ${y}L${x + q.w / 2} ${y - 60}L${x + q.w} ${y}Z`} fill={c} />}{q.t === 2 && <path d={`M${x + q.w * 0.2} ${y}V${y - 36}H${x + q.w * 0.8}V${y}M${x + q.w / 2} ${y - 36}V${y - 96}`} stroke={c} strokeWidth={9} fill={c} />}{q.t === 3 && <path d={`M${x} ${y}A${q.w / 2} ${q.w / 2.6} 0 0 1 ${x + q.w} ${y}Z`} fill={c} />}{Array.from({length: Math.floor(q.h / 44) * 3}, (_, j) => (j * 7 + i * 5) % 5 < 3 ? <rect key={j} x={x + q.w * (0.16 + (j % 3) * 0.26)} y={y + 24 + Math.floor(j / 3) * 44} width={q.w * 0.15} height={22} fill={k ? '#ffb347' : '#ffb8c8'} /> : null)}</g>; })))}
        {/* jalan berjalur */}
        {['#7a2f55', '#ff8a5c', '#ffb347', '#ffd77a'].map((c, i) => <rect key={c} y={740 + i * 20} width={W} height={22} fill={c} />)}<rect y={820} width={W} height={260} fill={K} /><rect y={820} width={W} height={12} fill={CR} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M${(((i * 192 - gx) % 2112) + 2112) % 2112 - 150} 1004h110l-14 18h-110Z`} fill={CR} />)}
        <ellipse cx={X} cy={G + 104} rx={640} ry={20} fill="#0d060b" />
        {/* angin laju */}
        {Array.from({length: 8}, (_, i) => { const u = (t * 6 + i / 8) % 1; return <path key={i} d={`M${330 - u * 520} ${470 + i * 50}h${-240 * Math.sin(Math.PI * u)}`} stroke={i % 2 ? CR : '#ffd77a'} strokeWidth={13} strokeLinecap="round" />; })}
        <g transform={`translate(0 ${b}) rotate(${wave(t, 4) * 0.5} ${X} ${G})`} strokeLinejoin="round">
          <path d={`M${X - 560} 760C${X - 566} 690 ${X - 530} 648 ${X - 430} 640L${X - 330} 632C${X - 290} 540 ${X - 230} 482 ${X - 130} 476H${X + 80}C${X + 170} 480 ${X + 226} 556 ${X + 268} 636L${X + 480} 660C${X + 552} 672 ${X + 580} 720 ${X + 578} 790V840H${X - 556}Z`} fill={YE} stroke={K} strokeWidth={13} /><path d={`M${X - 552} 776H${X + 574}V834H${X - 552}Z`} fill={YD} />
          {Array.from({length: 26}, (_, i) => [0, 1].map((j) => (i + j) % 2 ? <rect key={`${i}${j}`} x={X - 452 + i * 36} y={704 + j * 20} width={36} height={20} fill={K} /> : <rect key={`${i}${j}`} x={X - 452 + i * 36} y={704 + j * 20} width={36} height={20} fill={CR} />))}
          <path d={`M${X - 290} 632C${X - 256} 560 ${X - 206} 516 ${X - 130} 512H${X - 64}V632ZM${X - 34} 512H${X + 74}C${X + 134} 516 ${X + 180} 572 ${X + 210} 632H${X - 34}Z`} fill="#8fd6d2" stroke={K} strokeWidth={11} /><path d={`M${X - 210} 622L${X - 130} 522H${X - 96}L${X - 176} 622ZM${X + 40} 622L${X + 96} 526L${X + 122} 544L${X + 78} 622Z`} fill={CR} opacity={0.7} />
          <path d={`M${X - 49} 512V830M${X - 300} 640V700M${X + 216} 640V700`} stroke={K} strokeWidth={9} /><rect x={X - 150} y={664} width={62} height={14} rx={7} fill={K} /><rect x={X + 60} y={664} width={62} height={14} rx={7} fill={K} />
          {/* lampu bumbung kosong */}
          <path d={`M${X - 116} 474L${X - 92} 410H${X + 52}L${X + 76} 474Z`} fill={wave(t, 5) > -0.3 ? CR : '#ffd77a'} stroke={K} strokeWidth={11} /><path d={`M${X - 62} 442H${X + 22}`} stroke={K} strokeWidth={10} strokeLinecap="round" /><path d={`M${X - 20} 418l12 24l-12 24l-12 -24Z`} fill="#ff5c4a" />
          <circle cx={X + 540} cy={724} r={31} fill={CR} stroke={K} strokeWidth={10} /><path d={`M${X + 580} 706L1960 640V860L${X + 580} 746Z`} fill="#fff3b0" opacity={0.42} /><rect x={X - 566} y={690} width={30} height={52} rx={8} fill="#ff5c4a" stroke={K} strokeWidth={9} /><rect x={X - 590} y={812} width={1196} height={36} rx={18} fill="#d9e2e2" stroke={K} strokeWidth={10} />
          {[-330, 336].map((d) => <path key={d} d={`M${X + d - 134} 846A134 134 0 0 1 ${X + d + 134} 846Z`} fill={K} />)}
        </g>
        <Wh x={X - 330} a={a} /><Wh x={X + 336} a={a} />
        {Array.from({length: 6}, (_, i) => { const u = (t * 5 + i / 6) % 1; return <g key={i} transform={`translate(${X - 590 - u * 340} ${850 - Math.abs(Math.sin(u * 8)) * 70 * (1 - u)}) rotate(${-u * 500}) scale(${(1 - u) * Math.min(1, u * 7)})`}><circle r={34} fill={YE} stroke={K} strokeWidth={7} /><circle r={18} fill="none" stroke={YD} strokeWidth={6} /></g>; })}
        {GR.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.s} fill={g.k > 0.5 ? CR : K} opacity={0.17} />)}<rect x={24} y={24} width={W - 48} height={H - 48} rx={30} fill="none" stroke={CR} strokeWidth={15} />
      </svg>
    </AbsoluteFill>
  );
};
