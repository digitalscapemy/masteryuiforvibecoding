import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Mobile kayu tergantung: matahari, jagung, belalang, tikus, ular, helang dan cendawan berputar seimbang; bayang pada dinding. */
type Node = {x: number; y: number; z: number; id: string; rot: number};
const COL = {cream: '#fff3dc', navy: '#27416b', red: '#e2624b', yel: '#f3b63f', grn: '#5fa36a', teal: '#3f97a3', brn: '#8c5a3c', pink: '#ef9c95'};

const Shape: React.FC<{id: string}> = ({id}) => {
  switch (id) {
    case 'sun': return <g>{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M-15 -76L0 -118L15 -76Z" fill={i % 2 ? COL.red : COL.yel} />)}<circle r={74} fill={COL.yel} /><circle r={48} fill="#ffd36b" /><path d="M-48 0A48 48 0 0 1 48 0" fill="#ffe3a0" /></g>;
    case 'corn': return <g><path d="M0 -110C44 -90 50 40 0 104C-50 40 -44 -90 0 -110Z" fill={COL.yel} />{[-66, -40, -14, 12, 38].map((y, j) => [-20, 0, 20].map((x) => <circle key={`${x}${y}`} cx={x * (1 - Math.abs(j - 2.2) * 0.08)} cy={y} r={9} fill="#ffdf8a" />))}<path d="M0 118C-70 96 -78 10 -56 -44C-46 20 -24 70 0 88Z" fill={COL.grn} /><path d="M0 118C70 96 78 10 56 -44C46 20 24 70 0 88Z" fill="#84c07f" /></g>;
    case 'hopper': return <g><path d="M-96 6C-60 -34 40 -42 86 -20C104 -8 96 18 70 22C20 32 -50 30 -96 6Z" fill={COL.grn} /><path d="M-92 2C-50 -44 20 -44 56 -30C10 -14 -40 -2 -92 2Z" fill="#8fca86" /><path d="M10 10L-46 -72L-92 48L-78 52L-44 -36L30 20Z" fill={COL.teal} /><path d="M40 20L52 60M64 18L84 58" stroke={COL.teal} strokeWidth={8} strokeLinecap="round" /><path d="M86 -22L128 -58M78 -26L100 -76" stroke={COL.navy} strokeWidth={5} strokeLinecap="round" /><circle cx={78} cy={-8} r={9} fill={COL.navy} /></g>;
    case 'mouse': return <g><path d="M-70 34C-120 36 -130 -10 -104 -34" stroke={COL.pink} strokeWidth={9} fill="none" strokeLinecap="round" /><path d="M-78 40C-90 -30 -20 -62 34 -44C74 -34 100 6 108 28C96 44 60 42 20 42Z" fill={COL.brn} /><circle cx={34} cy={-44} r={28} fill={COL.brn} /><circle cx={34} cy={-44} r={17} fill={COL.pink} /><circle cx={70} cy={-2} r={7} fill={COL.navy} /><circle cx={108} cy={28} r={8} fill={COL.navy} /></g>;
    case 'snake': return <g><path d="M-84 -70C-20 -96 40 -60 14 -20C-10 14 -80 0 -76 44C-70 92 40 90 84 50" stroke={COL.teal} strokeWidth={32} fill="none" strokeLinecap="round" /><path d="M-84 -70C-20 -96 40 -60 14 -20C-10 14 -80 0 -76 44C-70 92 40 90 84 50" stroke={COL.yel} strokeWidth={9} strokeDasharray="4 22" fill="none" strokeLinecap="round" /><path d="M-60 -92C-90 -104 -126 -92 -126 -72C-124 -54 -86 -48 -66 -58Z" fill={COL.teal} /><circle cx={-98} cy={-78} r={6} fill={COL.cream} /><path d="M-126 -72L-150 -68M-150 -68l-10 -8M-150 -68l-8 9" stroke={COL.red} strokeWidth={5} strokeLinecap="round" /></g>;
    case 'hawk': return <g><path d="M0 -30C60 -90 130 -100 176 -72C160 -66 160 -58 164 -48C148 -48 142 -40 142 -28C124 -32 112 -22 110 -10C70 -10 30 0 0 40C-30 0 -70 -10 -110 -10C-112 -22 -124 -32 -142 -28C-142 -40 -148 -48 -164 -48C-160 -58 -160 -66 -176 -72C-130 -100 -60 -90 0 -30Z" fill={COL.navy} /><path d="M0 -10C50 -58 100 -70 140 -62C90 -46 40 -16 0 26C-40 -16 -90 -46 -140 -62C-100 -70 -50 -58 0 -10Z" fill="#4d6fa3" /><path d="M-22 -40C-20 -66 20 -66 22 -40L18 50L40 96H-40L-18 50Z" fill={COL.red} /><path d="M-32 96L-26 74M0 96V70M32 96L26 74" stroke={COL.cream} strokeWidth={5} /><path d="M-7 -54L0 -34L7 -54Z" fill={COL.yel} /></g>;
    default: return <g><path d="M-22 0C-26 40 -30 70 -36 84H36C30 70 26 40 22 0Z" fill={COL.cream} /><path d="M-92 4C-90 -70 90 -70 92 4C50 20 -50 20 -92 4Z" fill={COL.red} /><circle cx={-40} cy={-22} r={13} fill={COL.cream} /><circle cx={16} cy={-34} r={16} fill={COL.cream} /><circle cx={58} cy={-10} r={10} fill={COL.cream} /></g>;
  }
};

export const F421FoodWebMobile: React.FC = () => {
  const t = useT(), X = 760, sway = wave(t, 1) * 14;
  const a1 = TAU * t + 0.35, a2 = -TAU * t * 1 + 0.6, a3 = TAU * t * 2 + 1.9, a4 = -TAU * 2 * t + 0.2;
  const bars: {x0: number; y0: number; x1: number; y1: number; c: string}[] = [], str: [number, number, number, number][] = [], nodes: Node[] = [];
  const arm = (x: number, y: number, z: number, L: number, ang: number, tilt: number) => ({x: x + L * Math.cos(ang), y: y + tilt * L * 0.05 + 10 * Math.sin(ang) * (L / 300), z: z + L * Math.sin(ang)});
  const top = {x: X + sway * 0.25, y: 170, z: 0}; str.push([X, -10, top.x, top.y]);
  const A = arm(top.x, top.y, 0, 430, a1, 0.3), B = arm(top.x, top.y, 0, -400, a1, 0.2); bars.push({x0: A.x, y0: A.y, x1: B.x, y1: B.y, c: COL.red});
  const hang = (p: {x: number; y: number; z: number}, len: number, k: number) => { const q = {x: p.x + sway * 0.35 * (len / 150) + 5 * wave(t, 2, k * 0.2), y: p.y + len, z: p.z}; str.push([p.x, p.y, q.x, q.y]); return q; };
  const put = (p: {x: number; y: number; z: number}, id: string, k: number, rot: number) => nodes.push({...p, id, rot: rot + k});
  put({x: top.x, y: top.y + 0, z: 0}, 'knob', 0, 0);
  const a = hang(A, 120, 1), C = arm(a.x, a.y, a.z, 215, a2, 0.2), D = arm(a.x, a.y, a.z, -215, a2, 0.4); bars.push({x0: C.x, y0: C.y, x1: D.x, y1: D.y, c: COL.teal});
  put(hang(C, 130, 2), 'hawk', 0, a1); put(hang(D, 290, 3), 'snake', 0, a3);
  const b = hang(B, 190, 4), E = arm(b.x, b.y, b.z, 190, a3 * 0 + a4 / 2 + 0.4, 0.2), F = arm(b.x, b.y, b.z, -190, a4 / 2 + 0.4, 0.3); bars.push({x0: E.x, y0: E.y, x1: F.x, y1: F.y, c: COL.yel});
  put(hang(E, 120, 5), 'mouse', 0, a4); const f = hang(F, 220, 6); put(f, 'hopper', 0, a1 * 1 + 1);
  put(hang({...top}, 330, 7), 'sun', 0, a1 * 0 + a4 * 0.5); const s2 = nodes[nodes.length - 1]; put(hang({x: s2.x, y: s2.y + 74, z: s2.z}, 170, 8), 'corn', 0, a3 * 0.5 + 0.5);
  const bb = hang(b, 370, 9); put(bb, 'mush', 0, a2);
  nodes.sort((p, q) => p.z - q.z);
  const flat = (n: Node) => { const c = Math.cos(n.rot); return Math.sign(c || 1) * Math.max(0.12, Math.abs(c)); };
  const Draw: React.FC<{sh?: boolean}> = ({sh}) => (
    <g>
      {str.map((s, i) => <path key={i} d={`M${s[0]} ${s[1]}L${s[2]} ${s[3]}`} stroke={sh ? '#6d6a86' : '#5b5470'} strokeWidth={sh ? 4 : 3} />)}
      {bars.map((q, i) => <g key={i}><path d={`M${q.x0} ${q.y0}Q${(q.x0 + q.x1) / 2} ${(q.y0 + q.y1) / 2 - 16} ${q.x1} ${q.y1}`} stroke={sh ? '#6d6a86' : q.c} strokeWidth={15} strokeLinecap="round" fill="none" />{!sh && <path d={`M${q.x0} ${q.y0 - 4}Q${(q.x0 + q.x1) / 2} ${(q.y0 + q.y1) / 2 - 20} ${q.x1} ${q.y1 - 4}`} stroke="#fff" strokeOpacity={0.45} strokeWidth={3.5} strokeLinecap="round" fill="none" />}{!sh && [[q.x0, q.y0], [q.x1, q.y1]].map(([x, y], j) => <circle key={j} cx={x} cy={y} r={12} fill={COL.navy} />)}</g>)}
      {nodes.map((n) => { const s = (1 + n.z / 2600) * 0.92; if (n.id === 'knob') return <circle key={n.id} cx={n.x} cy={n.y - 6} r={17} fill={sh ? '#6d6a86' : COL.navy} />; const k = flat(n), off = ['sun', 'corn', 'hawk', 'mush', 'snake', 'mouse', 'hopper'].indexOf(n.id), dy = [76, 108, 40, 54, 78, 40, 34][off] * s; return <g key={n.id} transform={`translate(${n.x} ${n.y + dy})`}>{sh ? <g transform={`scale(${s * k} ${s})`} style={{filter: 'brightness(0)'}} opacity={1}><Shape id={n.id} /></g> : <><g transform={`translate(${7 * Math.sqrt(1 - k * k) * Math.sign(Math.sin(n.rot) * k)} 2) scale(${s * k} ${s})`} style={{filter: 'brightness(0.62)'}}><Shape id={n.id} /></g><g transform={`scale(${s * k} ${s})`}><Shape id={n.id} /></g><circle cy={-dy + 4} r={6} fill={COL.navy} /></>}</g>; })}
    </g>
  );
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="wl" x1="0" y1="0" x2="1" y2="0.6"><stop offset="0" stopColor="#fdf6ec" /><stop offset="0.6" stopColor="#f3e8e2" /><stop offset="1" stopColor="#dcd3dc" /></linearGradient>
          <linearGradient id="ly" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff4cf" stopOpacity="0.95" /><stop offset="1" stopColor="#ffeec2" stopOpacity="0.4" /></linearGradient>
          <clipPath id="wc"><rect width={W} height={940} /></clipPath><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9b48c" /><stop offset="1" stopColor="#edcda5" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />
        <g transform="skewY(9)" opacity={0.9}>{[0, 1].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={1160 + i * 270} y={-60 + j * 330} width={250} height={310} fill="url(#ly)" />))}</g>
        {[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${1660 - i * 14} ${830 - i * 150}) rotate(${-46 + i * 6 + 5 * wave(t, 2, i * 0.13)})`} d="M0 0C-24 -50 -20 -120 10 -160C40 -110 34 -40 0 0Z" fill="#cbb9b6" opacity={0.5} />)}
        <path d="M1690 1000C1660 760 1650 420 1600 160" stroke="#cbb9b6" strokeWidth={9} fill="none" opacity={0.5} />
        <rect y={968} width={W} height={112} fill="url(#fl)" /><rect y={940} width={W} height={30} fill="#fffaf2" /><rect y={968} width={W} height={5} fill="#a98560" opacity={0.5} />
        <g clipPath="url(#wc)"><g transform="translate(150 62)" opacity={0.13}><Draw sh /></g></g>
        <Draw />
      </svg>
    </AbsoluteFill>
  );
};
