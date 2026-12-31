import {H, TAU, useT, W, wave} from '../lib';

const C = ['#e2503c', '#f08a2c', '#f5bd3a', '#8fb84a', '#2f9a6e', '#2aa6b0', '#2f74c9', '#5a4fc0', '#9a4fb8', '#d9508f'], N = 20, RX = 1010, RY = 590;
export const K378ThreadsUnite: React.FC = () => {
  const t = useT();
  // benang bebas dari kiri menuju gelang
  const free = (i: number) => { const v = (i / (N - 1)) * 2 - 1; return 'M' + Array.from({length: 60}, (_, k) => { const u = k / 59, x = -40 + u * (RX + 40), e = Math.pow(1 - u, 1.25), y = RY + v * (30 + 560 * e) + wave(t, 1, i * 0.13 - u * 1.4) * 58 * Math.sin(u * Math.PI) * (0.4 + e) + wave(t, 2, i * 0.29 - u * 2) * 16 * (1 - u); return `${x.toFixed(1)} ${y.toFixed(1)}`; }).join('L'); };
  // tali: 5 lembar berpilin, fasa bergerak supaya tali nampak ditarik keluar
  const rope = 5, seg: {z: number; d: string; c: string}[] = [], K = 96, L = W + 60 - RX;
  for (let s = 0; s < rope; s++) for (let k = 0; k < K; k++) { const f = (u: number) => { const x = RX + u * L, ph = TAU * (u * 3.6 + s / rope - t * 4), sag = Math.sin(u * 2.6) * 26 + wave(t, 1, u) * 7; return [x, RY + Math.sin(ph) * 40 - sag, Math.cos(ph)] as const; }, a = f(k / K), b = f((k + 1.25) / K); seg.push({z: a[2], d: `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`, c: C[s * 2]}); }
  seg.sort((a, b) => a.z - b.z);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs><linearGradient id="k378b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fdf8ec" /><stop offset="1" stopColor="#efe2c9" /></linearGradient><linearGradient id="k378g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#8a6320" /><stop offset="0.4" stopColor="#ffe9ad" /><stop offset="1" stopColor="#a67828" /></linearGradient></defs>
      <rect width={W} height={H} fill="url(#k378b)" />{Array.from({length: 9}, (_, i) => <circle key={i} cx={RX} cy={RY} r={150 + i * 130} fill="none" stroke="#d9c7a0" strokeOpacity={0.35} strokeWidth={2.5} strokeDasharray="3 15" />)}
      <path d={`M${RX} ${RY - 76}A34 76 0 0 1 ${RX} ${RY + 76}`} stroke="#8a6320" strokeWidth={30} fill="none" />
      {Array.from({length: N}, (_, i) => { const d = free(i), c = C[(i * 3) % 10]; return <g key={i}><path d={d} transform="translate(7 15)" stroke="#8a744a" strokeOpacity={0.15} strokeWidth={12} fill="none" /><path d={d} stroke={c} strokeWidth={12} fill="none" /><path d={d} transform="translate(-1 -3)" stroke="#fff" strokeOpacity={0.45} strokeWidth={3} fill="none" /><path d={d} stroke="#000" strokeOpacity={0.16} strokeWidth={12} fill="none" pathLength={1200} strokeDasharray="3 12" strokeDashoffset={-t * 15 * 12} /></g>; })}
      <path d={`M${RX} ${RY + 60}Q1400 ${RY + 40} 1980 ${RY + 60}`} stroke="#8a744a" strokeOpacity={0.2} strokeWidth={60} fill="none" />
      {seg.map((s, i) => <path key={i} d={s.d} stroke={s.c} strokeWidth={44} strokeLinecap="round" style={{filter: undefined}} strokeOpacity={1} />)}
      {seg.filter((s) => s.z > 0.2).map((s, i) => <path key={i} d={s.d} transform="translate(-2 -9)" stroke="#fff" strokeOpacity={(s.z - 0.2) * 0.42} strokeWidth={9} strokeLinecap="round" />)}{seg.filter((s) => s.z < 0.1).map((s, i) => <path key={i} d={s.d} stroke="#2a1a10" strokeOpacity={0} strokeWidth={44} />)}
      <path d={`M${RX} ${RY - 76}A34 76 0 0 0 ${RX} ${RY + 76}`} stroke="url(#k378g)" strokeWidth={34} fill="none" /><path d={`M${RX} ${RY - 76}A34 76 0 0 0 ${RX} ${RY + 76}`} stroke="#8a6320" strokeOpacity={0.4} strokeWidth={34} strokeDasharray="4 20" fill="none" />
      <g transform={`translate(${RX} ${RY - 128})`}><path d="M0 44V8" stroke="#a67828" strokeWidth={14} /><circle r={22} fill="none" stroke="url(#k378g)" strokeWidth={12} /></g>
    </svg>
  );
};
