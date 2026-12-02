# Kampfrichter-Quiz Schwimmen

Drei Quizze zur Wettkampfrichter-Ausbildung und eine interaktive Beckenansicht:

- **Quiz 1 Hausaufgaben**: 55 Fragen zur Hausaufgabe WKR und zum Kreuzworträtsel
- **Quiz 2 allgemeine Bestimmung**: 93 Fragen zu WB-FT SW, Präsentation und TV-Jahn-Quiz
- **Quiz 3 Positionen & Aufgaben**: 54 Fragen zu den Positionen im Kampfgericht
- **Kampfgericht am Becken** (`becken.html`): Becken von oben mit allen Positionen, Steckbriefen und dem Ablauf eines Rennens

Pro Runde werden 10 zufällige Fragen mit gemischten Antworten gezeigt. Am Ende gibt es eine Auswertung mit richtiger Antwort, Erklärung und Quelle.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Seite |
| `style.css` | Gestaltung |
| `app.js` | Quiz-Logik |
| `fragen.js` | **Alle Fragen** – hier werden Fragen ergänzt oder geändert |
| `becken.html` | Seite „Kampfgericht am Becken“ |
| `becken.js` | Beckenansicht, Steckbriefe der Positionen und Ablauf-Animation |

## Veröffentlichen mit GitHub Pages

1. Auf github.com ein neues Repository anlegen (z. B. `kampfrichter-quiz`, Sichtbarkeit **Public**).
2. Im Repository auf **Add file → Upload files** klicken und die vier Dateien (`index.html`, `style.css`, `app.js`, `fragen.js`) hochladen, dann **Commit changes**.
3. **Settings → Pages** öffnen. Unter *Build and deployment* bei *Source* „Deploy from a branch“ wählen, Branch `main` und Ordner `/ (root)`, dann **Save**.
4. Nach ein bis zwei Minuten ist das Quiz erreichbar unter
   `https://<dein-benutzername>.github.io/kampfrichter-quiz/`

## Fragen bearbeiten

In `fragen.js` hat jede Frage diesen Aufbau:

```js
{
  "frage": "Wie weit darf ich beim Freistilschwimmen nach Start und Wende tauchen?",
  "richtig": "15 m",
  "falsch": ["10 m", "20 m", "So weit, wie ich komme"],
  "erklaerung": "Nach Start und Wende darf höchstens 15 m völlig untergetaucht geschwommen werden.",
  "quelle": "§ 126 (3) WB-FT SW"
},
```

Wichtig: Jede Frage endet mit `},`, außer der letzten im jeweiligen Quiz. Texte stehen in geraden Anführungszeichen `"…"`.
