# Trading 3D — 10 video loop microstock

10 video Remotion 3D (three.js via `@remotion/three`), tema trading, 1920×1080, 30 fps, 10 s (300 frame), seamless loop, tiada audio, tiada teks/logo.

| # | Komposisi | Idea | Gaya |
|---|---|---|---|
| 01 | `T01-CandleCity` | bandar malam, setiap bangunan = candlestick naik/turun | navy gelap, neon hijau/merah, kamera sway |
| 02 | `T02-CoinVortex` | syiling emas berpusar masuk teras bercahaya | hitam + emas, top-down |
| 03 | `T03-TradeGlobe` | glob hologram titik, arka dagangan + pulse | biru siber, glob pusing 1×/loop |
| 04 | `T04-DepthTerrain` | landskap order-book depth (bid hijau / ask magenta) | synthwave, terbang rendah |
| 05 | `T05-ChartTunnel` | terowong neon cincin + line chart | ungu/pink, first-person |
| 06 | `T06-HeatmapCubes` | heatmap kiub bulat, gelombang naik/turun | studio putih, pastel |
| 07 | `T07-GlassRibbon` | ribbon kaca iridescent bentuk line chart naik + orb | gradient lavender→peach |
| 08 | `T08-DonutPortfolio` | donut chart portfolio pecah & cantum semula | krim korporat, bayang lembut |
| 09 | `T09-CoinStackBars` | bar chart dari timbunan syiling emas/perak + trend line | lantai cermin gelap |
| 10 | `T10-RadarSweep` | radar hijau, beam bangunkan candlestick | fosfor hijau + scanline |

- Konsep imej (Codex CLI, `image_generation`): `concepts/NN-*.png`, prompt dalam `concepts/prompt.txt`.
- Kod: `video/src/scenes/SNN*.tsx`, helper `video/src/lib.tsx`, senarai komposisi `video/src/Root.tsx`.
- Loop: semua gerakan = fungsi berkala `t = frame/300` dengan kitaran nombor bulat, jadi frame 300 = frame 0.
- Render 1080p: `cd video && node render-all.mjs [id ...]` → `video/export/<id>.mp4`. Render 4K (3840×2160, WebGL asli 2×): `SCALE=2 node render-all.mjs [id ...]` → `video/export-4k/<id>-4K.mp4` (~1 minit satu video). h264 CRF 14. Still: `FRAME=90 node stills.mjs [id ...]`.
- Metadata stok (title, description, keyword ≤ 50): `microstock-metadata.csv`.
