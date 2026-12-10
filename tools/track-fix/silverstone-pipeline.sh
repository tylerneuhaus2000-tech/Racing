#!/bin/sh
# Silverstone komplett neu backen: Oberflaechen -> Asphalt begrenzen -> Boxengassen -> Waende bereinigen -> tracks.js
cd "$(dirname "$0")"
G=../../assets/tracks/silverstone_gp_ground
TRACKJS=silverstone-def.js GLB=../../assets/tracks/silverstone_gp.glb ROADIDX=4,5,6,49,52 KERBIDX=41,53 node classify-surfaces.mjs $G &&
node limit-road.mjs silverstone-def.js $G &&
node build-pit-system.mjs --paint &&
TRACKJS=silverstone-def.js GLB=../../assets/tracks/silverstone_gp.glb KERBIDX=41,53 node bake-walls.mjs $G &&
node clean-walls.mjs $G ../../assets/tracks/silverstone_pits.json ../../assets/tracks/silverstone-gp-line.js &&
python3 - <<'PY'
import json,re
p='../../assets/tracks.js'; s=open(p).read(); ps=json.dumps(json.load(open('../../assets/tracks/silverstone_pits.json')),separators=(',',':'))
s2=re.sub(r"(    pitSystem: )\{.*?\},\n(?=  \}|    [a-zA-Z])", lambda m: m.group(1)+ps+",\n", s, count=1, flags=re.S)
assert s2!=s or ps in s
open(p,'w').write(s2); print('tracks.js pitSystem aktualisiert')
PY
echo PIPELINE-DONE
