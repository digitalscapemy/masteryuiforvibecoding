"""SUMBER tajuk + keyword sahaja. CSV akhir dijana oleh short-videos/stock-batches/make_csv.py (jangan jalankan skrip ni terus).

Jana CSV metadata Adobe Stock + Shutterstock untuk loop stok (4K 60fps), satu folder setiap batch.

python -I metadata.py  ->  <tema>/batches/<NN-...>/adobe-stock-metadata-4k.csv + shutterstock-metadata-4k.csv (sama folder dengan mp4)
Adobe: Filename, Title, Keywords, Category, Releases (Category: 18 Sports, 19 Technology, 9 Hobbies and Leisure).
Shutterstock: Filename, Description, Keywords, Categories (2), Editorial, Mature content, illustration.
Batch ditentukan dari nombor id (01-10 = batch 01, 11-20 = batch 02 ...), sama dengan video/themes.mjs.
"""
import csv
import math
import os

TAIL = ["seamless loop", "loop", "copy space", "background", "4k", "uhd", "60fps", "animation", "motion graphics",
        "no people", "nobody", "abstract", "backdrop", "digital", "illustration", "modern", "concept", "design",
        "wallpaper", "presentation", "template", "video background"]

THEMES = {
    "A": dict(slug="ai", name="AI", adobe=19, ss="Technology,Backgrounds/Textures",
              head=["artificial intelligence", "ai", "technology", "futuristic", "innovation"]),
    "E": dict(slug="ev", name="EV", adobe=19, ss="Technology,Industrial",
              head=["electric vehicle", "ev", "green technology", "clean energy", "sustainability", "renewable energy"]),
    "S": dict(slug="sukan", name="Sports", adobe=18, ss="Sports/Recreation,Backgrounds/Textures",
              head=["sports", "sport event", "competition", "championship", "games"]),
    "B": dict(slug="birthday", name="Birthday", adobe=9, ss="Holidays,Backgrounds/Textures",
              head=["birthday", "happy birthday", "party", "celebration", "festive"]),
    "T": dict(slug="tech", name="Tech", adobe=19, ss="Technology,Backgrounds/Textures",
              head=["technology", "tech", "digital", "innovation", "futuristic"]),
    "G": dict(slug="graduation", name="Graduation", adobe=12, ss="Education,Holidays",
              head=["graduation", "graduate", "education", "congratulations", "achievement"]),
    "V": dict(slug="election", name="Election", adobe=17, ss="Signs/Symbols,Backgrounds/Textures",
              head=["election", "vote", "voting", "democracy", "ballot"]),
    "N": dict(slug="energy", name="Energy", adobe=10, ss="Industrial,Science",
              head=["energy", "power", "electricity", "power generation", "energy industry"]),
    "H": dict(slug="appreciation", name="Appreciation", adobe=6, ss="Backgrounds/Textures,Miscellaneous",
              head=["appreciation", "thank you", "gratitude", "thanks", "grateful"]),
}

# (id, title, 11 keyword khusus)
ITEMS = [
    # --- Sukan S01-S10
    ("S01-StadiumLights", "Empty football stadium at night with glowing floodlights, drifting haze and striped green pitch, seamless loop background with copy space",
     ["stadium", "floodlights", "night", "football pitch", "soccer field", "arena", "sports venue", "haze", "grass stripes", "empty stands", "match night"]),
    ("S02-RunningTrack", "Athletics running track lanes at golden sunrise with heat shimmer, low angle perspective, seamless loop sports background with copy space",
     ["running track", "athletics", "lanes", "sunrise", "golden hour", "stadium", "sprint", "track and field", "perspective", "heat shimmer", "race"]),
    ("S03-PoolCaustics", "Top view swimming pool with lane ropes and shimmering water caustics on tiled floor, turquoise seamless loop background with copy space",
     ["swimming pool", "lane ropes", "top view", "caustics", "water", "turquoise", "aquatics", "swimming competition", "floats", "tiles", "ripples"]),
    ("S04-CourtSpotlight", "Basketball bouncing on polished wooden court under dramatic spotlight in dark arena, seamless loop sports background with copy space",
     ["basketball", "court", "spotlight", "hardwood floor", "arena", "bounce", "reflection", "dark", "game night", "ball", "indoor"]),
    ("S05-MedalRibbons", "Gold, silver and bronze medals hanging on ribbons gently swinging with falling gold confetti on navy, seamless loop with copy space",
     ["medals", "gold medal", "silver", "bronze", "ribbon", "award", "champion", "winner", "podium", "confetti", "achievement"]),
    ("S06-TorchCauldron", "Ceremonial flame cauldron burning at night with flickering fire, rising sparks and warm ember glow, seamless loop background with copy space",
     ["flame", "cauldron", "torch", "fire", "ceremony", "opening ceremony", "sparks", "night", "burning", "tradition", "embers"]),
    ("S07-SpeedLines", "Dynamic abstract sports background with flowing diagonal speed lines, halftone dots and energy swooshes, seamless loop with copy space",
     ["speed lines", "dynamic", "motion", "energy", "halftone", "sports background", "swoosh", "red blue yellow", "fast", "action", "bright"]),
    ("S08-BadmintonCourt", "Indoor badminton court with net and shuttlecock on the floor under warm hall lights, seamless loop sports background with copy space",
     ["badminton", "shuttlecock", "court", "net", "indoor hall", "sports hall", "green court", "racket sport", "tournament", "warm light", "game"]),
    ("S09-GrassBall", "Close up football on dewy grass slowly rotating with blurred stadium lights behind, seamless loop soccer background with copy space",
     ["football", "soccer ball", "grass", "dew", "macro", "stadium lights", "night match", "pitch", "rotation", "close up", "soccer"]),
    ("S10-TrophyPodium", "Golden trophy cup on three step podium under spotlight with shining sheen and sparkles, red curtain, seamless loop with copy space",
     ["trophy", "gold cup", "podium", "champion", "winner", "award ceremony", "spotlight", "red curtain", "victory", "first place", "sparkle"]),
    # --- AI A01-A10
    ("A01-NeuralWeb", "Glowing neural network with signal pulses flowing between layered nodes, artificial intelligence deep learning concept, seamless loop background with copy space",
     ["neural network", "deep learning", "machine learning", "nodes", "data flow", "signal", "cyan", "magenta", "navy", "connections", "network"]),
    ("A02-CircuitPulse", "Macro circuit board with light pulses running along traces into a glowing central processor chip, depth of field, seamless loop background with copy space",
     ["circuit board", "microchip", "processor", "pcb", "electronics", "data transfer", "semiconductor", "emerald", "macro", "hardware", "cpu"]),
    ("A03-WireframeBrain", "Abstract wireframe brain made of glowing points and lines slowly rotating, artificial intelligence mind concept, purple seamless loop background with copy space",
     ["brain", "wireframe", "neural", "mind", "plexus", "3d", "rotation", "violet", "purple", "cognitive computing", "intelligence"]),
    ("A04-DataRain", "Electric blue digital data rain of falling dots and dashes in depth layers, big data stream concept, seamless loop background with dark copy space band",
     ["data rain", "digital stream", "big data", "information", "cyber", "matrix", "falling", "electric blue", "data flow", "cyberspace", "stream"]),
    ("A05-HoloCore", "Futuristic holographic HUD interface with rotating rings and glowing energy core over projector, cyan sci-fi seamless loop background with copy space",
     ["hud", "hologram", "interface", "sci-fi", "energy core", "circular", "rings", "cyan", "cyberspace", "display", "user interface"]),
    ("A06-RobotArm", "Industrial robotic arm performing smooth pick and place motion on a work table in a clean white studio, automation concept, seamless loop background with copy space",
     ["robotic arm", "robot", "automation", "industry 4.0", "manufacturing", "factory", "machine", "white studio", "orange", "engineering", "smart industry"]),
    ("A07-ServerAisle", "Data center server room aisle in perspective with blinking LED racks, cold blue floor reflections and haze, seamless loop background with copy space",
     ["data center", "server room", "servers", "cloud computing", "network", "hosting", "racks", "perspective", "blue", "led", "infrastructure"]),
    ("A08-AuroraMesh", "Soft pastel generative gradient aurora with flowing silk mesh lines and grain, light AI abstract seamless loop background with copy space in center",
     ["gradient", "pastel", "aurora", "generative", "mesh", "soft", "lilac", "peach", "mint", "grain", "light"]),
    ("A09-IsoSmartCity", "Isometric smart city with data links arcing between buildings and small vehicles moving on roads, light blue IoT concept, seamless loop background with copy space",
     ["smart city", "isometric", "iot", "connectivity", "urban", "buildings", "network", "traffic", "sky blue", "white", "digital city"]),
    ("A10-GpuHeat", "Top down GPU graphics card with breathing heat map glow and spinning cooling fans, AI computing hardware, dark seamless loop background with copy space",
     ["gpu", "graphics card", "processor", "heat map", "thermal", "cooling fan", "hardware", "ai computing", "amber", "graphite", "chip"]),
    # --- Birthday B01-B10
    ("B01-CandleCake", "Birthday cake with flickering candles, pink icing drips and sprinkles on warm pastel background, seamless loop with copy space at top",
     ["birthday cake", "candles", "flickering flame", "pink icing", "sprinkles", "pastel", "dessert", "cake stand", "warm glow", "cake", "sweet"]),
    ("B02-BalloonCluster", "Colorful glossy birthday balloons gently swaying in bright blue sky with soft clouds, seamless loop with copy space on left",
     ["balloons", "colorful balloons", "blue sky", "helium balloons", "clouds", "cheerful", "kids party", "glossy", "sky", "fun", "colorful"]),
    ("B03-GoldConfetti", "Gold and white confetti and streamers falling on black background with glitter glints, luxury celebration seamless loop with copy space in center",
     ["gold confetti", "falling confetti", "streamers", "black background", "glitter", "luxury", "new year", "anniversary", "glamour", "gold", "confetti"]),
    ("B04-GiftStack", "Stack of wrapped birthday gift boxes with satin ribbons and gold bows, twinkling sparkles on festive red background, seamless loop with copy space on right",
     ["gift boxes", "presents", "wrapped gifts", "ribbon", "bow", "red and gold", "sparkles", "birthday gift", "holiday", "surprise", "gift"]),
    ("B05-BuntingLights", "Party bunting flags and warm string lights hanging on cream painted wall, cozy birthday decoration seamless loop with copy space below",
     ["bunting", "party flags", "string lights", "fairy lights", "garland", "cream wall", "terracotta", "cozy", "decoration", "birthday party", "boho"]),
    ("B06-CupcakeFlatlay", "Top view flat lay of frosted cupcakes with sprinkles and one flickering birthday candle on mint table, seamless loop with copy space",
     ["cupcakes", "flat lay", "top view", "frosting", "sprinkles", "birthday candle", "mint background", "dessert", "pastel", "bakery", "sweet treats"]),
    ("B07-PartyHats", "Kids birthday party flat lay with paper party hats, party blowers, streamers and confetti in bright primary colors on white, seamless loop with copy space",
     ["party hats", "party blower", "kids party", "flat lay", "confetti", "streamers", "primary colors", "white background", "fun", "children", "top view"]),
    ("B08-SparklerNight", "Sparklers and small fireworks bursting over dark purple night sky with crackling sparks, celebration seamless loop with copy space on left",
     ["sparklers", "fireworks", "night sky", "purple", "sparks", "new year", "birthday night", "city skyline", "glow", "night", "firework"]),
    ("B09-RoseGoldGarland", "Elegant rose gold, blush, white and chrome balloon garland on marble backdrop with soft light sheen, seamless loop with copy space",
     ["balloon garland", "rose gold", "chrome balloons", "blush pink", "marble", "elegant", "luxury party", "bridal shower", "birthday decor", "eucalyptus", "balloons"]),
    ("B10-DiscoBall", "Rotating mirror disco ball with magenta and cyan light spots sweeping across dark party wall, nightclub seamless loop with copy space on right",
     ["disco ball", "mirror ball", "light spots", "magenta", "cyan", "nightclub", "dance party", "retro", "disco", "party lights", "neon"]),
    # --- EV E01-E10
    ("E01-ChargeNight", "Electric car charging at a modern station at night with glowing energy cable, wet reflections, seamless loop background with copy space",
     ["electric car", "ev charging", "charging station", "night", "energy cable", "wet reflection", "teal", "sustainable transport", "zero emission", "battery charging", "plug"]),
    ("E02-WindHills", "Wind turbines rotating on rolling green hills at sunrise with soft morning haze, renewable energy seamless loop with copy space",
     ["wind turbine", "wind farm", "sunrise", "green hills", "clean power", "morning mist", "landscape", "eco", "alternative energy", "wind power", "rural"]),
    ("E03-SolarField", "Solar panel farm in perspective with sunlight glint sweeping across cells under clear blue sky, seamless loop with copy space",
     ["solar panels", "solar farm", "photovoltaic", "sunlight", "blue sky", "power plant", "sun glint", "field", "solar energy", "solar power", "sun"]),
    ("E04-BatteryCell", "Cutaway lithium battery cells with glowing green energy level waves on dark technical grid, seamless loop with copy space",
     ["battery", "lithium ion", "battery cell", "energy storage", "charging", "green glow", "ev battery", "power level", "dark background", "electricity", "cutaway"]),
    ("E05-IsoGreenCity", "Isometric green eco city with solar roofs, trees, wind turbine and electric cars driving on roads, seamless loop with copy space",
     ["isometric", "smart city", "eco city", "solar roof", "electric vehicles", "green urban", "sustainable city", "wind turbine", "city map", "mint", "urban"]),
    ("E06-CircuitLeaf", "Macro green leaf with glowing circuit board veins and energy pulses, dew drops on dark green background, seamless loop with copy space",
     ["circuit leaf", "eco tech", "leaf veins", "circuit board", "dew drops", "digital nature", "clean tech", "macro", "leaf", "nature", "green"]),
    ("E07-HydroDam", "Hydroelectric dam with flowing spillway water, mist and river in mountain valley, renewable hydropower seamless loop with copy space",
     ["hydroelectric", "dam", "hydropower", "waterfall", "spillway", "mountains", "river", "clean power", "water energy", "valley", "mist"]),
    ("E08-StudioEV", "Futuristic electric car side profile in dark studio with light reflection sweeping over silver body and cyan underglow, seamless loop with copy space",
     ["electric car", "concept car", "studio", "car reveal", "silver car", "reflection", "underglow", "futuristic vehicle", "automotive", "dark background", "car"]),
    ("E09-SmartGrid", "Power lines and transmission towers at dusk with energy pulses traveling along cables and town lights, smart grid seamless loop with copy space",
     ["power lines", "smart grid", "transmission tower", "electricity", "dusk", "energy network", "pylon", "sunset", "power grid", "energy transfer", "utility"]),
    ("E10-GreenGlobe", "Rotating Earth globe with orbiting green energy rings and leaves in deep space, sustainability concept seamless loop with copy space",
     ["earth", "globe", "green planet", "orbit", "eco", "environment", "space", "rotating globe", "renewable future", "world", "planet"]),
    # --- batch 02
    ("A11-AssistantBubbles", "AI chatbot assistant conversation, frosted glass chat bubbles floating with typing indicator on soft lavender background, seamless loop with copy space",
     ["ai assistant", "chatbot", "chat bubbles", "conversation", "glassmorphism", "typing indicator", "messaging", "virtual assistant", "user interface", "lavender", "generative ai"]),
    ("A12-GlassDashboard", "Glassmorphism AI analytics dashboard with animated bar charts, line graph and donut rings on indigo teal gradient, seamless loop with copy space",
     ["dashboard", "data analytics", "glassmorphism", "business intelligence", "charts", "infographic", "big data", "machine learning", "statistics", "ui design", "indigo"]),
    ("A13-QuantumChandelier", "Gold quantum computer chandelier cryostat hanging in dark space with cold blue glow and moving sheen, seamless loop with copy space",
     ["quantum computer", "quantum computing", "qubit", "cryostat", "dilution refrigerator", "gold", "supercomputer", "physics", "research", "science", "chandelier"]),
    ("A14-FiberOptics", "Fiber optic cable strands with light pulses traveling to glowing tips, cyan violet on black, data transfer network, seamless loop with copy space",
     ["fiber optics", "optical fiber", "data transfer", "internet", "network", "broadband", "light pulses", "telecommunication", "connectivity", "cyan", "violet"]),
    ("A15-VoiceWave", "AI voice assistant circular audio spectrum waveform around glossy gradient orb on dark plum background, speech recognition, seamless loop with copy space",
     ["voice assistant", "audio spectrum", "sound wave", "speech recognition", "voice ai", "equalizer", "waveform", "orb", "music visualizer", "gradient", "neon"]),
    ("A16-DroneSwarm", "Night drone light show swarm morphing between sphere and cube formations above city skyline silhouette, seamless loop with copy space",
     ["drone show", "drone swarm", "light show", "night sky", "city skyline", "formation", "swarm intelligence", "autonomous drones", "celebration", "urban", "drones"]),
    ("A17-HexGrid", "Isometric gold hexagon honeycomb grid with glowing ripple waves on black, abstract technology background, seamless loop with copy space",
     ["hexagon", "honeycomb", "isometric", "gold", "ripple", "blockchain", "grid", "luxury technology", "geometric", "black", "cells"]),
    ("A18-SiliconWafer", "Macro silicon wafer with microchip die grid and iridescent rainbow sheen, tweezers in foreground, grey studio, seamless loop with copy space",
     ["silicon wafer", "semiconductor", "microchip", "chip manufacturing", "wafer fab", "iridescent", "nanotechnology", "electronics", "integrated circuit", "macro", "industry"]),
    ("A19-CodeEditor", "Abstract dark code editor windows with colorful syntax bars scrolling and blinking cursor in 3D perspective, programming background, seamless loop with copy space",
     ["code editor", "programming", "software development", "coding", "developer", "ide", "syntax highlighting", "ai coding", "computer screen", "dark mode", "software"]),
    ("A20-SynthTerrain", "Retro synthwave wireframe terrain moving forward toward striped neon sun, 80s retrowave landscape in magenta purple orange, seamless loop with copy space",
     ["synthwave", "retrowave", "wireframe", "80s retro", "neon", "sunset", "outrun", "grid landscape", "vaporwave", "digital landscape", "purple"]),
    ("E11-PlugMacro", "Macro electric car charging plug in port with glowing blue LED ring and glossy paint reflections, seamless loop background with copy space",
     ["ev charging plug", "charging port", "electric car", "led ring", "blue glow", "macro", "glossy paint", "connector", "automotive", "close up", "plug"]),
    ("E12-ElectricBus", "Electric bus waiting at modern green roof bus stop in light rain with puddle reflections, seamless loop public transport background with copy space",
     ["electric bus", "bus stop", "green roof", "rain", "public transport", "puddle reflection", "sustainable city", "zero emission", "urban mobility", "overcast", "commute"]),
    ("E13-WaveEnergy", "Ocean wave energy buoys bobbing on rolling sea at dusk with orange sunset, seamless loop renewable energy background with copy space",
     ["wave energy", "ocean buoys", "marine renewable", "tidal power", "sunset sea", "dusk", "swell", "offshore", "blue economy", "seascape", "ocean"]),
    ("E14-SolarHomeCutaway", "Flat illustration of house cross section with rooftop solar, home battery and electric car in garage, energy flow lines, seamless loop with copy space",
     ["solar home", "home battery", "energy storage", "rooftop solar", "electric car", "garage charger", "energy flow", "smart home", "flat illustration", "pastel", "house"]),
    ("E15-ForestAerial", "Top down aerial view of lush forest canopy with winding river and drifting cloud shadows, carbon neutral seamless loop background with copy space",
     ["aerial forest", "tree canopy", "river", "top down", "drone view", "carbon neutral", "rainforest", "cloud shadows", "nature", "deep green", "carbon offset"]),
    ("E16-Geothermal", "Geothermal power plant with cooling towers and rising steam plumes below volcanic mountains in morning light, seamless loop with copy space",
     ["geothermal", "power plant", "cooling towers", "steam", "volcano", "pipelines", "hot spring", "morning light", "earth tones", "geothermal energy", "industry"]),
    ("E17-RecycleLoop", "Recycling loop of three curved arrows made of green leaves rotating on beige paper texture, eco circular economy seamless loop with copy space",
     ["recycling", "recycle symbol", "leaves", "circular economy", "eco friendly", "zero waste", "paper texture", "sprout", "green arrows", "environment", "reuse"]),
    ("E18-BlueprintChassis", "Technical blueprint wireframe of electric vehicle skateboard chassis with battery pack and motors, scanning line, seamless loop with copy space",
     ["ev chassis", "blueprint", "wireframe", "battery pack", "electric motor", "skateboard platform", "engineering", "technical drawing", "automotive design", "scan line", "grid"]),
    ("E19-HydrogenBubbles", "Water electrolysis glass tank with electrodes and rising hydrogen and oxygen bubble streams in clean aqua lab light, seamless loop with copy space",
     ["hydrogen", "electrolysis", "green hydrogen", "bubbles", "electrodes", "laboratory", "water tank", "fuel cell", "science", "aqua", "chemistry"]),
    ("E20-ChargingLotAerial", "Top down aerial view of parking lot with EV charging bays, electric cars and glowing energy lines on sunny day with tree shadows, seamless loop with copy space",
     ["ev charging station", "parking lot", "aerial view", "top down", "electric cars", "charging bays", "green parking", "energy lines", "sunny day", "tree shadows", "infrastructure"]),
    ("S11-ClayTennis", "Tennis ball on orange clay court baseline with drifting dust and warm afternoon sun rays, blurred net, seamless loop background with copy space",
     ["tennis", "clay court", "tennis ball", "baseline", "orange clay", "dust", "afternoon sun", "sun rays", "tennis net", "tournament", "racket sport"]),
    ("S12-GolfTee", "Golf ball on wooden tee on misty green fairway at sunrise with distant flag pin and sparkling dew, seamless loop background with copy space",
     ["golf", "golf ball", "tee", "fairway", "sunrise", "flag pin", "golf course", "dew", "mist", "green grass", "morning"]),
    ("S13-BoxingRing", "Empty boxing ring corner with red ropes and hanging boxing gloves under hazy spotlight in dark arena, seamless loop background with copy space",
     ["boxing", "boxing ring", "boxing gloves", "ring ropes", "corner post", "spotlight", "arena", "fight night", "combat sport", "haze", "dark"]),
    ("S14-IceRink", "Top view of ice hockey rink surface with skate scratches, rink markings and resting puck, shimmering cold reflections, seamless loop with copy space",
     ["ice rink", "ice hockey", "puck", "top view", "skate marks", "ice surface", "faceoff circle", "winter sport", "cold", "arena", "frozen"]),
    ("S15-BeachVolley", "Beach volleyball net and ball on sand at sunset with gentle waves rolling to shore and glittering sea, seamless loop background with copy space",
     ["beach volleyball", "volleyball net", "volleyball", "beach", "sunset", "sand", "ocean waves", "summer sport", "coast", "golden hour", "vacation"]),
    ("S16-Velodrome", "Banked wooden velodrome track curve with lane lines and sliding light reflections under indoor arena lights, seamless loop with copy space",
     ["velodrome", "track cycling", "banked track", "wooden track", "cycling", "lane lines", "indoor arena", "curve", "speed", "wood grain", "sports hall"]),
    ("S17-SepakTakraw", "Woven rattan sepak takraw ball slowly rotating on green court in tropical village hall with net behind, seamless loop background with copy space",
     ["sepak takraw", "rattan ball", "woven ball", "kick volleyball", "southeast asia", "malaysia", "traditional sport", "court", "net", "tropical", "kampung"]),
    ("S18-GymDumbbells", "Dark moody gym with hex dumbbell rack and barbell with plates, teal rim light sweeping across, seamless loop fitness background with copy space",
     ["gym", "dumbbells", "barbell", "weight plates", "fitness", "workout", "strength training", "rack", "teal light", "bodybuilding", "dark"]),
    ("S19-BowlingLane", "Glossy bowling lane in one point perspective with pins at the end and pulsing neon side lights, seamless loop background with copy space",
     ["bowling", "bowling lane", "bowling pins", "neon lights", "perspective", "bowling alley", "glossy wood", "nightlife", "leisure", "strike", "game"]),
    ("S20-ArcheryTarget", "Archery target with arrow in the gold centre on sunny grass field, fluttering wind flag and drifting clouds, seamless loop background with copy space",
     ["archery", "archery target", "arrow", "bullseye", "bow sport", "target face", "wind flag", "grass field", "outdoor", "sunny day", "accuracy"]),
    ("B11-DonutWall", "Glazed sprinkle donuts hanging on pink pegboard against mint wall with gentle swing and sprinkle glints, birthday party seamless loop with copy space",
     ["donut wall", "pegboard", "glazed donuts", "sprinkles", "pastel mint", "pink", "dessert table", "sweet treats", "bakery", "kids party", "donuts"]),
    ("B12-StarPinata", "Colorful paper fringe star pinata with tassels swinging gently on rope over sunny yellow sunburst backdrop, festive seamless loop with copy space",
     ["pinata", "star pinata", "paper fringe", "tassels", "fiesta", "colorful", "yellow background", "sunburst", "kids party", "rainbow", "fun"]),
    ("B13-NeonIcons", "Neon tube birthday cake, balloon and gift box icons glowing and flickering on dark brick wall with wet floor reflections, seamless loop with copy space",
     ["neon sign", "neon icons", "brick wall", "birthday cake", "balloon", "gift box", "glow", "nightlife", "retro", "party night", "dark background"]),
    ("B14-IceCreamCones", "Retro ice cream cones with dripping scoops, sprinkles and flickering birthday candles on peach and cream striped backdrop, seamless loop with copy space",
     ["ice cream cone", "birthday candle", "retro", "pastel stripes", "dessert", "sprinkles", "summer party", "flame flicker", "sweet", "waffle cone", "ice cream"]),
    ("B15-PompomCeiling", "Pastel tissue paper pompoms, honeycomb balls and paper fans hanging from ceiling and gently swaying, party decor seamless loop with copy space",
     ["paper pompoms", "honeycomb ball", "paper fan", "hanging decorations", "pastel", "nursery", "baby shower", "birthday decor", "ceiling", "soft colors", "party decoration"]),
    ("B16-CandlelitDinner", "Elegant candlelit birthday dinner table with cake slice, flickering taper candles, flowers and juice glasses in warm dim restaurant, seamless loop with copy space",
     ["candlelight dinner", "taper candles", "cake slice", "fine dining", "restaurant", "warm light", "elegant", "birthday dinner", "flowers", "table setting", "romantic"]),
    ("B17-MagicGiftGlow", "Magical gift box with lid gently lifting as golden light rays and sparkles rise from inside on deep teal background, seamless loop with copy space",
     ["gift box", "magic", "golden light", "present", "surprise", "sparkles", "teal background", "glow", "birthday gift", "christmas gift", "light rays"]),
    ("B18-PoppersFlatlay", "Top view black table with gold party poppers, curled streamers and scattered metallic confetti with travelling light glints, seamless loop with copy space",
     ["party popper", "flat lay", "top view", "black table", "gold confetti", "streamers", "new year", "metallic", "luxury", "confetti", "gold"]),
    ("B19-PaperCutCake", "Layered 3D paper cut birthday cake with paper candles and hanging paper stars swaying on pastel lilac background, seamless loop with copy space",
     ["paper cut", "papercraft", "layered paper", "birthday cake", "paper stars", "pastel lilac", "candles", "cute", "kids birthday", "greeting", "craft"]),
    ("B20-CandyLand", "Candy land with cotton candy, swirl lollipops and gumball jar on pink counter with sugar sparkles and candy stripe backdrop, seamless loop with copy space",
     ["candy", "cotton candy", "lollipop", "gumball", "sweets", "candy shop", "pink", "candy stripes", "kids party", "sugar", "sweet background"]),
]


# Batch baru (pipeline): satu file JSON setiap tema dalam meta/<slug>.json, ditulis oleh agent:
# [{"id": "A021-Name", "title": "...", "keywords": ["...", ... 25 khusus]}, ...]
import glob
import json
import re

for _f in sorted(glob.glob(os.path.join(os.path.dirname(os.path.abspath(__file__)), "meta", "*.json"))):
    with open(_f, encoding="utf-8") as _fh:
        for _r in json.load(_fh):
            ITEMS.append((_r["id"], _r["title"], _r["keywords"]))


def batch_dir(vid):
    th, n = THEMES[vid[0]], int(re.match(r"[A-Z](\d+)", vid).group(1))
    b = math.ceil(n / 10)
    return f"{th['slug']}/batches/{b:02d}-{th['slug']}-{vid[0]}{b * 10 - 9:02d}-{vid[0]}{b * 10:02d}"


def keywords(vid, spec):
    out = []
    for k in THEMES[vid[0]]["head"] + spec + TAIL:
        if k not in out:
            out.append(k)
    return out[:60]


groups = {}
for it in ITEMS:
    groups.setdefault(batch_dir(it[0]), []).append(it)

for d, rows in groups.items():
    os.makedirs(d, exist_ok=True)
    with open(os.path.join(d, "adobe-stock-metadata-4k.csv"), "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["Filename", "Title", "Keywords", "Category", "Releases"])
        for vid, title, spec in rows:
            assert len(title) <= 200, (vid, len(title))
            kw = keywords(vid, spec)
            assert 25 <= len(kw), (vid, len(kw))
            w.writerow([f"{THEMES[vid[0]]['name']}-{vid}-4K60.mp4", title, ", ".join(kw), THEMES[vid[0]]["adobe"], ""])
    with open(os.path.join(d, "shutterstock-metadata-4k.csv"), "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["Filename", "Description", "Keywords", "Categories", "Editorial", "Mature content", "illustration"])
        for vid, title, spec in rows:
            kw = keywords(vid, spec)
            assert len(title.split()) >= 5 and 7 <= len(kw)
            w.writerow([f"{THEMES[vid[0]]['name']}-{vid}-4K60.mp4", title, ", ".join(kw), THEMES[vid[0]]["ss"], "no", "no", "no"])
    print(d, len(rows))
