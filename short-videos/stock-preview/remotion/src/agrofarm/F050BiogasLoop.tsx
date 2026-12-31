import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Planet kecil diorama: lembu -> tangki biogas -> penjana dan rumah -> ladang rumput; planet berpusing penuh, cincin aliran mengelilingi. */
const CX = 960, CY = 540, R = 282;
const at = (deg: number, el: React.ReactNode, k: string | number, r = R) => <g key={k} transform={`rotate(${deg}) translate(0 ${-r})`}>{el}</g>;
const GRS = (() => { const r = mulberry32(50); return Array.from({length: 210}, () => ({a: r() * 360, h: 10 + r() * 16, c: ['#4fae5a', '#7fd06a', '#2f8f52'][Math.floor(r() * 3)], p: r()})); })();
const PEB = (() => { const r = mulberry32(51); return Array.from({length: 60}, () => ({a: r() * TAU, d: 90 + r() * 200, s: 6 + r() * 16, c: r()})); })();
const STAR = (() => { const r = mulberry32(52); return Array.from({length: 60}, () => ({x: r() * W, y: r() * H, s: 2 + r() * 4, p: r(), k: 1 + Math.floor(r() * 3)})); })();

const Cow: React.FC<{t: number; b?: boolean}> = ({t, b}) => { const c = b ? ['#b8693a', '#8f4a26', '#f6e0c4'] : ['#ffffff', '#d5dbe4', '#3a3f52'], nod = 9 * Math.max(0, wave(t, 2, b ? 0.4 : 0)); return <g><ellipse cy={2} rx={62} ry={7} fill="#1c5a44" opacity={0.4} />
  {[[-38, 0], [-24, 1], [22, 1], [36, 0]].map(([x, k]) => <path key={x} d={`M${x} -34V0`} stroke={k ? c[1] : c[0]} strokeWidth={12} strokeLinecap="round" />)}<path d="M-54 -66C-54 -90 -30 -94 0 -92C30 -94 52 -90 52 -64C52 -36 34 -28 0 -28C-34 -28 -54 -38 -54 -66Z" fill={c[0]} /><path d="M-54 -58C-50 -36 -34 -28 0 -28C34 -28 52 -36 52 -64C44 -44 -30 -40 -54 -58Z" fill={c[1]} /><path d="M-34 -90C-14 -96 -10 -70 -26 -62C-44 -60 -50 -84 -34 -90ZM12 -91C30 -90 30 -66 16 -64C2 -66 0 -88 12 -91Z" fill={c[2]} /><path d={`M-54 -72Q-70 -60 ${-66 + 5 * wave(t, 4)} -36`} stroke={c[1]} strokeWidth={6} fill="none" strokeLinecap="round" />
  <g transform={`rotate(${nod} 46 -80)`}><path d="M42 -88C46 -110 78 -112 84 -94L96 -76C98 -64 84 -60 74 -64C58 -62 44 -70 42 -88Z" fill={c[0]} /><path d="M80 -84L96 -76C98 -64 84 -60 76 -64Z" fill="#ffb8a8" /><path d="M48 -100L34 -108L46 -88ZM72 -108L78 -120L82 -102Z" fill={c[1]} /><circle cx={70} cy={-92} r={4} fill="#22263a" /></g></g>; };
const Tree: React.FC<{s: number; t: number; p: number}> = ({s, t, p}) => <g transform={`scale(${s}) rotate(${2 * wave(t, 2, p)})`}><path d="M-6 4L-4 -40H5L7 4Z" fill="#8a5a3c" /><circle cy={-66} r={36} fill="#2f9a5c" /><circle cx={-9} cy={-74} r={24} fill="#55c274" /><circle cx={-16} cy={-82} r={9} fill="#a4eb96" /></g>;

export const F050BiogasLoop: React.FC = () => {
  const t = useT(), rot = -360 * t, dome = 1 + 0.045 * wave(t, 3);
  const icon = (k: number) => k === 0 ? <g><path d="M0 -26C10 -14 26 -10 22 6C30 14 22 26 0 26C-22 26 -30 14 -22 6C-26 -8 -8 -10 0 -26Z" fill="#a86a3c" /><path d="M-14 6q14 7 30 -2M-10 18q12 5 24 -1" stroke="#6b3c1e" strokeWidth={4} fill="none" strokeLinecap="round" /></g>
    : k === 1 ? <g><path d="M0 -32C20 -10 28 2 22 16C16 30 -16 30 -22 16C-28 0 -10 -6 0 -32Z" fill="#ff9a3c" /><path d="M2 -8C12 4 14 12 8 20C2 26 -10 22 -10 12C-10 4 -2 2 2 -8Z" fill="#ffe27a" /></g>
    : k === 2 ? <path d="M8 -34L-20 6H-2L-8 34L20 -8H2Z" fill="#ffd23c" stroke="#e09a14" strokeWidth={4} strokeLinejoin="round" />
    : <g><path d="M0 30C-4 10 -4 0 0 -8" stroke="#2f8f52" strokeWidth={6} fill="none" /><path d="M0 -4C-24 -4 -30 -22 -28 -32C-10 -34 0 -22 0 -4ZM0 4C22 2 30 -12 30 -24C12 -26 0 -14 0 4Z" fill="#6fd06a" /></g>;
  return (
    <AbsoluteFill style={{background: '#8fd3f0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <radialGradient id="f50b" cx="0.5" cy="0.55" r="0.8"><stop offset="0" stopColor="#d9f4f5" /><stop offset="0.5" stopColor="#8fd3ea" /><stop offset="1" stopColor="#3f8fc4" /></radialGradient>
          <radialGradient id="f50p" cx="0.36" cy="0.28" r="0.85"><stop offset="0" stopColor="#d9a066" /><stop offset="0.6" stopColor="#a3683c" /><stop offset="1" stopColor="#5f3520" /></radialGradient>
          <radialGradient id="f50s" gradientUnits="userSpaceOnUse" cx={CX - 160} cy={CY - 200} r={760}><stop offset="0.35" stopColor="#0f2f5a" stopOpacity="0" /><stop offset="1" stopColor="#0f2f5a" stopOpacity="0.5" /></radialGradient>
          <linearGradient id="f50d"><stop offset="0" stopColor="#e9fff2" /><stop offset="0.4" stopColor="#6fdc9a" /><stop offset="1" stopColor="#1f8a5c" /></linearGradient>
          <linearGradient id="f50t"><stop offset="0" stopColor="#ffffff" /><stop offset="0.5" stopColor="#cfdce6" /><stop offset="1" stopColor="#7f98ac" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#f50b)" />
        {STAR.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.s * (0.8 + 0.4 * wave(t, s.k, s.p))} fill="#fff" opacity={0.35 + 0.3 * wave(t, s.k, s.p)} />)}
        {[[250, 230, 1.1, 0], [1690, 300, 1.250, 0.4], [300, 880, 0.9, 0.7], [1640, 900, 0.8, 0.2]].map(([x, y, s, p], i) => <g key={i} transform={`translate(${x + 44 * wave(t, 1, p)} ${y + 10 * wave(t, 1, p + 0.25)}) scale(${s})`}><path d="M-120 34C-160 30 -154 -18 -112 -16C-102 -62 -34 -66 -16 -32C14 -62 84 -46 82 -6C130 -10 140 34 100 36Z" fill="#6fb8dc" opacity={0.5} transform="translate(10 14)" /><path d="M-120 34C-160 30 -154 -18 -112 -16C-102 -62 -34 -66 -16 -32C14 -62 84 -46 82 -6C130 -10 140 34 100 36Z" fill="#fff" /><path d="M-112 26C-60 38 60 38 104 24" stroke="#cfe8f3" strokeWidth={13} fill="none" strokeLinecap="round" /></g>)}
        {/* cincin aliran */}
        <circle cx={CX} cy={CY} r={R + 172} fill="none" stroke="#fff" strokeWidth={46} opacity={0.22} />
        <g transform={`translate(${CX} ${CY})`}><circle r={R} fill="#0f4a6a" opacity={0.22} transform="translate(18 34)" />
          <g transform={`rotate(${rot})`}>
            {/* bukit belakang + objek */}
            {[20, 74, 128, 200, 262, 318].map((a, i) => at(a, <path d="M-120 14C-70 -56 60 -60 120 14Z" fill={i % 2 ? '#3fa06a' : '#55b87a'} />, 'h' + i, R - 6))}
            {[8, 32, 104, 116, 172, 236, 252, 338].map((a, i) => at(a, <Tree s={0.76 + (i % 3) * 0.16} t={t} p={i * 0.17} />, 't' + i, R - 4))}
            {/* tangki biogas */}
            {at(90, <g><rect x={-112} y={-58} width={224} height={66} rx={8} fill="url(#f50t)" /><path d="M-112 -36H112M-112 -14H112" stroke="#7f98ac" strokeWidth={4} opacity={0.6} /><g transform={`translate(0 -58) scale(1 ${dome})`}><path d="M-114 0C-108 -96 108 -96 114 0Z" fill="url(#f50d)" /><path d="M-60 -2C-54 -60 -20 -76 0 -76M60 -2C54 -60 20 -76 0 -76M0 -76V-2" stroke="#15694a" strokeWidth={4.500} fill="none" opacity={0.6} /><path d="M-84 -20C-76 -44 -58 -56 -40 -60" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.85} /></g><rect x={-9} y={-150} width={18} height={24} fill="#ffb03a" /><path d="M112 -30H168V-6" stroke="#ff9a3c" strokeWidth={15} fill="none" strokeLinejoin="round" />{[0, 1, 2].map((i) => { const u = (3 * t + i / 3) % 1; return <circle key={i} cx={8 * Math.sin(u * 6)} cy={-150 - 74 * u} r={(6 + 9 * u) * Math.sin(Math.PI * u) ** 0.5} fill="#fff" opacity={0.75} />; })}</g>, 'dig', R - 6)}
            {/* penjana + kincir */}
            {at(150, <g><rect x={-54} y={-76} width={108} height={82} rx={8} fill="#ff7a5c" /><rect x={10} y={-76} width={44} height={82} rx={8} fill="#d9503c" /><path d="M-62 -72L0 -110L62 -72Z" fill="#3a5a7a" /><rect x={-40} y={-52} width={34} height={30} rx={4} fill="#fff0a8" /><path d="M-2 -58L-16 -34H-6L-10 -14L8 -40H-2Z" fill="#ffd23c" transform="translate(32 0)" /><rect x={22} y={-136} width={17} height={44} fill="#5f7d96" />{[0, 1].map((i) => { const u = (2 * t + i / 2) % 1; return <circle key={i} cx={30 + 12 * u} cy={-140 - 60 * u} r={(8 + 12 * u) * Math.sin(Math.PI * u) ** 0.5} fill="#fff" opacity={0.7} />; })}</g>, 'gen', R - 5)}
            {/* tiang elektrik + rumah */}
            {[178, 194].map((a, i) => at(a, <g stroke="#5f7d96" strokeWidth={6} strokeLinecap="round" fill="none"><path d="M0 4V-108M-26 -92H26M-20 -74H20" /></g>, 'pl' + i, R - 4))}
            {[0, 1].map((i) => <path key={'w' + i} d={`M${(R + 88 - i * 18) * Math.sin((158 * Math.PI) / 180)} ${-(R + 88 - i * 18) * Math.cos((158 * Math.PI) / 180)}A${R + 78} ${R + 78} 0 0 1 ${(R + 88 - i * 18) * Math.sin((214 * Math.PI) / 180)} ${-(R + 88 - i * 18) * Math.cos((214 * Math.PI) / 180)}`} stroke={i ? '#5f7d96' : '#ffd23c'} strokeWidth={i ? 3.500 : 6} fill="none" strokeDasharray={i ? undefined : '10 26'} strokeDashoffset={-36 * 12 * t} strokeLinecap="round" />)}
            {at(219, <g><rect x={-50} y={-64} width={100} height={70} fill="#fff6e4" /><rect x={8} y={-64} width={42} height={70} fill="#e3d2b8" /><path d="M-66 -58L0 -118L66 -58Z" fill="#e2503f" /><path d="M0 -118L66 -58H20Z" fill="#b5342f" /><rect x={-36} y={-46} width={30} height={26} fill={`rgb(255,${220 + 25 * wave(t, 4)},120)`} stroke="#8a5a3c" strokeWidth={4} /><rect x={12} y={-38} width={24} height={44} rx={3} fill="#8a5a3c" /></g>, 'house', R - 5)}
            {/* ladang rumput */}
            {Array.from({length: 20}, (_, i) => at(270 + i * 3, <path d={`M-7 4Q${-10 + 5 * wave(t, 3, i * 0.1)} -24 ${-14 + 7 * wave(t, 3, i * 0.1)} -44M0 4Q${4 * wave(t, 3, i * 0.1)} -32 ${7 * wave(t, 3, i * 0.1)} -60M7 4Q${10 + 5 * wave(t, 3, i * 0.1)} -24 ${14 + 7 * wave(t, 3, i * 0.1)} -44`} stroke={i % 2 ? '#8fe06a' : '#3fae5a'} strokeWidth={8} fill="none" strokeLinecap="round" />, 'g' + i, R - 2))}
            {/* planet: tanah + rumput */}
            <circle r={R} fill="#4fb56a" /><circle r={R - 20} fill="#3a9a5a" /><circle r={R - 34} fill="url(#f50p)" />{PEB.map((p, i) => <ellipse key={i} cx={p.d * Math.cos(p.a)} cy={p.d * Math.sin(p.a)} rx={p.s} ry={p.s * 0.7} fill={p.c > 0.5 ? '#c98f5c' : '#6b3f26'} opacity={0.7} transform={`rotate(${p.c * 90} ${p.d * Math.cos(p.a)} ${p.d * Math.sin(p.a)})`} />)}
            {[0, 90, 180, 270].map((a) => <path key={a} d="M0 -110C-10 -160 14 -210 0 -290M0 -190C20 -210 34 -230 40 -262M-4 -160C-24 -184 -34 -210 -34 -240" stroke="#f0d2a4" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} transform={`rotate(${a + 285})`} />)}
            <circle r={78} fill="#ffb84a" /><circle r={58} fill="#ffe08a" /><g transform={`rotate(${-rot})`}><g transform={`rotate(${-360 * t})`}>{[0, 120, 240].map((a) => <path key={a} d="M-34 -14A37 37 0 0 1 14 -34L10 -48L40 -30L18 -6L15 -20A22 22 0 0 0 -20 -8Z" fill="#2f9a5c" transform={`rotate(${a})`} />)}</g></g>
            {GRS.map((g, i) => at(g.a, <path d={`M-4 3Q-5 ${-g.h * 0.5} ${-7 + 3 * wave(t, 3, g.p)} ${-g.h}M2 3Q3 ${-g.h * 0.6} ${5 + 3 * wave(t, 3, g.p)} ${-g.h * 1.2}`} stroke={g.c} strokeWidth={5} fill="none" strokeLinecap="round" />, 'gr' + i, R - 1))}
            {at(-14, <Cow t={t} />, 'c1', R)}{at(18, <g transform="scale(-1 1)"><Cow t={t} b /></g>, 'c2', R)}{at(46, <g transform="scale(0.8)"><Cow t={t} /></g>, 'c3', R)}
          </g>
        </g>
        <circle cx={CX} cy={CY} r={R} fill="url(#f50s)" />
        {/* ikon mengalir pada cincin: 8 ikon, putaran berlawanan planet */}
        {Array.from({length: 16}, (_, i) => { const a = (i / 16) * TAU + TAU * 0.5 * t * 1 - Math.PI / 2, r = R + 172, x = CX + r * Math.cos(a), y = CY + r * Math.sin(a); return i % 2 ? <path key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`} d="M-14 -12L6 0L-14 12M2 -12L22 0L2 12" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.06 * wave(t, 2, i / 16)})`}><circle r={48} fill="#0f4a6a" opacity={0.25} transform="translate(5 8)" /><circle r={48} fill="#fff" />{icon((i / 2) % 4)}</g>; })}
      </svg>
    </AbsoluteFill>
  );
};
