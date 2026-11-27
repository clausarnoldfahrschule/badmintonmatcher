# Handbuch: Badminton Matchmaker 🏸

Willkommen beim offiziellen Handbuch für den **Badminton Matchmaker**. Dieses Dokument dient Trainern, Übungsleitern und Vertretungen als Leitfaden für die Nutzung, Pflege und Administration der App am Spielfeldrand und zu Hause.

---

## Inhaltsverzeichnis
1. [Philosophie & Grundkonzept](#1-philosophie--grundkonzept)
2. [Ablauf eines Trainingsabends](#2-ablauf-eines-trainingsabends)
3. [Die drei Rundenmodi im Detail](#3-die-drei-rundenmodi-im-detail)
4. [Sonderregeln: Trainer-Joker & Einzel](#4-sonderregeln-trainer-joker--einzel)
5. [Gastspieler-Modus ("Gäste")](#5-gastspieler-modus-gäste)
6. [Turniermodus ("Turniervorbereitung")](#6-turniermodus-turniervorbereitung-)
7. [Ergebniserfassung & Selbsteinstufungssystem](#7-ergebniserfassung--selbsteinstufungssystem)
8. [Spieler-Stammdaten & Spielstärken](#8-spieler-stammdaten--spielstärken)
9. [Datensicherung, Urlaubsvertretung & QR-Code Schnellübergabe](#9-datensicherung-urlaubsvertretung--qr-code-schnellübergabe)
10. [Offline-Nutzung & Installation als App (PWA)](#10-offline-nutzung--installation-als-app-pwa)

---

## 1. Philosophie & Grundkonzept

Der **Badminton Matchmaker** löst die typischen Probleme von Badminton-Hobbyspielabenden:
- **Ausgeglichene Partien:** Niemand soll sich langweilen oder hoffnungslos überfordert sein.
- **Hohe soziale Durchmischung:** Über die Wochen spielen möglichst viele Vereinsmitglieder miteinander und gegeneinander.
- **Spielfluss ohne Leerlauf:** Bankdrücken wird durch Springer- und Einzel-Regeln minimiert.
- **100 % lokal & offline:** Keine Server, kein Login, keine Cloud-Abhängigkeit – Daten verbleiben auf dem Smartphone des Trainers.

---

## 2. Ablauf eines Trainingsabends

### Schritt 1: Anwesenheit erfassen (Check-In)
1. Im Reiter **„Training“** die Anwesenheit der Spieler prüfen (dauerhaft pausierende Mitglieder werden hier automatisch ausgeblendet).
2. Über die Buttons **„Alle an“** oder **„Alle aus“** den Grundzustand setzen.
3. Einzelne Spieler per Fingertipp an- oder abwählen.
4. **Teilzeit-Spieler:** Kommt ein Spieler erst später (z. B. ab Runde 2) oder geht früher (z. B. nach Runde 2), können die Buttons `R1`, `R2`, `R3` gezielt aktiviert oder deaktiviert werden.
5. **Gäste anmelden:** Falls Neuzugänge oder Freunde dabei sind, über **`+ Gast`** erfassen (siehe [Kapitel 5](#5-gastspieler-modus-gäste)).

### Schritt 2: Spielplan berechnen
- Auf den grünen Button **„🏸 Spielplan für heute berechnen“** tippen.
- Der Algorithmus berechnet in Sekundenbruchteilen die optimale Aufteilung aller 3 Runden unter Berücksichtigung der Stärken und der Historie der letzten Wochen (sowohl Partner als auch Gegner rotieren aktiv).

### Schritt 3: Der Abend läuft
- Oben im Spielplan zwischen den Reitern **„Runde 1: Niveau“**, **„Runde 2: Mentor“** und **„Runde 3: Social“** wechseln.
- Die Spieler rufen ihre Felder auf und spielen.

### Schritt 4: Spontanausfall / Verletzung behandeln
- Verletzt sich ein Spieler oder muss spontan gehen:
  1. Den gelben Button **„Ausfall melden“** antippen.
  2. Den betroffenen Spieler auswählen und angeben, ab welcher Runde er ausfällt.
  3. Die App berechnet die verbleibenden Runden blitzschnell neu, während bereits gespielte Runden unberührt bleiben.

### Schritt 5: Abend abschließen & in Historie sichern
- Am Ende des Trainings auf **„Abend abschließen & in Historie sichern“** tippen.
- Dies speichert die heutigen Spielpaarungen, damit sie in den kommenden Wochen bei der Berechnung vermieden werden.
- Wurden in Runde 1 Ergebnisse eingegeben, prüft das System automatisch, ob ein Stufenwechsel vorgeschlagen werden soll.
- Für die nächste Woche auf **„Neuer Abend“** tippen (sollte das Sichern in der Historie vergessen worden sein, weist die App freundlich darauf hin; temporäre Gäste können getrennt entfernt oder behalten werden).

---

## 3. Die drei Rundenmodi im Detail

Ein Spielabend besteht standardmäßig aus drei Runden mit unterschiedlicher Dramaturgie:

| Runde | Modus | Ziel & Funktionsweise |
|---|---|---|
| **Runde 1** | **Niveau-Gleichheit (Peer-Play)** | Homogene Felder. Spieler ähnlicher Stärke spielen miteinander und gegeneinander (z. B. Feld 1: Level 7-8, Feld 2: Level 5-6, Feld 3: Level 3-4). Ideal zum Einspielen und als Basis für Leistungsmessung. |
| **Runde 2** | **Lern- & Mentor-Doppel** | Auf jedem Feld spielt je ein stärkerer Spieler mit einem schwächeren Spieler als Team gegen ein analog zusammengestelltes Doppel. Fördert Teamgeist und Weiterentwicklung. |
| **Runde 3** | **Sozialer Mix** | Felderübergreifender Schlangen-Mix (Snake-Verteilung) für maximale Durchmischung und abwechslungsreiche Begegnungen zum Ausklang. |

---

## 4. Sonderregeln: Trainer-Joker & Einzel

### Trainer als Joker / Springer
- Ist die Spielerzahl ungerade (z. B. 11 oder 13 Spieler), springt der Trainer als Joker ein, um ein 4er-Doppel zu komplettieren.
- Der Trainer kann im Anwesenheitsbereich aktiviert/deaktiviert und seine Spielstärke (Standard: 7) konfiguriert werden.
- **Garantie:** Der Trainer wird niemals physisch zeitgleich auf zwei Feldern eingeteilt. Bei voller Hallenbelegung weicht der Trainer zurück, damit Mitglieder Vorrang haben.

### 2-Spieler-Restregel (Einzel & Trainer-Challenge)
- Bleiben nach Einteilung aller 4er-Doppel genau 2 Spieler übrig (z. B. 10 Spieler = zwei Doppel + 2 übrig):
  - **Reguläres Einzel (1 vs. 1):** Die beiden verbleibenden Spieler spielen ein Einzel gegeneinander auf einem freien Feld. Die App rotiert über die Runden, sodass nicht dieselben Spieler mehrfach Einzel spielen.
  - **Trainer-Challenge (1 vs. 2):** Sind die beiden verbleibenden Spieler reine Anfänger (Stärke ≤ 3), spielt der Trainer alleine gegen beide (1 vs. 2), da Anfänger-Einzel unüblich sind und Frust erzeugen würden.

---

## 5. Gastspieler-Modus ("Gäste")

Für Schnuppertrainings, Freunde von Vereinsmitgliedern und spontane Gäste:

1. **Gast anlegen:**
   - Tippe im Reiter **„Training“** oben auf **`+ Gast`**.
   - Name eingeben und grobe Spielstärke (1–10) schätzen.
   - **Einladenden Spieler (Freund / Host)** auswählen oder `— Ohne Einladung (Spontaner Gast) —` wählen.
2. **Freundschafts-Bonus:**
   - Ein Gast möchte meist mit seinem einladenden Freund spielen. In Runde 2 und 3 erhalten Gast und Freund einen starken Paarungs-Bonus, sodass sie bevorzugt auf demselben Feld spielen.
   - In Runde 1 spielen sie zusammen auf einem Feld, wenn ihr Stärkeunterschied moderat ist (≤ 2,0). Ist der Unterschied extrem groß (z. B. Liga vs. Anfänger), bleibt Runde 1 getrennt, und sie spielen in R2/R3 garantiert zusammen.
3. **100 % Wertungsschutz:**
   - Matches mit Gastspielern werden niemals für Stärkekorrekturen ausgewertet, selbst wenn Punkte erfasst werden.
4. **Übernahme als Vereinsmitglied:**
   - Gefällt es dem Gast und tritt er dem Verein bei, kann er in der Spieler-Verwaltung mit einem Klick auf das `UserPlus`-Icon direkt als reguläres Mitglied übernommen werden.

---

## 6. Turniermodus ("Turniervorbereitung") 🏆

Vor anstehenden Meisterschaften, Ranglistenturnieren oder Vereinsturnieren können feste Paarungen oder Schleifchen-Kandidaten gezielt trainieren.

### A. Doppel- & Mixed-Turnier
- **Feste Paare erfassen:** Im Reiter **„Training“** auf **`Turnier`** tippen und feste Doppelpaare (z. B. Claus + Simone, Alex + Nico) hinterlegen.
- **Mehrfach-Paarungen (Überschneidungen):**
  - Ein Spieler darf problemlos in mehreren Paaren gemeldet sein (z. B. Claus mit Simone für Mixed und Claus mit Nico für Herrendoppel).
  - Die App verteilt sie automatisch intelligent über den Abend: In Runde 1 spielt Claus mit Simone, in Runde 2 oder 3 spielt Claus mit Nico.
  - So kommt jede gemeldete Kombination verlässlich zum Einsatz!
- **Wiederholungs-Bonus:** Für gemeldete Turnierpaare werden Wiederholungsstrafen aufgehoben – sie dürfen mehrfach an einem Abend zusammenspielen.
- **Turnier-Duelle:** Treffen zwei gemeldete Turnierpaare aufeinander, erhalten sie einen zusätzlichen Paarungsbonus, um echte Wettkampfbedingungen zu simulieren.

### B. Schleifchenturnier
- **Fordernde Matches:** Für gemeldete Schleifchen-Spieler stellt die Paarungs-Engine sicher, dass sie an jedem Trainingsabend **zwei fordernde Spiele** gegen gleich starke oder stärkere Gegner erhalten (keine Unterforderung gegen reine Anfänger).

### C. Lebenszyklus & Statusanzeige
- **Automatische Deaktivierung:** Ist ein Turnierdatum eingetragen und der Turniertag vorbei, schaltet sich der Turniermodus beim nächsten Öffnen der App automatisch ab.
- **Goldenes Badge auf dem Feld:** Auf den Spielfeldkarten signalisiert ein goldenes `🏆 Turnier`-Badge Spielern und Trainer, dass dieses Match der gezielten Turniervorbereitung dient.
- **Vollständige Datensicherung:** Alle Turniereinstellungen fließen automatisch in den verschlüsselten Backup-Transfer für die Vertretung ein.

---

## 7. Ergebniserfassung & Selbsteinstufungssystem

Die Erfassung von Spielergebnissen ist **vollständig optional**.

### Auswertungs-Kriterien
- Nur Spiele aus **Runde 1 (Niveau-Gleichheit)** fließen in die Wertung ein (in R2 und R3 sind Paarungen zu heterogen).
- Runden mit Trainer-Joker oder Gastspielern werden komplett ignoriert.
- Gespielt werden im Training **2 Sätze** (auch ein Remis / 1:1 nach Sätzen ist möglich). Die Punktedifferenz aus beiden Sätzen bestimmt das Ergebnis:
  - **Differenz < 10 Punkte:** Spiel war ausgeglichen (Signal = 0).
  - **Differenz 10–20 Punkte:** Mäßiges Übergewicht (Signal = ±1).
  - **Differenz > 20 Punkte:** Starkes Übergewicht (Signal = ±2).
- **Überraschungssignal:** Die errechnete Stärkedifferenz vor dem Spiel wird mit dem tatsächlichen Ausgang verrechnet. Ein erwarteter Favoritensieg wird gedämpft; ein Underdog-Sieg liefert ein starkes Signal.

### Der Zusatzwert (`skillAdjustment`, max. ±1,5) & Stufenwechsel
- **Lautlose Feinanpassung im Hintergrund:**
  - Erreicht ein Spieler über mehrere R1-Matches mit verschiedenen Partnern ein klares Überraschungssignal, wird sein Zusatzwert (`skillAdjustment`) im Hintergrund sanft um **±0,3** angepasst.
  - Der Trainer wird hierbei **nicht** mit ständigen Zwischenfragen oder Popups belastet. Die Paarungs-Engine arbeitet im Hintergrund bereits mit der optimierten effektiven Stärke.
- **Rückfrage nur bei echtem Stufenwechsel (Schwelle ±0,8):**
  - Spielt ein Spieler über Wochen so konstant stark, dass sein Zusatzwert **≥ +0,8** erreicht, erscheint das Banner **„Vorschlag zum Stufenwechsel“**:
    *„Max M. von Stufe 6 auf Stufe 7 befördern?“*
  - Umgekehrt bei konstanter Unterforderung (**≤ −0,8**): Vorschlag zur Anpassung (z. B. 5 auf 4).
- **Entscheidung durch den Trainer:**
  - **Befördern / Anpassen:** Der Basiswert steigt/sinkt um 1 Stufe, der Zusatzwert wird sauber auf **0,0** zurückgesetzt und der Spieler hat wieder den vollen Entwicklungsspielraum.
  - **Belassen:** Der Trainer lehnt ab. Der Zusatzwert wird gedämpft (auf ±0,4), sodass der Trainer am nächsten Abend nicht sofort wieder gefragt wird.
  - Über das Zurücksetzen-Icon (`RotateCcw`) in den Stammdaten kann der Zusatzwert jederzeit auf **0,0** zurückgesetzt werden.

---

## 8. Spieler-Stammdaten & Spielstärken

Im Reiter **„Spieler“** werden alle Mitglieder verwaltet:
- **Basis-Spielstärke (1 bis 10):**
  - 1–3: Einsteiger / Anfänger
  - 4–6: Solider Hobbyspieler
  - 7–8: Stark / Ambitioniert
  - 9–10: Liga / Top-Spieler
- **Status (Aktiv / Pausierend):** Über das Personen-Symbol links neben dem Namen kann ein Mitglied bei längerer Verletzung oder Pause als *pausierend* markiert werden. Pausierende Mitglieder werden im Reiter **„Training“** automatisch aus der Check-In-Liste ausgeblendet, bis sie wieder aktiviert werden.
- **Zusatzwert einsehen & zurücksetzen:**
  - Hat ein Spieler einen aktiven Zusatzwert, wird dieser angezeigt (z. B. `Stärke 6 (+0.3)`).
  - Über das Zurücksetzen-Symbol (`RotateCcw`) kann die Feinanpassung jederzeit auf den reinen Trainer-Basiswert zurückgesetzt werden.

---

## 9. Datensicherung, Urlaubsvertretung & QR-Code Schnellübergabe

Alle Daten liegen im lokalen Speicher des Browsers (`localStorage`). Im Reiter **„Transfer“** gibt es zwei Wege, um der Urlaubsvertretung den aktuellen Datenstand (Spieler, Stärken, Formwerte, laufende Evidenz, Historie und Turniereinstellungen) zu übergeben:

### Methode 1: 📱 Schnellübergabe per QR-Code (Empfohlen – Direkt in der Halle)
Die eleganteste und schnellste Methode – ganz ohne Datei, USB-Stick, WhatsApp oder E-Mail:
1. **Trainer (geht in den Urlaub):**
   - Öffnet oben rechts den Reiter **„Transfer“**.
   - Tippt auf **„QR-Code anzeigen“**.
   - Auf dem Bildschirm erscheint ein hochkompakter, optimierter QR-Code mit der gesamten Datenbank (alle Vereinsmitglieder, Stärken, Trendwerte & Turniermodus).
2. **Vertretung (übernimmt das Training):**
   - Öffnet die Badminton Matchmaker Web-App auf dem eigenen Smartphone.
   - Wechselt oben rechts in den Reiter **„Transfer“** und tippt auf **„Kamera öffnen & scannen“**.
   - Hält die Smartphone-Kamera kurz vor das Display des Trainers.
   - **Fertig!** Das Handy vibriert kurz zur Bestätigung, und der gesamte Datenstand ist in unter einer Sekunde synchronisiert.
3. *Fallback:* Sollte die Kamera blockiert sein, kann die Vertretung alternativ über **„Foto / Screenshot auswählen“** ein Bild aus der Galerie wählen oder den kompakten Text-Code einfügen.

### Methode 2: 🔒 Verschlüsselter Datei-Transfer (.enc) (Aus der Ferne / WhatsApp)
Ideal, wenn die Übergabe nicht persönlich in der Sporthalle stattfindet:
1. Im Reiter **„Transfer“** weiter unten den Bereich **„Daten verschlüsselt exportieren“** wählen.
2. Ein sicheres Übergabe-Passwort vergeben und auf **„Backup herunterladen (.enc)“** tippen.
3. Die heruntergeladene Datei (`badminton-backup-....enc`) ist per **AES-GCM (256-Bit, PBKDF2 mit 100.000 Iterationen)** nach modernsten Standards verschlüsselt (DSGVO-konform für Personennamen).
4. Datei per WhatsApp, Signal oder E-Mail an die Vertretung schicken und das Passwort separat (z. B. per Telefon) mitteilen.
5. Die Vertretung wählt im Reiter **„Transfer“** unter **„Backup entschlüsseln & importieren“** die Datei aus, gibt das Passwort ein, tippt auf **„Datenbank importieren“** und arbeitet mit dem exakten Datenstand weiter.

---

## 10. Offline-Nutzung & Installation als App (PWA)

Die Web-App ist eine vollwertige **Progressive Web App (PWA)**:
- **Offline:** Alle Funktionen laufen ohne Internetverbindung in Sporthallen.
- **Als App auf dem Handy installieren:**
  - **iOS (Safari):** Teilen-Button antippen ➔ *„Zum Home-Bildschirm“*.
  - **Android (Chrome):** Menü (Drei Punkte) ➔ *„App installieren“* oder *„Zum Startbildschirm hinzufügen“*.

### Automatische Updates & Versionierung
- **Kryptografische Dateiprüfung:** Bei jedem Build erhält jede Datei eine neue Revisions-Prüfsumme. Der Service Worker prüft bei bestehender Internetverbindung im Hintergrund, ob eine neue Version auf dem Server liegt.
- **Automatischer Check bei App-Öffnung:** Sobald die App auf dem Smartphone geöffnet oder aus dem Ruhezustand geholt wird (`visibilitychange`), wird online nach Updates gesucht.
- **Update-Banner:** Steht eine neue Version bereit, erscheint oben am Bildschirm ein grünes Banner:  
  **„Neue App-Version online verfügbar! [Jetzt aktualisieren]“**.  
  Ein Fingertipp lädt die App blitzschnell mit dem neuesten Code neu.
- **Manueller Check:** Ganz unten im Footer gibt es den Button **„Nach Updates suchen“**, mit dem man die Prüfung sofort manuell anstoßen kann.
- **Tipp für iOS (iPhone):** Falls Safari eine alte Version im Zwischenspeicher festhält: Die App im iOS-App-Switcher (Geste von unten nach oben) einmal komplett nach oben wegwischen und neu vom Startbildschirm öffnen.
