import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Plastisin: rumah menggelongsor turun lereng syiling, syiling runtuh berguling dan rumah ditarik naik semula. */
/** smoothstep a..b */
const ss = (a: number, b: number, x: number) => { const v = Math.max(0, Math.min(1, (x - a) / (b - a))); return v * v * (3 - 2 * v); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const SLP = (x: number) => 420 + (x - 700) * 0.42 + Math.sin(x / 130) * 9;
const CN = many(6, 330, (r) => { const x = 480 + Math.pow(r(), 0.8) * 1500, d = Math.pow(r(), 0.75), y = SLP(x) + 12 + d * (1110 - SLP(x)); return {x, y, a: -30 + r() * 100, q: r(), s: 0.85 + r() * 0.4, k: r()}; }).filter((c) => c.y < 1120).sort((a, b) => a.y - b.y);
const RL = many(9, 24, (r) => ({p: r(), k: 1 + Math.floor(r() * 2), o: r() * 40, s: 0.7 + r() * 0.5, q: r()}));
const FP = many(4, 70, (r) => ({x: r() * W, y: r() * H, s: 16 + r() * 34, a: r() * 360, o: r() * 0.13}));
const Co: React.FC<{x: number; y: number; a: number; s: number; f: number}> = ({x, y, a, s, f}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse cy={9} rx={46} ry={46 * f + 6} fill="#a86a14" /><ellipse rx={46} ry={46 * f + 4} fill="#e8a526" /><ellipse cx={-2} cy={-2} rx={40} ry={40 * f + 1} fill="#ffc94a" /><ellipse rx={26} ry={26 * f} fill="none" stroke="#d18c18" strokeWidth={6} /><path d={`M-34 ${-18 * f}Q-20 ${-36 * f} 4 ${-38 * f}`} stroke="#fff0b0" strokeWidth={6} fill="none" strokeLinecap="round" /></g>;

export const W289CoinSlopeHome: React.FC = () => {
  const t = useT();
  const s = ss(0.08, 0.5, t) - ss(0.62, 0.92, t), hx = 860 + s * 560, hy = SLP(hx), an = 22.8 + wave(t, 6) * 2.4 * Math.sin(s * Math.PI) + s * 5, sp = Math.max(0, Math.sin(ss(0.08, 0.5, t) * Math.PI)) * (t < 0.52 ? 1 : 0);
  return (
    <AbsoluteFill style={{background: '#6a4fb8'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('bg', 1, '#5a3fa6', '#8f6fd6 .6', '#d9a5d6')}{G('sn', '#ffe6f0 0 .7', '#ffe6f0 1 0')}{L('sl', 1, '#d99a22', '#8f5a12')}{L('wl', 0, '#fff1de', '#ecd0b4')}{L('rf', 1, '#ff7f6e', '#d9503f')}
        </defs>
        <rect width={W} height={H} fill="url(#bg)" /><circle cx={420} cy={340} r={420} fill="url(#sn)" />{FP.map((f, i) => <path key={i} transform={`translate(${f.x} ${f.y}) rotate(${f.a})`} d={`M${-f.s} 0q${f.s} ${-f.s * 0.6} ${f.s * 2} 0`} stroke={i % 2 ? '#fff' : '#3a2480'} strokeWidth={7} fill="none" opacity={f.o} strokeLinecap="round" />)}
        {[[260, 240, 1.1], [1500, 160, 0.9], [820, 130, 0.65]].map(([x, y, q], i) => <g key={i} transform={`translate(${x + wave(t, 1, i * 0.3) * 30} ${y}) scale(${q})`}><path d="M-130 40C-180 40 -176 -26 -120 -22C-110 -84 -20 -92 2 -46C40 -80 110 -50 100 -8C150 -10 150 40 104 40Z" fill="#fff4fb" /><path d="M-130 40C-160 40 -168 14 -158 0C-120 26 60 26 140 8C140 30 128 40 104 40Z" fill="#d9c4ee" /></g>)}
        <path d="M0 940Q300 880 620 930T1300 940V1080H0Z" fill="#4a3290" /><path d={`M380 1100Q470 700 560 470Q610 380 700 ${SLP(700)}${seq(26).map((i) => `L${700 + i * 50} ${SLP(700 + i * 50)}`).join('')}V1100Z`} fill="url(#sl)" />
        {CN.slice(0, 150).map((c, i) => <Co key={i} x={c.x} y={c.y} a={c.a} s={c.s} f={0.42 + c.q * 0.5} />)}
        <g transform={`translate(${hx} ${hy + 6}) rotate(${an})`}><ellipse cx={0} cy={6} rx={190} ry={20} fill="#6b4210" opacity={0.45} />
          <path d="M-138 6Q-150 -90 -140 -176Q0 -190 140 -176Q150 -80 138 6Q0 16 -138 6Z" fill="url(#wl)" /><path d="M70 10Q80 -90 74 -182L140 -176Q150 -80 138 6Z" fill="#d9b596" opacity={0.6} /><path d="M62 -300Q62 -314 76 -314H112Q126 -314 126 -300V-210H62Z" fill="#c48ad9" /><rect x={52} y={-326} width={84} height={26} rx={12} fill="#a96fc4" /><path d="M-186 -166Q-196 -182 -178 -194L-14 -304Q0 -312 14 -304L178 -194Q196 -182 186 -166Q0 -186 -186 -166Z" fill="url(#rf)" /><path d="M-130 -204L-12 -282" stroke="#ffc2b4" strokeWidth={15} strokeLinecap="round" opacity={0.7} />
          {[-108, 40].map((x) => <g key={x}><rect x={x} y={-136} width={66} height={62} rx={15} fill="#5aa9e0" /><path d={`M${x + 33} -134v58M${x + 3} -105h60`} stroke="#fff" strokeWidth={9} strokeLinecap="round" /><path d={`M${x + 9} -118q4 -10 16 -11`} stroke="#c9ecff" strokeWidth={6} fill="none" strokeLinecap="round" /></g>)}<path d="M-30 10V-72Q-30 -98 0 -98T30 -72V10Z" fill="#c48ad9" /><circle cx={16} cy={-40} r={7} fill="#ffc94a" /></g>
        {CN.slice(150).map((c, i) => c.y > SLP(c.x) + 64 ? <Co key={i} x={c.x + (sp * 6 * wave(t, 8, c.q))} y={c.y} a={c.a} s={c.s} f={0.42 + c.q * 0.5} /> : null)}
        {RL.map((c, i) => { const u = fr(c.p + t * c.k), x = 760 + u * 1240, h = Math.abs(Math.sin(u * TAU * 3 + c.q * 6)) * 66 * (0.4 + c.q); return <Co key={i} x={x} y={SLP(x) - 26 - h + c.o * 0.4} a={u * 900 * (0.7 + c.q * 0.6)} s={c.s * 0.8 * ss(0, 0.06, u)} f={0.35 + 0.65 * Math.abs(Math.cos(u * TAU * 4 + c.q * 6))} />; })}
        {sp > 0.05 && seq(6).map((i) => { const u = fr(t * 8 + i / 6); return <circle key={i} cx={hx - 120 - u * 130} cy={hy - 70 - u * 60 + i * 8} r={(16 + u * 34) * sp} fill="#ffe3a0" opacity={(1 - u) * 0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
