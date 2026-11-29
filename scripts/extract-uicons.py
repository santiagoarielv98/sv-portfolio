"""Extrae glifos de una fuente Uicons a paths SVG (ADR 0006).

Para añadir un icono: agregarlo a ICONOS, descargar de github.com/flaticon/flaticon-uicons
(src/uicons) la fuente .woff y el CSS de Regular y Bold Rounded, y ejecutar con fonttools:

    pip install fonttools
    python scripts/extract-uicons.py uicons-regular-rounded.woff regular-rounded.css fi-rr regular.json
    python scripts/extract-uicons.py uicons-bold-rounded.woff rounded.css fi-br bold.json

Después, copiar los paths a src/components/ui/icons/uicons.ts (uiconsRegular / uiconsBold).
"""
import json
import re
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

font_path, css_path, prefix, out_path = sys.argv[1:5]

# nombre semántico del portfolio -> nombre del icono en Uicons
ICONOS = {
    "info": "info",
    "consejo": "bulb",
    "aviso": "triangle-warning",
    "error": "cross-circle",
    "exito": "check-circle",
    "cerrar": "cross-small",
    "flecha": "arrow-right",
    "externo": "arrow-up-right-from-square",
    "sol": "sun",
    "luna": "moon",
}

css = open(css_path, encoding="utf-8").read()
font = TTFont(font_path)
cmap = font.getBestCmap()
glyphs = font.getGlyphSet()
ascent = font["hhea"].ascent

result = {}
for semantico, nombre in ICONOS.items():
    m = re.search(r"\.%s-%s:before\s*\{\s*content:\s*\"\\([0-9a-f]+)\"" % (prefix, re.escape(nombre)), css)
    if not m:
        sys.exit(f"no encontrado: {prefix}-{nombre}")
    pen = SVGPathPen(glyphs)
    # Fuente: y hacia arriba desde la línea base. SVG: y hacia abajo desde arriba.
    glyphs[cmap[int(m.group(1), 16)]].draw(TransformPen(pen, (1, 0, 0, -1, 0, ascent)))
    result[semantico] = pen.getCommands()

json.dump({"upm": font["head"].unitsPerEm, "icons": result}, open(out_path, "w", encoding="utf-8"))
print("ok", prefix, font["head"].unitsPerEm, len(result))
