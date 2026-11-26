"""Ukur terang (irradiance) setiap jenis cahaya pada permukaan, tulis light_gain.json.
blender -b --factory-startup -P calibrate.py
Sasaran: permukaan albedo a kelihatan ~a * 0.95 di tengah bingkai.
"""
import bpy, sys, os, json, random
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import lib

out = {}
for kind in ("soft", "top", "sun", "blinds", "leaf", "warm"):
    vals = []
    for W, H in ((0.6, 0.4), (0.95, 0.63)):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        lib._MATS.clear()
        sc = bpy.context.scene
        lib.GAIN = {}
        ob = lib.ob("bg", lib.bm_box(5, 5, 0.001), lib.mat((0.5, 0.5, 0.5, 1), 1.0), None, (0, 0, -0.001))
        lib.lighting(kind, W, H, random.Random(1), {})
        lib.camera(W, H, sc)
        lib.setup_render(sc, "L", 16, 100)
        sc.render.resolution_x, sc.render.resolution_y = 96, 64
        sc.view_settings.exposure = -4  # elak klip
        sc.render.image_settings.file_format = "OPEN_EXR"
        sc.cycles.use_denoising = False
        p = os.path.join(HERE, "_cal.exr")
        sc.render.filepath = p
        bpy.ops.render.render(write_still=True)
        img = bpy.data.images.load(p)
        px = list(img.pixels)
        w, h = img.size
        # purata kawasan tengah (elak bayang bidai: purata luas)
        acc, n = 0.0, 0
        for y in range(h // 4, 3 * h // 4):
            for x in range(w // 4, 3 * w // 4):
                i = (y * w + x) * 4
                acc += (px[i] + px[i + 1] + px[i + 2]) / 3
                n += 1
        E = acc / n / 0.5  # irradiance (exposure -4 = /16 sudah dalam EXR? EXR = linear sebelum view transform)
        vals.append(E)
    out[kind] = sum(vals) / len(vals)
    print("CAL", kind, out[kind])
json.dump(out, open(os.path.join(HERE, "light_meas.json"), "w"), indent=1)
