import {H, mulberry32, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const hx = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const RG = ({id, c, x = 0.5, y = 0.5, r = 0.5}: any) => <radialGradient id={id} cx={x} cy={y} r={r}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</radialGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;
const Ln = ({x, y, w, n = 3, g = 26, h = 10, f = '#ccd', k = 0}: any) => <g fill={f}>{Array.from({length: n}, (_, i) => <rect key={i} x={x} y={y + i * g} width={Math.max(0, w * [1, 0.86, 0.94, 0.62, 0.8][(i + k) % 5])} height={h} rx={h / 2} />)}</g>;

const r0 = mulberry32(8), st = Array.from({length: 110}, () => [r0() * 1920, r0() * 620, 0.8 + r0() * 2.2, r0()]);
const art = (t: number) => {
const sc = mod(t) * 3, n = Math.floor(sc), k = es((sc - n - 0.75) / 0.25), V = [['#ffb46b', '#ff6f61', '#3a1d5c'], ['#8be0d4', '#2f8fb0', '#17325c'], ['#ffd6ef', '#b56be0', '#3b1a66']], c = V[n].map((q, i) => mix(q, V[(n + 1) % 3][i], k)), fl = 0.9 + 0.1 * wave(t, 17) * wave(t, 5);
const Car = ({x, y, s, c: q, i}: any) => <g transform={`translate(${x} ${y + 1.5 * wave(t, 4, i / 3)}) scale(${s})`}><Sh x={0} y={62} rx={210} ry={22} o={0.6} /><path d="M-104 -50C-90 -112 -70 -120 0 -120S90 -112 104 -50Z" fill={sh(q, -0.25)} /><path d="M-86 -52C-74 -100 -62 -106 0 -106S74 -100 86 -52Z" fill={mix('#241546', c[1], 0.55)} /><path d="M-190 50C-206 -20 -196 -50 -150 -54H150C196 -50 206 -20 190 50Z" fill={q} /><path d="M-190 10H190" stroke="#fff" strokeOpacity={0.5} strokeWidth={6} /><circle cx={-148} cy={-14} r={20} fill="#ff4d4d" /><circle cx={148} cy={-14} r={20} fill="#ff4d4d" /><circle cx={-148} cy={-14} r={9} fill="#ffc2b0" /><circle cx={148} cy={-14} r={9} fill="#ffc2b0" /><B x={-204} y={34} w={408} h={22} r={11} f="#d6d2e6" /><B x={-44} y={-14} w={88} h={34} r={6} f="#f2ecff" /><B x={-160} y={52} w={50} h={26} r={8} f="#120a24" /><B x={110} y={52} w={50} h={26} r={8} f="#120a24" /></g>;
return <><defs><LG id="bg" c={['#150a33', '#35185f', '#7a3a78']} /><LG id="sn" c={[c[2], c[1], c[0]]} /><RG id="g" c={['rgba(255,220,180,.5)', 'rgba(255,200,160,0)']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" />{st.map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={q[2]} fill="#fff" opacity={0.4 + 0.5 * wave(t, 2, q[3])} />)}
<path d="M0 720L260 600L520 690L800 590L1120 700L1420 600L1680 680L1920 610V1080H0Z" fill="#2a1450" /><ellipse cx={960} cy={500} rx={900} ry={480} fill="url(#g)" opacity={0.6 * fl} /><path d={`M960 1120L400 700V250H1520V700Z`} fill={c[0]} opacity={0.1 * fl} />
<B x={470} y={690} w={26} h={200} f="#1a0d33" /><B x={1424} y={690} w={26} h={200} f="#1a0d33" /><path d="M483 880L560 700M1437 880L1360 700" stroke="#1a0d33" strokeWidth={12} /><B x={380} y={230} w={1160} h={490} r={10} f="#1a0d33" /><B x={400} y={250} w={1120} h={450} f="url(#sn)" opacity={fl} />
<B x={400} y={250} w={1120} h={46} f="#ffffff" opacity={0.9} /><circle cx={432} cy={273} r={11} fill={c[1]} />{[0, 1, 2, 3].map((i) => <B key={i} x={1120 + i * 92} y={267} w={66} h={12} r={6} f={c[2]} opacity={0.7} />)}
<circle cx={1230} cy={490} r={120} fill="#fff" opacity={0.85} /><path d="M1000 700L1180 480L1300 610L1380 530L1520 660V700Z" fill={c[2]} opacity={0.75} /><B x={470} y={380} w={400} h={36} r={18} f="#fff" /><B x={470} y={434} w={290} h={36} r={18} f="#fff" /><Ln x={470} y={500} w={340} n={2} g={28} h={12} f="#ffffffb0" /><B x={470} y={576} w={190} h={60} r={30} f="#ffcf5e" /><B x={516} y={600} w={98} h={12} r={6} f="#5a2a00" />
<B x={0} y={860} w={W} h={220} f="#1d0f3a" /><path d="M0 860Q960 830 1920 860V890H0Z" fill="#2b1753" />{[160, 620, 1300, 1760].map((x, i) => <g key={x}><B x={x - 5} y={770} w={10} h={130} f="#0d0620" /><B x={x - 22} y={756} w={44} h={34} r={8} f="#ffcf5e" /><circle cx={x} cy={773} r={9} fill="#5a2a00" /></g>)}
<Car x={960} y={884} s={0.62} c="#3fb6a8" i={1} /><Car x={560} y={890} s={0.62} c="#e9e0ff" i={2} /><Car x={1380} y={890} s={0.62} c="#ff8a5c" i={0} /><Car x={300} y={1000} s={1.05} c="#d94a6a" i={1} /><Car x={800} y={1010} s={1.05} c="#ffcf5e" i={2} /><Car x={1240} y={1010} s={1.05} c="#5a7bff" i={0} /><Car x={1700} y={1000} s={1.05} c="#8fd66a" i={1.5} /></>;
};

export const U0216DriveInHero = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
