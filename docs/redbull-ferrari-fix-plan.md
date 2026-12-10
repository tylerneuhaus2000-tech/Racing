# Plan: Red Bull Ring + Ferrari 296 GT3 richtig machen

Umfang ab jetzt: NUR `redbullring-custom` und `ferrari296gt3`. Alles andere bleibt unangetastet.

## Befund (geprueft an den Dateien)
- Das Strecken-GLB (`redbull_ring_2025_layout.glb`, 59 MB) hat 107 anonyme Meshes `Object_N` und 100 Materialien `Acuredbullring1051Mtl.003_N`.
  Keine Namen fuer Fahrbahn, Kerb, Mauer, Gras. Es ist ein konvertierter Spiel-Rip, kein sauber benanntes Modell.
- Das Spiel faehrt auf einer **Mittellinie aus OpenStreetMap** (421 Punkte, 4,04 km), nur "an das GLB angepasst" (Hoehe nur bei 20-32 % exakt).
  Fahrbahnbreite, Kerbs und Streckenlimits sind **Konstanten** (`halfWidth 8.2`, `kerbW 2.5`), nicht aus dem Modell gemessen.
- `noWalls:true`: es gibt **keine Mauern/Kollision**. Das Spiel legt zusaetzlich prozedurale Dinge (Reifenstapel, Baeume, Zaeune) selbst
  um die Strecke (`wallDist`, `clearOf`) - das sind die erfundenen Sachen.
- Auto-Hoehe kommt aus der Mittellinie (`groundY`), sichtbar wird das GLB gezeichnet: beides stimmt nicht ueberein -> Autos unter/ueber der Strecke.
- Ferrari: `ferrari_296_gt3.glb`, `targetLength 4.7`, `yOffset 0`, Raeder/Karosserie nicht als Rig (BODY/STEER/WHEEL_*) aufgebaut.

## Zielbild
1. Die Strecke ist **das GLB** (sichtbar + Boden + Grenzen), nicht Mittellinie plus Erfundenes.
2. Auto sitzt exakt auf dem sichtbaren Boden (Raeder auf der Oberflaeche, nie darunter).
3. Streckenlimits = weisse Linie / Kerb-Kante **aus dem Modell gemessen**.
4. Kerbs wirken wie Kerbs (Rattern, eigene Reibung, Hoehenprofil).
5. Mauern/Leitplanken/Reifenstapel stehen **dort, wo das Modell sie hat**, und haben Kollision.
6. Alle prozeduralen Zusatzobjekte auf dieser Strecke aus.
7. Ferrari 296 GT3 als sauberes Rig, richtig skaliert, Raeder drehen/lenken, liegt auf der Strecke.

## Phasen (jeweils mit Pruefung, nichts geht ins Spiel ohne Beleg)
**P0 Sehen statt raten** - Strecke und Ferrari in Screenshots/Schnitten prüfen (Browser), Fehler dokumentieren. Werkzeuge: Chrome, gltf-transform.
**P1 Strecke zerlegen** - jedes der 107 Meshes klassifizieren (Fahrbahn / Kerb / Gras / Kies / Mauer / Zaun / Reifen / Gebaeude / Baum)
  aus Geometrie (Normale, Hoehe ueber Boden, Flaeche, Lage zur Mittellinie) und Textur-Farbe (sharp). Ergebnis: `redbull_ring.layers.json`.
**P2 Boden + Grenzen messen** - Hoehenraster nur aus Fahrbahn-/Kerb-/Gras-Dreiecken, Fahrbahnbreite und Kerbbreite pro Meter aus der Geometrie,
  weisse-Linie-Kante als Streckenlimit. Mittellinie neu aus der gemessenen Fahrbahn (statt OSM).
**P3 Kerbs** - Kerb-Dreiecke -> Oberflaechentyp `kerb` mit Rattern/Reibung; Hoehenprofil aus Mesh.
**P4 Mauern** - Mauer/Zaun/Reifen-Meshes -> Kollisionssegmente (Linienzug am Fusspunkt), Kontakt mit Schaden wie im Spiel; falsche prozedurale Mauern aus.
**P5 Auto auf den Boden** - Radkontakt aus dem Raster, Auto-Hoehe/Neigung aus 4 Radpunkten, `visualCarYOffset` kalibrieren; Test: kein Rad je unter Boden.
**P6 Ferrari** - GLB inspizieren, Rig bauen (BODY/STEER/WHEEL_*), Massstab 4,6 m, Radmittelpunkte, Radius; Physik-Datensatz Ferrari (aus LibreCorsa GT3 + Daten 296).
**P7 Autopilot + Harness** - Autopilot faehrt die neue Strecke, misst: Limits, Kerbs, Mauerkontakt, Radhoehe, Rundenzeit.
**P8 Browser-Abnahme** - Screenshots Start, T1, T3, Ziel, Kerb, Mauer; Konsole ohne Fehler; erst dann ins Spiel.

## Werkzeuge (installiert in tools/track-fix/)
- npm: @gltf-transform (GLB lesen/zerlegen/schreiben), three + three-mesh-bvh (schnelle Raycasts), sharp (Texturfarben), meshoptimizer.
- Python-venv: numpy, scipy, opencv, trimesh, shapely, pillow (Geometrie, Polygone, Masken).
- Chrome (vorhanden): Screenshots/Konsole. LibreCorsa-Skripte (`scripts/tracks`) als Vorlage fuer Kerb-/Mauer-Logik; sie brauchen KN5-Quellen, die wir nicht haben.

## Risiken (ehrlich)
- Die Meshes sind anonym; die Klassifikation muss aus Geometrie/Farbe kommen und wird Handarbeit/Nachpruefung brauchen.
- Das GLB kann kaputte Flaechen haben (im Code steht "FBX-Konvertierung hat die Fahrbahn verzogen"). Wo die Fahrbahn fehlt, muss ich sie aus Nachbarn ergaenzen und es sagen.
- Rechte am Modell (vermutlich Assetto-Corsa-Rip) und am Ferrari-Modell musst du selbst klaeren.
