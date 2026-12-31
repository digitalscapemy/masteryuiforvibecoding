import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Pintu berputar bank dilihat dari atas: wang kertas berpusing keluar dari lobi marmar ke luar. */
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const CX = 1210, CY = 540, RR = 330;
const VN = many(12, 26, (r) => { let x = r() * W, y = r() * H, s = `M${x} ${y}`; for (let i = 0; i < 5; i++) { x += (r() - 0.3) * 200; y += (r() - 0.5) * 160; s += `Q${x + (r() - 0.5) * 80} ${y + (r() - 0.5) * 80} ${x} ${y}`; } return {d: s, w: 1 + r() * 4, o: 0.12 + r() * 0.3}; });
const NT = many(7, 30, (r, i) => ({p: i / 30, a: (r() - 0.5) * 1.1, k: r() > 0.5 ? 1 : -1, s: 0.8 + r() * 0.4, q: r()}));
const Note: React.FC<{f?: number}> = ({f = 1}) => <g><path d={`M-56 ${-27 * f}Q0 ${-37 * f} 56 ${-27 * f}V${27 * f}Q0 ${17 * f} -56 ${27 * f}Z`} fill="#0d2a22" opacity={0.3} transform="translate(9 13)" /><path d={`M-56 ${-27 * f}Q0 ${-37 * f} 56 ${-27 * f}V${27 * f}Q0 ${17 * f} -56 ${27 * f}Z`} fill="#a8dcae" /><path d={`M-48 ${-20 * f}Q0 ${-30 * f} 48 ${-20 * f}V${20 * f}Q0 ${10 * f} -48 ${20 * f}Z`} fill="none" stroke="#4e9a66" strokeWidth={3} /><ellipse cy={-5 * f} rx={15} ry={15 * f} fill="#4e9a66" /></g>;

export const W213RevolvingDoor: React.FC = () => {
  const t = useT();
  const rot = t * 360;
  return (
    <AbsoluteFill style={{background: '#12382f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('fl', 2, '#1f5a4a', '#143f35')}{L('out', 2, '#e9e2d0', '#cfc3a8')}{G('sh', '#04140f 0 .6', '#04140f .8 .35', '#04140f 1 0')}{G('gl', '#fff6d0 0 .55', '#fff6d0 1 0')}{L('br', 2, '#ffe9a8', '#c99a45 .5', '#8a6120')}
        </defs>
        <rect width={W} height={H} fill="url(#fl)" />
        {seq(5).map((i) => seq(4).map((j) => <rect key={`${i}-${j}`} x={i * 300 - 120} y={j * 300 - 60} width={294} height={294} fill={(i + j) % 2 ? '#2a6b59' : '#184a3e'} opacity={0.5} />))}
        {VN.map((v, i) => <path key={i} d={v.d} stroke="#a9d8c4" strokeWidth={v.w} fill="none" opacity={v.o} />)}
        <path d={`M${CX} -10H${W + 10}V${H + 10}H${CX}Z`} fill="url(#out)" />{seq(9).map((i) => seq(6).map((j) => <rect key={`o${i}-${j}`} x={CX + 6 + i * 110 - (j % 2) * 55} y={j * 188} width={106} height={184} fill="#fff" opacity={((i * 5 + j * 3) % 7) * 0.03} />))}
        <path d={`M${CX - 44} -10H${CX + 44}V${CY - 250}H${CX - 44}ZM${CX - 44} ${H + 10}H${CX + 44}V${CY + 250}H${CX - 44}Z`} fill="#07211a" opacity={0.4} transform="translate(16 18)" /><path d={`M${CX - 44} -10H${CX + 44}V${CY - 250}H${CX - 44}ZM${CX - 44} ${H + 10}H${CX + 44}V${CY + 250}H${CX - 44}Z`} fill="#f6efdc" /><path d={`M${CX - 44} -10H${CX - 30}V${CY - 250}H${CX - 44}ZM${CX - 44} ${H + 10}H${CX - 30}V${CY + 250}H${CX - 44}Z`} fill="#b9a878" />
        <circle cx={CX + 14} cy={CY + 20} r={RR + 60} fill="url(#sh)" /><circle cx={CX} cy={CY} r={RR} fill="#5e4a3a" /><g>{seq(18).map((i) => <circle key={i} cx={CX} cy={CY} r={RR - 12 - i * 18} fill="none" stroke={i % 2 ? '#6d5746' : '#4f3d30'} strokeWidth={9} />)}</g>
        {NT.map((n, i) => {
          const u = fr(n.p + t * 2); let x, y, a;
          if (u < 0.3) { const k = u / 0.3; x = CX - 1300 + k * 1010; y = CY + Math.sin(n.a * 2) * 330 * (1 - k * k) + n.a * 60 + wave(k, 1, n.q) * 26; a = k * 180 * n.k + n.a * 60; }
          else if (u < 0.6) { const k = (u - 0.3) / 0.3, th = Math.PI + k * Math.PI, R = 220 + n.a * 60; x = CX + Math.cos(th) * (290 - (290 - R) * Math.sin(k * Math.PI)); y = CY + n.a * 60 * (1 - 2 * k) + Math.sin(th) * R; a = 180 * n.k + n.a * 60 + k * 180; }
          else { const k = (u - 0.6) / 0.4; x = CX + 290 + k * 620; y = CY - n.a * 60 + Math.sin(n.a * 2) * 520 * k + wave(k, 1, n.q) * 26 - wave(0, 1, n.q) * 26; a = 180 * n.k + n.a * 60 + 180 + k * 200 * n.k; }
          return <g key={i} transform={`translate(${x} ${y}) rotate(${a}) scale(${n.s})`}><Note f={0.72 + 0.28 * wave(t, 6, n.q)} /></g>;
        })}
        {[0, 1].map((s) => <g key={s} transform={`rotate(${s * 180} ${CX} ${CY})`}><path d={`M${CX - RR * Math.sin(0.86)} ${CY - RR * Math.cos(0.86)}A${RR} ${RR} 0 0 1 ${CX + RR * Math.sin(0.86)} ${CY - RR * Math.cos(0.86)}`} stroke="#07211a" strokeWidth={30} opacity={0.35} fill="none" transform="translate(8 10)" /><path d={`M${CX - RR * Math.sin(0.86)} ${CY - RR * Math.cos(0.86)}A${RR} ${RR} 0 0 1 ${CX + RR * Math.sin(0.86)} ${CY - RR * Math.cos(0.86)}`} stroke="url(#br)" strokeWidth={26} fill="none" /><path d={`M${CX - RR * Math.sin(0.82)} ${CY - RR * Math.cos(0.82)}A${RR} ${RR} 0 0 1 ${CX + RR * Math.sin(0.82)} ${CY - RR * Math.cos(0.82)}`} stroke="#c9f2ff" strokeWidth={8} fill="none" opacity={0.8} /></g>)}
        <g transform={`translate(${CX} ${CY}) rotate(${rot})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`}><path d={`M20 0H${RR - 16}`} stroke="#07211a" strokeWidth={26} opacity={0.3} transform={`rotate(4)`} /><path d={`M20 0H${RR - 16}`} stroke="url(#br)" strokeWidth={22} /><path d={`M46 0H${RR - 40}`} stroke="#d8f6ff" strokeWidth={10} /><rect x={RR - 34} y={-13} width={20} height={26} rx={4} fill="#2a1f16" /></g>)}<circle r={44} fill="#8a6120" /><circle r={36} fill="#f3d48a" /><circle r={16} fill="#8a6120" /></g>
        <ellipse cx={420} cy={360} rx={620} ry={480} fill="url(#gl)" opacity={0.18} />
      </svg>
    </AbsoluteFill>
  );
};
