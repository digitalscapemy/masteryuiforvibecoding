import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Skematik gudang automatik: gantri robot bergerak antara petak rak, menyedut kotak ubat dan meletak atas konveyor. */
const r = mulberry32(279), CW = 118, CH = 104, X0 = 110, Y0 = 96, NC = 10, NR = 7;
const BX = Array.from({length: NC * NR}, (_, i) => ({i, w: 60 + r() * 34, h: 42 + r() * 34, c: Math.floor(r() * 5), f: r() > 0.13, k: Math.floor(r() * 3)}));
const PC = ['#28c7e0', '#ff9f45', '#e8f1fa', '#5b8def', '#57d9a3'];
const JOB = [[2, 1], [7, 3], [4, 5], [8, 0]]; // empat ambilan setiap loop
JOB.forEach(([a, b]) => {BX[b * NC + a].f = true;});
const sm = (a: number, b: number, x: number) => {const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k);};
const cen = (c: number, q: number): [number, number] => [X0 + c * CW + CW / 2, Y0 + q * CH + CH / 2];
const DROP: [number, number] = [1420, 560];
const Pack: React.FC<{b: (typeof BX)[0]}> = ({b}) => <g><rect x={-b.w / 2} y={-b.h / 2} width={b.w} height={b.h} rx={6} fill={PC[b.c]} /><rect x={-b.w / 2} y={-b.h / 2} width={b.w} height={b.h * 0.26} rx={6} fill="#fff" opacity={0.35} />{b.k === 0 ? <path d="M-4 -11H4V-4H11V4H4V11H-4V4H-11V-4H-4Z" transform={`translate(0 ${b.h * 0.12})`} fill="#0d2240" opacity={0.75} /> : <path d={`M${-b.w * 0.3} ${b.h * 0.06}H${b.w * 0.2}M${-b.w * 0.3} ${b.h * 0.26}H${b.w * 0.05}`} stroke="#0d2240" strokeWidth={5} strokeLinecap="round" opacity={0.6} />}</g>;
export const D279RobotPicker: React.FC = () => {
  const t = useT(), T = (t + 0.09) % 1 * 4, j = Math.floor(T), f = T - j, [jc, jr] = JOB[j], b = BX[jr * NC + jc], [bx, by] = cen(jc, jr), pv: [number, number] = DROP;
  const go = sm(0.02, 0.32, f), bk = sm(0.46, 0.8, f), hx = pv[0] + (bx - pv[0]) * go * (1 - bk), hy = pv[1] + (by - pv[1]) * go * (1 - bk) - 0, grip = sm(0.32, 0.38, f) * (1 - sm(0.82, 0.88, f)), hold = f > 0.37 && f < 0.85;
  const beltOff = (idx: number) => {const d = (T - idx - 0.85 + 4) % 4; return d;};
  return (
    <AbsoluteFill style={{background: '#0b1a33'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#132a50" /><stop offset="1" stopColor="#081325" /></linearGradient><pattern id="g" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0V40" stroke="#2a4b80" strokeWidth={1} fill="none" opacity={0.4} /></pattern><linearGradient id="bm" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stopColor="#28e0ff" stopOpacity="0.7" /><stop offset="1" stopColor="#28e0ff" stopOpacity="0" /></linearGradient></defs>
        <rect width={W} height={H} fill="url(#bg)" /><rect width={W} height={H} fill="url(#g)" />
        <rect x={X0 - 22} y={Y0 - 22} width={NC * CW + 44} height={NR * CH + 44} rx={14} fill="#0a1730" stroke="#3a639f" strokeWidth={7} />
        {BX.map((q) => {
          const c = q.i % NC, w = Math.floor(q.i / NC), [x, y] = cen(c, w), ji = JOB.findIndex(([a, z]) => a === c && z === w), tgt = ji === j;
          let o = q.f ? 1 : 0; if (ji >= 0) {const d = (T - ji - 0.37 + 4) % 4; o = d < 2.6 ? 0 : sm(2.6, 3.1, d);}
          const act = tgt ? sm(0, 0.1, f) * (1 - sm(0.4, 0.5, f)) : 0;
          return <g key={q.i}><rect x={x - CW / 2 + 5} y={y - CH / 2 + 5} width={CW - 10} height={CH - 10} rx={7} fill={act ? '#1b5a7a' : '#122647'} stroke={act ? '#28e0ff' : '#24457a'} strokeWidth={act ? 6 : 2.5} />{o > 0.01 && <g transform={`translate(${x} ${y + (CH - 14 - q.h) / 2 - 4}) scale(${o})`}><Pack b={q} /></g>}{act > 0 && [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, z], i) => <path key={i} d={`M${x + a * (CW / 2 + 4)} ${y + z * (CH / 2 - 16)}V${y + z * (CH / 2 + 4)}H${x + a * (CW / 2 - 20)}`} stroke="#fff" strokeWidth={6} fill="none" opacity={act} />)}</g>;
        })}
        {/* rel gantri */}
        <rect x={60} y={40} width={1500} height={22} rx={11} fill="#3a639f" /><rect x={60} y={Y0 + NR * CH + 42} width={1500} height={22} rx={11} fill="#3a639f" />{Array.from({length: 38}, (_, i) => <rect key={i} x={76 + i * 39} y={47} width={18} height={8} rx={3} fill="#7fa5dc" opacity={0.6} />)}
        {/* konveyor keluar */}
        <rect x={1270} y={760} width={700} height={60} rx={30} fill="#22406e" /><path d="M1290 768H1960" stroke="#7fa5dc" strokeWidth={9} strokeDasharray="34 16" strokeDashoffset={-t * 50 * 24} />{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${1304 + i * 78} 794) rotate(${t * 360 * 8})`}><circle r={17} fill="#0a1730" stroke="#7fa5dc" strokeWidth={5} /><path d="M-10 0H10" stroke="#7fa5dc" strokeWidth={4} /></g>)}{[1380, 1700].map((x) => <rect key={x} x={x} y={820} width={26} height={200} fill="#22406e" />)}<path d="M0 1020H1920" stroke="#3a639f" strokeWidth={7} />
        {JOB.map(([a, z], i) => {const d = beltOff(i), q = BX[z * NC + a], fall = sm(0, 0.16, d), x = DROP[0] + Math.max(0, d - 0.16) * 430, y = DROP[1] + 40 + fall * (760 - q.h / 2 - DROP[1] - 40); return d < 1.6 && !(i === j && f < 0.85) ? <g key={i} transform={`translate(${x} ${y})`}><Pack b={q} /></g> : null;})}
        {/* gantri */}
        <rect x={hx - 17} y={44} width={34} height={Y0 + NR * CH + 16} rx={8} fill="#5b8def" /><rect x={hx - 17} y={44} width={11} height={Y0 + NR * CH + 16} rx={5} fill="#a8c4f7" />{[40, Y0 + NR * CH + 40].map((y) => <rect key={y} x={hx - 46} y={y - 6} width={92} height={36} rx={12} fill="#e8f1fa" />)}
        <g transform={`translate(${hx} ${hy})`}>
          <rect x={-58} y={-44} width={116} height={88} rx={18} fill="#e8f1fa" opacity={hold ? 0.96 : 1} /><rect x={-58} y={18} width={116} height={26} rx={12} fill="#b5c8de" /><circle cy={-14} r={18} fill="#0a1730" /><circle cy={-14} r={10} fill={grip > 0.5 ? '#57d9a3' : '#28e0ff'} /><path d={`M-52 ${-14}H-${52 + 60}`} stroke="url(#bm)" strokeWidth={0} />
          <g transform={`translate(0 44)`}><rect x={-9} y={0} width={18} height={18 + grip * 10} fill="#7fa5dc" />{[-1, 1].map((s) => <path key={s} d={`M${s * 8} ${10}H${s * (46 - grip * 8)}V${40}`} stroke="#ff9f45" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</g>
          {hold && <g transform="translate(0 84)"><Pack b={b} /></g>}
        </g>
        {f > 0.26 && f < 0.42 && [0, 1].map((k) => {const u = ((f - 0.26) / 0.16 + k * 0.5) % 1; return <circle key={k} cx={bx} cy={by} r={20 + u * 70} fill="none" stroke="#28e0ff" strokeWidth={6 * (1 - u)} />;})}
        {/* panel status di kanan */}
        <g transform="translate(1660 150)"><rect x={-60} y={-50} width={250} height={330} rx={20} fill="#0a1730" stroke="#3a639f" strokeWidth={5} />{[0, 1, 2, 3].map((i) => <g key={i}><rect x={-36} y={-20 + i * 48} width={26} height={26} rx={7} fill={PC[(i * 2 + 1) % 5]} /><rect x={6} y={-14 + i * 48} width={158} height={13} rx={6} fill="#1b3560" /><rect x={6} y={-14 + i * 48} width={158 * (0.45 + 0.35 * wave(t, 1 + (i % 2), i * 0.2))} height={13} rx={6} fill="#28e0ff" /></g>)}{JOB.map((_, i) => <circle key={i} cx={-20 + i * 56} cy={222} r={16} fill={i < j || (i === j && f > 0.85) ? '#57d9a3' : i === j ? '#ff9f45' : '#1b3560'} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
