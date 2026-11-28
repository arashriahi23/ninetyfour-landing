"""Preserve complete paths from the designer's separated frame export."""
import json
from pathlib import Path
import xml.etree.ElementTree as ET

assets = Path(__file__).resolve().parents[1] / "public/assets/in-good-taste"
root = ET.parse(assets / "rug-frame-source.svg").getroot()
paths = list(root.iter("{http://www.w3.org/2000/svg}path"))
groups = {
    "top": list(range(29, 44)) + list(range(96, 122)) + [27, 28, 52, 53],
    "bottom": list(range(2, 17)) + list(range(70, 96)) + [25, 26, 54, 55],
    "leftFirst": [24],
    "leftRepeat": [23, 68, 69],
    "leftLast": [17, 56, 57],
    "rightFirst": [44],
    "rightRepeat": [45, 122, 123],
    "rightLast": [51, 134, 135],
}
data = {name: [paths[index].attrib["d"] for index in indices] for name, indices in groups.items()}
(assets / "rug-paths.js").write_text("export const rugPaths = " + json.dumps(data, indent=2) + ";\n")
