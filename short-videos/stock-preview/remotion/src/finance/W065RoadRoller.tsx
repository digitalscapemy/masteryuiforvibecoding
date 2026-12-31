import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ligne claire: jentera penggelek jalan melenyek timbunan syiling di atas turapan; timbunan tegak di hadapan, lempeng nipis di belakang. */
const r = mulberry32(265), RR = 190, D = TAU * RR * 2, N = 5, P = D / N, GY = 850, DX = 830, WX = 1450, L = '#22303c';
const CNT = [4, 2, 5, 3, 4];
const GR = Array.from({length: 130}, () => ({x: r() * D, y: 872 + r() * 200, s: 2 + r() * 5, o: 0.2 + r() * 0.4}));
const BL = (() => { const o: {x: number; w: number; h: number; c: string; k: number}[] = []; let x = 0; while (x < 940) { const w = Math.min(960 - x, 60 + r() * 80); o.push({x, w, h: 120 + r() * 230, c: ['#8fc4bd', '#7db5b0', '#a3d1c6'][Math.floor(r() * 3)], k: Math.floor(r() * 3)}); x += w; } return o; })();
const mod = (a: number, b: number) => ((a % b) + b) % b;
export const W065RoadRoller: React.FC = () => {
  const t = useT(), rot = -t * 720, vb = 2.2 * wave(t, 40), off = D * t;
  const wheel = (x: number, drum: boolean) => (
    <g transform={`translate(${x} ${GY - RR})`}>
      <circle r={RR - 4} fill={drum ? '#8b9aa6' : '#33424f'} stroke={L} strokeWidth={9} />
      <g transform={`rotate(${rot})`}>
        {drum ? <><circle r={150} fill="#a9b7c1" stroke={L} strokeWidth={5} />{[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} cx={98} r={29} fill="#6c7c89" stroke={L} strokeWidth={5} transform={`rotate(${a})`} />)}</> : <>{Array.from({length: 24}, (_, i) => <path key={i} d={`M${RR - 34} -8L${RR - 10} 6`} stroke="#1c2833" strokeWidth={11} strokeLinecap="round" transform={`rotate(${i * 15})`} />)}<circle r={112} fill="#ff8a3c" stroke={L} strokeWidth={7} />{[0, 72, 144, 216, 288].map((a) => <circle key={a} cx={66} r={13} fill={L} transform={`rotate(${a})`} />)}</>}
        <circle r={36} fill="#ffd35c" stroke={L} strokeWidth={6} />
      </g>
      {drum && <path d="M-138 -96A168 168 0 0 1 -40 -163" stroke="#fff" strokeWidth={11} strokeLinecap="round" fill="none" opacity={0.75} />}
    </g>
  );
  return (
    <AbsoluteFill style={{background: 'linear-gradient(#d5f0e6 0%, #f3f6dc 62%, #ffe9c2 80%)'}}>
      <svg width={W} height={H}>
        <circle cx={330} cy={560} r={118} fill="#ffc98f" />
        {[[260, 190, 1, 0], [880, 130, 0.72, 0.4], [1660, 230, 0.9, 0.7]].map(([x, y, s, p], i) => <path key={i} transform={`translate(${x + 24 * wave(t, 1, p)} ${y}) scale(${s})`} d="M-130 40a38 38 0 0 1 8 -75a62 62 0 0 1 112 -26a48 48 0 0 1 84 28a37 37 0 0 1 36 73Z" fill="#fff" stroke={L} strokeWidth={5} strokeLinejoin="round" />)}
        {[0, 1, 2].map((q) => <g key={q} transform={`translate(${q * 960 - 960 + 960 * t} 0)`}>{BL.map((b, i) => <g key={i}><rect x={b.x} y={800 - b.h} width={b.w} height={b.h + 40} fill={b.c} stroke="#5b9691" strokeWidth={4} />{Array.from({length: Math.floor(b.h / 42)}, (_, j) => <path key={j} d={`M${b.x + 15} ${822 - b.h + j * 42}H${b.x + b.w - 15}`} stroke="#5b9691" strokeWidth={8} strokeDasharray={b.k ? '13 11' : '24 9'} opacity={0.55} />)}</g>)}</g>)}
        <rect y={786} width={W} height={300} fill="#5d6b78" /><rect y={786} width={W} height={20} fill="#c9d2d2" /><path d={`M0 786H${W}M0 806H${W}`} stroke={L} strokeWidth={6} />
        {GR.map((g, i) => <circle key={i} cx={mod(g.x + off, D) - 200} cy={g.y} r={g.s} fill={i % 2 ? '#7f8d99' : '#36424d'} opacity={g.o} />)}
        {Array.from({length: 2 * N}, (_, i) => <path key={i} transform={`translate(${mod((i * P) / 2 + off, D) - 300} 0)`} d="M0 990H130L112 1016H-18Z" fill="#f7f2dc" />)}
        <ellipse cx={1130} cy={864} rx={560} ry={24} fill="#28333d" opacity={0.5} />
        {CNT.map((n, i) => {
          const x = mod(i * P + off, D) - 230, dx = x - DX, w0 = 66, h0 = n * 27, gap = dx >= 0 ? 0 : Math.abs(dx) < RR ? RR - Math.sqrt(RR * RR - dx * dx) : 999, h = Math.max(9, Math.min(h0, gap)), sq = 1 - (h - 9) / (h0 - 9), w = w0 * (1 + sq * 0.95), e = 13 + 4 * sq, th = h / n;
          return (
            <g key={i} transform={`translate(${x} ${GY + 6})`}>
              {sq > 0.02 && sq < 0.98 && [0, 1, 2, 3].map((k) => <path key={k} d={`M${-w - 12 - k * 5} ${-22 - k * 17}l${-26 - 20 * sq} ${-8 - k * 7}`} stroke={L} strokeWidth={7} strokeLinecap="round" />)}
              {sq < 0.97 ? Array.from({length: n}, (_, j) => { const y = -j * th, jx = (1 - sq) * 5 * Math.sin(j * 2.3 + i); return <g key={j}><path d={`M${jx - w} ${y - th}V${y}A${w} ${e} 0 0 0 ${jx + w} ${y}V${y - th}Z`} fill={j % 2 ? '#f0a92c' : '#ffc23d'} stroke={L} strokeWidth={5} strokeLinejoin="round" />{j === n - 1 && <><ellipse cx={jx} cy={y - th} rx={w} ry={e} fill="#ffdc78" stroke={L} strokeWidth={5} /><ellipse cx={jx} cy={y - th} rx={w * 0.6} ry={e * 0.55} fill="none" stroke="#c9801c" strokeWidth={4} /></>}</g>; })
                : <><ellipse cy={5} rx={w + 5} ry={e + 1} fill="#c9801c" stroke={L} strokeWidth={5} /><ellipse rx={w + 5} ry={e} fill="#ffd05a" stroke={L} strokeWidth={5} /><path d={`M${-w * 0.7} 0l${w * 0.35} -5l${w * 0.25} 8l${w * 0.35} -7l${w * 0.3} 6`} stroke="#b06a14" strokeWidth={4} fill="none" strokeLinejoin="round" /></>}
            </g>
          );
        })}
        <g transform={`translate(0 ${vb})`} stroke={L} strokeWidth={9} strokeLinejoin="round">
          <path d="M1150 566V250H1176V566ZM1580 566V250H1606V566Z" fill="#6c7c89" strokeWidth={7} transform="translate(0 0)" />
          <path d="M1110 214H1650Q1668 214 1664 236L1660 256H1100L1096 236Q1094 214 1110 214Z" fill="#ffd35c" />
          <path d="M1392 520V408H1500Q1516 408 1518 424V520Z" fill="#33424f" /><path d="M1240 540L1276 440" stroke={L} strokeWidth={13} strokeLinecap="round" /><ellipse cx={1282} cy={432} rx={50} ry={13} fill="none" transform="rotate(24 1282 432)" />
          <path d="M1010 520H1640Q1690 520 1690 570V650H1640A192 192 0 0 0 1262 650H1050L1010 600Z" fill="#ff8a3c" /><path d="M1040 548H1610" stroke="#ffc08a" strokeWidth={11} strokeLinecap="round" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${1070 + i * 34} 582V628`} strokeWidth={8} strokeLinecap="round" />)}
          <path d="M1020 540L960 470H800Q780 470 780 490V640H812V508H940L1010 600Z" fill="#ffd35c" />
          <circle cx={1660} cy={556} r={15} fill={wave(t, 10) > 0 ? '#ff4d3c' : '#a8392e'} strokeWidth={6} />
          <path d="M1364 200V176H1396V200Z" fill="#33424f" strokeWidth={6} transform="translate(0 14)" /><path d="M1352 190A28 30 0 0 1 1408 190Z" fill={wave(t, 10) > 0 ? '#ffb03c' : '#d9782a'} strokeWidth={6} transform="translate(0 6)" />
          <path d="M1046 520V392H1076V520Z" fill="#6c7c89" />
        </g>
        {wheel(DX, true)}{wheel(WX, false)}
        {Array.from({length: 7}, (_, i) => { const u = (t * 5 + i / 7) % 1; return <circle key={i} cx={1061 + 210 * u ** 1.4 + 14 * Math.sin(i * 2 + u * 5)} cy={372 - 210 * u} r={13 + 42 * u} fill="#fff" stroke={L} strokeWidth={5} opacity={Math.min(1, u * 8) * (1 - u) ** 0.8} />; })}
        {Array.from({length: 6}, (_, i) => { const u = (t * 10 + i / 6) % 1; return <circle key={i} cx={DX - 40 - 100 * u * (0.5 + (i % 3) * 0.4)} cy={GY + 4 - 34 * Math.sin(u * Math.PI) * (0.5 + (i % 2))} r={9 * (1 - u) + 2} fill="#c9d2d2" stroke={L} strokeWidth={3} opacity={1 - u} />; })}
      </svg>
    </AbsoluteFill>
  );
};
