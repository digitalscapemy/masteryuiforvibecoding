import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

/** Isometrik: sampul di atas tali sawat melalui gerbang pengimbas; yang palsu ditolak ke longkang tepi. */
const P = (x: number, y: number, z = 0): [number, number] => [930 + (x - y) * 0.866, 530 + (x + y) * 0.5 - z];
const poly = (...p: number[][]) => p.map((q) => P(q[0], q[1], q[2] ?? 0).map((v) => v.toFixed(1)).join(',')).join(' ');
const Box: React.FC<{x: number; y: number; z: number; w: number; d: number; h: number; c: [string, string, string]; o?: number}> = ({x, y, z, w, d, h, c, o = 1}) => (
  <g opacity={o}><polygon points={poly([x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[1]} /><polygon points={poly([x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h])} fill={c[2]} />
    <polygon points={poly([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={c[0]} /></g>
);
const Mail: React.FC<{x: number; y: number; z: number; bad: boolean; tip?: number}> = ({x, y, z, bad, tip = 0}) => {
  const w = 128, d = 92, zz = (yy: number) => z + (yy - y) * -tip, m = bad ? ['#ff6b5e', '#d53d36', '#b02a2a', '#ffd9d2'] : ['#ffffff', '#cfe4dd', '#b2d1c7', '#7fb8a8'];
  return (
    <g><polygon points={poly([x, y + d, zz(y + d)], [x + w, y + d, zz(y + d)], [x + w, y + d, zz(y + d) + 13], [x, y + d, zz(y + d) + 13])} fill={m[1]} /><polygon points={poly([x + w, y, zz(y)], [x + w, y + d, zz(y + d)], [x + w, y + d, zz(y + d) + 13], [x + w, y, zz(y) + 13])} fill={m[2]} />
      <polygon points={poly([x, y, zz(y) + 13], [x + w, y, zz(y) + 13], [x + w, y + d, zz(y + d) + 13], [x, y + d, zz(y + d) + 13])} fill={m[0]} />
      <polyline points={poly([x, y, zz(y) + 13], [x + w / 2, y + d * 0.55, zz(y + d * 0.55) + 13], [x + w, y, zz(y) + 13])} fill="none" stroke={m[3]} strokeWidth={5} strokeLinejoin="round" /></g>
  );
};
const N = 15, STEP = 220, X0 = -1500, GATE = 0, KICK = 330;

export const Y106MailSorter: React.FC = () => {
  const t = useT();
  const mails = Array.from({length: N}, (_, i) => { const x = X0 + (((i + t * 3) % N) * STEP); return {x, bad: i % 3 === 1}; }).sort((a, b) => a.x - b.x);
  const kick = Math.max(0, ...mails.filter((m) => m.bad).map((m) => Math.exp(-(((m.x - KICK - 20) / 46) ** 2))));
  const alarm = Math.max(0, ...mails.filter((m) => m.bad).map((m) => Math.exp(-(((m.x - GATE + 60) / 90) ** 2))));
  const draw = (m: {x: number; bad: boolean}, i: number) => {
    if (!m.bad || m.x < KICK) return <Mail key={i} x={m.x} y={-46} z={62} bad={m.bad} />;
    const u = Math.min(1, (m.x - KICK) / 400), y = -46 + Math.min(1, u * 1.5) * 330 + Math.max(0, u - 0.66) * 330;
    const fall = Math.max(0, y - 90) * 0.62;
    return u >= 1 ? null : <Mail key={i} x={KICK} y={y} z={62 - fall} bad tip={y > 70 ? 0.55 : 0} />;
  };
  return (
    <AbsoluteFill style={{background: '#a9e2d0'}}>
      <svg viewBox="-120 0 2200 1237.5" width={W} height={H}>
        <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c8f2e2" /><stop offset="1" stopColor="#7fcdb8" /></linearGradient>
          <linearGradient id="bm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={alarm > 0.3 ? '#ff5b4d' : '#2ee6b0'} stopOpacity=".15" /><stop offset="1" stopColor={alarm > 0.3 ? '#ff5b4d' : '#2ee6b0'} stopOpacity=".7" /></linearGradient></defs>
        <rect x={-200} width={2600} height={1300} fill="url(#bg)" />
        {Array.from({length: 13}, (_, i) => <g key={i} stroke="#fff" strokeWidth={2.5} opacity={0.26}><path d={`M${P(-1500 + i * 260, -1500).join(' ')}L${P(-1500 + i * 260, 1800).join(' ')}`} /><path d={`M${P(-1900, -1300 + i * 260).join(' ')}L${P(2000, -1300 + i * 260).join(' ')}`} /></g>)}
        <polygon points={poly([-1300, -70, -110], [1300, -70, -110], [1300, 210, -110], [-1300, 210, -110])} fill="#3f8f7c" opacity={0.35} />
        {/* kaki + sawat */}
        {[-900, -540, -180, 180, 540, 900].map((x) => <Box key={x} x={x} y={70} z={-110} w={36} d={30} h={130} c={['#2f6f63', '#2a6459', '#1f4c44']} />)}
        <Box x={-1400} y={-90} z={20} w={2800} d={190} h={34} c={['#2d4a55', '#f7c948', '#d9a521']} />
        <polygon points={poly([-1400, -72, 56], [1400, -72, 56], [1400, 82, 56], [-1400, 82, 56])} fill="#39606e" />
        {Array.from({length: 40}, (_, i) => { const x = -1400 + ((i * 73.333 + t * 660) % (40 * 73.333)); return <path key={i} d={`M${P(x, -72, 56).join(' ')}L${P(x, 82, 56).join(' ')}`} stroke="#4d7d8c" strokeWidth={5} opacity={x < 1390 ? 1 : 0} />; })}
        {/* penolak */}
        <Box x={KICK + 20} y={-330} z={-110} w={90} d={130} h={250} c={['#fdfdf8', '#d5e8e0', '#b7d4c9']} />
        <Box x={KICK + 42} y={-200} z={78} w={44} d={90 + kick * 120} h={24} c={['#9ab8c4', '#7898a5', '#5f7f8c']} /><Box x={KICK + 4} y={-112 + kick * 120} z={62} w={120} d={22} h={56} c={['#ffd95e', '#f7c948', '#d9a521']} />
        {mails.filter((m) => m.x < GATE + 10).map(draw)}
        {/* gerbang */}
        <Box x={GATE - 50} y={-190} z={-110} w={130} d={84} h={410} c={['#fdfdf8', '#d5e8e0', '#b7d4c9']} />
        <polygon points={poly([GATE + 14, -106, 58], [GATE + 14, 118, 58], [GATE + 14, 118, 300], [GATE + 14, -106, 300])} fill="url(#bm)" opacity={0.85} />
        <path d={`M${P(GATE + 14, -96, 70 + 190 * (0.5 + 0.5 * wave(t, 6))).join(' ')}L${P(GATE + 14, 112, 70 + 190 * (0.5 + 0.5 * wave(t, 6))).join(' ')}`} stroke="#fff" strokeWidth={6} opacity={0.9} />
        <Box x={GATE - 50} y={118} z={-110} w={130} d={84} h={410} c={['#fdfdf8', '#d5e8e0', '#b7d4c9']} /><Box x={GATE - 60} y={-200} z={300} w={150} d={412} h={70} c={['#ffffff', '#ef5b4f', '#c94238']} />
        {[0, 1, 2].map((i) => <polygon key={i} points={poly([GATE - 20 + i * 34, 202, 40 + 0], [GATE + 2 + i * 34, 202, 40], [GATE + 2 + i * 34, 202, 40 + 60 + 70 * (0.5 + 0.5 * wave(t, 3 + i, i * 0.3))], [GATE - 20 + i * 34, 202, 40 + 60 + 70 * (0.5 + 0.5 * wave(t, 3 + i, i * 0.3))])} fill={['#2ec4a0', '#f7c948', '#ef5b4f'][i]} />)}
        <Box x={GATE - 10} y={-20} z={370} w={50} d={50} h={26} c={['#39606e', '#2d4a55', '#22383f']} />
        <ellipse cx={P(GATE + 15, 5, 416)[0]} cy={P(GATE + 15, 5, 416)[1]} rx={34} ry={38} fill={alarm > 0.3 ? '#ff4d3d' : '#35d9a8'} /><ellipse cx={P(GATE + 15, 5, 416)[0] - 10} cy={P(GATE + 15, 5, 416)[1] - 14} rx={8} ry={12} fill="#fff" opacity={0.8} />
        {[1, 2].map((k) => <ellipse key={k} cx={P(GATE + 15, 5, 416)[0]} cy={P(GATE + 15, 5, 416)[1]} rx={34 + k * 34 * alarm} ry={38 + k * 34 * alarm} fill="none" stroke="#ff4d3d" strokeWidth={6} opacity={alarm * (0.8 - k * 0.25)} />)}
        {/* longkang + tong */}
        <Box x={KICK - 60} y={300} z={-150} w={260} d={230} h={26} c={['#6a2c33', '#8c3a40', '#6a2c33']} />
        {mails.filter((m) => m.x >= GATE + 10).map(draw)}
        <polygon points={poly([KICK - 60, 530, -150], [KICK + 200, 530, -150], [KICK + 200, 530, 10], [KICK - 60, 530, 10])} fill="#e0564b" /><polygon points={poly([KICK + 200, 300, -150], [KICK + 200, 530, -150], [KICK + 200, 530, 10], [KICK + 200, 300, 10])} fill="#b83d36" />
        <polyline points={poly([KICK - 60, 530, 10], [KICK + 200, 530, 10], [KICK + 200, 300, 10])} fill="none" stroke="#ffb3a8" strokeWidth={10} strokeLinejoin="round" />
        <g transform={`translate(${P(KICK + 70, 530, -70).join(' ')}) skewY(30)`}><path d="M0 -46L50 40H-50Z" fill="#fff" stroke="#fff" strokeWidth={14} strokeLinejoin="round" /><path d="M0 -20V12" stroke="#d53d36" strokeWidth={12} strokeLinecap="round" /><circle cy={29} r={7} fill="#d53d36" /></g>
      </svg>
    </AbsoluteFill>
  );
};
