# GRIDLINE Team Manager – Bauplan

Stand: 20. November 2026
Geltungsbereich: Planung und Bestandsaufnahme. Die vorhandenen, uncommitteten Änderungen an `race-control/tm.js`, `race-control/index.html`, `package.json` und `tools/race-control-team-manager-audit.mjs` stammen aus dem Arbeitsbaum und wurden für diese Aufgabe bewahrt.

## Zielbild

Der Spieler führt ein Team durch eine selbst gestaltete Saison. Kalender, Verträge, Budget und Autoentwicklung werden zwischen Rennwochenenden verwaltet. Während eines Wochenendes steuert der Spieler Strategie, Fahreraufträge und Teamfunk; die Rennsimulation berechnet die Folgen.

## Bestand im Repository

| Bereich | Vorhandene Quelle | Status im aktuellen Arbeitsbaum |
|---|---|---|
| Streckengeometrie und Streckenmetadaten | `race-control/tracks.js` (`TRACK_DATA`), `race-control/a.js` (`TRACKS`, Streckenaufbau) | Implementiert in Race Control; durch Sichtprüfung der Quellen identifiziert, hier nicht zur Laufzeit geprüft |
| Fahrzeugbewegung, Grip und Reifenverschleiß | `race-control/b.js` sowie die in `race-control/index.html` eingebundenen Simulationsmodule | Implementiert in Race Control; kein unabhängiger Team-Manager-Physikkern erforderlich |
| Fahrer, Teams, Grundtempo und Fahrerpool | `race-control/m.js`, `race-control/driver-pool-v4.js`, `race-control/data/` | Bestehende Datenbasis, von Race Control verwendet |
| Rennwochenende, Sessions und Resultate | Module in `race-control/`, insbesondere die Session- und Rennlogik | Bereits vorhanden und im Team-Manager-Prototyp angebunden |
| Management-Modul | `race-control/tm.js` | Im aktuellen Arbeitsbaum vorhanden, uncommittet; laut Quelltext nutzt es bestehende `TRACKS`, `TEAMS`, `DRIVERS`, Grip-, Verschleiß-, Strategie-, Funk- und Session-Funktionen |
| Einbindung des Management-Moduls | uncommittete Änderung an `race-control/index.html` | `tm.js` ist dort bereits eingebunden; nicht durch diese Menüarbeit geändert |
| Manager-Prüfskript | `tools/race-control-team-manager-audit.mjs` und uncommitteter npm-Script-Eintrag | Vorhanden, in dieser Aufgabe nicht ausgeführt |
| 3D-Fahr-Rennsimulation | `gt3-web-racer.html`, `assets/tracks.js` und `assets/` | Eigenständige Rennsimulation mit eigenem Stack. Nicht mit Race Controls Strecken- und Rennsimulation gleichsetzen |

Der derzeitige Team-Manager-Prototyp bezieht seine Rennsimulation ausdrücklich aus `race-control/`. Sein Modul beschreibt Wrapper um bestehende Strategie-, Grip-, Reifenverschleiß-, Session-, Funk- und Speicherfunktionen. Damit ist Race Controls Engine die naheliegende Quelle für den Manager. Die separate 3D-Rennsimulation in `gt3-web-racer.html` ist ein anderes Spielsystem. Eine Gleichheit beider Physikmodelle wurde nicht geprüft und sollte nicht behauptet werden.

## Vorhandener Manager-Prototyp

Die uncommittete Datei `race-control/tm.js` enthält bereits große Teile eines Manager-Modus. Statisch erkennbar sind unter anderem:

- versionierte lokale Manager-Spielstände (`gridline_tm_v1`), Laden und Speichern;
- Teamwahl und Saisonkalender aus `CALENDAR`;
- Fahrerrollen, Fahrerpool, Verhandlungen und Verträge;
- Nachwuchs, Personal, Entwicklung, Sponsoren, Finanzen und Kassenbuch;
- Rennwochenenden, Teamstrategie, Fahreraufträge und Teamfunk;
- Verknüpfungen zur vorhandenen Race-Control-Physik und -Rennleitung;
- ein eigener Manager-Bildschirm und Einstieg aus dem Race-Control-Titelmenü.

Das belegt vorhandenen Code, aber nicht dessen Laufzeitqualität oder Vollständigkeit. Das vorhandene Audit-Skript deutet eine geplante Headless-Prüfung dieser Abläufe an, wurde hier aber nicht ausgeführt. Änderungen an diesem Prototyp gehören nicht zum Auftrag des gemeinsamen Hauptmenüs.

## Empfohlene Datenbereiche

Der bestehende Manager-Spielstand sollte diese Bereiche klar und migrierbar halten:

1. **Spielstand und Saison:** Schema-Version, Saisonjahr, Runde, Schwierigkeitsgrad und ausgewähltes Team.
2. **Kalender:** geordnete Strecken-IDs, Format, Distanz, Wetteroptionen und bereits absolvierte Runden. Strecken-IDs müssen gegen `TRACKS` validiert werden.
3. **Team:** Teamname, Ruf, Budget, Fahreraufstellung, Personal und Entwicklungspunkte.
4. **Fahrer:** Referenz zur bestehenden Fahrer-ID, Teamrolle, Vertrag, Gehalt, Moral und Manager-Fortschritt. Die Race-Control-Physikwerte bleiben die Basis; Manager-Fortschritt wird als klarer Modifier angewandt.
5. **Finanzen:** Buchungen mit Saison, Runde, Kategorie, Begründung und Betrag. UI-Summen aus dem Ledger ableiten, statt parallel gepflegte Kontostände zu riskieren.
6. **Fahrzeug und Personal:** Entwicklungsstufen, laufende Projekte, Kosten, Fertigstellung und Personalverträge.
7. **Sponsoren:** Vertrag, Raten, Ziele, Fortschritt und Auszahlungen.
8. **Rennwochenende:** Sessionfortschritt, Fahreraufträge, Reifen-/Boxenstrategie, Resultate und Wiederaufnahmezustand.

Vor einer Erweiterung prüfen, ob `tm.js` und seine Migration diese Punkte bereits vollständig und konsistent abdecken. Das Dokument ersetzt keinen Daten-Audit des vorhandenen Prototyps.

## Bau- und Prüf-Reihenfolge

1. **Arbeitsbaum sichern:** Die bereits geänderten Team-Manager-Dateien und den Script-Eintrag unangetastet lassen. Vor dem Integrieren oder Ersetzen einzelner Managerfunktionen ihren aktuellen Stand und die Imports prüfen.
2. **Simulationsvertrag festlegen:** Manager ruft die Race-Control-Strecken, -Fahrzeuge und -Physik auf. Vor Beginn jedes Manager-Rennwochenendes Ausgangswerte sichern und nach Ende/Abbruch zuverlässig wiederherstellen. Keine parallele Simulationskopie anlegen.
3. **Kalender und Saison:** Nur echte IDs aus `TRACKS` zulassen; Reihenfolge, Format und Distanz bearbeiten; absolvierte Rennen und Spielstandfortschritt konsistent behandeln.
4. **Teamverwaltung:** Fahrerrollen, Verhandlungen, Verträge und Personal so verbinden, dass Kaderänderungen sicher in die bestehende Grid-Erzeugung übernommen werden.
5. **Finanzen und Entwicklung:** Buchungen an tatsächliche Ereignisse koppeln. Entwicklungsfortschritt, Kosten und Wirkung auf vorhandene Physikwerte nachvollziehbar darstellen.
6. **Rennwochenende:** Strategie, Funk und Fahreraufträge an echte Hooks der Race-Control-Engine binden. Auswirkungen auf Tempo, Grip, Verschleiß, Boxenstopps und Ergebnisse über die vorhandenen Funktionen abwickeln.
7. **Wiederaufnahme und Saisonabschluss:** Session-Checkpoint, Abbruch, Weiterladen, Auszahlung und Saisonübergang auf doppelte Buchungen oder verlorene Zustände prüfen.
8. **UI und Barrierefreiheit:** Manager-Bereiche nach Aufgaben ordnen; Formulare validieren; Status und Konsequenzen verständlich zeigen; Tastaturfokus und schmale Ansichten berücksichtigen.
9. **Laufzeitvalidierung:** Das vorhandene `test:rc-team-manager`-Audit erst nach Prüfung des aktuellen uncommitteten Skripts ausführen. Danach die Bedienung mindestens für neues Spiel, Saisonkalender, Rennwochenende, Speichern/Laden und Rückkehr zu Race Control visuell kontrollieren. Headless-Audit und sichtbare Laufzeitprüfung getrennt berichten.

## Risiken und offene Entscheidungen

- `race-control/tm.js` hängt sich durch Wrapper an globale Funktionsnamen und verändert temporär globale Team- und Fahrerdaten. Sicherstellen, dass Abbruch, Fehler und Rückkehr die Basiswerte wiederherstellen.
- Die vollständige Abdeckung von Datenmigration, saisonübergreifenden Verträgen, Kalenderänderungen während einer Saison sowie mehrfachen Speichervorgängen muss am aktuellen Code geprüft werden.
- Die Kategorien „Rennsimulation“ und „Race Control“ bezeichnen zwei getrennte Codepfade. Für den Team Manager ist gemäß vorhandenem Prototyp die Simulation im Race-Control-Ordner maßgeblich.
- Dieses Planungsdokument kennzeichnet Codebestand aus dem aktuellen Arbeitsbaum; es macht keine Aussage über Release-Reife oder erfolgreich beobachtete Laufzeit.
