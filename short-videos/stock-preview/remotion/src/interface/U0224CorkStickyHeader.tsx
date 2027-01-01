import {H, mulberry32, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sf = ({x, y, w, h, r = 20, d = 40, dy = 24, o = 0.22, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 11}>{[1, 0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2, 0.1, 0].map((k) => <rect key={k} x={x - d * k} y={y - d * k + dy} width={Math.max(0, w + 2 * d * k)} height={Math.max(0, h + 2 * d * k)} rx={r + d * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const r0 = mulberry32(3), G = Array.from({length: 800}, () => [r0() * 1920, r0() * 1080, 2 + r0() * 6, r0()]);
const P = [['#e4574c', '#ffd9a8'], ['#3b82b8', '#d5ebf7'], ['#4f9d69', '#dff0d8'], ['#e8a33a', '#fff0cc']];
const Pin = ({x, y, c}: any) => <g><ellipse cx={x + 26} cy={y + 34} rx={26} ry={12} fill="#3a200a" opacity={0.35} transform={`rotate(35 ${x + 26} ${y + 34})`} /><circle cx={x} cy={y} r={27} fill={sh(c, -0.3)} /><circle cx={x - 3} cy={y - 4} r={24} fill={c} /><circle cx={x - 6} cy={y - 8} r={14} fill={sh(c, 0.25)} /><ellipse cx={x - 11} cy={y - 14} rx={6} ry={4} fill="#fff" opacity={0.85} /></g>;
const art = (t: number) => {
const S = es(mod(t * 4)) + Math.floor(t * 4 + 1e-6), off = S * 420;
return <><defs><LG id="bg" c={['#cf9a5f', '#bd8547']} /><LG id="hd" c={['#fffdf6', '#efe8d6']} /><LG id="wd" c={['#8a5630', '#6e4020']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{G.map((g, i) => <ellipse key={i} cx={g[0]} cy={g[1]} rx={g[2]} ry={g[2] * 0.6} fill={g[3] > 0.5 ? '#8f5d2b' : '#e6bb84'} opacity={0.45} transform={`rotate(${g[3] * 360} ${g[0]} ${g[1]})`} />)}
<B x={0} y={0} w={W} h={34} f="url(#wd)" /><B x={0} y={1046} w={W} h={34} f="url(#wd)" /><B x={0} y={0} w={34} h={H} f="#7a4a26" /><B x={1886} y={0} w={34} h={H} f="#7a4a26" />
<clipPath id="c"><rect x={150} y={180} width={860} height={790} /></clipPath><Sf x={190} y={180} w={780} h={790} r={4} d={26} dy={18} o={0.4} c="#3a200a" /><g clipPath="url(#c)"><B x={190} y={180} w={780} h={790} f="#fffaf0" />{[0, 1, 2, 3].map((i) => { const y = 310 + i * 420 - off; return [0, 1].map((r) => { const Y = y + r * 1680; return Y > -300 && Y < 1100 && <g key={i + '-' + r}><B x={240} y={Y} w={330} h={250} f={P[i][1]} /><B x={240} y={Y} w={330} h={250} stroke="#d9ceb6" strokeWidth={3} />{i === 0 && <path d={`M240 ${Y + 250}L350 ${Y + 90}L430 ${Y + 190}L480 ${Y + 140}L570 ${Y + 250}Z`} fill={P[i][0]} />}{i === 1 && <circle cx={405} cy={Y + 125} r={76} fill={P[i][0]} />}{i === 2 && <path d={`M405 ${Y + 220}C310 ${Y + 180} 330 ${Y + 60} 405 ${Y + 30}C480 ${Y + 60} 500 ${Y + 180} 405 ${Y + 220}Z`} fill={P[i][0]} />}{i === 3 && <path d={star(405, Y + 130, 92, 44, 6)} fill={P[i][0]} />}<B x={610} y={Y + 8} w={260} h={30} f="#5b4a36" /><Ln x={610} y={Y + 66} w={310} n={5} g={30} h={12} f="#cbbfa6" k={i} /><B x={610} y={Y + 210} w={140} h={42} r={21} f={P[i][0]} /></g>; }); })}</g>
<g><Sf x={150} y={110} w={860} h={120} r={6} d={18} dy={16} o={0.45} c="#3a200a" /><B x={150} y={110} w={860} h={120} r={6} f="url(#hd)" /><circle cx={260} cy={170} r={28} fill="#e4574c" />{[0, 1, 2].map((i) => <B key={i} x={440 + i * 130} y={163} w={90} h={15} r={7} f="#a7967a" />)}<B x={840} y={146} w={100} h={48} r={24} f="#e4574c" /></g><Pin x={184} y={138} c="#e43b3b" /><Pin x={976} y={138} c="#e43b3b" />
<g transform={`rotate(${4 + 1.2 * wave(t, 1)} 1400 190)`}><Sf x={1250} y={170} w={300} h={300} r={3} d={20} dy={22} o={0.35} c="#3a200a" /><B x={1250} y={170} w={300} h={300} f="#ffe27a" /><path d="M1320 290l34 40l84 -90" fill="none" stroke="#b8891c" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /><B x={1300} y={390} w={190} h={12} r={6} f="#d9b44a" /></g><Pin x={1400} y={190} c="#3b82b8" /></>;
};

export const U0224CorkStickyHeader = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
