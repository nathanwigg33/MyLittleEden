"""16x16 icons for forest forageables, animal products and ranch supplies."""
from PIL import Image

PAL = {
    '.': None, 'k': (52, 30, 20),
    'G': (40, 110, 50), 'g': (78, 160, 66), 'l': (150, 210, 96),          # greens
    'D': (30, 70, 40), 'd': (52, 112, 70), 'm': (110, 180, 120),           # dark / mint greens
    'P': (60, 24, 60), 'p': (110, 50, 120), 'q': (170, 110, 190),          # purples
    'B': (26, 20, 34), 'b': (60, 50, 80), 'h': (140, 130, 170),            # black berry
    'T': (110, 72, 40), 't': (170, 120, 70), 'u': (220, 180, 120), 'U': (240, 216, 170),   # tans / browns
    'O': (200, 100, 20), 'o': (240, 150, 40), 'y': (255, 210, 90), 'Y': (255, 240, 170),   # orange / yellow
    'R': (170, 30, 40), 'r': (230, 60, 60), 's': (255, 150, 150),          # reds
    'W': (250, 250, 245), 'w': (215, 220, 230), 'v': (170, 180, 200), 'c': (130, 170, 220),   # whites / snow blues
    'C': (120, 76, 44), 'e': (90, 54, 30), 'E': (60, 36, 22),              # dark browns
    'S': (130, 140, 150), 'x': (190, 200, 210), 'X': (90, 100, 110),       # metal
    'K': (196, 112, 64), 'n': (226, 150, 96),                              # clay
}

ICONS = {
    'morel': ["......kkkk......", ".....kuTuTk.....", "....kTuTuTuk....", "....kuTuTuTk....", "...kTuTuTuTuk...", "...kuTuTuTuTk...", "...kTuTuTuTuk...", "....kuTuTuTk....",
              "....kkUUUUkk....", ".....kUUUUk.....", ".....kUUuUk.....", ".....kUUuUk.....", ".....kUUUuk.....", "....kUUUUUuk....", "....kkkkkkkk....", "................"],
    'mint': ["................", ".......kk.......", "......kmmk......", ".....kmmmdk.....", "..kk..kmdk..kk..", ".kmmk.kdk..kmmk.", ".kmmdkkdkkkmmdk.", "..kmdddddddmdk..",
             "...kkkdDdkkkk...", "..kmmkkDkkmmk...", ".kmmmdkDkdmmmk..", ".kmmddkDkkddmk..", "..kkkk.Dk.kkk...", ".......Dk.......", ".......kk.......", "................"],
    'mulberry': ["................", "........kkk.....", ".......kgglk....", "......kgglllk...", ".....kGggglk....", "...kkkkkGgkk....", "..kpPbk.kkkpbk..", "..kPbPk...kPPk..",
                 "..kbPhk..kPbhk..", "..kPbPk..kbPPk..", "..kPhbk..kPbPk..", "..kbPPk..kPhbk..", "...kPk....kPk...", "....k......k....", "................", "................"],
    'wildgrape': ["................", ".......kk..kkk..", "......kGk.kglk..", "......kGkkgllk..", ".....kkkkkGglk..", "....kpqpkkkkk...", "...kpqpqpk......", "...kppqppk......",
                  "..kpqpkpqpk.....", "..kppkppqpk.....", "...kpqpqppk.....", "...kppqppk......", "....kpqpk.......", ".....kpk........", "......k.........", "................"],
    'caper': ["................", "...........kk...", "..........kGk...", ".........kGk....", "...kk...kGk.....", "..kllk.kGk..kk..", "..klgkkGk..klk..", "...kkkGGkkkglk..",
              "....kGk.kGkkk...", "...kmlk..kGk....", "..kmllgk.kmlk...", "..kllggk.kllgk..", "..kgllgk.kglgk..", "...kggk...kggk..", "....kk.....kk...", "................"],
    'hyssop': ["................", "......kk........", ".....kqck.......", "....kqpqck......", ".....kpqk..kk...", "....kqcpk.kqck..", ".....kgk.kqpqk..", ".....kGk..kpk...",
               "..kk.kGk.kqck...", ".kglkkGk..kgk...", "..kglkGkkkGk....", "...kgkGkkGk.....", "....kkGGGk......", "......kGk.......", "......kkk.......", "................"],
    'chanterelle': ["................", "................", "..kkkkkkk.......", ".kyyoyyyok......", "kyoyyoyyyok.....", "koOoOoOoOok.kkkk", ".kkOoooOkk.kyoyo", "...kOooOk.koOoOo",
                    "...kOyoOk..kkOok", "....kOyk....kOOk", "....kOyok...kOyk", "...kOyyok..kOyyk", "...kkkkkk..kkkkk", "................", "................", "................"],
    'blackberry': ["................", ".....kk.........", "....kGGk..kk....", "...kGglgkkGk....", "....kkGGGGk.....", "...kkkkkGkkkk...", "..kbBbBkkbBbBk..", ".kBhBbBbkBhBbBk.",
                   ".kbBbBhBkbBbhBk.", ".kBbhBbBkBbBbBk.", ".kbBbBbBkbBhBbk.", "..kBbBhk.kBbBk..", "...kkkk...kkk...", "................", "................", "................"],
    'almond': ["................", "................", "..kkk.....kkk...", ".kutuk...kutuk..", "kuUtutk.kuUtutk.", "kuUtutk.kuUtutk.", "ktuUtTk.ktuUtTk.", "kttutTk.kttutTk.",
               ".kttTk...kttTk..", ".ktTTk...ktTTk..", "..kTk.....kTk...", "...k.......k....", "................", "................", "................", "................"],
    'bitterherb': ["................", ".....k...k......", "....kdk.kdk..k..", "...kddkkdDk.kdk.", "...kdDkkdDkkddk.", "..kddDkdDdkkdDk.", "..kdDkkdDkkdDk..", "...kdDkdDkkdDk..",
                   "....kdDdDkdDk...", ".....kdDdDdDk...", "......kUUUUk....", "......kRRRRk....", "......kUuuUk....", "......kuUuuk....", "......kkkkkk....", "................"],
    'holly': ["................", "..k.....k.......", ".kGk...kGk......", "kGgGk.kGgGkk....", ".kgGGkGgGGgk....", "kGgGGgGGgGk.....", ".kkGgGgkkk......", "...kGGk.kkk.....",
              "..kkk.kkrRrk....", ".krRrk.krsRk.kk.", ".kRsRk.kRRrkkGk.", ".kRRrk..kkkkGgk.", "..kkk.....kGgGk.", "..........kGgk..", "...........kk...", "................"],
    'snowcap': ["................", "................", "....kkkkkk......", "...kWWWWwWk.....", "..kWWWWWWwwk....", ".kWWcWWWWwvwk...", ".kWWWWWcWWwvk...", ".kwwvwwvwwvvk...",
                "..kkkkkkkkkk....", ".....kWWWk......", ".....kWWwk......", ".....kWWwk......", ".....kWWwk......", "....kWWWwvk.....", "....kkkkkkk.....", "................"],
    'honeycomb': ["................", "....kkkkkkk.....", "...kyYkyYkyk....", "..kykoykoykok...", "..kyYkyYkyYk....", "..kokykoykoyk...", "..kyYkyYkyYk....", "..kokykoykoyk...",
                  "..kyYkyYkyYk....", "..kokykoykoyk...", "...koykoykok....", "....kkkokkk.....", "........ko......", "........ok......", ".........k......", "................"],
    'truffle': ["................", "................", "................", "......kkkk......", "....kkCeCCkk....", "...kCeCCeCCek...", "..kCCeCtCeCCek..", "..keCCeCCeCtCk..",
                "..kCeCCeCCeCek..", "..kECeCeCCeCEk..", "...kECEeCECEk...", "....kkEEEEkk....", "......kkkk......", "................", "................", "................"],
    'egg': ["................", "................", "................", "......kkkk......", ".....kWWWWk.....", "....kWWWWwWk....", "....kWWWWWwk....", "...kWWWWWWwvk...",
            "...kWWWWWWwvk...", "...kwWWWWwwvk...", "....kwwwwwvk....", ".....kkvvkk.....", "......kkkk......", "................", "................", "................"],
    'egg_l': ["......kkkk......", ".....kUUUUk.....", "....kUUUUuUk....", "...kUUUUUUuuk...", "...kUUUUUUuuk...", "..kUUUUUUUUutk..", "..kUUUUUUUUutk..", "..kUUUUUUUuutk..",
              "..kuUUUUUUuutk..", "..kuuUUUUuuttk..", "...kuuuuuuttk...", "...kkuuuutttk...", ".....kkkkkk.....", "............Y...", "...........YYY..", "............Y..."],
    'milk': ["................", ".....kkkkkk.....", ".....kWWWWk.....", "......kKKk......", ".....kKnnKk.....", "....kKnnKKKk....", "...kKnnKKKKKkkk.", "...kKnKKKKKKk.k.",
             "...kKnKKKKKKk.k.", "...kKnKKKKKKkk..", "...kKKKKKKKKk...", "....kKKKKKKk....", ".....kkkkkk.....", "................", "................", "................"],
    'milk_l': [".....kkkkkk.....", ".....kWWWWk.....", "......kKKk......", ".....kKnnKk.....", "....kKnnKKKk....", "...kKnnKKKKKkkk.", "..kKnnKKKKKKk.k.", "..kKnKKKKKKKk.k.",
               "..kKnKKKKKKKk.k.", "..kKnKKKKKKKkk..", "..kKKKKKKKKKk...", "...kKKKKKKKk....", "....kkkkkkk.YY..", "...........YYYY.", "............YY..", "................"],
    'gmilk': ["................", ".....kkkkkk.....", ".....kWWWWk.....", "......kuuk......", ".....kuUUuk.....", "....kuUUuuuk....", "...kuUUuuuuukkk.", "...kTTTTTTTTk.k.",
              "...kuUuuuuuuk.k.", "...kuUuuuuuukk..", "...kuuuuuuuuk...", "....kuuuuuuk....", ".....kkkkkk.....", "................", "................", "................"],
    'gmilk_l': [".....kkkkkk.....", ".....kWWWWk.....", "......kuuk......", ".....kuUUuk.....", "....kuUUuuuk....", "...kuUUuuuuukkk.", "..kTTTTTTTTTk.k.", "..kuUuuuuuuuk.k.",
                "..kuUuuuuuuuk.k.", "..kuUuuuuuuukk..", "..kuuuuuuuuuk...", "...kuuuuuuuk....", "....kkkkkkk.YY..", "...........YYYY.", "............YY..", "................"],
    'wool': ["................", "................", ".....kkk.kkk....", "....kWWWkWWWk...", "..kkWWwWWWwWWk..", ".kWWWwWWWwWWWwk.", ".kWwWWWwWWWwWWk.", "kWWWwWWWWwWWwWk.",
             "kWwWWWwWWWWwWWk.", ".kWWwWWWwWwWWwk.", ".kwWWWwWWWWWwk..", "..kvwwWWwwwvk...", "...kkvvvvvkk....", ".....kkkkk......", "................", "................"],
    'cheese': ["................", "................", "................", "........kkk.....", "......kkyyYk....", "....kkyyyyyYk...", "..kkyyyyyyyyYk..", ".kYYYYYYYYYYYYk.",
               ".kyykyyyyykyyok.", ".kyyyyykyyyyyok.", ".kyykyyyyyykyok.", ".koooooooooooOk.", "..kkkkkkkkkkkk..", "................", "................", "................"],
    'gcheese': ["................", "................", "................", "........kkk.....", "......kkWWWk....", "....kkWWWWWWk...", "..kkWWWWWWWWWk..", ".kWWWWWWWWWWWWk.",
                ".kWwvWWWWWvWWwk.", ".kWWWWWvWWWWWwk.", ".kWvWWWWWWWvWwk.", ".kgggggggggggdk.", "..kkkkkkkkkkkk..", "................", "................", "................"],
    'woolcloth': ["................", "................", "...kkkkkkkkkk...", "..kUUUUUUUUUUk..", "..kUURRRRRRUUk..", "..kUUUUUUUUUUk..", "..kuuuuuuuuuuk..", "..kUUUUUUUUUUk..",
                  "..kUURRRRRRUUk..", "..kUUUUUUUUUUk..", "..kuuuuuuuuuuk..", "..kUUUUUUUUUUk..", "..kUURRRRRRUUk..", "..kkkkkkkkkkkk..", "................", "................"],
    'hay': ["................", "....k..k..k.....", "...kyk.kyk.ky...", "..kyYykyYykyYk..", "..kyoyyyoyyoyk..", "..kyyoyyyoyyyk..", "..kYyyoyYyyoyk..", "..kCCCCCCCCCCk..",
            "..kyoyyyoyyyyk..", "..kyyyoyyyoyyk..", "..kyYyyyyYyyok..", "..kCCCCCCCCCCk..", "..kyoyyoyyyoyk..", "..kkkkkkkkkkkk..", "................", "................"],
    'pail': ["................", "......kkkk......", ".....kX..Xk.....", "....kX....Xk....", "...kX......Xk...", "..kkkkkkkkkkkk..", "..kxWWWWWWWWSk..", "..kxSSSSSSSSXk..",
             "...kxSSSSSSXk...", "...kxSSSSSSXk...", "...kXXXXXXXXk...", "...kxSSSSSSXk...", "....kxSSSSXk....", "....kkkkkkkk....", "................", "................"],
    'shears': ["................", "..kk........kk..", "..kxk......kxk..", "...kxk....kxk...", "....kxk..kxk....", ".....kxkkxk.....", "......kxxk......", "......kXXk......",
               ".....kRkkRk.....", "....kRrk.kRrk...", "...kRrk...kRrk..", "..kRrRk...kRrRk.", "..kRkRk...kRkRk.", "..kRRRk...kRRRk.", "...kkk.....kkk..", "................"],
}


def icon(name):
    rows = ICONS[name]; im = Image.new('RGBA', (16, 16)); px = im.load()
    for y, row in enumerate(rows):
        assert len(row) == 16, (name, y, len(row))
        for x, ch in enumerate(row):
            c = PAL[ch]
            if c: px[x, y] = c + (255,)
    return im


if __name__ == '__main__':
    ks = list(ICONS); per = 9
    out = Image.new('RGBA', (16 * per + per, 17 * ((len(ks) + per - 1) // per)), (232, 220, 192, 255))
    for i, k in enumerate(ks): out.alpha_composite(icon(k), ((i % per) * 17, (i // per) * 17))
    out.resize((out.width * 6, out.height * 6), Image.NEAREST).save('/tmp/foresticons.png')
