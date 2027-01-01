import {H, TAU, wave, useT, W} from '../lib';
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const mod = (a: number, n = 1) => ((a % n) + n) % n;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const es = (x: number) => { x = cl(x); return x * x * (3 - 2 * x); };
const seg = (t: number, a: number, b: number) => es((t - a) / (b - a));
const hold = (t: number, a: number, b: number, c: number, d: number) => { const m = mod(t); return seg(m, a, b) * (1 - seg(m, c, d)); };
const hx = (h0: string) => { const h = h0.length === 4 ? '#' + [...h0.slice(1)].map((c) => c + c).join('') : h0; return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const mix = (a: string, b: string, k: number) => { const A = hx(a), C = hx(b); return '#' + A.map((v, i) => Math.round(lerp(v, C[i], cl(k))).toString(16).padStart(2, '0')).join(''); };
const sh = (h: string, k: number) => mix(h, k > 0 ? '#ffffff' : '#000000', Math.abs(k));
const pol = (x: number, y: number, r: number, a: number): [number, number] => [x + r * Math.cos(TAU * a), y + r * Math.sin(TAU * a)];
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -0.25) => 'M' + Array.from({length: n * 2}, (_, i) => pol(x, y, i % 2 ? r : R, rot + i / n / 2).map((v) => v.toFixed(1)).join(' ')).join('L') + 'Z';
const LG = ({id, c, x1 = 0, y1 = 0, x2 = 0, y2 = 1, u}: any) => <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2} gradientUnits={u ? 'userSpaceOnUse' : undefined}>{c.map((k: string, i: number) => <stop key={i} offset={i / (c.length - 1)} stopColor={k} />)}</linearGradient>;
const B = ({x, y, w, h, r = 0, f = 'none', ...p}: any) => <rect x={x} y={y} width={Math.max(0, w)} height={Math.max(0, h)} rx={r} fill={f} {...p} />;
const Sh = ({x, y, rx, ry, o = 0.3, c = '#000000'}: any) => <g fill={c} fillOpacity={o / 13}>{[1, 0.94, 0.88, 0.82, 0.76, 0.7, 0.64, 0.57, 0.5, 0.42, 0.34, 0.25, 0.15].map((k) => <ellipse key={k} cx={x} cy={y} rx={rx * k} ry={ry * k} />)}</g>;

const art = (t: number) => {
const Cy = ({x, y, w, h, c, i, r = 70, children}: any) => { const q = 0.045 * Math.sin(TAU * (t * 2 + i * 0.21)); return <g transform={`translate(${x} ${y}) scale(${1 + q} ${1 - q})`}><Sh x={20} y={h / 2 + 34} rx={w * 0.56} ry={38} o={0.35} c="#7a4a5a" /><B x={-w / 2} y={-h / 2 + 26} w={w} h={h} r={r} f={sh(c, -0.24)} /><B x={-w / 2} y={-h / 2} w={w} h={h} r={r} f={c} /><path d={`M${-w / 2 + 30} ${-h / 2 + 62}Q${-w / 2 + 34} ${-h / 2 + 26} ${-w / 2 + 74} ${-h / 2 + 24}H${w / 2 - 90}`} stroke="#fff" strokeOpacity={0.65} strokeWidth={17} strokeLinecap="round" fill="none" /><path d={`M${w / 2 - 26} ${h / 2 - 80}Q${w / 2 - 28} ${h / 2 - 30} ${w / 2 - 80} ${h / 2 - 26}H${-w / 2 + 90}`} stroke={sh(c, -0.14)} strokeWidth={15} strokeLinecap="round" fill="none" />{children}</g>; }, Pf = ({d, f}: any) => <><path d={d} fill={sh(f, -0.25)} transform="translate(0 11)" /><path d={d} fill={f} /></>;
return <><defs><LG id="bg" c={['#fde8ea', '#f6d3dc']} /></defs><B x={0} y={0} w={W} h={H} f="url(#bg)" /><path d="M0 640Q960 560 1920 640V1080H0Z" fill="#f2c3cf" />
<Cy x={500} y={610} w={420} h={400} c="#9ad4ff" i={0} r={100}><circle cx={60} cy={-46} r={66} fill="#e8a72a" transform="translate(0 9)" /><circle cx={60} cy={-46} r={66} fill="#ffd04f" /><g transform={`translate(${12 * wave(t, 1)} 0)`}><path d="M-120 100A56 56 0 0 1 -110 -10A76 76 0 0 1 32 -20A62 62 0 0 1 110 100Z" fill="#cfd8ea" transform="translate(0 12)" /><path d="M-120 100A56 56 0 0 1 -110 -10A76 76 0 0 1 32 -20A62 62 0 0 1 110 100Z" fill="#fff" /></g></Cy>
<Cy x={1400} y={580} w={470} h={360} c="#b9a2ff" i={1}>{[0, 1, 2, 3].map((j) => { const q = 70 + 130 * (0.5 + 0.5 * wave(t, 2, j * 0.24)); return <g key={j}><B x={-158 + j * 84} y={122 - q + 10} w={58} h={q} r={22} f="#00000022" /><B x={-158 + j * 84} y={112 - q} w={58} h={q} r={22} f={['#ff8fab', '#ffd04f', '#7fe0b8', '#fff'][j]} /></g>; })}</Cy>
<Cy x={960} y={500} w={360} h={360} c="#ff9fb3" i={2} r={110}><g transform={`translate(0 ${6 * wave(t, 4)})`}><Pf f="#fff" d="M-40 70V-80L84 -106V44A42 34 0 1 1 52 12V-60L-8 -46V76A42 34 0 1 1 -40 44Z" /></g></Cy>
{(() => { const k = hold(t, 0.15, 0.24, 0.62, 0.71); return <Cy x={830} y={860} w={360} h={170} c={mix('#e6dbe2', '#7fe0b8', k)} i={3} r={85}><circle cx={lerp(-92, 92, k)} cy={10} r={62} fill="#c9ccd9" /><circle cx={lerp(-92, 92, k)} cy={-3} r={62} fill="#fff" /><ellipse cx={lerp(-92, 92, k) - 18} cy={-28} rx={19} ry={11} fill="#fff" /></Cy>; })()}<Cy x={1230} y={880} w={280} h={150} c="#ffd04f" i={4} r={75}><Pf f="#fff" d={star(0, 0, 48, 24, 5)} /></Cy></>;
};

export const U0306ClayWidgetSet = () => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', inset: 0}}>{art(useT())}</svg>;
