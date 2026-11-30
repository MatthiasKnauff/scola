# Scola

Schulsoftware nach dem Vorbild von WebUntis – modern gebaut, als Produkt für viele Schulen: je Schule eine eigene Installation
mit Einrichtungsassistent. Für Sek I (ab Klasse 5, Klassenverband) und die Oberstufe NRW (EF/Q1/Q2, Kurssystem).

Gebaut nach dem Konzept des neuen Bauportals (Kern übernommen aus `MatthiasKnauff/bauportal-neu`, über den schon vom Bau
befreiten Stand von Vereino): TypeScript und SolidJS, PostgreSQL, ein Programm im Docker, jede Änderung ein Befehl im Protokoll
(Rückgängig, Abgleich), Datenmodell einmal im Beipackzettel des Moduls beschrieben, Rechte in der Datenbank, dieselben Bausteine in allen Apps.

## So kommt eine Änderung auf die Server

1. **Push auf `main`** – GitHub prüft (Typen, Tests, Dienste, Klick unter 50 ms) und baut das Image. Die Pipeline schreibt die
   fertige Compose-Datei in den Zweig `deploy-test`, Portainer aktualisiert den **Testserver** (Docker 2).
2. **Testserver ansehen** – oben steht „Testserver – wird vX.Y.Z“.
3. **Release freigeben** – neues Release auf GitHub anlegen. Die Pipeline baut das Image mit der Versionsnummer, schreibt es
   in `deploy-prod`, Portainer aktualisiert den **Produktivserver** (Docker 3).

Repo, Pipeline und die Portainer-Stacks hat die Deploy-Automatik angelegt (Port und Volume kommen aus dem Stack: `HOST_PORT`, `VOLUME_NAME`).

## Module

| Modul | Stand |
|---|---|
| Adressen | Firmen, Personen (z. B. Eltern), Behörden/Schulträger, Lernorte |
| Projekte & Veranstaltungen | Projektwochen, Klassenfahrten, AGs, Schulfeste – wer mitarbeitet, sieht das Projekt |
| Dateien | Schulablage im eigenen Volume (oder Dateiserver), Ordner „Schule“ für Dokumente ohne Projekt |
| Verwaltung | Schule, Benutzer, Rollen (Schulleitung, Sekretariat, Lehrkraft, Mitarbeit, Gast) und Rechte, Mail, KI, Updates, Aufbau |
| geplant | Stundenplan + Vertretungen (mit automatischer Planung), Klassenbuch + Abwesenheiten, Hausaufgaben + Prüfungen + Termine, Sprechtag + Raumbuchung + Mitteilungen |

## Entwickeln

```
npm ci
npm run typen && npm test          # Tests brauchen PostgreSQL (TEST_DATABASE_URL)
npm run dev:server & npm run dev:ui
```
