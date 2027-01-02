# PianApp

Übungsapp in einer einzigen HTML-Datei: `dist/klavierstunde.html` in Chrome oder Edge öffnen.
Eine eingebettete Seite geht nicht, weil dort kein Web MIDI freigegeben ist. Android braucht eine https-Adresse: dafür ist `docs/` da (GitHub Pages, Branch main, Ordner /docs), installierbar und offline nutzbar.

- `src/content.js` Übungen, Songs, Lernweg (`PATH`), Begleitmuster; Kurznotation oben erklärt
- `src/engine.js` Warte-Modus, Durchspielen, Lernstufen, Lektionsplan (ohne Browser testbar)
- `src/import.js` Import von MIDI, MusicXML und PDF: Datei lesen, Hände verteilen, Notensatz, als MIDI speichern (ohne Browser testbar)
- `src/pdfload.js`, `pdfshapes.js` pdf.js beim ersten PDF auspacken, Zeichnung einer Seite als Formen und Linien
- `src/glyphs.js`, `glyphdata.js` Notenzeichen an der Form erkennen; die Vorlagen erzeugt `tools/glyphs.js` aus 13 freien Notenschriften (Bravura, Leland, Emmentaler, Finale Maestro und andere; enthalten sind nur kleine Rasterbilder, keine Schriften)
- `src/omr.js` aus Formen werden Takte, Stimmen, Töne und Wiederholungen. Nur PDFs aus Notenprogrammen, keine Scans. In Vergleichen mit 31 Blättern aus MuseScore, LilyPond und Verovio stimmten rund 97 % der Töne samt Rhythmus; Takte, deren Rhythmus nicht aufgeht, meldet die Vorschau
- `vendor/pdf*.mjs` pdf.js 6.5 (Mozilla, Apache 2.0, siehe `vendor/PDFJS-LICENSE`)
- `src/audio.js`, `midi.js`, `score.js`, `app.js` Klang, Eingang, Noten, Oberfläche
- `src/roland.js` Metronom eines Roland FP-30X steuern (SysEx, Adressen von Roland nicht dokumentiert)
- `src/logo.svg` Logo (Kopfzeile, Browser-Tab); `node tools/icons.js` erzeugt daraus die App-Icons `src/icon-*.png`
- `src/edit.js` eingelesene Noten von Hand berichtigen: Tonhöhe, Notenwert, Einsatz, neue Töne. Wird ein Ton länger, fangen Pausen es auf, im vollen Takt wird der nächste Ton kürzer; ohne Platz ändert sich nichts
- `src/shots.js`, `photo.js` Fotos der Noten in IndexedDB ablegen; Fotos mit dem Notenleser auslesen (siehe unten)
- `src/profiles.js` Profile: Auswahl beim Start (ab zwei Profilen), anlegen, umbenennen, löschen
- `node build.js` baut beide Versionen
- `PW=… CHROME=… node test/abgleich.js [Bildordner]` prüft den Abgleich mit dem echten Dienst und mehreren Geräten (braucht openssl)
- `node --test test/*.test.js` prüft Inhalte, Logik und Import; die Notenblätter in `test/pdf` sind selbst geschrieben
- `PW=<playwright-core> CHROME=<Browser> node test/browser.js [Bildordner]` spielt die App mit simuliertem Keyboard durch
- `PW=… CHROME=… node test/profiles.js [Bildordner]` prüft die Profile
- `PW=… CHROME=… node test/import.js [Bildordner]` prüft den Import in der App
- `PW=… CHROME=… node test/tempo.js [Bildordner]` prüft die automatische Temposteigerung
- `PW=… CHROME=… node test/roland.js [Bildordner]` prüft das Klavier-Metronom mit simuliertem FP-30X
- `PW=… CHROME=… node test/unterricht.js [Bildordner]` prüft die Unterricht-Version, auch neben der installierten Hauptversion und offline
- `PW=… CHROME=… node test/editor.js` prüft Pausen löschen und dass die Seite beim Bearbeiten stehen bleibt
- `PW=… CHROME=… node test/gefuehrt.js` geht ein Blatt Takt für Takt durch, mit nachgestelltem Notenleser
- `PW=… CHROME=… node test/foto-haupt.js [Bildordner]` prüft Fotos und gescannte PDFs in der Hauptversion
- `PW=… CHROME=… node test/foto.js [Bildordner]` liest ein nachgestelltes Foto mit dem echten Notenleser, dauert rund eine Minute
- `PW=… CHROME=… node test/mobile.js [Bildordner]` prüft die Webversion auf Handy- und Tabletgrösse und offline

## Unterricht-Version

Zweite App aus denselben Quellen: `docs/unterricht/` (Web) und `dist/unterricht.html`. Sie zeigt nur die Stücke, die für die Klavierstunde fotografiert oder hochgeladen wurden: kein Katalog, keine Lektionen, keine Stufen. Der Schalter ist `window.UNTERRICHT`, in `src/app.js` heisst er `U`; `build.js` setzt ihn und das Menü.
In der Webversion führt „Zu … wechseln“ (`other` in `src/profiles.js`) von einer Version zur anderen: in den Einstellungen, bei der Wahl der Person und beim ersten Start der Unterricht-Version.
Beide Versionen teilen sich die Adresse und damit den Speicher. Deshalb beginnen alle Schlüssel hier mit `unterricht.`, und der Service Worker der Hauptversion lässt Unterordner in Ruhe. Fotos liegen in IndexedDB (`unterricht`, `fotos`).

Beim ersten Start gibt man ein oder zwei Namen ein; danach wählt die Person auf der Startseite aus, wer spielt. Die Namen stehen nur im Speicher des Geräts, nie in diesem öffentlichen Repository.

### Fotos

Beide Versionen nehmen Fotos und PDFs an (`intake` in `src/app.js`). Ein PDF aus einem Notenprogramm wird direkt gelesen, ein gescanntes in Bilder umgewandelt (`KL.pdfImages`, höchstens zehn Seiten) und wie Fotos behandelt. Der Notenleser liegt nur einmal in `docs/unterricht/notenleser/`; die Hauptversion greift dorthin zu und nutzt dieselbe Ablage auf dem Gerät. Die Fotos selbst liegen getrennt (IndexedDB `klavierstunde` und `unterricht`).

Neue Fotos stellen sich von selbst auf: `turn` in `src/circles.js` erkennt an den Notenlinien, ob das Blatt quer liegt, und am Schlüssel, wo oben ist. Kreisblätter haben keinen Schlüssel, dort hilft notfalls „Drehen“. „Zuschneiden“ schlägt die gefundenen Zeilen vor. Drehen und Zuschneiden rechnen ab dem Original (`src/shots.js`).

### Kreisnoten

Vor dem Lesen normaler Noten blendet `plain` in `src/shots.js` farbige Handnotizen aus (abschaltbar, das gespeicherte Foto bleibt unverändert). Bleistift und schwarzer Stift lassen sich so nicht trennen; sind die gedruckten Noten selbst farbig, gehört der Haken weg.

`src/circles.js` liest Anfängerblätter, auf denen die Töne nur Kreise auf fünf Linien sind, direkt aus den Bildpunkten und ohne Notenleser. „Noten auslesen“ schaut zuerst nach Kreisen und startet den Notenleser nur, wenn es keine sind.

„Takt für Takt durchgehen“: `systems` in `src/circles.js` sucht Zeilen und Taktstriche, man rückt sie auf dem Foto zurecht (`planner` in `src/app.js`), bestätigt Taktart, Tonart, Schlüssel und Auftakt (`facts`) und geht dann im Editor Ton für Ton durch (`importer` mit `guide`). Die Takte auf dem Foto geben vor, wie viele Takte das Stück hat; `remap` in `src/edit.js` ordnet die gelesenen zu. Wiederholungen werden dabei nicht ausgespielt.
Jeder Kreis ist ein Viertel, gelesen im Violinschlüssel. Gibt es Kreise mit und ohne Kreuz, hält ein Kreis ohne Kreuz den Ton davor. Sind einzelne Kreise farbig, ist die schwarze Taste gemeint. Alle drei Annahmen und jeder Ton lassen sich in der App ändern.
`test/kreise.js` zeichnet nachgestellte Fotos, `test/kreise.test.js` prüft sie.

### Notenleser

`docs/unterricht/notenleser/` liest fotografierte Noten im Browser, ohne Server: [homr-ts](https://github.com/qbm5/homr-ts) 0.2.1 (npm `@qbm5/homr-ts`, unverändert), eine Fassung von [homr](https://github.com/liebharc/homr), dazu die Modelle und ONNX Runtime Web 1.27.0. Es ist ein eigenes Programm unter AGPL-3.0 mit Zusatzerlaubnis (`LICENSE`, `LICENSE_EXCEPTION.md`), die Modelle stehen unter CC BY-SA 4.0 (`modelle/MODELS-NOTICE.txt`). PianApp ruft es nur auf (`src/photo.js`) und nennt es in den Einstellungen; beides muss so bleiben.
Beim ersten Auslesen lädt das Gerät rund 185 MB, danach geht es offline. Der Service Worker setzt COOP/COEP, damit mehrere Rechenkerne arbeiten dürfen. Eigene Notenfotos gehören nicht in dieses öffentliche Repository.
homr verschiebt Zeiten und Taktart, wenn die Hände verschieden lange Noten haben; `retime` in `src/import.js` setzt sie neu.

## Abgleich zwischen Geräten

Einrichten: [nas/README.md](nas/README.md). `nas/dienst.js` ist ein kleiner Ablagedienst ohne Abhängigkeiten; `build.js` bettet ihn in `nas/docker-compose.yml` ein. Nur in der Webversion, die Datei in `dist/` gleicht nicht ab.

- `src/sync.js` Verbindung, Verschlüsselung, Fenster. Aus dem Familien-Code (100 Bit Zufall) entstehen per HKDF der Ablageort und der AES-GCM-Schlüssel; das NAS sieht weder Code noch Inhalte. Adresse und Code stehen nur auf den Geräten, nie in diesem öffentlichen Repository.
- `src/merge.js` führt Gerät, Ablage und letzten gemeinsamen Stand zusammen. Pro App gibt es ein Verzeichnis, geschrieben nur mit `If-Match`, dazu ein Paket pro Foto. Ändern zwei Geräte dasselbe Stück, bleiben beide Fassungen. Ist die Ablage leer oder älter als der letzte Stand, wird auf den Geräten nichts gelöscht.
- Abgeglichen werden Profile, Stücke, Fotos, Fortschritt und Übezeit; Einstellungen wie Klang und MIDI-Eingang bleiben beim Gerät.
- Die App liegt auf https, das NAS antwortet per http. Chrome erlaubt das ab Version 142 für private IP-Adressen nach einer Abfrage ([Local Network Access](https://developer.chrome.com/blog/local-network-access)). Die Abfrage löst nur ein Tippen aus, der Abgleich von selbst wartet, bis sie erteilt ist.

## Speicher und Lizenzen

Die App hiess früher „Klavierstunde“. Dateiname und Speicherschlüssel heissen weiter so, damit der Fortschritt erhalten bleibt.
Fortschritt liegt im localStorage, beim ersten Profil unter `klavierstunde.v1`, bei weiteren unter `klavierstunde.v1.<id>`; die Liste der Profile steht in `klavierstunde.profile`. IDs der Stücke deshalb nicht ändern. Importierte Songs liegen im selben Eintrag unter `own`, mit `tracks` statt `chords`.
Schrift: Instrument Sans (SIL OFL, `vendor/INSTRUMENT-SANS-LICENSE`), eingebettet. Farben, Zeichen und Umbruchstellen stehen in `src/style.css`; Blau gehört der rechten Hand, Orange der linken.
Klang: Salamander Grand Piano, Alexander Holm, CC BY 3.0 (gekürzt, mono). Notensatz: VexFlow, MIT. QR-Code: qrcode-generator 2 von Kazuhiko Arase, MIT (`vendor/qrcode.js`).
