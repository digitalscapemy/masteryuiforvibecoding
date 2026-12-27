"""SUMBER tajuk + keyword sahaja. CSV akhir dijana oleh short-videos/stock-batches/make_csv.py (jangan jalankan skrip ni terus).

Jana CSV metadata Adobe Stock untuk 10 video Ramadan.

python -I metadata.py  ->  CSV dalam folder setiap batch:
  batches/<batch>/adobe-stock-metadata-4k.csv  +  shutterstock-metadata-4k.csv (sama folder dengan mp4)
  (batch 01 juga ada metadata-1080p.csv untuk versi 1080p30)
Lajur ikut format upload CSV Adobe Stock: Filename, Title, Keywords, Category, Releases.
Category 15 = Culture and Religion. Keyword maks 49, yang paling penting dulu.
"""
import csv
import os

B1, B2, B3, B4, B5 = "batches/01-ucapan-R01-R10", "batches/02-loop-L01-L10", "batches/03-loop-L11-L20", "batches/04-loop-L21-L30", "batches/05-loop-L31-L40"


def out(batch, site, name):
    os.makedirs(batch, exist_ok=True)
    return os.path.join(batch, f"{site}-metadata-{name.split('metadata-')[1]}")

HEAD = ["ramadan", "ramadan kareem", "ramadan mubarak", "islamic", "muslim", "islam"]
TAIL = ["greeting", "holy month", "fasting", "religion", "celebration", "eid", "festive", "holiday", "spiritual",
        "faith", "prayer", "blessing", "arabic", "culture", "middle east", "asia", "tradition", "greeting card",
        "background", "animation", "motion graphics", "text", "typography"]

ITEMS = [
    ("R01-Lanterns", "Ramadan greeting animation with glowing golden lanterns swinging on dark background, Blessed Ramadan text",
     ["lantern", "golden lantern", "fanous", "glowing", "warm light", "swinging", "hanging", "bokeh", "night", "gold", "dark background", "light", "candle"]),
    ("R02-CrescentSkyline", "Ramadan Kareem greeting animation, crescent moon rising over mosque silhouette at night with Arabic calligraphy",
     ["mosque", "crescent moon", "moon", "night sky", "stars", "silhouette", "skyline", "calligraphy", "arabic calligraphy", "minaret", "dome", "blue", "night"]),
    ("R03-Geometric", "Islamic geometric star pattern drawing itself in gold on emerald green, Ramadan greeting animation",
     ["geometric pattern", "islamic pattern", "eight pointed star", "ornament", "gold", "green", "emerald", "luxury", "elegant", "line art", "mandala", "decorative", "arabesque"]),
    ("R04-Sunset", "Sunset turning into night over mosque silhouette, Happy Fasting Ramadan greeting animation for iftar",
     ["iftar", "suhoor", "sunset", "dusk", "twilight", "evening", "mosque", "silhouette", "crescent moon", "stars", "sky", "sun", "breaking fast"]),
    ("R05-Calligraphy", "Gold Arabic calligraphy Ramadan Mubarak reveal with shimmering light on black background",
     ["calligraphy", "arabic calligraphy", "arabic text", "gold", "golden", "shimmer", "shine", "luxury", "black background", "elegant", "bokeh", "reveal", "lettering"]),
    ("R06-MoonPhases", "Thirty moon phases appearing one by one, 30 days of Ramadan greeting animation on night sky",
     ["moon phases", "moon", "lunar", "lunar calendar", "hijri", "calendar", "30 days", "crescent", "full moon", "night sky", "stars", "countdown", "month"]),
    ("R07-ShootingStars", "Purple night sky with shooting stars and crescent moon, Ramadan Kareem greeting animation",
     ["shooting stars", "meteor", "starry sky", "night sky", "stars", "crescent moon", "moon", "purple", "violet", "galaxy", "dream", "magic", "wish"]),
    ("R08-Mihrab", "Wooden doors opening to a glowing mosque arch with light rays, Marhaban ya Ramadan greeting animation",
     ["mihrab", "arch", "mosque arch", "door", "doors opening", "light rays", "god rays", "window", "islamic pattern", "teal", "gold", "welcome", "entrance"]),
    ("R09-PaperCut", "Paper cut style mosque landscape with hanging stars in pastel colors, Happy Ramadan greeting animation",
     ["paper cut", "papercut", "paper art", "layered", "mosque", "hanging stars", "crescent moon", "pastel", "purple", "pink", "hills", "craft", "cute"]),
    ("R10-Kinetic", "Kinetic typography Patience Gratitude Sincerity Ramadan, modern bold text animation with Arabic calligraphy",
     ["kinetic typography", "bold text", "words", "patience", "gratitude", "sincerity", "modern", "minimal", "flat", "green", "gold", "quote", "motivation"]),
]


def keywords(spec, extra):
    out = []
    for k in HEAD + spec + extra + TAIL:
        if k not in out:
            out.append(k)
    assert len(out) <= 49, len(out)
    return out


def write(path, suffix, extra):
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["Filename", "Title", "Keywords", "Category", "Releases"])
        for vid, title, spec in ITEMS:
            assert len(title) <= 200
            kw = keywords(spec, extra)
            w.writerow([f"Ramadan-{vid}{suffix}.mp4", title, ", ".join(kw), 15, ""])
            print(path, vid, len(title), len(kw))


write(out(B1, "adobe-stock", "metadata-1080p.csv"), "", [])
write(out(B1, "adobe-stock", "metadata-4k.csv"), "-4K60", ["4k", "uhd", "60fps"])


# Siri 2: loop tanpa teks (copy space), 4K 60fps -> adobe-stock-metadata-loops-4k.csv
LOOP_HEAD = ["ramadan", "ramadan kareem", "islamic", "muslim", "seamless loop", "loop", "copy space", "background"]
LOOP_TAIL = ["4k", "uhd", "60fps", "no people", "animated background", "motion background", "eid", "eid mubarak",
             "holy month", "religion", "celebration", "greeting card", "template", "festive", "spiritual", "arabic", "culture"]
LOOPS = [
    ("L01-LanternGlow", "Ornate golden Ramadan lanterns glowing in front of a mashrabiya arch window at night, seamless loop background with copy space",
     ["lantern", "fanous", "golden lantern", "mashrabiya", "arch", "window", "mosque", "night", "glowing", "bokeh", "warm light"]),
    ("L02-GeometricRosette", "Rotating gold Islamic geometric rosette on emerald green, seamless loop Ramadan background with copy space",
     ["geometric pattern", "islamic pattern", "rosette", "mandala", "eight pointed star", "gold", "emerald", "green", "ornament", "luxury", "rotating"]),
    ("L03-CrescentClouds", "Crescent moon and soft clouds over mosque skyline at night, seamless loop Ramadan background with copy space",
     ["crescent moon", "moon", "night sky", "stars", "clouds", "mosque", "skyline", "silhouette", "minaret", "blue", "city"]),
    ("L04-MihrabFrame", "Gold mihrab arch frame with hanging lantern and light rays on maroon, seamless loop Ramadan background with copy space",
     ["mihrab", "arch", "frame", "border", "light rays", "lantern", "gold", "maroon", "red", "ornament", "elegant"]),
    ("L05-LanternCanopy", "Row of hanging golden lanterns and string lights over purple night sky and mosque, seamless loop Ramadan background with copy space",
     ["lantern", "hanging lanterns", "string lights", "fairy lights", "garland", "purple", "night sky", "mosque", "stars", "bokeh", "glowing"]),
    ("L06-SunsetMosque", "Mosque silhouette and palm trees at sunset with rotating sun rays, seamless loop iftar Ramadan background with copy space",
     ["iftar", "sunset", "dusk", "sun rays", "mosque", "silhouette", "palm tree", "date palm", "sky", "orange", "purple"]),
    ("L07-IvoryArabesque", "Elegant ivory background with gold arabesque frame and shimmering corners, seamless loop Ramadan background with copy space",
     ["arabesque", "frame", "border", "gold", "ivory", "cream", "floral", "ornament", "elegant", "luxury", "invitation"]),
    ("L08-TilePanel", "Moving Moroccan zellige tile pattern with dark gold framed panel, seamless loop Ramadan background with copy space",
     ["tile", "zellige", "moroccan", "mosaic", "geometric pattern", "islamic pattern", "panel", "frame", "teal", "gold", "title"]),
    ("L09-DesertOasis", "Desert dunes and oasis palm trees under crescent moon and starry sky, seamless loop Ramadan background with copy space",
     ["desert", "sand dunes", "oasis", "palm tree", "crescent moon", "starry sky", "milky way", "night", "mosque", "arabia", "landscape"]),
    ("L10-HangingOrnaments", "Golden crescent moon and star ornaments hanging and swinging on dark red background, seamless loop Ramadan background with copy space",
     ["ornament", "hanging", "crescent", "star", "gold", "golden", "decoration", "maroon", "dark red", "sparkle", "bokeh"]),
    ("L11-MashrabiyaLight", "Sunlight streaming through a carved wooden mashrabiya window with dust in the light beams, seamless loop Ramadan background with copy space",
     ["mashrabiya", "window", "lattice", "wooden", "sunlight", "light beams", "god rays", "interior", "arch", "brass vase", "warm light"]),
    ("L12-IftarTable", "Top view iftar table with dates, steaming tea and candle on wooden table and songket cloth, seamless loop Ramadan background with copy space",
     ["iftar", "dates", "tea", "steam", "candle", "flat lay", "top view", "table", "food", "breaking fast", "songket"]),
    ("L13-CourtyardFountain", "Top view Andalusian courtyard fountain with water ripples and floating rose petals on Islamic tiles, seamless loop background with copy space",
     ["fountain", "courtyard", "andalusian", "water", "ripples", "rose petals", "tiles", "eight pointed star", "top view", "pool", "teal"]),
    ("L14-NeonCrescent", "Glowing neon crescent moon, star and lantern sign flickering on dark brick wall, seamless loop Ramadan background with copy space",
     ["neon", "neon sign", "crescent moon", "star", "lantern", "brick wall", "glowing", "pink", "cyan", "modern", "night"]),
    ("L15-PastelPapercut", "Pastel paper cut layered waves under a white crescent moon with hanging stars, seamless loop Ramadan background with copy space",
     ["paper cut", "papercut", "pastel", "layers", "waves", "crescent moon", "hanging stars", "pink", "lilac", "minimal", "soft"]),
    ("L16-ArchCorridor", "Endless corridor of Islamic arches slowly zooming toward warm light, seamless loop Ramadan background",
     ["arch", "arches", "corridor", "tunnel", "infinite", "zoom", "perspective", "architecture", "mosque", "warm light", "terracotta"]),
    ("L17-Ketupat", "Woven ketupat hanging and swinging on emerald green songket background, seamless loop Hari Raya Aidilfitri background with copy space",
     ["ketupat", "hari raya", "aidilfitri", "malaysia", "malay", "woven", "palm leaf", "hanging", "green", "emerald", "songket"]),
    ("L18-KampungPelita", "Row of flickering pelita oil lamps by a kampung house and paddy field at night with fireflies, seamless loop Ramadan background",
     ["pelita", "oil lamp", "kampung", "village", "malaysia", "paddy field", "night", "fireflies", "reflection", "coconut tree", "crescent moon"]),
    ("L19-GoldLineArt", "Gold line art arabesque medallion with light flowing along the lines on navy blue, seamless loop Ramadan background with copy space",
     ["line art", "arabesque", "medallion", "floral", "gold", "navy", "blue", "flowing light", "elegant", "luxury", "ornament"]),
    ("L20-MuqarnasDome", "Looking up into a rotating muqarnas dome with starry oculus in turquoise and gold, seamless loop Islamic background",
     ["muqarnas", "dome", "ceiling", "looking up", "kaleidoscope", "rotating", "turquoise", "gold", "stars", "architecture", "mandala"]),
    ("L21-StainedDome", "Stained glass mosque windows casting colorful light on prayer carpet, dim Islamic interior, seamless loop Ramadan background with copy space",
     ["stained glass", "qamariya", "mosque interior", "arched window", "colored light", "prayer carpet", "jewel tones", "light beam", "islamic architecture", "dim", "interior"]),
    ("L22-TasbihRehal", "Wooden rehal book stand with closed ornate book, prayer beads and flickering candle on velvet green, seamless loop Ramadan still life with copy space",
     ["rehal", "book stand", "prayer beads", "tasbih", "misbaha", "candle light", "velvet", "still life", "wooden table", "green", "book"]),
    ("L23-FajrPalms", "Date palm grove at fajr dawn with drifting mist and fading crescent moon, soft blue to apricot sky, seamless loop Ramadan landscape with copy space",
     ["date palm", "fajr", "dawn", "mist", "fog", "crescent moon", "palm grove", "oasis", "sunrise", "landscape", "apricot"]),
    ("L24-HilalSighting", "Telescope on hilltop observing thin crescent hilal moon at blue hour with twinkling stars and town lights, seamless loop Ramadan background with copy space",
     ["hilal", "moon sighting", "telescope", "crescent moon", "blue hour", "astronomy", "twilight", "stars", "islamic calendar", "silhouette", "hill"]),
    ("L25-LakeReflection", "Persian style mosque with turquoise dome reflected in calm lake at night with rippling reflection and crescent moon, seamless loop with copy space",
     ["mosque", "lake reflection", "persian architecture", "turquoise dome", "night", "crescent moon", "water ripple", "minaret", "lake", "reflection", "iwan"]),
    ("L26-FloatingIsland", "Isometric pastel floating island with small mosque, palm trees and waterfall among soft clouds, seamless loop dreamy Ramadan background with copy space",
     ["floating island", "isometric", "pastel", "mosque", "waterfall", "clouds", "fantasy", "dreamy", "palm tree", "kids", "cute"]),
    ("L27-GoldMarble", "Luxury white marble texture with gold veins and embossed gold crescent and star with slow light sheen, seamless loop Ramadan background with copy space",
     ["marble", "gold veins", "luxury", "crescent and star", "elegant", "white marble", "embossed gold", "sheen", "minimal", "texture", "gold"]),
    ("L28-BedugDrum", "Traditional bedug drum and kentongan hanging in wooden surau frame with glowing oil lamp, seamless loop Nusantara Ramadan background with copy space",
     ["bedug", "kentongan", "drum", "surau", "malay", "indonesian", "nusantara", "oil lamp", "wooden", "malaysia", "village"]),
    ("L29-PaperBunting", "Colorful paper bunting with hanging paper lanterns and stars swaying on cream wall, festive seamless loop Ramadan and Eid background with copy space",
     ["bunting", "paper garland", "paper lantern", "paper star", "festive", "decoration", "party", "eid al fitr", "flat", "cream", "turquoise"]),
    ("L30-FloralCrescent", "Crescent moon shaped floral wreath with roses, peonies and leaves on blush pink with gold sparkles, seamless loop Ramadan background with copy space",
     ["floral wreath", "crescent moon", "flowers", "roses", "peony", "blush pink", "botanical", "feminine", "wreath", "gold", "elegant"]),
    ("L31-RiadDoorway", "Moroccan riad doorway with studded wooden horseshoe arch door, zellige tiles and swaying potted plants in daylight, seamless loop with copy space",
     ["moroccan door", "riad", "horseshoe arch", "zellige", "studded door", "plaster wall", "potted palm", "palm shadow", "islamic architecture", "daylight", "morocco"]),
    ("L32-DallahStillLife", "Brass dallah Arabic coffee pot with rising steam, finjan cups and bowl of dates on dark slate, warm side light, seamless loop with copy space",
     ["dallah", "arabic coffee", "coffee pot", "finjan", "dates", "iftar", "steam", "still life", "brass", "hospitality", "slate"]),
    ("L33-SeaPerahu", "Traditional wooden perahu boat with glowing lantern floating on calm night sea under crescent moon, Nusantara coast, seamless loop with copy space",
     ["perahu", "wooden boat", "lantern", "crescent moon", "night sea", "moon reflection", "malay", "nusantara", "calm waves", "coastal village", "boat"]),
    ("L34-GirihExtrude", "Turquoise and white extruded girih ceramic tiles with decagon star pattern and sweeping light sheen around blank central panel, seamless loop with copy space",
     ["girih", "islamic tiles", "decagon", "geometric pattern", "ceramic", "turquoise", "extruded tiles", "mosaic", "frame", "islamic pattern", "tiles"]),
    ("L35-OpenWindow", "Open arched window at night with sheer curtain swaying, brass lantern on sill and crescent moon outside, warm interior, seamless loop with copy space",
     ["arched window", "curtain", "lantern", "crescent moon", "night", "interior", "cozy", "shutters", "warm light", "islamic home", "window"]),
    ("L36-WatercolorMosque", "Watercolor painting of mosque with minarets and palm trees on textured paper, soft pastel sky washes gently blooming, seamless loop with copy space",
     ["watercolor", "mosque", "painting", "pastel", "paper texture", "minaret", "palm trees", "artistic", "hand painted", "sky", "soft"]),
    ("L37-CrystalCrescent", "Faceted low poly crystal crescent moon and star gems with rotating light highlights on dark teal velvet, seamless loop with copy space",
     ["crystal", "crescent moon", "low poly", "faceted", "gem", "star", "teal", "velvet", "luxury", "diamond", "jewel"]),
    ("L38-MinaretBirds", "Tall minaret at golden hour with flock of birds circling, warm haze over old city rooftops and domes, seamless loop with copy space in sky",
     ["minaret", "golden hour", "birds", "flock", "cairo", "old city", "rooftops", "sunset", "haze", "islamic architecture", "domes"]),
    ("L39-GardenJars", "Outdoor garden iftar at dusk with hanging glass candle jars and fairy lights between trees, flickering flames, seamless loop with copy space",
     ["candle jars", "fairy lights", "garden party", "iftar", "dusk", "string lights", "mason jar", "outdoor", "evening", "festive", "candles"]),
    ("L40-SongketTextile", "Macro of maroon songket woven fabric with gold thread motifs and shimmering light moving along threads, seamless loop with copy space band",
     ["songket", "woven fabric", "gold thread", "textile", "malay", "pucuk rebung", "maroon", "traditional", "pattern", "hari raya", "luxury"]),
]

LOOP_BATCHES = [(B2, LOOPS[:10]), (B3, LOOPS[10:20]), (B4, LOOPS[20:30]), (B5, LOOPS[30:40])]
assert sum(len(x) for _, x in LOOP_BATCHES) == len(LOOPS), "tambah batch baru dalam LOOP_BATCHES"
for batch, rows in LOOP_BATCHES:
  with open(out(batch, "adobe-stock", "metadata-4k.csv"), "w", newline="", encoding="utf-8") as fh:
    w = csv.writer(fh)
    w.writerow(["Filename", "Title", "Keywords", "Category", "Releases"])
    for vid, title, spec in rows:
        assert len(title) <= 200, (vid, len(title))
        kw = []
        for k in LOOP_HEAD + spec + LOOP_TAIL:
            if k not in kw:
                kw.append(k)
        assert len(kw) <= 49, (vid, len(kw))
        w.writerow([f"Ramadan-{vid}-4K60.mp4", title, ", ".join(kw), 15, ""])
        print("loops", vid, len(title), len(kw))


# Shutterstock: Filename, Description, Keywords, Categories (maks 2 dari senarai Shutterstock), Editorial,
# Mature content, illustration. Description 5+ perkataan, maks 200 aksara; keyword 7-50.
SS_CATS = "Religion,Holidays"
SS_CATS_LOOP = "Religion,Backgrounds/Textures"


def ss_write(path, rows, cats):
    with open(path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["Filename", "Description", "Keywords", "Categories", "Editorial", "Mature content", "illustration"])
        for fn, desc, kw in rows:
            assert 5 <= len(desc.split()) and len(desc) <= 200, fn
            assert 7 <= len(kw) <= 50, (fn, len(kw))
            w.writerow([fn, desc, ", ".join(kw), cats, "no", "no", "no"])
    print(path, len(rows))


ss_write(out(B1, "shutterstock", "metadata-1080p.csv"), [(f"Ramadan-{v}.mp4", t, keywords(s, [])) for v, t, s in ITEMS], SS_CATS)
ss_write(out(B1, "shutterstock", "metadata-4k.csv"), [(f"Ramadan-{v}-4K60.mp4", t, keywords(s, ["4k", "uhd", "60fps"])) for v, t, s in ITEMS], SS_CATS)


def loop_kw(spec):
    kw = []
    for k in LOOP_HEAD + spec + LOOP_TAIL:
        if k not in kw:
            kw.append(k)
    return kw


for batch, rows in LOOP_BATCHES:
    ss_write(out(batch, "shutterstock", "metadata-4k.csv"), [(f"Ramadan-{v}-4K60.mp4", t, loop_kw(s)) for v, t, s in rows], SS_CATS_LOOP)
