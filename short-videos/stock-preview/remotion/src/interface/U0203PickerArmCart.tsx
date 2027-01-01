import {H, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const heart = (x: number, y: number, s: number) => `M${x} ${y + s * 0.9}C${x - s * 1.5} ${y - s * 0.1} ${x - s * 0.9} ${y - s * 1.1} ${x} ${y - s * 0.35}C${x + s * 0.9} ${y - s * 1.1} ${x + s * 1.5} ${y - s * 0.1} ${x} ${y + s * 0.9}Z`;
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const k = hold(t, 0.14, 0.38, 0.62, 0.88), px = lerp(620, 1230, k), py = lerp(700, 470, Math.sin(Math.PI * k)) + (k > 0.5 ? (k - 0.5) * 2 * -110 : 0), sx = 930, sy = 250, L1 = 330, L2 = 380;
const dx = px - sx, dy = py - 90 - sy, D = Math.min(L1 + L2 - 4, Math.hypot(dx, dy)), a0 = Math.atan2(dy, dx), A = Math.acos(cl((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), s1 = a0 - A * (1 - 2 * k) * 1, ex = sx + L1 * Math.cos(s1), ey = sy + L1 * Math.sin(s1), gr = mod(t) > 0.12 && mod(t) < 0.5, drop = mod(t) >= 0.5 ? cl((mod(t) - 0.5) / 0.1) : 0;
const Box = ({x, y, c, i}: any) => <g transform={`translate(${x} ${y})`}><B x={-56} y={-96} w={112} h={96} r={8} f={c} /><B x={-14} y={-96} w={28} h={96} f="#ffffff66" /><B x={-44} y={-26} w={34} h={12} r={4} f="#00000022" />{i % 2 ? <circle cx={30} cy={-64} r={10} fill="#fff" /> : <path d={heart(30, -64, 11)} fill="#fff" />}</g>;
const cs = ['#ff7f51', '#12827c', '#7a5cff', '#e8476a', '#12827c'], sl = es(cl(mod(t) / 0.13));
return <><defs><LG id="bg" c={['#ffd965', '#ffc22e']} /><LG id="st" c={['#0e6e69', '#0a524f']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />
{Array.from({length: 12}, (_, i) => <B key={i} x={i * 170 - 30} y={0} w={85} h={H} f="#fff" opacity={0.08} />)}<B x={0} y={880} w={W} h={200} f="#f0a91b" /><B x={0} y={880} w={W} h={10} f="#d98f0c" />
<B x={sx - 90} y={120} w={180} h={60} r={12} f="#0a524f" /><B x={0} y={104} w={W} h={30} f="#0e6e69" />{Array.from({length: 20}, (_, i) => <circle key={i} cx={48 + i * 96} cy={119} r={6} fill="#ffd965" />)}
<Sh x={1320} y={888} rx={280} ry={26} o={0.4} c="#7a4a00" /><B x={-40} y={704} w={800} h={56} r={28} f="#0a524f" />{Array.from({length: 12}, (_, i) => { const x = mod(i * 68 + sl * 68 * 0 + sl * 204, 816) - 40; return <B key={i} x={cl(x, -30, 740)} y={700} w={8} h={10} f="#ffd965" />; })}{[40, 200, 360, 520, 700].map((x) => <g key={x}><circle cx={x} cy={732} r={18} fill="#ffd965" /><path d={`M${x - 11} 732H${x + 11}M${x} 721V743`} stroke="#0a524f" strokeWidth={4} transform={`rotate(${sl * 240} ${x} 732)`} /></g>)}<B x={90} y={760} w={26} h={122} f="#0a524f" /><B x={610} y={760} w={26} h={122} f="#0a524f" />
{[0, 1, 2, 3].map((i) => i === 0 && mod(t) > 0.12 ? null : <Box key={i} x={620 - (i + 1 - sl) * 204 + (i === 0 && mod(t) > 0.12 ? 0 : 0)} y={702} c={cs[0]} i={0} />)}
{[0, 1, 2].map((i) => <Box key={i} x={1200 + i * 128} y={760} c={cs[(i + 2) % 5]} i={i + 1} />)}{drop > 0 && <g opacity={1 - seg(mod(t), 0.72, 0.8)}><Box x={1230} y={lerp(450, 664, drop * drop)} c={cs[0]} i={0} /></g>}
<path d="M1040 480H1110L1180 770H1530L1600 560H1130" fill="none" stroke="#073c3a" strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" /><path d="M1150 640H1572M1168 704H1550M1260 560L1276 770M1370 560V770M1480 560L1462 770" stroke="#073c3a" strokeWidth={9} /><path d="M1180 770L1200 826H1530" fill="none" stroke="#073c3a" strokeWidth={20} strokeLinecap="round" /><circle cx={1240} cy={856} r={34} fill="#073c3a" /><circle cx={1480} cy={856} r={34} fill="#073c3a" /><circle cx={1240} cy={856} r={13} fill="#ffd965" /><circle cx={1480} cy={856} r={13} fill="#ffd965" />
{(gr || mod(t) <= 0.12) && mod(t) > 0.12 && <Box x={px} y={py + 2} c={cs[0]} i={0} />}
<path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="url(#st)" strokeWidth={62} strokeLinecap="round" /><path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="#0e6e69" strokeWidth={62} strokeLinecap="round" /><path d={`M${sx} ${sy}L${ex} ${ey}`} stroke="#35a69d" strokeWidth={14} strokeLinecap="round" /><path d={`M${ex} ${ey}L${px} ${py - 150}`} stroke="#14958c" strokeWidth={46} strokeLinecap="round" /><path d={`M${px} ${py - 150}V${py - 100}`} stroke="#073c3a" strokeWidth={26} /><B x={px - 50} y={py - 116} w={100} h={22} r={8} f="#073c3a" /><B x={px - 40} y={py - 102} w={80} h={10} r={4} f="#ff7f51" />
<path d={`M${sx - 46} 170H${sx + 46}V${sy}A46 46 0 0 1 ${sx - 46} ${sy}Z`} fill="#073c3a" /><circle cx={sx} cy={sy} r={22} fill="#ffd965" /><circle cx={ex} cy={ey} r={36} fill="#073c3a" /><circle cx={ex} cy={ey} r={14} fill="#ffd965" /><circle cx={px} cy={py - 150} r={22} fill="#073c3a" /></>;
};

export const U0203PickerArmCart = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
