"""Makes "Pavement", the site's display font: Overpass Black, stretched 1.55 times
as tall, the way lettering is stretched when it is painted on a road.

    pip install fonttools brotli
    python scripts/pavement-font.py Overpass[wght].ttf

Writes src/fonts/pavement.woff2 (for the pages) and pavement.ttf (for the social
cards). Overpass is under the SIL Open Font License, and so is this: src/fonts/OFL.txt.
"""
import sys

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

TALL = 1.55
LETTERS = [*range(0x20, 0x7F), *range(0xA0, 0x180), 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2026, 0x2022, 0x2192, 0x20B9]

font = instantiateVariableFont(TTFont(sys.argv[1]), {"wght": 900})
options = Options()
options.layout_features = ["kern", "liga", "mark", "mkmk", "ccmp", "locl"]
options.hinting = False
options.notdef_outline = True
subsetter = Subsetter(options)
subsetter.populate(unicodes=LETTERS)
subsetter.subset(font)

glyphs = font["glyf"]
for name in font.getGlyphOrder():
    glyph = glyphs[name]
    if glyph.isComposite():
        for part in glyph.components:
            part.y = round(part.y * TALL)
    elif glyph.numberOfContours > 0:
        glyph.coordinates.scale((1, TALL))
        glyph.coordinates.toInt()
for name in font.getGlyphOrder():
    glyphs[name].recalcBounds(glyphs)

# Room for one accent above and a descender below, at the stretched size.
hhea, os2 = font["hhea"], font["OS/2"]
for table, keys in ((hhea, ["ascent", "descent"]), (os2, ["sTypoAscender", "sTypoDescender", "usWinAscent", "usWinDescent", "sxHeight", "sCapHeight"])):
    for key in keys:
        setattr(table, key, round(getattr(table, key) * TALL))
hhea.lineGap = os2.sTypoLineGap = 0

names = {1: "Pavement", 3: "Pavement 1.0", 4: "Pavement", 6: "Pavement-Regular", 16: "Pavement"}
for record in font["name"].names:
    if record.nameID in names:
        record.string = names[record.nameID]

font.save("src/fonts/pavement.ttf")
font.flavor = "woff2"
font.save("src/fonts/pavement.woff2")
