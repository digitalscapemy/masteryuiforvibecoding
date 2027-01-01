import React from 'react';
import {mulberry32, TAU, useT, wave} from '../lib';
import {ez, fr, LG, lerp, mix, RG, Svg} from './N0401Kit';

/** Air pancut tiga dulang: tirai ais bertirus mencair, air mula melengkung turun dari setiap bibir, kemudian beku semula. */
const X = 1260, TR = [[330, 130, 250], [540, 235, 190], [760, 360, 200]];
const IC = TR.map(([, w, h], k) => { const r = mulberry32(k + 3); return Array.from({length: 17}, (_, i) => { const a = -1 + (i + 0.5) / 8.5; return {x: w * a, l: h * (0.35 + r() * 0.6) * (1 - 0.1 * Math.abs(a)), w: w / 9 * (0.8 + r() * 0.5), p: r()}; }); });
export const N0424FrozenFountain: React.FC = () => {
  const t = fr(useT() + 0.45), m = ez(t, 0.05, 0.32) * (1 - ez(t, 0.82, 0.98)), flow = ez(t, 0.16, 0.36) * (1 - ez(t, 0.78, 0.92));
  const bowl = (y: number, w: number, k: number) => <g key={k}><path d={`M${X - w} ${y}Q${X - w * 0.9} ${y + w * 0.34} ${X - 34} ${y + w * 0.4}H${X + 34}Q${X + w * 0.9} ${y + w * 0.34} ${X + w} ${y}Z`} fill="url(#st)" /><ellipse cx={X} cy={y} rx={w} ry={w * 0.13} fill="#d9d3c6" /><ellipse cx={X} cy={y + 2} rx={w * 0.92} ry={w * 0.1} fill={mix('#eaf6fc', '#4aa9c9', m)} /><path d={`M${X - w * 0.92} ${y + 4}A${w * 0.92} ${w * 0.1} 0 0 0 ${X + w * 0.92} ${y + 4}`} stroke="#fff" strokeWidth={4} fill="none" opacity={0.7} /></g>;
  return (
    <Svg bg="#b9d3df">
      <defs><LG i="sk" s={[mix('#9fb9c9', '#7cc4e4', m), mix('#dfe9ee', '#e6f4df', m)]} /><LG i="st" s={['#7d776b', '#cfc8b8@0.4', '#f0eadb@0.56', '#8a8375']} v={[0, 0, 1, 0]} /><LG i="ic" s={['#ffffff/0.95', '#bfe4f4/0.85@0.5', '#8cc6e2/0.6']} /><LG i="wt" s={['#eafaff/0.9', '#7fd0ea/0.55@0.5', '#cdf2fb/0.7']} /><LG i="gr" s={[mix('#eef4f6', '#8fca63', m), mix('#cfdfe6', '#4d9142', m)]} /><RG i="sh" s={['#2d4b55/0.5', '#2d4b55/0']} /><RG i="su" s={['#fff6cf/0.9', '#fff6cf/0']} /></defs>
      <rect width={1920} height={1080} fill="url(#sk)" /><circle cx={380} cy={160} r={460} fill="url(#su)" opacity={0.3 + 0.7 * m} />
      {[[120, 300], [420, 240], [760, 280], [1640, 290], [1860, 240]].map(([x, h], i) => <g key={i} transform={`translate(${x} 820)`}><rect x={-12} y={-130} width={24} height={150} fill="#6b5a4c" />{[[0, -h, 110], [-76, -h + 60, 80], [78, -h + 66, 84], [0, -h + 110, 90]].map(([a, b, r], k) => <circle key={k} cx={a + 3 * wave(t, 2, i * 0.2 + k * 0.1)} cy={b} r={r} fill={mix(['#e3eef3', '#d0e0e8', '#c4d7e0', '#d9e7ed'][k], ['#6fb35a', '#4f9a4a', '#5da552', '#438a42'][k], m)} />)}</g>)}
      <path d="M0 810Q480 770 960 800T1920 790V1080H0Z" fill="url(#gr)" /><path d="M700 1080Q900 880 1260 880T1830 1080Z" fill={mix('#dbe6ea', '#dccfae', m)} />
      <ellipse cx={X} cy={990} rx={600} ry={70} fill="url(#sh)" />
      <path d={`M${X - 500} 900V966Q${X} 1060 ${X + 500} 966V900Z`} fill="url(#st)" /><ellipse cx={X} cy={900} rx={500} ry={76} fill="#e6e0d2" /><ellipse cx={X} cy={902} rx={466} ry={64} fill={mix('#dff1f9', '#3b9cc0', m)} />
      {[0, 1, 2, 3, 4].map((i) => { const u = fr(t * 4 + i / 5); return <ellipse key={i} cx={X} cy={902} rx={120 + 330 * u} ry={16 + 46 * u} fill="none" stroke="#e6fbff" strokeWidth={5} opacity={flow * (1 - u)} />; })}{m < 0.9 && <path d={`M${X - 300} 890L${X - 120} 920L${X - 40} 886M${X + 80} 930L${X + 200} 896L${X + 340} 912`} stroke="#fff" strokeWidth={5} fill="none" opacity={1 - m} />}
      <path d={`M${X - 60} 900Q${X - 30} 800 ${X - 36} 700H${X + 36}Q${X + 30} 800 ${X + 60} 900Z`} fill="url(#st)" />
      {/* air/ais dari bawah ke atas */}
      {[2, 1, 0].map((k) => { const [y, w] = TR[k], yb = k === 2 ? 900 : TR[k + 1][0]; return <g key={k}>{k < 2 && <path d={`M${X - 30} ${yb + 6}Q${X - 18} ${(y + yb) / 2} ${X - 26} ${y + w * 0.36}H${X + 26}Q${X + 18} ${(y + yb) / 2} ${X + 30} ${yb + 6}Z`} fill="url(#st)" />}
        {flow > 0.01 && Array.from({length: 15}, (_, i) => { const a = -1 + (i + 0.5) / 7.5, x0 = X + w * 0.97 * a, x1 = X + w * 1.16 * a, yy = lerp(y + 6, yb + 4 * (1 - a * a), flow); return <g key={i}><path d={`M${x0} ${y + 2 + w * 0.12 * Math.sqrt(1 - a * a)}Q${x1} ${y + 20} ${lerp(x0, x1, flow)} ${yy}`} stroke="url(#wt)" strokeWidth={w / 9} fill="none" opacity={0.75 * flow} /><path d={`M${x0} ${y + 2 + w * 0.12 * Math.sqrt(1 - a * a)}Q${x1} ${y + 20} ${lerp(x0, x1, flow)} ${yy}`} stroke="#fff" strokeWidth={4} strokeDasharray="26 60" strokeDashoffset={-86 * 8 * t - i * 31} fill="none" opacity={0.85 * flow} /></g>; })}
        {bowl(y, w, k)}
        <g opacity={1 - ez(m, 0.55, 0.95)}>{IC[k].map((c, i) => { const yy = y + w * 0.11 * Math.sqrt(Math.max(0, 1 - (c.x / w) ** 2)), l = c.l * (1 - 0.8 * m); return <path key={i} d={`M${X + c.x - c.w / 2} ${yy - 6}Q${X + c.x - c.w * 0.2} ${yy + l * 0.5} ${X + c.x} ${yy + l}Q${X + c.x + c.w * 0.3} ${yy + l * 0.5} ${X + c.x + c.w / 2} ${yy - 6}Z`} fill="url(#ic)" stroke="#fff" strokeWidth={2} />; })}<path d={`M${X - w - 6} ${y - 2}Q${X} ${y - w * 0.3} ${X + w + 6} ${y - 2}Q${X} ${y + w * 0.3} ${X - w - 6} ${y - 2}Z`} fill="#fff" opacity={0.85} /></g></g>; })}
      <path d={`M${X - 26} 330Q${X - 40} 270 ${X} 214Q${X + 40} 270 ${X + 26} 330Z`} fill="url(#st)" />
      {flow > 0.01 && Array.from({length: 16}, (_, i) => { const a = (i - 7.5) / 7.5, h = 150 * flow; return <path key={i} d={`M${X} 220Q${X + a * 66} ${220 - h * 1.5} ${X + a * 112} ${322}`} stroke={i % 2 ? '#fff' : '#bfeaf6'} strokeWidth={6} fill="none" strokeDasharray="22 26" strokeDashoffset={-48 * 10 * t - i * 17} opacity={0.85 * flow} />; })}
      <path d={`M${X - 20} 250Q${X - 6} ${180 - 20 * (1 - m)} ${X} 140Q${X + 8} ${180 - 20 * (1 - m)} ${X + 22} 250Z`} fill="url(#ic)" stroke="#fff" strokeWidth={2} opacity={1 - ez(m, 0.5, 0.9)} />
      {Array.from({length: 28}, (_, i) => { const x = 40 + i * 70, s = ez(m, 0.5 + (i % 5) * 0.07, 0.9); return <g key={i} transform={`translate(${x} ${1030 + (i % 3) * 18}) scale(${s})`}><path d="M0 20V-26" stroke="#2f7d35" strokeWidth={5} /><circle cy={-34} r={15} fill={['#ff6f7d', '#ffd23f', '#fff'][i % 3]} /><circle cy={-34} r={6} fill="#c96a1c" /></g>; })}
      {m < 0.98 && Array.from({length: 46}, (_, i) => { const u = fr(i * 0.618 + t * (1 + (i % 2))); return <circle key={i} cx={fr(i * 0.377) * 1920 + 30 * Math.sin(TAU * (u + i * 0.1))} cy={1100 * u} r={3 + (i % 4)} fill="#fff" opacity={0.9 * (1 - ez(m, 0, 0.5))} />; })}
    </Svg>
  );
};
