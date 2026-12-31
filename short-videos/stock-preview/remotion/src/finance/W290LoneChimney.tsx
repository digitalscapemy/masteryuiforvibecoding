import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Surreal minimalis: hanya cerobong dan pendiang bata tinggal di padang; api masih menyala dan asap membentuk rumah. */
const fr = (x: number) => ((x % 1) + 1) % 1;
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, u: number) => { const p = hx(a), q = hx(b), k = Math.max(0, Math.min(1, u)); return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')})`; };
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const seq = (n: number) => Array.from({length: n}, (_, i) => i);
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const GS = many(5, 210, (r, i) => ({x: i / 210 * 1980 - 30 + r() * 10, y: 870 + Math.pow(r(), 0.7) * 220, h: 26 + r() * 70, p: r(), c: ['#d9b26a', '#c49a50', '#e8c98a', '#a9803e'][Math.floor(r() * 4)]})).sort((a, b) => a.y - b.y);
const BK = many(8, 150, (r) => r());
const SMK = seq(9), EM = many(4, 16, (r) => ({p: r(), x: r() * 90 - 45, k: 2 + Math.floor(r() * 2), s: 2 + r() * 4}));

export const W290LoneChimney: React.FC = () => {
  const t = useT();
  const Br = (x0: number, y0: number, w: number, h: number, bw: number, k0: number) => { const rows = Math.round(h / 26), o: React.ReactNode[] = []; for (let j = 0; j < rows; j++) for (let x = -(j % 2) * bw / 2; x < w - 1; x += bw) { const a = Math.max(0, x), b = Math.min(w, x + bw - 4); if (b - a > 4) o.push(<rect key={`${j}-${x}`} x={x0 + a} y={y0 + j * 26} width={b - a} height={22} rx={2} fill={mix('#a5452f', '#d9775a', BK[(k0 + j * 7 + Math.round(x / bw) * 3 + 21) % 150])} />); } return o; };
  const f1 = wave(t, 8) * 8, f2 = wave(t, 11, 0.3) * 9, gl = 0.82 + 0.1 * wave(t, 9) + 0.05 * wave(t, 14), CX = 620;
  const hs = 0.5 - 0.5 * Math.cos(TAU * t), hw = 0.35 + 0.5 * hs;
  return (
    <AbsoluteFill style={{background: '#8fc4dc'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('sk', 1, '#4f9ac4', '#a9d9e3 .55', '#ffe3bd .86', '#ffcf9a')}{L('gr', 1, '#e8c98a', '#b58a48')}{G('fg', '#ffc04a 0 .85', '#ff8a2a .45 .3', '#ff8a2a 1 0')}{L('fl', 1, '#fff0b0 0 0', '#ffd24a .3', '#ff9a2a .7', '#e85a1c')}{L('in', 1, '#1c0f0c', '#4a2014')}{L('sh', 0, '#5a3a1c 0 .5', '#5a3a1c 1 0')}
        </defs>
        <rect width={W} height={H} fill="url(#sk)" />{seq(4).map((i) => <path key={i} transform={`translate(${-400 + fr(i * 0.27 + t) * 2700} ${640 + i * 34})`} d="M-240 0Q0 -22 260 0Q0 16 -240 0Z" fill="#fff" opacity={0.4} />)}<circle cx={1520} cy={760} r={70} fill="#fff3d6" /><circle cx={1520} cy={760} r={150} fill="#fff3d6" opacity={0.25} />
        <path d="M0 830Q500 800 1000 826T1920 816V1080H0Z" fill="#d9b574" /><path d="M0 872Q600 836 1200 868T1920 860V1080H0Z" fill="url(#gr)" />
        <path d={`M${CX - 150} 930H${CX + 150}L${CX - 380} 1000H${CX - 760}Z`} fill="url(#sh)" transform={`translate(0 0)`} opacity={0.5} />
        <path d="M250 930H1010" stroke="#8a6a4a" strokeWidth={9} strokeDasharray="60 26" opacity={0.6} /><path d="M330 880H930" stroke="#8a6a4a" strokeWidth={6} strokeDasharray="46 24" opacity={0.45} />{[[300, 936], [930, 938], [1010, 926], [250, 926]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${i * 23 - 20})`}><rect x={-26} y={-12} width={52} height={24} rx={3} fill={i % 2 ? '#c05f45' : '#a5452f'} /></g>)}
        {SMK.map((i) => { const u = fr(t * 2 + i / 9), x = CX + 6 + Math.sin(u * 5 + i) * 14 * u * 3 + u * u * 150, y = 190 - u * 230; return <circle key={i} cx={x} cy={y} r={18 + u * 66} fill="#fff" opacity={Math.sin(Math.min(1, u * 1.1) * Math.PI) * 0.5} />; })}
        <g>{(() => { const x = CX + 240, y = 210; return <g transform={`translate(${x + 560 + wave(t, 1) * 24} ${y + 110 + wave(t, 1, 0.3) * 12})`} opacity={hw} fill="#fff"><path d="M-120 110V-40H120V110ZM-176 -26L0 -168L176 -26Z" />{[[-104, 100, 36], [-52, 112, 34], [0, 114, 34], [54, 112, 34], [104, 100, 36], [-118, 50, 32], [118, 50, 32], [-118, 0, 30], [118, 0, 30], [-160, -30, 26], [160, -30, 26], [-126, -62, 26], [126, -62, 26], [-84, -96, 27], [84, -96, 27], [-42, -130, 28], [42, -130, 28], [0, -160, 30], [84, -146, 24], [88, -176, 24]].map(([a, b, r], i) => <circle key={i} cx={a + wave(t, 1, i * 0.13) * 4} cy={b + wave(t, 1, i * 0.21) * 4} r={r} />)}<path d="M-78 142V56q0 -18 18 -18h24q18 0 18 18v86z" fill="#7fbcd6" opacity={0.7} /><path d="M26 20h34v30h-34zM68 20h34v30h-34zM26 58h34v30h-34zM68 58h34v30h-34z" fill="#7fbcd6" opacity={0.7} /></g>; })()}</g>
        <ellipse cx={CX} cy={950} rx={330} ry={40} fill="url(#fg)" opacity={gl * 0.75} />
        <g><path d={`M${CX - 66} 220H${CX + 66}V520L${CX + 160} 610V930H${CX - 160}V610L${CX - 66} 520Z`} fill="#7a3a2a" /><clipPath id="ch"><path d={`M${CX - 66} 220H${CX + 66}V520L${CX + 160} 610V930H${CX - 160}V610L${CX - 66} 520Z`} /></clipPath><g clipPath="url(#ch)">{Br(CX - 162, 222, 324, 710, 54, 0)}<rect x={CX + 26} y={210} width={140} height={730} fill="#3a1410" opacity={0.24} /></g><rect x={CX - 84} y={196} width={168} height={32} fill="#8f4030" /><rect x={CX - 72} y={176} width={144} height={22} fill="#a9503c" /><rect x={CX - 180} y={646} width={360} height={26} rx={4} fill="#6b4228" /><rect x={CX - 180} y={646} width={360} height={8} rx={4} fill="#a9754c" />
          <path d={`M${CX - 100} 930V800a100 86 0 0 1 200 0V930Z`} fill="url(#in)" stroke="#5f2a1e" strokeWidth={13} /><circle cx={CX} cy={880} r={190} fill="url(#fg)" opacity={gl} />
          <path d={`M${CX - 62} 922Q${CX - 78} 850 ${CX - 36 + f2} 800Q${CX - 30} 840 ${CX - 14} 846Q${CX - 20} 780 ${CX + 10 + f1} 736Q${CX + 24} 806 ${CX + 34} 836Q${CX + 44} 818 ${CX + 46 + f2} 796Q${CX + 80} 860 ${CX + 62} 922Z`} fill="url(#fl)" /><path d={`M${CX - 32} 922Q${CX - 38} 880 ${CX - 8 + f1} 820Q${CX + 6} 870 ${CX + 16} 876Q${CX + 22} 866 ${CX + 22 + f1} 850Q${CX + 42} 890 ${CX + 32} 922Z`} fill="#fff3b8" /><path d={`M${CX - 80} 926L${CX + 70} 902M${CX + 80} 926L${CX - 66} 902`} stroke="#4a2414" strokeWidth={20} strokeLinecap="round" /><path d={`M${CX - 74} 922L${CX + 64} 900`} stroke="#ff8a3a" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
          {EM.map((e, i) => { const u = fr(e.p + t * e.k); return <circle key={i} cx={CX + e.x * (1 - u * 0.4) + wave(u, 2, e.p) * 9} cy={890 - u * 130} r={e.s * (1 - u)} fill="#ffe08a" />; })}
          <g transform={`translate(${CX - 108} 646)`}><rect x={-15} y={-58} width={30} height={58} rx={4} fill="#4f8fa8" /><path d="M0 -58q-22 -26 -8 -56M0 -58q16 -30 26 -44" stroke="#6f9a5a" strokeWidth={5} fill="none" /><circle cx={-8} cy={-118} r={12} fill="#e8604a" /><circle cx={28} cy={-104} r={10} fill="#ffd24a" /></g><g transform={`translate(${CX + 100} 646)`}><rect x={-34} y={-76} width={68} height={76} fill="#e8d3a8" stroke="#6b4228" strokeWidth={8} /><path d="M-18 -14L0 -48L18 -14Z" fill="#6f9a5a" /><circle cx={12} cy={-52} r={6} fill="#e8a02e" /></g></g>
        {GS.map((g, i) => { if (g.y < 936 && Math.abs(g.x - CX) < 176) return null; const b = wave(t, 2, -g.x / 1500 + g.p * 0.1) * 13 + 5; return <path key={i} d={`M${g.x} ${g.y}Q${g.x + b * 0.2} ${g.y - g.h * 0.6} ${g.x + b} ${g.y - g.h}`} stroke={g.c} strokeWidth={4.5} fill="none" strokeLinecap="round" />; })}
      </svg>
    </AbsoluteFill>
  );
};
