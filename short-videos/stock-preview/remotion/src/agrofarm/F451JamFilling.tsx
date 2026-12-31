import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Isometrik: jem strawberi diisi ke dalam balang, kemudian penutup ditekan. Sawat bergerak 4 langkah satu loop. */
const P = (x: number, y: number, z = 0): [number, number] => [900 + (x - y) * 0.866, 655 + (x + y) * 0.5 - z];
const pt = (...a: [number, number, number?][]) => a.map(([x, y, z]) => P(x, y, z).map((v) => v.toFixed(1)).join(' ')).join('L');
const Box: React.FC<{x: number; y: number; z?: number; a: number; b: number; h: number; c: [string, string, string]}> = ({x, y, z = 0, a, b, h, c}) => (
  <g><path d={`M${pt([x, y, z + h], [x + a, y, z + h], [x + a, y + b, z + h], [x, y + b, z + h])}Z`} fill={c[0]} />
    <path d={`M${pt([x, y + b, z], [x + a, y + b, z], [x + a, y + b, z + h], [x, y + b, z + h])}Z`} fill={c[1]} />
    <path d={`M${pt([x + a, y, z], [x + a, y + b, z], [x + a, y + b, z + h], [x + a, y, z + h])}Z`} fill={c[2]} /></g>
);
const K = 1.2247, V = 0.7071;
const Cyl: React.FC<{x: number; y: number; z: number; r: number; h: number; side: string; top: string; o?: number}> = ({x, y, z, r, h, side, top, o = 1}) => {
  const [a, b] = P(x, y, z), rx = r * K, ry = r * V;
  return <g opacity={o}><path d={`M${a - rx} ${b - h}V${b}A${rx} ${ry} 0 0 0 ${a + rx} ${b}V${b - h}Z`} fill={side} /><ellipse cx={a} cy={b - h} rx={rx} ry={ry} fill={top} /></g>;
};
const D = 190, ST = 4, FILL = 0, CAP = 380;
const sm = (v: number) => { const x = Math.min(1, Math.max(0, v)); return x * x * (3 - 2 * x); };

const Jar: React.FC<{x: number; fill: number; cap: number}> = ({x, fill, cap}) => {
  const [a, b] = P(x, 0, 60);
  return (
    <g>
      <ellipse cx={a + 16} cy={b + 8} rx={66} ry={34} fill="#0d4a4c" opacity={0.28} />
      <Cyl x={x} y={0} z={60} r={46} h={112} side="url(#glass)" top="#e9fbf6" o={0.5} />
      {fill > 0.01 && <Cyl x={x} y={0} z={64} r={42} h={98 * fill} side="url(#jam)" top="#ff6b7f" />}
      {fill > 0.3 && [[-20, 26, 5], [12, 44, 6], [26, 18, 4], [-6, 66, 5], [-30, 58, 4]].filter((s) => s[1] < 92 * fill).map((s, i) => <ellipse key={i} cx={a + s[0]} cy={b - s[1] + 14} rx={s[2]} ry={s[2] * 1.4} fill="#ffd27a" opacity={0.75} />)}
      <Cyl x={x} y={0} z={172} r={38} h={16} side="url(#glass)" top="#dff5ef" o={0.65} />
      <path d={`M${a - 46} ${b - 100}V${b - 8}`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.6} />
      <path d={`M${a - 24} ${b - 66}a40 18 0 0 0 66 -6v44a40 18 0 0 1 -66 6z`} fill="#fff6df" /><path d={`M${a + 8} ${b - 36}c-14 -12 -4 -26 2 -16c8 -10 16 4 -2 16z`} fill="#e5394f" />
      {cap >= 0 && <g><Cyl x={x} y={0} z={184 + cap} r={44} h={18} side="url(#lid)" top="#ffd76b" /><ellipse cx={P(x, 0, 202 + cap)[0]} cy={P(x, 0, 202 + cap)[1]} rx={38} ry={21} fill="none" stroke="#d99a2b" strokeWidth={3} /></g>}
    </g>
  );
};
const Berry: React.FC<{x: number; y: number; s: number; a: number}> = ({x, y, s, a}) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d="M0 26C-26 8 -26 -18 0 -16C26 -18 26 8 0 26Z" fill="#e5394f" /><path d="M-14 -12C-20 0 -12 12 -4 18C-10 6 -12 -4 -14 -12Z" fill="#ff8a90" />
    {[[-8, -4], [6, -6], [0, 6], [10, 4], [-9, 8]].map((p, i) => <ellipse key={i} cx={p[0]} cy={p[1]} rx={1.6} ry={2.4} fill="#ffd98a" />)}<path d="M0 -14L-15 -18L-6 -22L0 -30L6 -22L15 -18Z" fill="#3f9b57" /></g>
);
const BERRIES = (() => { const r = mulberry32(9); return Array.from({length: 40}, (_, i) => ({u: (i % 8) / 7, v: Math.floor(i / 8) / 4, a: r() * 90 - 45, s: 0.85 + r() * 0.3, j: r() * 10})); })();

export const F451JamFilling: React.FC = () => {
  const t = useT(), st = (t * ST) % 1, mv = sm((st - 0.62) / 0.38), dw = st / 0.62;
  const jars = Array.from({length: 13}, (_, i) => -1140 + i * D).map((x) => {
    const f = x < FILL - 1 ? 0 : x < FILL + 1 ? sm((dw - 0.12) / 0.7) : 1, c = x < CAP - 1 ? -1 : x < CAP + 1 ? (dw > 0.5 ? 0 : -1) : 0;
    return {x: x + mv * D, f, c};
  });
  const pour = dw < 1 ? sm(dw / 0.12) * (1 - sm((dw - 0.82) / 0.12)) : 0, press = dw < 1 ? sm((dw - 0.15) / 0.35) * (1 - sm((dw - 0.7) / 0.25)) : 0;
  const steel: [string, string, string] = ['#f4fbf8', '#b9d8d4', '#8bbab8'];
  const n0 = P(FILL, 0, 250), lvl = 0.72 - 0.05 * (dw < 1 ? sm((dw - 0.12) / 0.7) : 1 - mv);
  return (
    <AbsoluteFill style={{background: '#7fcac3'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#a8e0d5" /><stop offset="1" stopColor="#5db3b0" /></linearGradient>
          <linearGradient id="glass"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="0.5" stopColor="#d6f3ee" stopOpacity="0.45" /><stop offset="1" stopColor="#8fc9c6" stopOpacity="0.9" /></linearGradient>
          <linearGradient id="jam"><stop offset="0" stopColor="#ff5a70" /><stop offset="0.55" stopColor="#d4213f" /><stop offset="1" stopColor="#8e1230" /></linearGradient>
          <linearGradient id="lid"><stop offset="0" stopColor="#ffe08a" /><stop offset="1" stopColor="#c4801f" /></linearGradient>
          <linearGradient id="st"><stop offset="0" stopColor="#ffffff" /><stop offset="0.45" stopColor="#cfe4e1" /><stop offset="1" stopColor="#7fa9aa" /></linearGradient>
          <linearGradient id="cu"><stop offset="0" stopColor="#ffd0a8" /><stop offset="0.5" stopColor="#e58a5b" /><stop offset="1" stopColor="#a24a35" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#bg)" />
        {Array.from({length: 26}, (_, i) => <path key={i} d={`M${pt([-1500 + i * 130, -1500], [-1500 + i * 130, 1500])}M${pt([-1500, -1500 + i * 130], [1700, -1500 + i * 130])}`} stroke="#fff" strokeWidth={2} opacity={0.16} />)}
        <path d={`M${pt([-1300, 110], [1500, 110], [1500, 230], [-1300, 230])}Z`} fill="#0d5557" opacity={0.2} />
        {/* gantri belakang */}
        {[FILL - 95, FILL + 75, CAP - 85, CAP + 65].map((x) => <Box key={x} x={x} y={-130} a={20} b={20} h={x < 200 ? 300 : 400} c={steel} />)}
        {/* sawat */}
        <Box x={-1300} y={-90} a={2800} b={180} h={34} c={['#f7fbf2', '#e98d8f', '#c96b76']} />
        <Box x={-1300} y={-72} z={34} a={2800} b={144} h={22} c={['#37595f', '#29454b', '#1d343a']} />
        {Array.from({length: 48}, (_, i) => { const x = -1300 + ((i * 2 * D) / 6) + ((mv * D) % (D / 3)); return <path key={i} d={`M${pt([x, -72, 56], [x, 72, 56])}`} stroke="#5b8288" strokeWidth={3} />; })}
        {Array.from({length: 15}, (_, i) => <g key={i}><ellipse cx={P(-1250 + i * D, 90, 17)[0]} cy={P(-1250 + i * D, 90, 17)[1]} rx={9} ry={11} fill="#fff3dc" /></g>)}
        {jars.map((j, i) => <React.Fragment key={i}>
          {Math.abs(j.x - FILL) < 1 && pour > 0.02 && null}
          <Jar x={j.x} fill={j.f} cap={j.c} />
          {Math.abs(j.x - FILL) < 1 && pour > 0.02 && <g><path d={`M${n0[0] - 11 * pour} ${n0[1] + 4}C${n0[0] - 9 * pour} ${n0[1] + 60} ${n0[0] - 8} ${n0[1] + 100} ${n0[0] - 10 * pour} ${P(FILL, 0, 66 + 98 * j.f)[1]}H${n0[0] + 10 * pour}C${n0[0] + 8} ${n0[1] + 90} ${n0[0] + 10 * pour} ${n0[1] + 50} ${n0[0] + 11 * pour} ${n0[1] + 4}Z`} fill="#dc2745" /><path d={`M${n0[0] - 4} ${n0[1] + 6}V${P(FILL, 0, 70 + 98 * j.f)[1]}`} stroke="#ff9aa2" strokeWidth={4} opacity={pour} /></g>}
        </React.Fragment>)}
        {/* tangki jem */}
        <Cyl x={FILL} y={0} z={250} r={14} h={60} side="url(#st)" top="#fff" />
        <Box x={FILL - 110} y={-140} z={300} a={220} b={280} h={26} c={steel} />
        {[FILL - 95, FILL + 75].map((x) => <Box key={x} x={x} y={105} a={20} b={20} h={300} c={steel} />)}
        <Cyl x={FILL} y={0} z={326} r={104} h={190} side="url(#cu)" top="#f3c09a" />
        <ellipse cx={P(FILL, 0, 516)[0]} cy={P(FILL, 0, 516)[1]} rx={114} ry={65} fill="#7c1730" />
        <g><clipPath id="tk"><ellipse cx={P(FILL, 0, 516)[0]} cy={P(FILL, 0, 516)[1]} rx={114} ry={65} /></clipPath><g clipPath="url(#tk)"><ellipse cx={P(FILL, 0, 516)[0]} cy={P(FILL, 0, 516)[1] + 30 * (1 - lvl)} rx={112} ry={62} fill="#e02b49" />
          {[0, 1, 2].map((i) => <ellipse key={i} cx={P(FILL, 0, 516)[0]} cy={P(FILL, 0, 516)[1] + 9} rx={92 - i * 28} ry={50 - i * 15} fill="none" stroke="#ff8492" strokeWidth={6} strokeLinecap="round" strokeDasharray="90 60" pathLength={300} strokeDashoffset={-t * 300 * (i + 1)} opacity={0.8} />)}
          {BERRIES.slice(0, 5).map((b, i) => { const a = TAU * (t + i / 5); return <Berry key={i} x={P(FILL, 0, 516)[0] + Math.cos(a) * 66} y={P(FILL, 0, 516)[1] + 10 + Math.sin(a) * 34} s={0.7} a={b.a + 20 * wave(t, 2, i / 5)} />; })}</g></g>
        {[0.25, 0.6].map((k) => <path key={k} d={`M${P(FILL, 0, 326)[0] - 127} ${P(FILL, 0, 326)[1] - 190 * k}a127 73.5 0 0 0 254 0`} stroke="#8d3c2d" strokeWidth={5} fill="none" opacity={0.7} />)}
        <path d={`M${P(FILL, 0, 340)[0] - 92} ${P(FILL, 0, 340)[1] - 110}v120`} stroke="#fff1e2" strokeWidth={13} strokeLinecap="round" opacity={0.55} />
        {/* penekan penutup */}
        <Cyl x={CAP} y={0} z={362 - 150 * press} r={13} h={120 + 150 * press} side="url(#st)" top="#fff" />
        {(dw < 0.5 || st > 0.62) && <Cyl x={CAP} y={0} z={336 - 150 * press} r={44 * (dw < 0.5 ? 1 : sm((st - 0.62) / 0.12))} h={18} side="url(#lid)" top="#ffd76b" />}
        <Cyl x={CAP} y={0} z={354 - 150 * press} r={46} h={22} side="url(#st)" top="#f7fffc" />
        <Box x={CAP - 100} y={-140} z={400} a={200} b={280} h={26} c={['#ffe9b8', '#f2b95a', '#d8943a']} />
        {[CAP - 85, CAP + 65].map((x) => <Box key={x} x={x} y={105} a={20} b={20} h={400} c={steel} />)}
        <Box x={CAP - 60} y={-60} z={426} a={120} b={120} h={90} c={['#fff6df', '#f5cf83', '#dba552']} />
        <circle cx={P(CAP, 60, 470)[0]} cy={P(CAP, 60, 470)[1]} r={9} fill={press > 0.5 ? '#57e08a' : '#ff6b6b'} />
        {/* kotak strawberi */}
        {[[-640, 330], [-300, 430]].map(([x, y], k) => <g key={k}><path d={`M${pt([x + 20, y + 170], [x + 300, y + 170], [x + 300, y + 250], [x + 20, y + 250])}Z`} fill="#0d5557" opacity={0.18} /><Box x={x} y={y} a={270} b={180} h={64} c={['#a8623c', '#e0a469', '#c07f4a']} />
          <path d={`M${pt([x, y + 180, 32], [x + 270, y + 180, 32], [x + 270, y, 32])}`} stroke="#9c5f36" strokeWidth={6} fill="none" />
          {BERRIES.map((b, i) => { const q = P(x + 24 + b.u * 222, y + 24 + b.v * 132, 74 + b.j); return <Berry key={i} x={q[0]} y={q[1]} s={b.s * 1.05} a={b.a} />; })}</g>)}
      </svg>
    </AbsoluteFill>
  );
};
