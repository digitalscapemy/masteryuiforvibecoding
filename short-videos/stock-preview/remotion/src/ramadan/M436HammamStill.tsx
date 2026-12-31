import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Hammam: kurna marmar melimpah, gayung tembaga, terompah kayu bertatah; cahaya bintang kubah menembusi wap. Gouache. */
const R = mulberry32(1584);
const BR = Array.from({length: 240}, () => ({x: R() * W, y: R() * 830, l: 60 + R() * 210, w: 12 + R() * 34, a: (R() - 0.5) * 30, c: ['#a9b6bd', '#c3cccf', '#94a5b0', '#d6dbd9', '#8898a6'][Math.floor(R() * 5)], o: 0.08 + R() * 0.17}));
const VE = Array.from({length: 13}, () => { const x = R() * W, y = R() * 760; return `M${x} ${y}q${40 + R() * 60} ${-30 + R() * 70} ${90 + R() * 80} ${20 + R() * 60}t${80 + R() * 90} ${-10 + R() * 60}`; }).join('');
const STM = Array.from({length: 13}, () => ({x: 780 + R() * 1000, p: R(), k: 1, s: 0.7 + R() * 0.9, a: 40 + R() * 70, q: R()}));
const star = (n: number, a: number, b: number) => Array.from({length: n * 2}, (_, i) => { const q = (i * Math.PI) / n - Math.PI / 2, r = i % 2 ? b : a; return `${i ? 'L' : 'M'}${(Math.cos(q) * r).toFixed(1)} ${(Math.sin(q) * r).toFixed(1)}`; }).join('') + 'Z';
const Clog: React.FC = () => <g><path d="M-150 34L-128 70H-96L-84 34ZM40 34L54 70H88L104 34Z" fill="#4a2414" /><path d="M-176 14C-190 -8 -168 -26 -130 -26C-80 -26 -50 -14 10 -18C70 -24 120 -40 156 -22C182 -8 178 20 150 28C90 42 -120 46 -176 14Z" fill="#8a4a28" /><path d="M-176 14C-120 34 90 30 164 6C168 18 162 26 150 28C90 42 -120 46 -176 14Z" fill="#5e2f1a" /><path d="M-160 -8C-120 -20 -70 -14 -20 -10" stroke="#c98352" strokeWidth={8} fill="none" strokeLinecap="round" />{[-140, -108, -76, -44].map((x) => <path key={x} d={`M${x} 6l13 -9l13 9l-13 9Z`} fill="#f4efe2" />)}<path d="M20 -18C26 -66 116 -84 132 -26L104 -16C92 -44 54 -36 50 -12Z" fill="#b3392e" /><path d="M34 -30C44 -58 104 -66 118 -30" stroke="#f0c25a" strokeWidth={6} fill="none" strokeDasharray="8 7" /></g>;
export const M436HammamStill: React.FC = () => {
  const t = useT(), KX = 1250, KY = 610;
  const fall = (x: number, w: number, k: number) => [<path key="b" d={`M${x - w - 6} ${KY + 40}C${x - w} ${KY + 200} ${x - w * 0.9} ${KY + 200} ${x - w * 0.9} 890H${x + w * 0.9}C${x + w * 0.9} ${KY + 200} ${x + w} ${KY + 200} ${x + w + 6} ${KY + 40}Z`} fill="#cfe9ee" opacity={0.62} />, ...Array.from({length: 7}, (_, i) => <path key={i} d={`M${x - w + (i * 2 * w) / 6} ${KY + 40}C${x - w + (i * 2 * w) / 6 + 6} ${KY + 110} ${x - w * 0.8 + (i * 1.6 * w) / 6} ${KY + 200} ${x - w * 0.84 + (i * 1.7 * w) / 6} 880`} stroke={i % 2 ? '#fff' : '#bfe0e6'} strokeWidth={5 + (i % 3) * 3} strokeDasharray={`${50 + i * 9} ${70 - i * 9}`} strokeDashoffset={-t * 120 * (6 + ((i + k) % 3))} fill="none" strokeLinecap="round" opacity={0.75} />)];
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#7e8f9d" /><stop offset="0.6" stopColor="#b7c2c5" /><stop offset="1" stopColor="#93a3ad" /></linearGradient>
          <linearGradient id="mb" x1="0" x2="1"><stop offset="0" stopColor="#f6f3ea" /><stop offset="0.5" stopColor="#dcdedb" /><stop offset="1" stopColor="#9eacb3" /></linearGradient>
          <linearGradient id="cu" x1="0" x2="1"><stop offset="0" stopColor="#f7b27a" /><stop offset="0.35" stopColor="#d0703a" /><stop offset="1" stopColor="#6d2c16" /></linearGradient>
          <linearGradient id="ry" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff4d0" stopOpacity={0.62} /><stop offset="1" stopColor="#fff4d0" stopOpacity={0} /></linearGradient>
          <radialGradient id="st"><stop offset="0" stopColor="#fff" stopOpacity={0.5} /><stop offset="0.6" stopColor="#f4f8f8" stopOpacity={0.2} /><stop offset="1" stopColor="#f4f8f8" stopOpacity={0} /></radialGradient>
          <linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb0b6" /><stop offset="1" stopColor="#6f8490" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        {BR.map((b, i) => <path key={i} d={`M${b.x} ${b.y}l${b.l} ${b.a}`} stroke={b.c} strokeWidth={b.w} strokeLinecap="round" opacity={b.o} />)}
        <path d={VE} stroke="#73848f" strokeWidth={3.4} fill="none" opacity={0.4} strokeLinecap="round" />
        <path d={Array.from({length: 7}, (_, i) => `M${i * 320} 0V830`).join('') + `M0 280H${W}M0 560H${W}`} stroke="#6f818c" strokeWidth={4} opacity={0.5} /><path d={Array.from({length: 7}, (_, i) => `M${i * 320 + 4} 0V830`).join('') + `M0 284H${W}M0 564H${W}`} stroke="#eef1ee" strokeWidth={2.5} opacity={0.5} />
        {/* jalur jubin */}
        <rect y={118} width={W} height={92} fill="#2d5f73" /><path d={`M0 118H${W}M0 210H${W}`} stroke="#e7d2a0" strokeWidth={7} />{Array.from({length: 17}, (_, i) => <g key={i} transform={`translate(${60 + i * 116} 164)`}><path d={star(8, 36, 26)} fill="#e7e3d2" /><path d={star(8, 20, 13)} fill="#c0613a" /><path d="M58 -14L72 0L58 14L44 0Z" fill="#7fb7b9" /></g>)}
        {/* cahaya dari lubang kubah */}
        <g style={{mixBlendMode: 'screen'}}>{[[980, 0.9, 0], [1240, 1.1, 0.35], [1530, 0.8, 0.7]].map(([x, s, p], i) => <path key={i} d={`M${x - 26 * s} -20H${x + 26 * s}L${x - 260 + 150 * s} 960H${x - 260 - 150 * s}Z`} fill="url(#ry)" opacity={0.62 + 0.2 * wave(t, 1, p)} />)}</g>
        {/* lantai + pentas */}
        <path d={`M0 830H${W}V${H}H0Z`} fill="url(#fl)" /><path d={`M0 832H${W}`} stroke="#eef1ee" strokeWidth={5} opacity={0.7} /><path d={Array.from({length: 13}, (_, i) => `M${960 + (i - 6) * 200} 836L${960 + (i - 6) * 330} ${H}`).join('') + `M0 930H${W}`} stroke="#566b77" strokeWidth={4} opacity={0.5} />
        {[[520, 960, 1], [880, 1010, 1.2], [1250, 985, 1.1]].map(([x, y, s], i) => <path key={i} d={star(8, 74 * s, 40 * s)} transform={`translate(${x + 14 * wave(t, 1, i * 0.3)} ${y}) scale(1.3 0.36)`} fill="#fff4d0" opacity={0.5 + 0.15 * wave(t, 1, i * 0.35)} />)}
        {/* lopak */}
        <path d={`M${KX - 420} 900C${KX - 300} 862 ${KX + 260} 862 ${KX + 380} 896C${KX + 460} 930 ${KX + 300} 966 ${KX} 966C${KX - 320} 966 ${KX - 500} 934 ${KX - 420} 900Z`} fill="#a9d2da" opacity={0.85} />
        {[0, 1, 2, 3].map((i) => { const p = (t * 4 + i / 4) % 1; return <ellipse key={i} cx={KX} cy={908} rx={120 + p * 260} ry={12 + p * 34} fill="none" stroke="#fff" strokeWidth={6 * (1 - p) + 1} opacity={0.75 * (1 - p)} />; })}
        {/* paip + kurna */}
        <path d={`M${KX - 34} 330H${KX + 34}V372H${KX - 34}Z`} fill="url(#cu)" /><path d={star(8, 66, 46)} transform={`translate(${KX} 350)`} fill="url(#cu)" stroke="#5e2614" strokeWidth={4} /><path d={`M${KX - 15} 356V430H${KX + 15}V356`} fill="url(#cu)" stroke="#5e2614" strokeWidth={4} /><path d={`M${KX - 48} 350H${KX + 48}`} stroke="#5e2614" strokeWidth={13} strokeLinecap="round" /><path d={`M${KX - 44} 347H${KX + 40}`} stroke="#f7b27a" strokeWidth={5} strokeLinecap="round" />
        <path d={`M${KX - 116} ${KY + 90}H${KX + 116}L${KX + 86} 860H${KX - 86}Z`} fill="url(#mb)" /><path d={`M${KX - 130} 850H${KX + 130}V884H${KX - 130}Z`} fill="url(#mb)" /><path d={[-60, -20, 20, 60].map((x) => `M${KX + x} ${KY + 120}L${KX + x * 0.8} 848`).join('')} stroke="#8d9ca5" strokeWidth={6} opacity={0.6} />
        <path d={`M${KX - 330} ${KY - 10}C${KX - 320} ${KY + 96} ${KX - 190} ${KY + 146} ${KX} ${KY + 146}C${KX + 190} ${KY + 146} ${KX + 320} ${KY + 96} ${KX + 330} ${KY - 10}Z`} fill="url(#mb)" />
        <path d={Array.from({length: 13}, (_, i) => { const u = (i - 6) / 6.4, x = KX + u * 290; return `M${x} ${KY + 34}Q${KX + u * 230} ${KY + 100} ${KX + u * 120} ${KY + 136}`; }).join('')} stroke="#8d9ca5" strokeWidth={6} fill="none" opacity={0.55} />
        <ellipse cx={KX} cy={KY - 10} rx={332} ry={54} fill="#fbf9f1" /><ellipse cx={KX} cy={KY - 8} rx={296} ry={42} fill="#6fb3c0" /><ellipse cx={KX - 60} cy={KY - 12} rx={190} ry={24} fill="#9fd3da" opacity={0.7} />
        {[0, 1, 2].map((i) => { const p = (t * 5 + i / 3) % 1; return <ellipse key={i} cx={KX} cy={KY - 8} rx={16 + p * 250} ry={3 + p * 34} fill="none" stroke="#fff" strokeWidth={6 * (1 - p)} opacity={0.9 * (1 - p)} />; })}
        <path d={`M${KX} 430V${KY - 10}`} stroke="#d9f1f3" strokeWidth={17 + 2 * wave(t, 10)} strokeLinecap="round" /><path d={`M${KX - 3} 432V${KY - 12}`} stroke="#fff" strokeWidth={7} strokeDasharray="34 26" strokeDashoffset={-t * 60 * 14} strokeLinecap="round" />
        {fall(KX - 214, 34, 0)}{fall(KX + 206, 40, 1)}
        {/* gayung terapung */}
        <g transform={`translate(${KX + 150 + 10 * wave(t, 1)} ${KY - 24 + 5 * wave(t, 2)}) rotate(${4 * wave(t, 2, 0.2)})`}><path d="M-86 -14C-80 40 80 40 86 -14Z" fill="url(#cu)" /><ellipse cy={-14} rx={87} ry={18} fill="#5e2614" /><ellipse cy={-14} rx={87} ry={18} fill="none" stroke="#ffcf9e" strokeWidth={6} /><path d="M-60 8C-30 20 30 20 60 8" stroke="#ffd9ae" strokeWidth={5} fill="none" strokeDasharray="10 8" /></g>
        {/* terompah + tuala */}
        <ellipse cx={760} cy={968} rx={250} ry={22} fill="#41535e" opacity={0.45} /><g transform="translate(690 890)"><Clog /></g><g transform="translate(830 930) rotate(3)"><Clog /></g>
        <g transform="translate(1650 830)"><path d="M-120 0V-54Q-120 -70 -100 -70H100Q124 -70 124 -46V0Z" fill="#f3ead6" /><path d="M-120 -70H100Q124 -70 124 -46H-96Q-120 -46 -120 -70Z" fill="#fffaf0" /><path d="M-60 -46V0M-36 -46V0M60 -46V0" stroke="#b3392e" strokeWidth={9} /><path d="M-104 -70V-122Q-104 -134 -88 -134H86Q106 -134 106 -114V-70Z" fill="#c9d9d3" /><path d="M-104 -134H86Q106 -134 106 -114H-84Q-104 -114 -104 -134Z" fill="#e8f0ea" /><path d="M-50 -114V-70M54 -114V-70" stroke="#2d5f73" strokeWidth={9} /></g>
        {/* wap */}
        {STM.map((s, i) => { const p = (t * s.k + s.p) % 1, y = 760 - p * 720; return <ellipse key={i} cx={s.x + s.a * wave(t, 1, s.q) - p * 60} cy={y} rx={(150 + p * 170) * s.s} ry={(90 + p * 90) * s.s} fill="url(#st)" opacity={Math.sin(Math.PI * p) * 0.95} />; })}
      </svg>
    </AbsoluteFill>
  );
};
void TAU;
