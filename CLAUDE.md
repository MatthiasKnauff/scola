# Scola – Regeln für die Arbeit an diesem Repo

Diese Datei gilt für jede Sitzung und jedes Werkzeug, das an diesem Code arbeitet (Claude-Chats, Claude Code aus der App, externe Entwickler:innen). Antworten und Commit-Texte auf Deutsch.

## Grundsätze
- **Herkunft:** Der Kern (Befehlsprotokoll, Datenmodell im Beipackzettel, Rechte in der Datenbank, Baukasten der Oberfläche, Druckwerk, Versandstelle, KI-Ausgang) stammt aus `MatthiasKnauff/bauportal-neu` und ist am 30.11.2026 über den schon vom Bau befreiten Stand von `MatthiasKnauff/verein` (Vereino) übernommen worden, ohne die Vereinsmodule. Seitdem entwickelt er sich hier unabhängig. **Scola** ist ein WebUntis-Nachbau mit allen Modulen, als Produkt für viele Schulen: je Schule eine eigene Installation mit Einrichtungsassistent.
- **Ursache statt „Sahne“.** Fehler immer an der Ursache beheben. Keine zusätzlichen Absicherungen, Umwege oder Doppelprüfungen, die einen Fehler nur verdecken – auch nicht vorschlagen. Vor dem Beheben kurz sagen, wo die Ursache liegt und was geändert wird.
- **Bausteine wiederverwenden.** Gleiche Funktion = gleicher Baustein (Rückgängig, Detailkarte, Tabelle, Baum, Dialoge …). Vorhandene Bausteine nutzen und dabei möglichst andere überflüssig machen. Anpassungen nur über die vorgesehenen Stellschrauben eines Bausteins, nie „drüber programmieren“. Fehlt eine Stellschraube (z. B. einen Teil ausblenden), wird sie im Baustein eingebaut und dann genutzt – nie den Baustein kopieren und nie von außen (CSS, Umwege) überdecken (27.11.2026, gilt in der Regel immer). Was codetechnisch sehr aufwendig wird, bauen, wenn die Tests grün sind, und danach melden (27.11.2026); fragen nur bei Bedienung oder Recht.
- **Look & Feel** wie im neuen Bauportal. Aufbau jeder App: Kopfleiste, Abfolge-Leiste (nur mit Abfolge), Menüleiste (Vorwärts/Rückwärts am Anfang), darunter Baum links · Inhalt Mitte · Details rechts; links/rechts ausblendbar, keine gemeinsame Fußzeile.
- **Bedienregeln:** OK speichert und schließt, Abbrechen verwirft mit Rückfrage, links Abbrechen/rechts Hauptknopf · Dialoge nur über Knöpfe schließen · keine Systemdialoge (eigene Auswahl statt nativer Listen) · Kontextmenü höchstens 9 Punkte (27.11.2026, vorher 6) · kein horizontaler Scrollbalken in der Standardbreite (Ausnahme 27.11.2026: Tabellen mit einer Spalte je Bieter:in, z. B. Preisspiegel – die LV-Spalten bleiben dabei links stehen) · Spaltenauswahl und -reihenfolge in allen Tabellen · Dinge direkt verschiebbar ohne Bearbeiten-Modus · Warte-Hinweis ab 1,5 s · Elemente springen beim Eintragen nicht.
- **Geschwindigkeit:** höchstens 50 ms je Klick – als Grenze in den Tests.
- **Nie zu viele Meldungen:** Erinnerungen und Systemmails laufen über die eine zentrale Stelle, gebündelt und zurückhaltend voreingestellt.
- **Datenschutz zuerst:** Alles, was an eine KI geht, läuft über den KI-Ausgang (Anonymisierung, Protokoll, Kostendeckel). KI schlägt vor, der Mensch bestätigt.
- **Dateiablage:** Originale bleiben im Dateisystem, in der Datenbank höchstens Vorschaubilder. Standard ist die Schulablage im Docker-Volume (`<VOLUME_NAME>-ablage`, entschieden 30.11.2026); ein Dateiserver (SMB) ist wahlweise unter Verwaltung → Ablage. Der Testserver darf nur einen Dateiserver nicht beschreiben – die eigene Ablage schon. Schuldokumente ohne Projekt (Satzung, Protokolle, Verträge) liegen im Ordner „Schule“ (`SCHULORDNER`, entschieden 30.11.2026); die Dateien-App zeigt ihn, wenn kein Projekt gewählt ist.
- **Mocks/Entwürfe hell**; offene Entscheidungen rot, entschiedene grün.

## Architektur (Kurzfassung)
TypeScript (Server und Oberfläche, SolidJS), PostgreSQL; Python nur für Hilfsdienste (`dienste/`: Datei, Druck, KI). Jede Änderung ist ein Befehl im Protokoll (Rückgängig, Abgleich, Herkunft je Wert). Datenmodell einmal im Beipackzettel des Moduls beschreiben (`src/module/*/beipackzettel.ts`), alles andere daraus erzeugen. Rechte sitzen in der Datenbank. Den aktuellen Aufbau zeigt `tools/aufbau.mjs` bzw. Verwaltung → Aufbau – vor größeren Änderungen dort lesen.

## Arbeitsablauf
- Vor dem Push: `npm run typen` und `npm test` lokal grün; bei Oberflächen-Änderungen auch `npm run test:klick`.
- Vor dem Push `git pull --rebase` (mehrere Sitzungen können parallel pushen).
- Push auf `main` → Testserver (Portainer-Stack „scola-test“, Zweig `deploy-test`). Produktion (Stack „scola-prod“, Zweig `deploy-prod`) nur über ein Release, das Matthias selbst freigibt. Repo, Pipeline und Stacks hat die Deploy-Automatik angelegt.
- Nach jedem Push melden: Liste der Änderungen, welcher Build grün ist und was damit auf dem Testserver ist, dazu der Freigabe-Link mit der nächsten Versionsnummer: `https://github.com/MatthiasKnauff/scola/releases/new?tag=v<nächste Version>&target=main`. Wenn der Build fertig ist, eine Push-Nachricht schicken.
- Fragen an Matthias zum Anklicken stellen, gesammelt am Anfang eines Blocks; nach seinem GO ohne Rückfrage bis zur ersten fertigen Version durcharbeiten.
- **Nicht anhalten** (26.11.2026): ohne Pause weiterarbeiten, Rückfragen sammeln – Matthias fragt regelmäßig selbst, ob Fragen offen sind.
- **Reihenfolge halten** (26.11.2026): Was Matthias zwischendurch in den Chat wirft, kommt auf die Liste – nicht sofort einschieben. Bei der eigenen Reihenfolge bleiben, außer er sagt ausdrücklich etwas anderes.
- **Zwischenstände etwa halbstündlich** auf den Testserver pushen (wenn grün).
- **App fertig melden** (27.11.2026): Wenn eine App aus Sicht von Claude durch ist, ausdrücklich melden („App X durch – bitte ansehen“) mit kurzer Liste: was da ist, was bewusst anders/weggelassen ist, wo Matthias draufschauen soll.
- Zeitangaben nicht in Entwickler-Tagen/Wochen.
- Handbuch und Dokumentation nicht nach jedem Build neu erstellen – nur auf Zuruf.

## Fachliches (Schule)
- Zielgruppe: Sek I ab Klasse 5 (Klassenverband) und Oberstufe NRW (EF/Q1/Q2, Kurssystem), Größenordnung ca. 1.000 Schüler:innen und 100 Lehrkräfte; Raumbelegung.
- Startmodule: Stundenplan + Vertretungen · Klassenbuch + Abwesenheiten · Hausaufgaben + Prüfungen + Termine · Sprechtag + Raumbuchung + Mitteilungen. Die automatische Stundenplan-Erstellung (Optimierer) von Anfang an mitdenken: automatisch planen, danach von Hand nachbessern (Drag & Drop), mit Assistent.
- Test auf Docker 2 (192.168.131.18, scola-test.knauff.info), Produktion auf Docker 3 (192.168.131.23, scola.knauff.info).
