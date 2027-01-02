# Abgleich über das NAS einrichten

Nötig sind ein NAS mit Docker und Chrome oder Edge ab Version 142 auf den Geräten. Der Abgleich läuft nur im Heimnetz.

1. Dem NAS im Router eine feste IP-Adresse geben.
2. Auf dem NAS die Docker-App öffnen, „Projekt“ und „Erstellen“ wählen, das Projekt `pianapp` nennen, den Inhalt von `docker-compose.yml` einfügen und starten. Den Port 8787 im Router nicht nach aussen freigeben.
3. Prüfen: `http://<IP des NAS>:8787` im Browser zeigt „Der PianApp-Abgleich läuft.“
4. In der App auf dem Gerät mit den meisten Stücken: Einstellungen, „Mit NAS verbinden“, IP eingeben, Familien-Code leer lassen. Fragt Chrome nach dem lokalen Netzwerk, „Zulassen“ tippen.
5. Den angezeigten Code aufschreiben. Auf den anderen Geräten den QR-Code scannen oder Adresse und Code eingeben. Die Verbindung gilt auf jedem Gerät für beide Apps.

Haben zwei Geräte schon Profile, finden sie über denselben Namen zusammen.

Die Daten liegen im Docker-Volume `pianapp`. Wer das Projekt samt Volume löscht, leert die Ablage; die Geräte behalten ihre Stücke und füllen sie beim nächsten Abgleich wieder.
