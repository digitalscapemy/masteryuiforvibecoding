import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Kurungan kaca dan emas berkubah kecil, berputar 1/8 pusingan (simetri 8 sisi). Unjuran dikira sendiri. */
const CX = 1290, N = 8;
type Q = {z: number; el: React.ReactNode};
const pr = (r: number, y: number, a: number): [number, number, number] => { const x = Math.cos(a) * r, z = Math.sin(a) * r, k = 1500 / (1500 - z); return [CX + x * k, 640 - (y - 60) * k + z * 0.24 * k, z]; };
const pts = (...p: [number, number, number][]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(' ');
const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, k)))).join(',')})`;
const gold = (k: number) => k < 0.5 ? mix([96, 58, 16], [212, 158, 66], k * 2) : mix([212, 158, 66], [255, 242, 190], k * 2 - 1);

export const K105MaqamCrystal: React.FC = () => {
  const t = useT(), rot = t / N * TAU, q: Q[] = [];
  const light = (a: number) => 0.5 + 0.5 * Math.cos(a - 2.25);
  const ring = (r0: number, y0: number, r1: number, y1: number, fill: (k: number, a: number) => string, key: string, o = 1) => {
    for (let i = 0; i < N; i++) { const a = rot + (i / N) * TAU, b = a + TAU / N, m = a + TAU / N / 2; const p = [pr(r0, y0, a), pr(r0, y0, b), pr(r1, y1, b), pr(r1, y1, a)];
      q.push({z: Math.sin(m) * Math.max(r0, r1) + (y0 + y1) * 0.001, el: <polygon key={key + i} points={pts(...p)} fill={fill(light(m), m)} opacity={o} stroke={fill(light(m) * 0.6, m)} strokeWidth={0.8} />}); }
  };
  const stone = (k: number) => mix([150, 138, 146], [255, 250, 240], k);
  // tapak marmar
  ring(330, -250, 330, -200, stone, 'a'); ring(330, -200, 285, -200, () => '#fbf3e6', 'b'); ring(280, -200, 280, -128, stone, 'c'); ring(280, -128, 214, -128, () => '#f6ead8', 'd');
  ring(224, -128, 224, -98, gold, 'e');
  // kaca dan jeriji
  for (let i = 0; i < N; i++) {
    const a = rot + (i / N) * TAU, b = a + TAU / N, m = (a + b) / 2, k = light(m), z = Math.sin(m) * 206;
    const g = (r: number, y0: number, y1: number, a0: number, a1: number) => pts(pr(r, y0, a0), pr(r, y0, a1), pr(r, y1, a1), pr(r, y1, a0));
    const glint = Math.max(0, Math.cos(m * 2 - 1.2)) ** 8;
    q.push({z: z + 1, el: <g key={`g${i}`}><polygon points={g(206, -98, 214, a, b)} fill={mix([92, 152, 176], [226, 246, 250], k)} opacity={0.24 + 0.42 * glint} />
      <polygon points={pts(pr(206, 214, a + 0.16), pr(206, 214, a + 0.34), pr(206, -98, a + 0.16), pr(206, -98, a + 0.06))} fill="#fff" opacity={0.2 + 0.4 * glint} />
      {[-20, 58, 136].map((y) => <polygon key={y} points={g(208, y, y + 6, a, b)} fill={gold(k)} />)}
      {[0.25, 0.5, 0.75].map((u) => <polygon key={u} points={g(208, -98, 214, a + (u - 0.012) * (b - a), a + (u + 0.012) * (b - a))} fill={gold(k * 0.9)} />)}
      {[0.25, 0.5, 0.75].map((u) => [-20, 58, 136].map((y) => { const p = pr(209, y + 3, a + u * (b - a)); return <circle key={`${u}${y}`} cx={p[0]} cy={p[1]} r={6} fill={gold(k + 0.2)} />; }))}
    </g>});
    const c0 = pr(216, -98, a), c1 = pr(216, 220, a), ck = light(a);
    q.push({z: Math.sin(a) * 222, el: <g key={`p${i}`}><path d={`M${c0[0]} ${c0[1]}L${c1[0]} ${c1[1]}`} stroke={gold(ck * 0.6)} strokeWidth={19} /><path d={`M${c0[0] - 3} ${c0[1]}L${c1[0] - 3} ${c1[1]}`} stroke={gold(ck + 0.25)} strokeWidth={6} /></g>});
  }
  ring(236, 214, 236, 246, gold, 'h'); ring(236, 246, 200, 258, (k) => gold(k + 0.2), 'i'); ring(200, 258, 200, 280, gold, 'j');
  // kubah kecil bergelang
  const dome = Array.from({length: 9}, (_, i) => { const u = i / 8; return [196 * Math.cos(u * 1.5) * (1 + 0.1 * Math.sin(u * 3)), 280 + 176 * Math.sin(u * 1.5)]; });
  const dn: React.ReactNode[] = [];
  for (let j = 0; j < 8; j++) for (let i = 0; i < 24; i++) { const a = rot + (i / 24) * TAU, b = a + TAU / 24, m = (a + b) / 2; if (Math.sin(m) < -0.35) continue; const rib = i % 3 === 1 ? 0.2 : 0; dn.push(<polygon key={`${j}-${i}`} points={pts(pr(dome[j][0], dome[j][1], a), pr(dome[j][0], dome[j][1], b), pr(dome[j + 1][0], dome[j + 1][1], b), pr(dome[j + 1][0], dome[j + 1][1], a))} fill={gold(light(m) * 0.85 + rib + j * 0.02)} stroke={gold(light(m) * 0.5)} strokeWidth={0.7} />); }
  q.sort((a, b) => a.z - b.z);
  const back = q.filter((v) => v.z < 0), front = q.filter((v) => v.z >= 0), top = pr(0, 456, 0);
  return (
    <AbsoluteFill style={{background: '#e9dccb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          <linearGradient id="k5bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fbf2e4" /><stop offset="0.55" stopColor="#ecd9c1" /><stop offset="1" stopColor="#cba98a" /></linearGradient>
          <linearGradient id="k5fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dcc2a6" /><stop offset="1" stopColor="#f7ead9" /></linearGradient>
          <radialGradient id="k5sh"><stop offset="0" stopColor="#5a3b28" stopOpacity="0.6" /><stop offset="1" stopColor="#5a3b28" stopOpacity="0" /></radialGradient>
          <radialGradient id="k5gl"><stop offset="0" stopColor="#fff6d8" stopOpacity="0.95" /><stop offset="1" stopColor="#fff0c0" stopOpacity="0" /></radialGradient>
          <linearGradient id="k5ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0.5" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#k5bg)" />
        {/* gerbang latar lembut */}
        {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${130 + i * 560} 820)`} opacity={0.5}><path d="M-230 0V-420C-230 -640 -90 -700 0 -790C90 -700 230 -640 230 -420V0H170V-410C170 -590 60 -640 0 -700C-60 -640 -170 -590 -170 -410V0Z" fill="#d8bd9f" /><path d="M-170 0V-410C-170 -590 -60 -640 0 -700C60 -640 170 -590 170 -410V0Z" fill="#fff8ec" opacity={0.6} /></g>)}
        <rect y={812} width={W} height={H - 812} fill="url(#k5fl)" />
        {Array.from({length: 15}, (_, i) => <path key={i} d={`M${CX + (i - 7) * 150} 812L${CX + (i - 7) * 420} 1080`} stroke="#b99775" strokeWidth={2} opacity={0.4} />)}
        {[850, 912, 1000].map((y) => <path key={y} d={`M0 ${y}H${W}`} stroke="#b99775" strokeWidth={2} opacity={0.4} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M${250 + i * 330 + 40 * wave(t, 1, i * 0.3)} 0h150l420 ${H}h-300Z`} fill="url(#k5ray)" opacity={0.34 + 0.14 * wave(t, 1, i * 0.33)} />)}
        <ellipse cx={CX + 90} cy={948} rx={520} ry={74} fill="url(#k5sh)" />
        {back.map((v) => v.el)}
        <ellipse cx={CX} cy={600} rx={150} ry={190} fill="url(#k5gl)" opacity={0.6 + 0.18 * wave(t, 2)} />
        <g><path d={`M${CX - 80} 720L${CX - 66} 640H${CX + 66}L${CX + 80} 720Z`} fill="#8a6a50" /><path d={`M${CX - 66} 640L${CX - 48} 618H${CX + 48}L${CX + 66} 640Z`} fill="#dcb98f" /><path d={`M${CX - 80} 720L${CX - 66} 640H${CX - 20}L${CX - 24} 720Z`} fill="#b3906c" /></g>
        {front.map((v) => v.el)}
        {dn}
        <path d={`M${top[0] - 7} ${top[1] + 6}V${top[1] - 34}H${top[0] + 7}V${top[1] + 6}Z`} fill="#c8923b" /><circle cx={top[0]} cy={top[1] - 44} r={17} fill="#c08a34" /><circle cx={top[0] - 4} cy={top[1] - 50} r={6} fill="#fff2c4" /><path d={`M${top[0] - 6} ${top[1] - 58}L${top[0]} ${top[1] - 108}L${top[0] + 6} ${top[1] - 58}Z`} fill="#e3b357" />
        {Array.from({length: 7}, (_, i) => { const s = Math.max(0, wave(t, 2, i * 0.29)) ** 6 * 26, x = CX + [-190, 150, -60, 210, 30, -120, 96][i], y = [300, 330, 210, 620, 420, 520, 690][i]; return <path key={i} transform={`translate(${x} ${y})`} d={`M0 ${-s}L${s * 0.14} ${-s * 0.14}L${s} 0L${s * 0.14} ${s * 0.14}L0 ${s}L${-s * 0.14} ${s * 0.14}L${-s} 0L${-s * 0.14} ${-s * 0.14}Z`} fill="#fffdf0" />; })}
      </svg>
    </AbsoluteFill>
  );
};
