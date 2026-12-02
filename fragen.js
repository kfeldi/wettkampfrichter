// Fragen für das Kampfrichter-Quiz.
// Aufbau je Frage: frage, richtig (richtige Antwort), falsch (3 falsche Antworten), erklaerung, quelle.
// Die Reihenfolge der Antworten wird im Quiz automatisch gemischt.
const QUIZ_DATEN = {
  "quiz1": {
    "titel": "Quiz 1 Hausaufgaben",
    "beschreibung": "Fragen zur Hausaufgabe WKR – Grundlagen Schwimmarten und Kampfrichterwesen",
    "fragen": [
      {
        "frage": "Welche Schwimmart ist die schnellste?",
        "richtig": "Freistil (Kraul)",
        "falsch": [
          "Schmetterling",
          "Rücken",
          "Brust"
        ],
        "erklaerung": "Kraul ist die schnellste Schwimmart – das zeigen auch die Weltrekorde (100 m Freistil Männer: 46,40 s).",
        "quelle": "Kreuzworträtsel / Hausaufgabe WKR"
      },
      {
        "frage": "Wer stoppt die Zeiten der Schwimmer?",
        "richtig": "Zeitnehmer",
        "falsch": [
          "Zielrichter",
          "Starter",
          "Protokollführer"
        ],
        "erklaerung": "Der Zeitnehmer (ZN) nimmt die Zeit des Sportlers auf seiner Bahn.",
        "quelle": "Kreuzworträtsel"
      },
      {
        "frage": "Wie muss der Schwimmer beim Rückenschwimmen beim Zielanschlag die Wand berühren?",
        "richtig": "In Rückenlage",
        "falsch": [
          "In Bauchlage",
          "Mit beiden Händen gleichzeitig",
          "In beliebiger Lage"
        ],
        "erklaerung": "Der Zielanschlag muss in Rückenlage erfolgen.",
        "quelle": "Kreuzworträtsel / Hausaufgabe WKR"
      },
      {
        "frage": "Wer verkündet die Ergebnisse der Siegerehrung?",
        "richtig": "Sprecher",
        "falsch": [
          "Schiedsrichter",
          "Protokollführer",
          "Auswerter"
        ],
        "erklaerung": "Der Sprecher (SPR) informiert über Ergebnisse und Siegerehrungen.",
        "quelle": "Kreuzworträtsel"
      },
      {
        "frage": "Wer schreibt die Reihenfolge der Schwimmer auf, in der sie beim Zielanschlag ankommen?",
        "richtig": "Zielrichter",
        "falsch": [
          "Zeitnehmer",
          "Wenderichter",
          "Sprecher"
        ],
        "erklaerung": "Der Zielrichter (ZR) hält den Einlauf (die Platzierung) schriftlich fest.",
        "quelle": "Kreuzworträtsel"
      },
      {
        "frage": "Bei welcher Schwimmart darf der Schwimmer mehr als 15 m tauchen?",
        "richtig": "Brust",
        "falsch": [
          "Freistil",
          "Rücken",
          "Schmetterling"
        ],
        "erklaerung": "Beim Brustschwimmen gibt es keine 15-m-Grenze – erlaubt ist ein Tauchzug (1 Armzug, 1 Delphinbeinschlag, 1 Brustbeinschlag).",
        "quelle": "Kreuzworträtsel / Hausaufgabe WKR"
      },
      {
        "frage": "Wer schreibt eine Beanstandung, wenn der Schwimmer während der Schwimmstrecke seine Bahn verlässt?",
        "richtig": "Schwimmrichter",
        "falsch": [
          "Zielrichter",
          "Starter",
          "Zeitnehmerobmann"
        ],
        "erklaerung": "Der Schwimmrichter (SR) überwacht die Schwimmstrecke.",
        "quelle": "Kreuzworträtsel"
      },
      {
        "frage": "Wer leitet einen Wettkampf?",
        "richtig": "Schiedsrichter",
        "falsch": [
          "Starter",
          "Sprecher",
          "Wenderichterobmann"
        ],
        "erklaerung": "Der Schiedsrichter (SCH) leitet den Wettkampf und hat die Kontrolle über alle Kampfrichter.",
        "quelle": "Kreuzworträtsel"
      },
      {
        "frage": "Wer gibt das Startkommando?",
        "richtig": "Starter",
        "falsch": [
          "Schiedsrichter",
          "Sprecher",
          "Zeitnehmerobmann"
        ],
        "erklaerung": "Der Starter (ST) gibt das Kommando „Auf die Plätze“ und das Startsignal.",
        "quelle": "Kreuzworträtsel"
      },
      {
        "frage": "Mit wie vielen Händen muss der Schwimmer beim Brustschwimmen anschlagen?",
        "richtig": "Mit beiden Händen gleichzeitig",
        "falsch": [
          "Mit einer Hand",
          "Mit beliebig vielen",
          "Mit aufeinanderliegenden Händen"
        ],
        "erklaerung": "Bei Wende und Ziel muss beim Brustschwimmen mit beiden Händen gleichzeitig angeschlagen werden.",
        "quelle": "Kreuzworträtsel / Hausaufgabe WKR"
      },
      {
        "frage": "Was muss auf einem Kampfrichterzettel leserlich vermerkt sein?",
        "richtig": "Einsatzbestimmung, Wettkampf-, Lauf- und Bahn-Nr., Beschreibung der Beanstandung, Unterschrift",
        "falsch": [
          "Name und Verein des Schwimmers sowie seine Zeit",
          "Nur die Bahnnummer und die Uhrzeit",
          "Wassertemperatur und Bahnlänge"
        ],
        "erklaerung": "Pflichtangaben: Einsatzbestimmung, Wettkampf-Nr., Lauf-Nr., Bahn-Nr., eindeutige Beschreibung der Beanstandung und Unterschrift.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wer macht aus einer Beanstandung eine Disqualifikation?",
        "richtig": "Der Schiedsrichter",
        "falsch": [
          "Der Kampfrichter, der die Beanstandung schreibt",
          "Der Sprecher",
          "Der Protokollführer"
        ],
        "erklaerung": "Die Kampfrichterzettel gehen zum Schiedsrichter, der aus der Beanstandung eine Disqualifikation macht.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie müssen Kampfrichter gekleidet sein?",
        "richtig": "Neutral",
        "falsch": [
          "In Vereinskleidung",
          "In Badekleidung",
          "Beliebig"
        ],
        "erklaerung": "Kampfrichter müssen neutral gekleidet sein und ihre Entscheidungen selbstständig und unabhängig treffen.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wofür steht die Abkürzung ZNO?",
        "richtig": "Zeitnehmer-Obmann",
        "falsch": [
          "Zielrichter-Ordner",
          "Zeitnahme-Organisation",
          "Zeitnehmer Nord"
        ],
        "erklaerung": "ZNO = Zeitnehmer-Obmann.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wofür steht die Abkürzung WRO?",
        "richtig": "Wenderichter-Obmann",
        "falsch": [
          "Wettkampfrichter-Ordnung",
          "Wertungsrichter-Obmann",
          "Wettkampfregel-Ordnung"
        ],
        "erklaerung": "WRO = Wenderichter-Obmann.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wofür steht die Abkürzung PKF?",
        "richtig": "Protokollführer",
        "falsch": [
          "Prüfkampfrichter",
          "Platzkampfrichter",
          "Protokollfreigabe"
        ],
        "erklaerung": "PKF = Protokollführer.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wofür steht die Abkürzung RZN?",
        "richtig": "Reservezeitnehmer",
        "falsch": [
          "Richter Zielnahme",
          "Rückenzeitnehmer",
          "Regelzeitnehmer"
        ],
        "erklaerung": "RZN = Reservezeitnehmer.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wofür steht bei den Wettkampfarten die Abkürzung LM?",
        "richtig": "Landesmeisterschaft",
        "falsch": [
          "Langbahnmeisterschaft",
          "Lagenmeisterschaft",
          "Ligameisterschaft"
        ],
        "erklaerung": "LM = Landesmeisterschaft (BM = Bezirks-, KM = Kreismeisterschaft).",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Ab wann wurde das Schmetterlingsschwimmen international (FINA) erlaubt?",
        "richtig": "1953",
        "falsch": [
          "1912",
          "1935",
          "1986"
        ],
        "erklaerung": "Aus den Iowa-Versuchen 1934/35 entstand das Schmetterlings-Brustschwimmen, international ab 1953 erlaubt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Ab wann waren beim Rückenschwimmen Abstoßwenden erlaubt?",
        "richtig": "1919",
        "falsch": [
          "1900",
          "1953",
          "1837"
        ],
        "erklaerung": "Rückenschwimmen: international ab 1900 Wechselzugtechnik, ab 1919 Abstoßwenden erlaubt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie lautet der Weltrekord der Männer über 100 m Freistil (50-m-Bahn, Stand 04/2026)?",
        "richtig": "46,40 s",
        "falsch": [
          "49,45 s",
          "51,60 s",
          "47,80 s"
        ],
        "erklaerung": "100 m Freistil Männer: 46,40 s (2024).",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie weit darf ein Freistilschwimmer nach Start und Wende völlig untergetaucht schwimmen?",
        "richtig": "15 m",
        "falsch": [
          "10 m",
          "5 m",
          "25 m"
        ],
        "erklaerung": "Die Tauchphase nach Start und Wende ist auf 15 m begrenzt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Ab welchem Punkt darf ein Freistil-, Rücken- oder Schmetterlingsschwimmer vor dem Zielanschlag komplett untergetaucht schwimmen?",
        "richtig": "Auf den letzten 5 Metern",
        "falsch": [
          "Auf den letzten 15 Metern",
          "Auf den letzten 10 Metern",
          "Gar nicht"
        ],
        "erklaerung": "Die letzten 5 Meter der Schwimmstrecke dürfen komplett untergetaucht zurückgelegt werden.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was ist ein häufiger Beanstandungsgrund bei der Freistilwende?",
        "richtig": "Der Schwimmer hat die Wand nicht berührt",
        "falsch": [
          "Der Schwimmer hat mit nur einer Hand angeschlagen",
          "Der Schwimmer hat eine Rollwende gemacht",
          "Der Schwimmer hat sich in Rückenlage abgestoßen"
        ],
        "erklaerung": "Bei der Freistilwende muss ein beliebiges Körperteil die Wand berühren – fehlt die Berührung, wird beanstandet.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Welche Vorgaben gibt es beim Rückenschwimmen für die Arm- und Beinbewegungen?",
        "richtig": "Keine – entscheidend ist die Rückenlage",
        "falsch": [
          "Arme müssen gleichzeitig ziehen",
          "Es ist nur Kraulbeinschlag erlaubt",
          "Delphinbeinschläge sind verboten"
        ],
        "erklaerung": "Beim Rückenschwimmen gibt es keine Vorgaben für Arm- und Beinbewegungen; geschwommen wird in Rückenlage.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "In welcher Lage muss der Schwimmer bei der Rückenwende die Wand verlassen?",
        "richtig": "In Rückenlage",
        "falsch": [
          "In Bauchlage",
          "In Seitenlage",
          "Beliebig"
        ],
        "erklaerung": "Ein häufiger Beanstandungsgrund: Der Schwimmer befand sich beim Verlassen der Wand nicht in Rückenlage.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was ist bei der Rollwende im Rückenschwimmen besonders wichtig?",
        "richtig": "Nach Verlassen der Rückenlage muss die Wende unverzüglich eingeleitet werden",
        "falsch": [
          "Der Anschlag muss mit beiden Händen erfolgen",
          "Nach der Wende darf nicht getaucht werden",
          "Die Wand darf nicht mit den Füßen berührt werden"
        ],
        "erklaerung": "Nach dem Drehen in die Brustlage ist nur ein Armzug erlaubt, danach muss unverzüglich die Wendenbewegung eingeleitet werden.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie muss sich ein jüngerer Sportler bei der einfachen Rückenwende (Anschlag mit beliebigem Körperteil) von der Wand abstoßen?",
        "richtig": "In Rückenlage",
        "falsch": [
          "In Bauchlage",
          "In Seitenlage",
          "Beliebig"
        ],
        "erklaerung": "Auch bei der einfachen Wende gilt: Abstoß in Rückenlage!",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Woraus besteht beim Brustschwimmen ein Bewegungszyklus?",
        "richtig": "Aus einem Armzug und einem Beinschlag – in dieser Reihenfolge",
        "falsch": [
          "Aus einem Beinschlag und einem Armzug – in dieser Reihenfolge",
          "Aus zwei Armzügen und einem Beinschlag",
          "Die Reihenfolge ist egal"
        ],
        "erklaerung": "Ein Zyklus = ein Armzug und ein Beinschlag in dieser Reihenfolge (außer bei Wende und Zielanschlag).",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wo müssen beim Brustschwimmen die Ellenbogen sein?",
        "richtig": "Immer unter Wasser – außer beim letzten Armzug vor Wende/Ziel",
        "falsch": [
          "Immer über Wasser",
          "Beliebig",
          "Nur beim Tauchzug unter Wasser"
        ],
        "erklaerung": "Die Ellenbogen müssen unter Wasser sein, außer beim letzten Armzug vor Wende bzw. Ziel.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie weit dürfen die Hände beim Brustschwimmen (außer beim Tauchzug) nach hinten gebracht werden?",
        "richtig": "Höchstens bis zur Hüfte",
        "falsch": [
          "Bis zu den Oberschenkeln",
          "Bis zu den Knien",
          "Beliebig weit"
        ],
        "erklaerung": "Die Hände dürfen nicht weiter als bis zur Hüfte nach hinten gebracht werden – nur beim Tauchzug weiter.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie müssen beim Brustbeinschlag die Füße in der Rückwärtsbewegung gedreht sein?",
        "richtig": "Nach außen",
        "falsch": [
          "Nach innen",
          "Gestreckt",
          "Egal"
        ],
        "erklaerung": "Bei der Rückwärtsbewegung müssen die Füße nach außen gedreht sein.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie oft muss beim Brustschwimmen der Kopf die Wasseroberfläche durchbrechen?",
        "richtig": "Einmal in jedem Zyklus",
        "falsch": [
          "Einmal pro Bahn",
          "Nur nach dem Start",
          "Gar nicht"
        ],
        "erklaerung": "Während eines Zyklus muss der Kopf einmal die Wasseroberfläche durchbrechen.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was ist beim Brust-Tauchzug nach Start und Wende erlaubt?",
        "richtig": "1 Armzug, 1 Delphinbeinschlag, 1 Brustbeinschlag",
        "falsch": [
          "2 Armzüge und 2 Brustbeinschläge",
          "Beliebig viele Delphinbeinschläge bis 15 m",
          "1 Armzug und mehrere Delphinbeinschläge"
        ],
        "erklaerung": "Tauchzug: 1 Armzug (Hände dürfen dabei weiter als bis zur Hüfte), 1 Delphinbeinschlag, 1 Brustbeinschlag.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wann darf beim Brust-Tauchzug der Delphinbeinschlag ausgeführt werden?",
        "richtig": "Jederzeit vor dem ersten Brustbeinschlag",
        "falsch": [
          "Nur nach dem ersten Brustbeinschlag",
          "Nur gleichzeitig mit dem Armzug",
          "Gar nicht"
        ],
        "erklaerung": "Der eine Delphinbeinschlag ist jederzeit vor dem ersten Brustbeinschlag erlaubt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Ist beim Brustschwimmen ein Wechselbeinschlag (Kraulbeinschlag) erlaubt?",
        "richtig": "Nein",
        "falsch": [
          "Ja",
          "Nur auf den letzten 5 Metern",
          "Nur beim Tauchzug"
        ],
        "erklaerung": "Die Beinbewegungen müssen gleichzeitig und ohne Wechselbewegung erfolgen – Kraulbeinschlag ist nicht erlaubt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie müssen beim Schmetterlingsschwimmen die Arme bewegt werden?",
        "richtig": "Gleichzeitig über Wasser nach vorn und gleichzeitig unter Wasser nach hinten",
        "falsch": [
          "Abwechselnd über Wasser nach vorn",
          "Gleichzeitig unter Wasser nach vorn",
          "Beliebig"
        ],
        "erklaerung": "Die Arme müssen gleichzeitig nach vorn über Wasser und gleichzeitig nach hinten unter Wasser gebracht werden.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Ist beim Schmetterlingsschwimmen ein Brustbeinschlag erlaubt?",
        "richtig": "Nein – Ausnahme: Masters",
        "falsch": [
          "Ja, immer",
          "Nur bei der Wende",
          "Nur bei Jugendlichen"
        ],
        "erklaerung": "Brustbeinschlag ist beim Schmetterling nicht erlaubt; nur Masters dürfen je Armzug einen Brustbeinschlag ausführen.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Müssen die Beine beim Schmetterlingsschwimmen auf einer Ebene bewegt werden?",
        "richtig": "Nein, aber die Auf- und Abwärtsbewegungen müssen gleichzeitig erfolgen",
        "falsch": [
          "Ja, immer",
          "Nur bei der Wende",
          "Nein, Wechselbewegungen sind erlaubt"
        ],
        "erklaerung": "Die Beine müssen nicht auf einer Ebene sein, aber gleichzeitig bewegt werden – kein Kraulbeinschlag.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Ist beim Schmetterlingsschwimmen ein Anschlag mit aufeinanderliegenden Händen erlaubt?",
        "richtig": "Nein",
        "falsch": [
          "Ja",
          "Nur am Ziel",
          "Nur bei der Wende"
        ],
        "erklaerung": "Beide Hände müssen gleichzeitig anschlagen – aufeinanderliegende Hände sind nicht erlaubt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie viele regelgerechte Armzüge müssen beim Schmetterlingsschwimmen pro Bahn mindestens ausgeführt werden?",
        "richtig": "Mindestens einer",
        "falsch": [
          "Keiner",
          "Mindestens drei",
          "Mindestens fünf"
        ],
        "erklaerung": "Auf jeder Bahn muss mindestens ein regelgerechter Armzug ausgeführt werden.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "In welcher Reihenfolge wird beim Lagenschwimmen (Einzel) geschwommen?",
        "richtig": "Delphin – Rücken – Brust – Freistil",
        "falsch": [
          "Rücken – Brust – Delphin – Freistil",
          "Brust – Rücken – Delphin – Freistil",
          "Delphin – Brust – Rücken – Freistil"
        ],
        "erklaerung": "Lagen Einzel: Delphin, Rücken, Brust, Freistil.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "In welcher Reihenfolge wird in der Lagenstaffel geschwommen?",
        "richtig": "Rücken – Brust – Delphin – Freistil",
        "falsch": [
          "Delphin – Rücken – Brust – Freistil",
          "Freistil – Brust – Rücken – Delphin",
          "Rücken – Delphin – Brust – Freistil"
        ],
        "erklaerung": "Lagenstaffel: Rücken, Brust, Delphin, Freistil – Rücken zuerst, weil aus dem Wasser gestartet wird.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was bedeutet „Freistil“ beim Lagenschwimmen?",
        "richtig": "Jede Schwimmart außer Delphin, Rücken oder Brust",
        "falsch": [
          "Jede beliebige Schwimmart",
          "Nur Kraul",
          "Jede Schwimmart außer Rücken"
        ],
        "erklaerung": "Auf der Freistilstrecke beim Lagenschwimmen ist jede Schwimmart außer Delphin, Rücken oder Brust erlaubt.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie ist beim Lagenschwimmen beim Wechsel der Schwimmart anzuschlagen?",
        "richtig": "Nach den Regeln der beendeten Schwimmart; Abstoß nach den Regeln der beginnenden",
        "falsch": [
          "Nach den Regeln der beginnenden Schwimmart",
          "Beliebig mit einer Hand",
          "Immer mit beiden Händen"
        ],
        "erklaerung": "Anschlag nach der Schwimmart, die beendet wird – Abstoß nach der Schwimmart, die begonnen wird.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was ist ein häufiger Beanstandungsgrund beim Wechsel von Rücken zu Brust im Lagenschwimmen?",
        "richtig": "Es wurde nicht in Rückenlage angeschlagen",
        "falsch": [
          "Es wurde mit beiden Händen angeschlagen",
          "Es wurde eine Rollwende gemacht",
          "Es wurde in Brustlage abgestoßen"
        ],
        "erklaerung": "Der Anschlag am Ende der Rückenstrecke muss in Rückenlage erfolgen.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Welche Pfiffe gibt der Schiedsrichter beim Start vom Startblock?",
        "richtig": "3 kurze Pfiffe, dann 1 langer Pfiff",
        "falsch": [
          "1 langer Pfiff, dann 3 kurze Pfiffe",
          "3 kurze Pfiffe, dann 2 lange Pfiffe",
          "2 kurze Pfiffe"
        ],
        "erklaerung": "Mehrere kurze Pfiffe (Vorbereitung), dann ein langer Pfiff – der Schwimmer geht auf den Startblock.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Welche Pfiffe gibt der Schiedsrichter beim Rückenstart (Start aus dem Wasser)?",
        "richtig": "3 kurze Pfiffe, dann 2 lange Pfiffe",
        "falsch": [
          "3 kurze Pfiffe, dann 1 langer Pfiff",
          "1 langer Pfiff",
          "2 kurze Pfiffe, dann 1 langer Pfiff"
        ],
        "erklaerung": "Nach dem ersten langen Pfiff geht der Schwimmer ins Wasser, nach dem zweiten langen Pfiff nimmt er die Startposition ein.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was ist ein „provozierter Fehlstart“?",
        "richtig": "Der Schwimmer hat den Start absichtlich verzögert",
        "falsch": [
          "Der Schwimmer ist vor dem Startsignal gestartet",
          "Der Starter hat zu früh abgedrückt",
          "Zwei Schwimmer sind gleichzeitig zu früh gestartet"
        ],
        "erklaerung": "Absichtliche Startverzögerung wird als provozierter Fehlstart beanstandet.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Bei welchen Schwimmarten wird vor allem die Kippwende ausgeführt?",
        "richtig": "Schmetterling und Brust",
        "falsch": [
          "Freistil und Rücken",
          "Nur Rücken",
          "Nur Freistil"
        ],
        "erklaerung": "Die Kippwende (Anschlag mit beiden Händen, beliebige Drehung) wird vor allem bei Schmetterling und Brust geschwommen.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wie viele Badeanzüge bzw. Badehosen darf ein Schwimmer im Wettkampf tragen?",
        "richtig": "Einen",
        "falsch": [
          "Zwei",
          "Beliebig viele",
          "Zwei, wenn einer verschlissen ist"
        ],
        "erklaerung": "Häufiger Beanstandungsgrund: „Der Schwimmer trug mehr als einen Badeanzug / eine Badehose.“",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was gilt, wenn sich ein Schwimmer an der Trennleine vorwärtszieht?",
        "richtig": "Das ist ein Beanstandungsgrund",
        "falsch": [
          "Das ist erlaubt",
          "Das ist nur bei Freistil erlaubt",
          "Das ist erlaubt, wenn er dabei niemanden behindert"
        ],
        "erklaerung": "„Der Schwimmer hat sich an der Trennleine vorwärtsgezogen“ ist ein häufiger Beanstandungsgrund.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Wann wird bei der Staffelablösung beanstandet?",
        "richtig": "Wenn die Füße den Startblock verlassen, bevor der ankommende Schwimmer die Wand berührt",
        "falsch": [
          "Wenn der ablösende Schwimmer erst nach dem Anschlag springt",
          "Wenn der ablösende Schwimmer auf dem Block steht",
          "Wenn der ankommende Schwimmer mit einer Hand anschlägt"
        ],
        "erklaerung": "Füße/Hände dürfen die Berührung mit Startblock/Startgriffen erst verlieren, wenn der ankommende Schwimmer die Wand berührt hat.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Bis wann müssen bei einem Staffelwettkampf alle Schwimmer der Staffel am Start sein?",
        "richtig": "Beim langen Pfiff des Schiedsrichters",
        "falsch": [
          "Beim Aufruf durch den Sprecher",
          "Beim Kommando „Auf die Plätze“",
          "Erst vor ihrer eigenen Teilstrecke"
        ],
        "erklaerung": "Zu Beginn des Staffelwettkampfes (langer Pfiff des SCH) müssen alle Schwimmer der Staffel am Start sein.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Was gilt, wenn ein Schwimmer sich ins Wettkampfbecken begibt, obwohl er am laufenden Wettkampf nicht beteiligt ist?",
        "richtig": "Das ist ein Beanstandungsgrund",
        "falsch": [
          "Das ist erlaubt, wenn er sich einschwimmt",
          "Das ist erlaubt, wenn er am Rand bleibt",
          "Das ist nur bei Staffeln ein Problem"
        ],
        "erklaerung": "Das Betreten des Wettkampfbeckens ohne Beteiligung am laufenden Wettkampf wird beanstandet.",
        "quelle": "Hausaufgabe WKR"
      }
    ]
  },
  "quiz2": {
    "titel": "Quiz 2 allgemeine Bestimmung",
    "beschreibung": "Fragen zu den Wettkampfbestimmungen (WB-FT SW) und zur Kampfrichterausbildung",
    "fragen": [
      {
        "frage": "Darf ich im Wettkampf zwei Badekappen übereinander aufsetzen?",
        "richtig": "Ja",
        "falsch": [
          "Nein",
          "Nur mit Genehmigung des Schiedsrichters",
          "Nur wenn eine davon aus Silikon ist"
        ],
        "erklaerung": "Erlaubt sind Schwimmbrillen, Nasenklemmen, Ohrstopfen und maximal zwei Badekappen.",
        "quelle": "§ 131 (5) WB-FT SW"
      },
      {
        "frage": "Darf ich im Wettkampf zwei Badeanzüge / Badehosen übereinander anziehen?",
        "richtig": "Nein",
        "falsch": [
          "Ja",
          "Nur mit Genehmigung des Schiedsrichters",
          "Nur wenn beide Anzüge / Hosen stark verschlissen sind"
        ],
        "erklaerung": "Mehr als ein Badeanzug / eine Badehose ist ein Beanstandungsgrund.",
        "quelle": "Hausaufgabe WKR"
      },
      {
        "frage": "Für welche offizielle Position benötigt man keine Kampfrichterausbildung?",
        "richtig": "Sprecher",
        "falsch": [
          "Zeitnehmer",
          "Auswerter",
          "Schiedsrichter"
        ],
        "erklaerung": "Der Sprecher arbeitet auf Weisung von Schiedsrichter, Veranstalter oder Ausrichter – er muss kein Kampfrichter sein.",
        "quelle": "§ 118 (1) WB-FT SW"
      },
      {
        "frage": "Wie weit darf ich beim Schmetterlingsschwimmen nach Start und Wende tauchen?",
        "richtig": "15 m",
        "falsch": [
          "10 m",
          "20 m",
          "So weit, wie ich komme"
        ],
        "erklaerung": "Nach Start und Wende darf höchstens 15 m völlig untergetaucht geschwommen werden.",
        "quelle": "§ 129 (5) WB-FT SW"
      },
      {
        "frage": "Wie weit darf ich beim Rückenschwimmen nach Start und Wende tauchen?",
        "richtig": "15 m",
        "falsch": [
          "10 m",
          "20 m",
          "So weit, wie ich komme"
        ],
        "erklaerung": "Nach Start und Wende darf höchstens 15 m völlig untergetaucht geschwommen werden.",
        "quelle": "§ 127 (3) WB-FT SW"
      },
      {
        "frage": "Wie weit darf ich beim Brustschwimmen nach Start und Wende mit einem Tauchzug tauchen?",
        "richtig": "So weit, wie ich komme",
        "falsch": [
          "10 m",
          "15 m",
          "20 m"
        ],
        "erklaerung": "Beim Brustschwimmen gibt es keine Meter-Grenze. Erlaubt ist aber nur ein Tauchzug: ein Armzug, ein Schmetterlingsbeinschlag und ein Brustbeinschlag – vor dem zweiten Armzug muss der Kopf an der Oberfläche sein.",
        "quelle": "§ 128 (1) WB-FT SW"
      },
      {
        "frage": "Wie weit darf ich beim Freistilschwimmen nach Start und Wende tauchen?",
        "richtig": "15 m",
        "falsch": [
          "10 m",
          "20 m",
          "So weit, wie ich komme"
        ],
        "erklaerung": "Nach Start und Wende darf höchstens 15 m völlig untergetaucht geschwommen werden.",
        "quelle": "§ 126 (3) WB-FT SW"
      },
      {
        "frage": "In welcher Reihenfolge werden die vier Schwimmarten bei Lagen in Einzelwettbewerben geschwommen?",
        "richtig": "Schmetterling – Rücken – Brust – Kraulen",
        "falsch": [
          "Rücken – Brust – Schmetterling – Kraulen",
          "Schmetterling – Brust – Rücken – Kraulen",
          "Egal, Hauptsache alle vier Schwimmarten sind zu gleichen Anteilen dabei"
        ],
        "erklaerung": "Lagen Einzel: Schmetterling, Rücken, Brust, Freistil – jeweils ein Viertel der Strecke.",
        "quelle": "§ 130 (1) WB-FT SW"
      },
      {
        "frage": "In welcher Reihenfolge werden die vier Schwimmarten bei Lagen in Staffelwettbewerben geschwommen?",
        "richtig": "Rücken – Brust – Schmetterling – Kraulen",
        "falsch": [
          "Rücken – Schmetterling – Brust – Kraulen",
          "Schmetterling – Rücken – Brust – Kraulen",
          "Egal, Hauptsache alle vier Schwimmarten sind zu gleichen Anteilen dabei"
        ],
        "erklaerung": "Lagenstaffel: Rücken, Brust, Schmetterling, Freistil.",
        "quelle": "§ 130 (3) WB-FT SW"
      },
      {
        "frage": "Wann muss ich bei einem Wettkampf den Startblock betreten?",
        "richtig": "Beim langen Pfiff des Schiedsrichters",
        "falsch": [
          "Beim Aufruf meines Laufs durch den Sprecher",
          "Bei den drei kurzen Pfiffen des Schiedsrichters",
          "Beim Kommando „Auf die Plätze“ durch den Starter"
        ],
        "erklaerung": "Kurze Pfiffe = vorbereiten; nach dem langen Pfiff begeben sich die Sportler unverzüglich auf den Startblock.",
        "quelle": "§ 125 (2, 3) WB-FT SW"
      },
      {
        "frage": "Wer kontrolliert bei einem Staffelwettkampf, ob einer der letzten drei Sportler einen Frühstart gemacht hat?",
        "richtig": "Der Zielrichter",
        "falsch": [
          "Der Schiedsrichter",
          "Der Schwimmrichter",
          "Der Zeitnehmer"
        ],
        "erklaerung": "Der Zielrichter stellt fest, ob der ablösende Sportler den Startblock noch berührt, wenn der ankommende anschlägt.",
        "quelle": "§ 110 (3) WB-FT SW"
      },
      {
        "frage": "Wie viele Armzüge muss man beim Delphinschwimmen pro Bahn mindestens ausführen?",
        "richtig": "Mindestens einen",
        "falsch": [
          "Gar keinen",
          "Mindestens drei auf den letzten 10 m",
          "Es müssen permanent Armzüge ausgeführt werden"
        ],
        "erklaerung": "Nach Start und Wende muss ein Armzug den Sportler an die Oberfläche bringen; auf jeder Bahn ist mindestens ein regelgerechter Armzug Pflicht.",
        "quelle": "§ 129 (5) WB-FT SW / Hausaufgabe WKR"
      },
      {
        "frage": "In welcher Lage muss beim Lagenschwimmen der Anschlag am Ende der Rückenstrecke erfolgen?",
        "richtig": "Rückenlage",
        "falsch": [
          "Bauchlage",
          "Egal",
          "Stabile Seitenlage"
        ],
        "erklaerung": "Anzuschlagen ist nach den Regeln der Schwimmart, die beendet wird – beim Rücken also in Rückenlage.",
        "quelle": "§ 130 (2), § 127 (5) WB-FT SW"
      },
      {
        "frage": "Mit welchen Händen muss ich bei Schmetterlings- und Brustwenden die Wand berühren?",
        "richtig": "Mit beiden (gleichzeitig)",
        "falsch": [
          "Nur mit der linken",
          "Nur mit der rechten",
          "Mit gar keiner, weil ich eine Rollwende mache"
        ],
        "erklaerung": "Bei jeder Wende und am Ziel hat der Anschlag mit beiden Händen gleichzeitig zu erfolgen.",
        "quelle": "§ 128 (6), § 129 (4) WB-FT SW"
      },
      {
        "frage": "Womit muss ich bei Freistilwenden die Wand berühren?",
        "richtig": "Mit einem beliebigen Körperteil",
        "falsch": [
          "Mit nur einer Hand",
          "Mit beiden Füßen",
          "Gar nicht"
        ],
        "erklaerung": "Beim Wenden und beim Zielanschlag muss der Sportler die Wand mit einem Teil seines Körpers berühren.",
        "quelle": "§ 126 (2) WB-FT SW"
      },
      {
        "frage": "Welcher der vier Sportler kann bei einem Staffelrennen einen Deutschen Rekord über seine Einzelstrecke aufstellen – auch wenn die Staffel später disqualifiziert wird?",
        "richtig": "Nur der Startschwimmer",
        "falsch": [
          "Nur der Schlussschwimmer",
          "Keiner",
          "Alle vier"
        ],
        "erklaerung": "In Staffeln kann der erste Sportler auch dann einen Deutschen Rekord aufstellen, wenn die Staffel durch den Fehler eines folgenden Mitglieds disqualifiziert wird.",
        "quelle": "§ 139 (6) WB-FT SW"
      },
      {
        "frage": "Wie lautet in Deutschland das Startkommando vor dem Startsignal bei Schwimmwettkämpfen ohne internationale Beteiligung?",
        "richtig": "„Auf die Plätze“",
        "falsch": [
          "„Bitte Plätze einnehmen“",
          "„Fertig“",
          "„Konzentration“"
        ],
        "erklaerung": "Nach dem Kommando des Starters „AUF DIE PLÄTZE“ nehmen die Sportler sofort ihre Starthaltung ein.",
        "quelle": "§ 125 (5) WB-FT SW"
      },
      {
        "frage": "Wie lautet das Startkommando bei Schwimmwettkämpfen mit internationaler Beteiligung?",
        "richtig": "„Take your marks“",
        "falsch": [
          "„Go for gold“",
          "„Get set“",
          "„En garde“"
        ],
        "erklaerung": "Bei internationaler Beteiligung kann das englische Kommando „TAKE YOUR MARKS“ genutzt werden.",
        "quelle": "§ 125 (6) WB-FT SW"
      },
      {
        "frage": "Was passiert, wenn bei einem Finale mit elektronischer Zeitnahme zwei Sportler zeitgleich als Erste anschlagen?",
        "richtig": "Beide werden auf den ersten Platz gesetzt",
        "falsch": [
          "Das Rennen wird von beiden um den ersten Platz wiederholt",
          "Die Zielrichter entscheiden über den Sieger",
          "Ein Münzwurf entscheidet über den Sieger"
        ],
        "erklaerung": "Sportler mit der gleichen amtlichen Zeit erhalten die gleiche Platzierung.",
        "quelle": "§ 134 (1b) WB-FT SW"
      },
      {
        "frage": "Was passiert, wenn bei einem Finale mit Handzeitnahme zwei Sportler zeitgleich als Erste anschlagen?",
        "richtig": "Die Zielrichter entscheiden über den Sieger",
        "falsch": [
          "Das Rennen wird von beiden um den ersten Platz wiederholt",
          "Beide werden auf den ersten Platz gesetzt",
          "Ein Münzwurf entscheidet über den Sieger"
        ],
        "erklaerung": "Bei Handzeitnahme ist der Zielrichterentscheid maßgeblich; widerspricht die Zeit der Platzierung, legt der Auswerter die Zeit fest – die Platzierung folgt den Zielrichtern.",
        "quelle": "§ 134 (1b, 3) WB-FT SW"
      },
      {
        "frage": "In welchen Disziplinen ist eine Rollwende erlaubt?",
        "richtig": "Beim Rücken- und Freistilschwimmen",
        "falsch": [
          "Nur beim Brustschwimmen",
          "Nur beim Freistilschwimmen",
          "In allen Disziplinen"
        ],
        "erklaerung": "Bei Brust und Schmetterling muss mit beiden Händen angeschlagen werden; bei Freistil reicht ein Körperteil, bei Rücken ist das Drehen in die Brustlage mit anschließender Wende erlaubt.",
        "quelle": "§ 126 (2), § 127 (4) WB-FT SW"
      },
      {
        "frage": "Welches Signal ertönt bei der Zwei-Start-Regel nach einem Fehlstart?",
        "richtig": "Das Startsignal wird mehrfach wiederholt (mehrere kurze Töne)",
        "falsch": [
          "„Zurücktreten, bitte“",
          "Keins",
          "Ein Dauerton"
        ],
        "erklaerung": "Das Signal nach einem Fehlstart muss identisch mit dem Startsignal sein und mehrfach wiederholt werden; die Fehlstartleine wird fallen gelassen.",
        "quelle": "§ 125 (9) WB-FT SW"
      },
      {
        "frage": "Wo hängt die Fehlstartleine?",
        "richtig": "15 m von der Startseite entfernt",
        "falsch": [
          "5 m vor der Wand auf beiden Seiten des Beckens",
          "Immer in der Mitte des Beckens",
          "Immer am Gürtel des Starters"
        ],
        "erklaerung": "Die Fehlstartleine muss 15,00 m vom Start entfernt in mindestens 1,20 m Höhe angebracht sein.",
        "quelle": "§ 132 (5) WB-FT SW"
      },
      {
        "frage": "Welches Hilfsmittel ist im Wettkampf erlaubt?",
        "richtig": "Nasenklammer",
        "falsch": [
          "Flosse",
          "Paddle",
          "Poly-Urethan-Wettkampfanzug"
        ],
        "erklaerung": "Erlaubt sind Schwimmbrillen, Nasenklemmen, Ohrstopfen und max. zwei Badekappen – keine Geräte, die Geschwindigkeit, Auftrieb oder Ausdauer unterstützen.",
        "quelle": "§ 131 (5) WB-FT SW"
      },
      {
        "frage": "Von wo wird beim Rückenschwimmen gestartet?",
        "richtig": "Aus dem Wasser",
        "falsch": [
          "Vom Startblock",
          "Vom 10-Meter-Turm",
          "Von wo ich will"
        ],
        "erklaerung": "Beim Rückenschwimmen und zur Lagenstaffel erfolgt der Start im Wasser.",
        "quelle": "§ 125 (1) WB-FT SW"
      },
      {
        "frage": "Wann darf ein Delphinbeinschlag beim Brusttauchzug erfolgen?",
        "richtig": "Zu jeder Zeit, aber vor dem ersten Brustbeinschlag",
        "falsch": [
          "Delphinbeinschläge sind generell nicht erlaubt",
          "Zu jeder Zeit nach dem ersten Brustbeinschlag",
          "Wann ich möchte"
        ],
        "erklaerung": "Vor dem ersten Brustbeinschlag nach Start und Wende ist zu jeder Zeit ein einziger Schmetterlingsbeinschlag erlaubt.",
        "quelle": "§ 128 (1) WB-FT SW"
      },
      {
        "frage": "Darf ich mehr als einmal in derselben Staffel schwimmen?",
        "richtig": "Nein",
        "falsch": [
          "Ja",
          "Nur in der Mixed-Staffel nicht",
          "Nur wenn ich als Erster starte"
        ],
        "erklaerung": "In einer Staffel darf jeder Sportler nur eine Teilstrecke schwimmen.",
        "quelle": "§ 131 (12) WB-FT SW"
      },
      {
        "frage": "Ab wann muss der Zeitnehmer Zwischenzeiten aufschreiben?",
        "richtig": "Ab 200-m-Strecken (außer 200 m Lagen)",
        "falsch": [
          "Ab 100 m Lagen",
          "Ab 200 m Lagen",
          "Ab 100-m-Strecken (außer Lagen)"
        ],
        "erklaerung": "Bei Wettkämpfen von 200 m an (ausgenommen 200 m Lagen) registriert der Zeitnehmer die Zwischenzeiten nach je 100 m.",
        "quelle": "§ 112 (2) WB-FT SW"
      },
      {
        "frage": "Wo hängt der Wendehinweis für die Rückenschwimmer?",
        "richtig": "5 m vor der Wand",
        "falsch": [
          "Dies ist nicht notwendig",
          "15 m vor der Wand",
          "Nach Absprache mit dem Schiedsrichter"
        ],
        "erklaerung": "In 5,00 m Entfernung von jeder Stirnwand müssen in mind. 1,80 m Höhe Flaggenleinen als Wendehinweis hängen.",
        "quelle": "§ 132 (4) WB-FT SW"
      },
      {
        "frage": "Wo befindet sich Bahn 1?",
        "richtig": "Auf der rechten Seite, von der Startbrücke aus gesehen",
        "falsch": [
          "Auf der linken Seite, von der Startbrücke aus gesehen",
          "Es ist egal wo",
          "Nach Schiedsrichterentscheid"
        ],
        "erklaerung": "Die Nummer 1 muss sich rechts befinden, wenn man von der Startbrücke auf das Becken blickt.",
        "quelle": "§ 132 (3) WB-FT SW"
      },
      {
        "frage": "Ist es erlaubt, beim Rückenstart die Füße aus dem Wasser zu nehmen?",
        "richtig": "Ja, allerdings nur, wenn man sich nicht auf die Rinne stellt bzw. die Zehen nicht darüberbeugt",
        "falsch": [
          "Ja, allerdings nur in Hallenbädern",
          "Ja, ohne Einschränkung",
          "Nein"
        ],
        "erklaerung": "Es ist nicht erlaubt, in oder auf der Überlaufrinne zu stehen oder die Zehen über deren Rand zu beugen.",
        "quelle": "§ 127 (1) WB-FT SW"
      },
      {
        "frage": "Ab welchem Alter kann man Wettkampfrichter (z. B. Zeitnehmer, Wenderichter, Zielrichter) werden?",
        "richtig": "14 Jahre",
        "falsch": [
          "12 Jahre",
          "16 Jahre",
          "18 Jahre"
        ],
        "erklaerung": "Wettkampfrichter (ZN, WR, ZR, SR, theoretische Starter-Ausbildung): ab 14 Jahren.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Ab welchem Alter kann man Schiedsrichter werden?",
        "richtig": "18 Jahre",
        "falsch": [
          "14 Jahre",
          "16 Jahre",
          "21 Jahre"
        ],
        "erklaerung": "Schiedsrichter: ab 18 Jahren.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Ab welchem Alter ist die Ausbildung zum Auswerter bzw. Protokollführer möglich?",
        "richtig": "16 Jahre",
        "falsch": [
          "14 Jahre",
          "18 Jahre",
          "12 Jahre"
        ],
        "erklaerung": "Auswertung (Auswerter, Protokollführer) und praktische Starter-Ausbildung: ab 16 Jahren.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wie lange ist eine Kampfrichterlizenz gültig?",
        "richtig": "Drei Jahre",
        "falsch": [
          "Ein Jahr",
          "Fünf Jahre",
          "Unbegrenzt"
        ],
        "erklaerung": "Die Kampfrichterlizenz hat eine Gültigkeit von drei Jahren.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wie heißt der Weltverband im Schwimmsport (früher FINA)?",
        "richtig": "World Aquatics",
        "falsch": [
          "European Aquatics",
          "IOC",
          "WADA"
        ],
        "erklaerung": "World Aquatics ist der Weltverband (WM, Weltcup); European Aquatics ist für die EM zuständig.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wofür steht die Abkürzung LSN?",
        "richtig": "Landesschwimmverband Niedersachsen",
        "falsch": [
          "Landessportbund Nord",
          "Liga Schwimmen Niedersachsen",
          "Landesschwimmmeisterschaft Nord"
        ],
        "erklaerung": "LSN = Landesschwimmverband Niedersachsen; darunter der BSBS (Bezirksschwimmverband Braunschweig).",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Welches Mindestalter gilt für die Teilnahme an Deutschen Meisterschaften?",
        "richtig": "10 Jahre",
        "falsch": [
          "8 Jahre",
          "12 Jahre",
          "14 Jahre"
        ],
        "erklaerung": "Deutsche Meisterschaften: 10 Jahre; alle anderen Meisterschaften und Einladungswettkämpfe: 8 Jahre.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wie viele Starts sind für 8- bis 10-Jährige maximal erlaubt?",
        "richtig": "6",
        "falsch": [
          "4",
          "8",
          "10"
        ],
        "erklaerung": "8–10 Jahre: max. 6 Starts.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Was gilt bei kindgerechten Wettkampfformen (bis sieben Jahre)?",
        "richtig": "Nur 25-m-Wettkämpfe, max. 5 Starts, kein Delphin",
        "falsch": [
          "Nur 50-m-Wettkämpfe, max. 8 Starts",
          "Alle Strecken erlaubt, max. 3 Starts",
          "Nur Staffeln, kein Rücken"
        ],
        "erklaerung": "Kindgerechte Wettkampfformen: ausschließlich 25-m-Wettkämpfe, max. 5 Starts, kein Delphin.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wie alt darf ein ärztliches Attest zur Bestätigung der Sportgesundheit höchstens sein?",
        "richtig": "Ein Jahr",
        "falsch": [
          "Drei Monate",
          "Zwei Jahre",
          "Fünf Jahre"
        ],
        "erklaerung": "Das ärztliche Attest darf nicht älter als ein Jahr sein; der Verein bestätigt die Sportgesundheit mit der Meldung.",
        "quelle": "Präsentation Kampfrichterausbildung / § 120 (2) WB-FT SW"
      },
      {
        "frage": "Wofür steht die Abkürzung ENM?",
        "richtig": "Erhöhtes nachträgliches Meldegeld",
        "falsch": [
          "Elektronische Nachmeldung",
          "Endlauf-Nachmeldung",
          "Einspruch nach Meldeschluss"
        ],
        "erklaerung": "ENM = erhöhtes nachträgliches Meldegeld, z. B. bei Nichtantreten oder nicht nachgewiesenen Pflichtzeiten.",
        "quelle": "Präsentation Kampfrichterausbildung / § 137 WB-FT SW"
      },
      {
        "frage": "Welche Besonderheit gilt für Masters beim Schmetterlingsschwimmen?",
        "richtig": "Je Armzug ist ein Brustbeinschlag erlaubt",
        "falsch": [
          "Sie dürfen 25 m tauchen",
          "Sie dürfen mit einer Hand anschlagen",
          "Sie dürfen Wechselbeinschlag schwimmen"
        ],
        "erklaerung": "Bei den Masters ist beim Schmetterlingsschwimmen je Armzug ein Brustbeinschlag erlaubt.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Was dürfen Masters bei Staffeln – anders als andere Schwimmer?",
        "richtig": "Bis zum Ende des Rennens im Wasser auf ihrer Bahn bleiben",
        "falsch": [
          "Zweimal in derselben Staffel schwimmen",
          "Ohne Startblock-Kontrolle ablösen",
          "Die Startreihenfolge während des Rennens ändern"
        ],
        "erklaerung": "Bei Staffeln dürfen Masters bis zum Ende des Rennens im Wasser auf ihrer Bahn verbleiben.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Was zählt bei Masters für die Einteilung in Altersklassen?",
        "richtig": "Der Jahrgang",
        "falsch": [
          "Das echte Alter am Wettkampftag",
          "Die Bestzeit",
          "Die Anzahl der Wettkampfjahre"
        ],
        "erklaerung": "Bei allen Berechnungen zählt der Jahrgang und nicht das echte Alter.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wer übernimmt bei Läufen von Schwimmern mit Behinderung die Aufgabe des Schwimmrichters?",
        "richtig": "Der Schiedsrichter",
        "falsch": [
          "Der Starter",
          "Der Wenderichterobmann",
          "Ein Zielrichter"
        ],
        "erklaerung": "Der Schiedsrichter nimmt während dieser Läufe die Aufgabe des Schwimmrichters wahr.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wer führt in der Kampfrichtersitzung die Uhrenkontrolle durch?",
        "richtig": "Der Zeitnehmerobmann",
        "falsch": [
          "Der Schiedsrichter",
          "Der Auswerter",
          "Jeder Zeitnehmer allein"
        ],
        "erklaerung": "Die Uhrenkontrolle in der Kampfrichtersitzung erfolgt durch den ZNO.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Was gilt für das Smartphone während der Kampfrichtertätigkeit?",
        "richtig": "Kein Smartphone während der Tätigkeit",
        "falsch": [
          "Erlaubt als Stoppuhr",
          "Erlaubt für Fotos vom Zieleinlauf",
          "Erlaubt, wenn lautlos"
        ],
        "erklaerung": "Während der Kampfrichtertätigkeit: kein Smartphone.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wie hoch ist die Kampfrichtergebühr im BSBS, wenn bei Meisterschaften keine Kampfrichter gestellt werden?",
        "richtig": "50 € pro Abschnitt",
        "falsch": [
          "100 € pro Abschnitt",
          "25 € pro Veranstaltung",
          "Es gibt keine Gebühr"
        ],
        "erklaerung": "Kampfrichtergebühr: LSN 100 €, BSBS 50 € pro Abschnitt.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Welchen Zeitraum umfasst ein Wettkampfjahr?",
        "richtig": "1. September bis 31. August des Folgejahres",
        "falsch": [
          "1. Januar bis 31. Dezember",
          "1. Oktober bis 30. September",
          "1. August bis 31. Juli"
        ],
        "erklaerung": "Ein Wettkampfjahr läuft vom 1. September eines Kalenderjahres bis zum 31. August des Folgejahres.",
        "quelle": "§ 100 (3) WB-FT SW"
      },
      {
        "frage": "Auf welcher Bahnlänge wird 100 m Lagen geschwommen?",
        "richtig": "Nur auf 25-m-Bahnen",
        "falsch": [
          "Nur auf 50-m-Bahnen",
          "Auf beiden Bahnlängen",
          "Gar nicht – 100 m Lagen gibt es nicht"
        ],
        "erklaerung": "100 m Lagen sowie 4x50-m-Staffeln gibt es im Standardprogramm nur auf 25-m-Bahnen.",
        "quelle": "§ 101 (1) WB-FT SW"
      },
      {
        "frage": "Wie viele Schiedsrichter müssen bei Deutschen Meisterschaften mindestens eingesetzt werden?",
        "richtig": "2",
        "falsch": [
          "1",
          "3",
          "4"
        ],
        "erklaerung": "Bei DM, Meisterschaften der LGr/LSV und Länderkämpfen: mindestens 2 Schiedsrichter.",
        "quelle": "§ 105 (2) WB-FT SW"
      },
      {
        "frage": "Welche Funktion übernimmt der Starter bei „allen anderen“ Wettkampfveranstaltungen (nicht DM/LM) gleichzeitig?",
        "richtig": "Schwimmrichter",
        "falsch": [
          "Zielrichter",
          "Zeitnehmer",
          "Sprecher"
        ],
        "erklaerung": "Mindestbesetzung bei anderen Veranstaltungen: 1 Starter (gleichzeitig Schwimmrichter).",
        "quelle": "§ 105 (3) WB-FT SW"
      },
      {
        "frage": "Für wie viele Bahnen ist ein Wenderichter zuständig?",
        "richtig": "Für je zwei Bahnen",
        "falsch": [
          "Für eine Bahn",
          "Für vier Bahnen",
          "Für das ganze Becken"
        ],
        "erklaerung": "Es ist 1 Wenderichter für je zwei Bahnen einzusetzen.",
        "quelle": "§ 105 (2, 3) WB-FT SW"
      },
      {
        "frage": "Wie viele Zielrichter sind mindestens einzusetzen?",
        "richtig": "3",
        "falsch": [
          "1",
          "2",
          "Einer je Bahn"
        ],
        "erklaerung": "Sowohl bei Meisterschaften als auch bei anderen Veranstaltungen: 3 Zielrichter.",
        "quelle": "§ 105 (2, 3) WB-FT SW"
      },
      {
        "frage": "Wer ist berechtigt, Sportler zu disqualifizieren?",
        "richtig": "Allein der Schiedsrichter",
        "falsch": [
          "Jeder Kampfrichter",
          "Der Starter und der Schiedsrichter",
          "Der Schwimmrichter"
        ],
        "erklaerung": "Der Schiedsrichter ist allein berechtigt, Sportler zu disqualifizieren – aus eigener Beobachtung oder nach Meldung der Kampfrichter.",
        "quelle": "§ 106 (5) WB-FT SW"
      },
      {
        "frage": "Was muss einem Ausschluss eines Sportlers von weiteren Wettkämpfen (wegen Verstoß gegen Sportgesetze) vorausgehen?",
        "richtig": "Eine Verwarnung durch den Schiedsrichter",
        "falsch": [
          "Ein Einspruch des Vereins",
          "Eine Abstimmung des Kampfgerichts",
          "Nichts"
        ],
        "erklaerung": "Einem Ausschluss muss eine Verwarnung durch den Schiedsrichter vorausgehen.",
        "quelle": "§ 106 (6) WB-FT SW"
      },
      {
        "frage": "Wie übergibt der Schiedsrichter die Startabfolge an den Starter?",
        "richtig": "Mit dem Zeichen des ausgestreckten Armes",
        "falsch": [
          "Mit einem langen Pfiff",
          "Durch Zuruf",
          "Mit einem Handzeichen nach unten"
        ],
        "erklaerung": "Der SCH übergibt mit ausgestrecktem Arm; der Arm bleibt ausgestreckt, bis der Start vollzogen ist.",
        "quelle": "§ 125 (4) WB-FT SW"
      },
      {
        "frage": "Was bedeutet es, wenn der Schiedsrichter während des Startvorgangs den ausgestreckten Arm herunternimmt?",
        "richtig": "Abbruch des Startvorganges",
        "falsch": [
          "Der Starter soll das Startsignal geben",
          "Die Sportler sollen auf den Block",
          "Der Lauf ist beendet"
        ],
        "erklaerung": "Mit der Herunternahme des Armes zeigt der SCH dem Starter den Abbruch des Startvorganges an.",
        "quelle": "§ 125 (4) WB-FT SW"
      },
      {
        "frage": "Wo muss beim Start vom Startblock mindestens ein Fuß stehen?",
        "richtig": "An der Vorderkante des Startblocks",
        "falsch": [
          "Auf der Rückenstarthilfe",
          "Irgendwo auf dem Block",
          "Neben dem Startblock"
        ],
        "erklaerung": "Mindestens ein Fuß muss sich an der Vorderkante des Startblocks befinden; die Position der Hände ist nicht relevant.",
        "quelle": "§ 125 (5) WB-FT SW"
      },
      {
        "frage": "Welche Funktion darf ein Zielrichter nicht gleichzeitig ausüben?",
        "richtig": "Zeitnehmer",
        "falsch": [
          "Protokollführer",
          "Sprecher",
          "Keine Einschränkung"
        ],
        "erklaerung": "Zielrichter dürfen nicht gleichzeitig als Zeitnehmer eingesetzt werden (und umgekehrt).",
        "quelle": "§ 110 (4), § 112 (6) WB-FT SW"
      },
      {
        "frage": "Wann gibt der Zeitnehmer bei 400, 800 und 1500 m Freistil ein akustisches Signal?",
        "richtig": "Wenn der Sportler noch zwei Bahnen und 5 m zu schwimmen hat",
        "falsch": [
          "Nach jeder 100 m",
          "Bei der letzten Wende",
          "Zur Halbzeit"
        ],
        "erklaerung": "Das Signal (Pfeife oder Glocke) ertönt, wenn noch zwei Bahnen und 5 m zu schwimmen sind, und wird nach der Wende bis zur 5-m-Markierung wiederholt.",
        "quelle": "§ 112 (5) WB-FT SW"
      },
      {
        "frage": "Wer zeigt den Sportlern bei 400, 800 und 1500 m Freistil die Bahnenzähltafeln?",
        "richtig": "Der Wenderichter",
        "falsch": [
          "Der Zeitnehmer",
          "Der Trainer",
          "Der Schwimmrichter"
        ],
        "erklaerung": "Der Wenderichter informiert über die Anzahl der noch zu schwimmenden Bahnen durch Bahnenzähltafeln.",
        "quelle": "§ 115 (2) WB-FT SW"
      },
      {
        "frage": "Wann endet der Aufgabenbereich des Wenderichters beim Brustschwimmen?",
        "richtig": "Mit Vollendung des zweiten Armzuges nach der Wende",
        "falsch": [
          "Mit Vollendung des ersten Armzuges nach der Wende",
          "Mit dem Abstoß von der Wand",
          "Nach 15 m"
        ],
        "erklaerung": "Allgemein: vom Beginn des letzten Armzugs vor der Wende bis zur Vollendung des ersten Armzuges danach – bei Brust bis zum zweiten Armzug.",
        "quelle": "§ 115 (1) WB-FT SW"
      },
      {
        "frage": "Wer bedient die Fehlstartleine?",
        "richtig": "Einer der Schwimmrichter",
        "falsch": [
          "Der Starter",
          "Der Zeitnehmerobmann",
          "Ein Zielrichter"
        ],
        "erklaerung": "Für jede Längsseite ist ein Schwimmrichter einzuteilen; einem davon obliegt die Bedienung der Fehlstartleine.",
        "quelle": "§ 113 (1) WB-FT SW"
      },
      {
        "frage": "Wer baut auf der Startseite die Rückenstarthilfe ein und aus?",
        "richtig": "Der Zeitnehmer",
        "falsch": [
          "Der Schwimmer selbst",
          "Der Starter",
          "Der Schiedsrichter"
        ],
        "erklaerung": "Der Zeitnehmer baut die Rückenstarthilfe ein und aus und setzt sie nach jedem Start auf Position Null (0).",
        "quelle": "§ 112 (7) WB-FT SW"
      },
      {
        "frage": "Wann setzt der Zeitnehmer seine Uhr wieder auf null zurück?",
        "richtig": "Erst bei der Aufforderung des Schiedsrichters zum nächsten Start",
        "falsch": [
          "Sofort nach dem Anschlag",
          "Nach dem Aufschreiben der Zeit",
          "Wenn der Zeitnehmerobmann vorbeikommt"
        ],
        "erklaerung": "Erst bei der Aufforderung des Schiedsrichters zum nächsten Start wird die Uhr auf null gesetzt.",
        "quelle": "§ 112 (3) WB-FT SW"
      },
      {
        "frage": "Bis wann muss der Zeitnehmer nach dem Start auf regelgerechtes Verhalten achten (außer Brust)?",
        "richtig": "Bis zur Beendigung des ersten Armzuges",
        "falsch": [
          "Bis zur 15-m-Marke",
          "Bis zur ersten Wende",
          "Gar nicht – das macht der Schwimmrichter"
        ],
        "erklaerung": "Der Zeitnehmer achtet beim Start und bis zur Beendigung des ersten Armzuges auf die Regeln – bei Brust bis zum zweiten Armzug.",
        "quelle": "§ 112 (4) WB-FT SW"
      },
      {
        "frage": "Wie lange ist die Einspruchsfrist nach Bekanntgabe einer Disqualifikation?",
        "richtig": "30 Minuten",
        "falsch": [
          "15 Minuten",
          "60 Minuten",
          "Bis Veranstaltungsende"
        ],
        "erklaerung": "Mit der Bekanntgabe durch den Sprecher beginnt die Einspruchsfrist von 30 Minuten.",
        "quelle": "§ 131 (15), § 138 (2) WB-FT SW"
      },
      {
        "frage": "Was geschieht mit einem Einspruch gegen eine Tatsachenentscheidung (zwischen Start und Zielanschlag)?",
        "richtig": "Er muss vom Schiedsrichter zurückgewiesen werden",
        "falsch": [
          "Er wird per Videobeweis geprüft",
          "Der Lauf wird wiederholt",
          "Das Kampfgericht stimmt ab"
        ],
        "erklaerung": "Einsprüche gegen Tatsachenentscheidungen muss der Schiedsrichter mit einer Nichtabhilfeentscheidung zurückweisen.",
        "quelle": "§ 138 (3) WB-FT SW"
      },
      {
        "frage": "Handzeitnahme mit drei Uhren: Alle drei Uhren zeigen unterschiedliche Zeiten. Welche Zeit gilt?",
        "richtig": "Die mittlere Zeit",
        "falsch": [
          "Die schnellste Zeit",
          "Die langsamste Zeit",
          "Der Durchschnitt aller drei"
        ],
        "erklaerung": "Zeigen zwei Uhren die gleiche Zeit, gilt diese; bei drei unterschiedlichen Zeiten gilt die mittlere.",
        "quelle": "§ 134 (2c) WB-FT SW"
      },
      {
        "frage": "Wie groß darf die Abweichung von Zeiten, die dem Zielrichterentscheid widersprechen, höchstens sein, bevor der Schiedsrichter entscheidet?",
        "richtig": "20/100 Sekunden",
        "falsch": [
          "10/100 Sekunden",
          "50/100 Sekunden",
          "1 Sekunde"
        ],
        "erklaerung": "Max. 20/100 s – größere Abweichungen gelten als Fehlmessung; dann entscheidet der Schiedsrichter.",
        "quelle": "§ 134 (3d) WB-FT SW"
      },
      {
        "frage": "Ab welcher Differenz erkennt die automatische Staffelablösekontrolle einen Fehlstart?",
        "richtig": "Ab mehr als minus 3/100 Sekunden",
        "falsch": [
          "Ab minus 1/100 Sekunde",
          "Ab minus 10/100 Sekunden",
          "Bei jeder negativen Differenz"
        ],
        "erklaerung": "Erst ab einer Differenz von mehr als −0,03 s zwischen Anschlag und Verlassen des Blocks liegt ein Fehlstart vor.",
        "quelle": "§ 134 (4) WB-FT SW"
      },
      {
        "frage": "Wie hoch muss die Plattform eines Startblocks über der Wasseroberfläche sein?",
        "richtig": "Zwischen 0,50 m und 0,75 m",
        "falsch": [
          "Zwischen 0,30 m und 0,60 m",
          "Zwischen 0,75 m und 1,00 m",
          "Genau 1,00 m"
        ],
        "erklaerung": "Startblöcke: fest, nicht federnd, rutschfest, 0,50–0,75 m über dem Wasser.",
        "quelle": "§ 132 (1) WB-FT SW"
      },
      {
        "frage": "Was gilt bei einer Wassertemperatur unter 18 °C?",
        "richtig": "Sportler unter 18 Jahren dürfen nicht teilnehmen",
        "falsch": [
          "Der Wettkampf muss abgesagt werden",
          "Es darf nur Freistil geschwommen werden",
          "Neoprenanzüge sind erlaubt"
        ],
        "erklaerung": "Bei unter 18 °C ist Sportlern unter 18 Jahren die Teilnahme untersagt.",
        "quelle": "§ 132 (6) WB-FT SW"
      },
      {
        "frage": "In welcher Höhe müssen die Rücken-Wendeflaggen mindestens hängen?",
        "richtig": "1,80 m über der Wasseroberfläche",
        "falsch": [
          "1,20 m über der Wasseroberfläche",
          "2,50 m über der Wasseroberfläche",
          "0,75 m über der Wasseroberfläche"
        ],
        "erklaerung": "Die Flaggenleinen hängen 5 m vor der Wand in mindestens 1,80 m Höhe.",
        "quelle": "§ 132 (4) WB-FT SW"
      },
      {
        "frage": "Brustschwimmen: Bis wann muss der Kopf nach Start und Wende die Wasseroberfläche durchbrochen haben?",
        "richtig": "Bevor beim zweiten Armzug die Hände am weitesten Punkt nach innen gedreht werden",
        "falsch": [
          "Spätestens nach 15 m",
          "Nach dem ersten Brustbeinschlag",
          "Spätestens nach 10 m"
        ],
        "erklaerung": "Der Kopf muss die Oberfläche durchbrochen haben, bevor beim zweiten Armzug die Hände am weitesten Punkt nach innen gedreht werden.",
        "quelle": "§ 128 (1) WB-FT SW"
      },
      {
        "frage": "Brustschwimmen: Wann darf nach der Wende der erste Beinschlag ausgeführt werden?",
        "richtig": "Erst wenn der Körper über die Vertikale hinaus in die Brustlage zurückgekehrt ist",
        "falsch": [
          "Sofort beim Abstoß, auch in Rückenlage",
          "Erst nach dem ersten Armzug",
          "Erst nach 5 m"
        ],
        "erklaerung": "Neu in der Fassung 10/2026: Ein Beinschlag nach der Wende ist erst erlaubt, wenn der Körper über die Vertikale in die Brustlage zurückgekehrt ist.",
        "quelle": "§ 128 (2) WB-FT SW"
      },
      {
        "frage": "Rückenschwimmen: Wie weit darf sich der Körper aus der Rückenlage drehen, ohne die „normale Position“ zu verlassen?",
        "richtig": "Weniger als 90 Grad",
        "falsch": [
          "Weniger als 45 Grad",
          "Genau 90 Grad",
          "Beliebig weit"
        ],
        "erklaerung": "Die normale Rückenlage kann eine Rollbewegung um weniger als 90 Grad enthalten; die Kopfhaltung ist nicht ausschlaggebend.",
        "quelle": "§ 127 (2) WB-FT SW"
      },
      {
        "frage": "Was gilt beim Rückenstart mit Rückenstarthilfe für die Füße?",
        "richtig": "Mindestens eine Zehe jedes Fußes muss Kontakt zur Wand oder Anschlagmatte haben",
        "falsch": [
          "Beide Füße müssen komplett auf der Starthilfe stehen",
          "Die Zehen müssen über die Anschlagmatte gebeugt sein",
          "Es gibt keine Vorgaben"
        ],
        "erklaerung": "Mindestens eine Zehe jedes Fußes muss Kontakt haben; die Zehen dürfen nicht über die Kante der Anschlagmatte gebeugt werden.",
        "quelle": "§ 127 (1) WB-FT SW"
      },
      {
        "frage": "In welchen Wettkämpfen ist das Stehen auf dem Beckenboden erlaubt?",
        "richtig": "In Freistilwettkämpfen und den Freistilstrecken beim Lagenschwimmen – ohne Schritte",
        "falsch": [
          "In allen Wettkämpfen",
          "Nur beim Brustschwimmen",
          "In keinem Wettkampf"
        ],
        "erklaerung": "Stehen ist bei Freistil erlaubt; Schritte auf dem Beckenboden oder Abstoßen vom Boden führen zur Disqualifikation.",
        "quelle": "§ 131 (4) WB-FT SW"
      },
      {
        "frage": "Wofür darf ein Sportler im Wettkampf ein elektronisches Gerät verwenden?",
        "richtig": "Ausschließlich zur Aufzeichnung und Erfassung von Daten",
        "falsch": [
          "Zum Musikhören",
          "Zum Empfang von Trainer-Signalen",
          "Gar nicht"
        ],
        "erklaerung": "Das Gerät darf weder Daten, Töne noch Signale an den Sportler senden.",
        "quelle": "§ 131 (5) WB-FT SW"
      },
      {
        "frage": "Was passiert mit einem Sportler, der ins Becken geht, während ein Wettkampf läuft, an dem er nicht beteiligt ist?",
        "richtig": "Er wird von seinem nächsten Wettkampf der Veranstaltung ausgeschlossen",
        "falsch": [
          "Er erhält nur eine Verwarnung",
          "Er wird von der ganzen Veranstaltung ausgeschlossen",
          "Nichts"
        ],
        "erklaerung": "Er ist von seinem nächsten Wettkampf in derselben Veranstaltung auszuschließen.",
        "quelle": "§ 131 (8) WB-FT SW"
      },
      {
        "frage": "Wer gibt Disqualifikationen bekannt?",
        "richtig": "Der Sprecher – unverzüglich und mit Angabe des Grundes",
        "falsch": [
          "Der Schiedsrichter persönlich beim Trainer",
          "Der Protokollführer im Protokoll",
          "Niemand – sie stehen nur im Protokoll"
        ],
        "erklaerung": "Disqualifikationen sind unverzüglich unter Angabe des Grundes durch den Sprecher bekannt zu geben; die Uhrzeit wird vermerkt.",
        "quelle": "§ 131 (15) WB-FT SW"
      },
      {
        "frage": "Bis wann muss die Startbereitschaft spätestens bestehen (spätester Zeitpunkt des Antretens)?",
        "richtig": "Beim ersten langen Pfiff des Schiedsrichters",
        "falsch": [
          "Beim Aufruf durch den Sprecher",
          "Beim Kommando „Auf die Plätze“",
          "Beim Startsignal"
        ],
        "erklaerung": "Spätester Zeitpunkt des Antretens ist der erste lange Pfiff; bei Staffeln müssen dann alle Teilnehmer am Start sein.",
        "quelle": "§ 131 (2) WB-FT SW"
      },
      {
        "frage": "Becken mit 8 Bahnen: Auf welche Bahn wird der schnellste Sportler eines Laufes gesetzt?",
        "richtig": "Bahn 4",
        "falsch": [
          "Bahn 1",
          "Bahn 5",
          "Bahn 8"
        ],
        "erklaerung": "Bei gerader Bahnenzahl: schnellster Sportler auf die Bahn mit der halben Bahnenzahl (8 / 2 = 4), der nächste auf Bahn 5 usw.",
        "quelle": "§ 121 (2b) WB-FT SW"
      },
      {
        "frage": "Wo werden Sportler ohne Meldezeit gesetzt?",
        "richtig": "Hinter dem langsamsten gemeldeten Sportler",
        "falsch": [
          "In den schnellsten Lauf",
          "Auf die Mittelbahn",
          "Per Los auf eine beliebige Bahn"
        ],
        "erklaerung": "Sportler ohne Meldezeit werden hinter dem langsamsten gemeldeten Sportler gesetzt; bei gleicher Zeit entscheidet das Los.",
        "quelle": "§ 121 (1) WB-FT SW"
      },
      {
        "frage": "Wie lange müssen alle Wettkampfunterlagen im Original vom Ausrichter aufbewahrt werden?",
        "richtig": "Sechs Monate",
        "falsch": [
          "Vier Wochen",
          "Ein Jahr",
          "Drei Jahre"
        ],
        "erklaerung": "Alle Wettkampfunterlagen im Original sind vom Ausrichter sechs Monate aufzubewahren.",
        "quelle": "§ 135 (12) WB-FT SW"
      },
      {
        "frage": "Mit wie vielen Uhren muss eine Deutsche Rekordzeit bei Handzeitnahme ermittelt werden?",
        "richtig": "Mit drei Uhren",
        "falsch": [
          "Mit einer Uhr",
          "Mit zwei Uhren",
          "Handzeiten zählen nie als Rekord"
        ],
        "erklaerung": "Deutsche Rekorde bei Handzeitnahme: drei Uhren (bei Jahrgangsrekorden reicht eine Uhr).",
        "quelle": "§ 139 (5), § 140 (5) WB-FT SW"
      },
      {
        "frage": "Innerhalb welcher Zeit muss sich ein Sportler nach einem Welt- oder Europarekord einer Dopingkontrolle unterziehen?",
        "richtig": "Innerhalb von 24 Stunden",
        "falsch": [
          "Innerhalb von 3 Tagen",
          "Innerhalb einer Woche",
          "Sofort nach dem Rennen, sonst nie"
        ],
        "erklaerung": "Ein Sportler, der einen Welt- oder Europarekord auf- bzw. eingestellt hat, muss sich innerhalb von 24 Stunden einer Dopingkontrolle unterziehen.",
        "quelle": "§ 139 (11) WB-FT SW"
      },
      {
        "frage": "Können in vereinfachten Wettkämpfen Rekorde geschwommen werden?",
        "richtig": "Nein",
        "falsch": [
          "Ja",
          "Nur Jahrgangsrekorde",
          "Nur mit elektronischer Zeitmessung"
        ],
        "erklaerung": "In vereinfachten Wettkämpfen können keine Rekorde geschwommen werden; die Ergebnisse kommen auch nicht in die Bestenliste.",
        "quelle": "§ 144 WB-FT SW"
      },
      {
        "frage": "Wann dürfen Ergebnisse grundsätzlich bekannt gegeben werden?",
        "richtig": "Erst nach Freigabe durch den Schiedsrichter",
        "falsch": [
          "Sofort nach dem Zielanschlag",
          "Erst nach Veranstaltungsende",
          "Nach Freigabe durch den Auswerter"
        ],
        "erklaerung": "Ergebnisse dürfen grundsätzlich erst nach Freigabe durch den Schiedsrichter bekannt gegeben werden.",
        "quelle": "§ 136 (1) WB-FT SW"
      },
      {
        "frage": "Mit welcher Genauigkeit müssen Uhren für die Handzeitnahme messen?",
        "richtig": "1/100 Sekunde",
        "falsch": [
          "1/10 Sekunde",
          "1/1000 Sekunde",
          "Ganze Sekunden"
        ],
        "erklaerung": "Für die Handzeitnahme sind elektronische Digitaluhren mit einer Auflösung von 1/100 Sekunde zu benutzen.",
        "quelle": "§ 133 (6a) WB-FT SW"
      }
    ]
  },
  "quiz3": {
    "titel": "Quiz 3 Positionen & Aufgaben",
    "beschreibung": "Wer macht was im Kampfgericht? Aufgaben, Anzahl und Besonderheiten der Positionen",
    "fragen": [
      {
        "frage": "Welche Aufgabe gehört NICHT zum Schiedsrichter?",
        "richtig": "Das Kommando „Auf die Plätze“ geben",
        "falsch": [
          "Sportler disqualifizieren",
          "Abwesende Kampfrichter ersetzen",
          "Ergebnisse zur Bekanntgabe freigeben"
        ],
        "erklaerung": "„Auf die Plätze“ gibt der Starter. Der Schiedsrichter übergibt ihm vorher mit ausgestrecktem Arm die Startabfolge.",
        "quelle": "§ 106, § 125 (4, 5) WB-FT SW"
      },
      {
        "frage": "Wer hat die uneingeschränkte Autorität und Kontrolle über alle Kampfrichter?",
        "richtig": "Der Schiedsrichter",
        "falsch": [
          "Der Starter",
          "Der Zeitnehmerobmann",
          "Der Veranstalter"
        ],
        "erklaerung": "Der Schiedsrichter hat die uneingeschränkte Autorität und unterrichtet die Kampfrichter über alle Einzelheiten der Veranstaltung.",
        "quelle": "§ 106 (2) WB-FT SW"
      },
      {
        "frage": "Was darf der Schiedsrichter gegen Personen aussprechen, die die Veranstaltung erheblich stören?",
        "richtig": "Ein Aufenthaltsverbot in der Wettkampfstätte für die Dauer der Veranstaltung",
        "falsch": [
          "Eine Geldstrafe",
          "Eine Sperre für die ganze Saison",
          "Nichts – dafür ist der Hausmeister zuständig"
        ],
        "erklaerung": "Gegen erhebliche Störer kann der Schiedsrichter ein Aufenthaltsverbot für die Dauer der Veranstaltung aussprechen.",
        "quelle": "§ 106 (4) WB-FT SW"
      },
      {
        "frage": "Was muss der Schiedsrichter gegen Schrittmacherdienste unternehmen?",
        "richtig": "Sie unterbinden – nach vorheriger Verwarnung kann der Sportler disqualifiziert werden",
        "falsch": [
          "Nichts, das ist Sache der Trainer",
          "Den Lauf sofort abbrechen",
          "Den Trainer disqualifizieren"
        ],
        "erklaerung": "Der Schiedsrichter hat Schrittmacherdienste zu unterbinden; nach Verwarnung kann der Sportler disqualifiziert werden.",
        "quelle": "§ 106 (7) WB-FT SW"
      },
      {
        "frage": "Wie viele Schiedsrichter müssen bei „anderen“ Wettkampfveranstaltungen (keine Meisterschaft) mindestens eingesetzt werden?",
        "richtig": "1",
        "falsch": [
          "2",
          "3",
          "Keiner"
        ],
        "erklaerung": "Bei Meisterschaften der DSV/LGr/LSV mindestens 2, bei allen anderen Veranstaltungen mindestens 1 Schiedsrichter.",
        "quelle": "§ 105 (2, 3) WB-FT SW"
      },
      {
        "frage": "Welcher Kampfrichter muss bei einem Abschnitt mit ausschließlich vereinfachten Wettkämpfen mindestens eingesetzt werden?",
        "richtig": "Ein berechtigter Schiedsrichter – der Rest liegt in seinem Ermessen",
        "falsch": [
          "Das komplette Kampfgericht",
          "Nur Zeitnehmer",
          "Gar keiner"
        ],
        "erklaerung": "Bei vereinfachten Wettkämpfen muss lediglich ein berechtigter Schiedsrichter eingesetzt werden; er entscheidet über die weitere Besetzung.",
        "quelle": "§ 143 (4) WB-FT SW"
      },
      {
        "frage": "Wer unterschreibt zusammen mit dem Schiedsrichter das Protokolloriginal?",
        "richtig": "Der Protokollführer",
        "falsch": [
          "Der Sprecher",
          "Der Auswerter",
          "Der Starter"
        ],
        "erklaerung": "Schiedsrichter und Protokollführer unterschreiben das Protokolloriginal mit Datum und Uhrzeit.",
        "quelle": "§ 135 (10) WB-FT SW"
      },
      {
        "frage": "Wer hat die Kontrolle über die Startabfolge, nachdem der Schiedsrichter sie übergeben hat?",
        "richtig": "Der Starter – bis der Start vollzogen ist",
        "falsch": [
          "Der Schiedsrichter bleibt allein zuständig",
          "Der Zeitnehmerobmann",
          "Der Sprecher"
        ],
        "erklaerung": "Der Starter hat die Kontrolle über die Startabfolge, sobald der Schiedsrichter sie ihm übergeben hat, bis der Start vollzogen ist.",
        "quelle": "§ 107 (2) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe hat der Starter, wenn ein Sportler den Start verzögert?",
        "richtig": "Er meldet den Sportler dem Schiedsrichter",
        "falsch": [
          "Er disqualifiziert den Sportler selbst",
          "Er startet trotzdem",
          "Er schickt den Sportler vom Block"
        ],
        "erklaerung": "Der Starter meldet Sportler, die den Start verzögern oder Anweisungen nicht folgen, dem Schiedsrichter – nur dieser kann disqualifizieren.",
        "quelle": "§ 107 (3) WB-FT SW"
      },
      {
        "frage": "Wo steht der Starter?",
        "richtig": "Dort, wo er unversperrte Sicht auf die Sportler hat und gut gehört wird",
        "falsch": [
          "Immer hinter Bahn 1",
          "Auf der Wendeseite",
          "Hinter den Zeitnehmern"
        ],
        "erklaerung": "Der Starter nimmt eine Position ein, von der er unversperrte Sicht hat und Kommando und Signal von Sportlern und Zeitnehmern gut wahrgenommen werden – in der Praxis meist seitlich an der Startseite.",
        "quelle": "§ 107 (4) WB-FT SW"
      },
      {
        "frage": "Welche zweite Funktion übernimmt der Starter bei „anderen“ Wettkampfveranstaltungen?",
        "richtig": "Schwimmrichter",
        "falsch": [
          "Zielrichter",
          "Sprecher",
          "Auswerter"
        ],
        "erklaerung": "Mindestbesetzung bei anderen Veranstaltungen: 1 Starter (gleichzeitig Schwimmrichter).",
        "quelle": "§ 105 (3) WB-FT SW"
      },
      {
        "frage": "Wer entscheidet, ob ein Start einwandfrei war?",
        "richtig": "Schiedsrichter und Starter",
        "falsch": [
          "Nur der Starter",
          "Die Zeitnehmer",
          "Die Schwimmrichter"
        ],
        "erklaerung": "Der Schiedsrichter und der Starter entscheiden, ob der Start einwandfrei ist.",
        "quelle": "§ 125 (7) WB-FT SW"
      },
      {
        "frage": "Ab welchem Alter ist die praktische Ausbildung zum Starter möglich?",
        "richtig": "16 Jahre",
        "falsch": [
          "14 Jahre",
          "18 Jahre",
          "21 Jahre"
        ],
        "erklaerung": "Theoretische Starter-Ausbildung ab 14, praktische Ausbildung zum Starter ab 16 Jahren.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wo sitzt der Zielrichter?",
        "richtig": "In Verlängerung der Ziellinie",
        "falsch": [
          "Hinter dem Startblock seiner Bahn",
          "An der Wendeseite",
          "Am Tisch des Auswerters"
        ],
        "erklaerung": "Der Zielrichter soll in Verlängerung der Ziellinie sitzen, mit gutem, unversperrtem Überblick über Wettkampf und Ziellinie.",
        "quelle": "§ 110 (1) WB-FT SW"
      },
      {
        "frage": "Was hält der Zielrichter nach jedem Lauf schriftlich fest?",
        "richtig": "Die Platzierung (Einlauf) der Sportler",
        "falsch": [
          "Die Zeiten der Sportler",
          "Die Zwischenzeiten",
          "Die Beanstandungen der Wenderichter"
        ],
        "erklaerung": "Der Zielrichter entscheidet unabhängig nach jedem Lauf über die Platzierung und berichtet schriftlich.",
        "quelle": "§ 110 (2) WB-FT SW"
      },
      {
        "frage": "Welche zusätzliche Aufgabe hat der Zielrichter bei Staffelwettkämpfen?",
        "richtig": "Er prüft, ob der ablösende Sportler den Block noch berührt, wenn der ankommende anschlägt",
        "falsch": [
          "Er nimmt die Zwischenzeiten",
          "Er kontrolliert die Staffelmeldung",
          "Er zählt die Bahnen"
        ],
        "erklaerung": "Bei Staffeln stellt der Zielrichter fest, ob der Ablösende den Startblock (beim Rücken: die Startgriffe) noch berührt, wenn der Ankommende anschlägt.",
        "quelle": "§ 110 (3) WB-FT SW"
      },
      {
        "frage": "Wie viele Zielrichter müssen mindestens eingesetzt werden?",
        "richtig": "3",
        "falsch": [
          "1",
          "2",
          "Einer je Bahn"
        ],
        "erklaerung": "Sowohl bei Meisterschaften als auch bei anderen Veranstaltungen: 3 Zielrichter.",
        "quelle": "§ 105 (2, 3) WB-FT SW"
      },
      {
        "frage": "Wodurch kann die Aufgabe der Zielrichter bei Deutschen Meisterschaften ersetzt werden?",
        "richtig": "Durch Videotechnik",
        "falsch": [
          "Durch die Zeitnehmer",
          "Durch den Sprecher",
          "Gar nicht"
        ],
        "erklaerung": "Bei Deutschen Meisterschaften kann die Aufgabe der Zielrichter durch Videotechnik übernommen werden.",
        "quelle": "§ 110 (5) WB-FT SW"
      },
      {
        "frage": "Welcher Kampfrichter muss nicht nur bei Beanstandungen, sondern bei JEDEM Lauf einen Kampfrichterzettel ausfüllen?",
        "richtig": "Der Zielrichter",
        "falsch": [
          "Der Wenderichter",
          "Der Schwimmrichter",
          "Der Starter"
        ],
        "erklaerung": "Kampfrichterzettel sind bei Beanstandungen auszufüllen – und von den Zielrichtern bei jedem Lauf (Einlauf).",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Welche Aufgabe hat der Zeitnehmerobmann?",
        "richtig": "Er kontrolliert die Einteilung der Zeitnehmer und weist den Reservezeitnehmern ihre Position zu",
        "falsch": [
          "Er nimmt die Zeit auf Bahn 1",
          "Er gibt das Startsignal",
          "Er erstellt das Protokoll"
        ],
        "erklaerung": "Der ZNO kontrolliert die Einteilung der Zeitnehmer auf die Bahnen und weist den Reservezeitnehmern ihre Position zu.",
        "quelle": "§ 111 (1) WB-FT SW"
      },
      {
        "frage": "Welche Funktion darf der Zeitnehmerobmann gleichzeitig ausüben?",
        "richtig": "Reservezeitnehmer",
        "falsch": [
          "Zielrichter",
          "Starter",
          "Schiedsrichter"
        ],
        "erklaerung": "Der ZNO darf gleichzeitig als Reservezeitnehmer tätig sein – bei anderen Veranstaltungen ist das sogar die Regel.",
        "quelle": "§ 111 (2), § 105 (3) WB-FT SW"
      },
      {
        "frage": "Wer kontrolliert in der Kampfrichtersitzung die Stoppuhren?",
        "richtig": "Der Zeitnehmerobmann",
        "falsch": [
          "Der Schiedsrichter",
          "Der Auswerter",
          "Der Starter"
        ],
        "erklaerung": "Die Uhrenkontrolle in der Kampfrichtersitzung erfolgt durch den ZNO.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wann übernimmt der Reservezeitnehmer die Zeitnahme auf einer Bahn?",
        "richtig": "Wenn die Uhr eines Zeitnehmers vor oder während des Wettkampfes ausfällt",
        "falsch": [
          "Bei jedem dritten Lauf",
          "Wenn der Zeitnehmer eine Pause möchte",
          "Nur bei Staffeln"
        ],
        "erklaerung": "Reservezeitnehmer übernehmen die Funktion eines Zeitnehmers, wenn dessen Uhr vor oder während des Wettkampfes ausfällt.",
        "quelle": "§ 112 (1) WB-FT SW"
      },
      {
        "frage": "Wie viele Zeitnehmer werden mindestens eingesetzt?",
        "richtig": "Einer je Bahn",
        "falsch": [
          "Drei je Bahn",
          "Einer für je zwei Bahnen",
          "Insgesamt drei"
        ],
        "erklaerung": "Mindestbesetzung: 1 Zeitnehmer je Bahn (plus ZNO und Reservezeitnehmer).",
        "quelle": "§ 105 (2, 3) WB-FT SW"
      },
      {
        "frage": "Wann startet der Zeitnehmer seine Uhr?",
        "richtig": "Beim Startzeichen",
        "falsch": [
          "Beim Kommando „Auf die Plätze“",
          "Beim langen Pfiff",
          "Wenn der Schwimmer eintaucht"
        ],
        "erklaerung": "Der Zeitnehmer setzt seine Uhr beim Startzeichen in Gang und hält sie an, wenn der Sportler den Wettkampf beendet hat.",
        "quelle": "§ 112 (2) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe hat der Zeitnehmer bei Staffelwettkämpfen zusätzlich?",
        "richtig": "Die angegebene Startreihenfolge kontrollieren und Zwischenzeiten registrieren",
        "falsch": [
          "Die Ablösung am Block bewerten",
          "Die Staffel beim Sprecher anmelden",
          "Nichts zusätzlich"
        ],
        "erklaerung": "In Staffeln kontrolliert der Zeitnehmer die angegebene Startreihenfolge und registriert die Zwischenzeiten.",
        "quelle": "§ 112 (2) WB-FT SW"
      },
      {
        "frage": "Welche Funktion erfüllt der Zeitnehmer auf seiner Bahn gleichzeitig?",
        "richtig": "Die des Wenderichters",
        "falsch": [
          "Die des Zielrichters",
          "Die des Starters",
          "Die des Schwimmrichters"
        ],
        "erklaerung": "Der Zeitnehmer hat auf seiner Bahn gleichzeitig die Aufgabe des Wenderichters (an der Start-/Zielseite).",
        "quelle": "§ 112 (4) WB-FT SW"
      },
      {
        "frage": "Bis wann achtet der Zeitnehmer nach dem Start auf die Einhaltung der Regeln – beim Brustschwimmen?",
        "richtig": "Bis zur Beendigung des zweiten Armzuges",
        "falsch": [
          "Bis zur Beendigung des ersten Armzuges",
          "Bis zur 15-m-Marke",
          "Bis zur ersten Wende"
        ],
        "erklaerung": "Allgemein bis zum Ende des ersten Armzuges, beim Brustschwimmen bis zum Ende des zweiten Armzuges nach dem Start.",
        "quelle": "§ 112 (4) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe gehört NICHT zum Zeitnehmer?",
        "richtig": "Die Platzierung der Sportler festlegen",
        "falsch": [
          "Bei 400–1500 m Freistil akustische Zeichen geben",
          "Die Rückenstarthilfe ein- und ausbauen",
          "Auf Verlangen sein Messergebnis vorzeigen"
        ],
        "erklaerung": "Die Platzierung entscheiden die Zielrichter, die endgültige Reihenfolge legt der Auswerter fest.",
        "quelle": "§ 110, § 112, § 116 WB-FT SW"
      },
      {
        "frage": "Wer darf vom Zeitnehmer verlangen, das Ergebnis seiner Zeitmessung vorzuzeigen?",
        "richtig": "Zeitnehmerobmann oder Schiedsrichter",
        "falsch": [
          "Jeder Trainer",
          "Der Sprecher",
          "Der Schwimmer"
        ],
        "erklaerung": "Auf Verlangen des Zeitnehmerobmannes oder des Schiedsrichters hat der Zeitnehmer sein Ergebnis vorzuzeigen.",
        "quelle": "§ 112 (3) WB-FT SW"
      },
      {
        "frage": "Was muss der Zeitnehmer nach jedem Rückenstart mit der Rückenstarthilfe tun?",
        "richtig": "Sie auf Position Null (0) setzen",
        "falsch": [
          "Sie abbauen",
          "Sie dem Schwimmer geben",
          "Nichts"
        ],
        "erklaerung": "Nach dem Einbau und nach jedem Start muss die Rückenstarthilfe auf Position Null gesetzt werden.",
        "quelle": "§ 112 (7) WB-FT SW"
      },
      {
        "frage": "Ab welchem Alter kann man als Zeitnehmer eingesetzt werden?",
        "richtig": "14 Jahre",
        "falsch": [
          "12 Jahre",
          "16 Jahre",
          "18 Jahre"
        ],
        "erklaerung": "Wettkampfrichter wie Zeitnehmer, Wenderichter, Zielrichter und Schwimmrichter: ab 14 Jahren.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Wie viele Schwimmrichter sind bei Meisterschaften einzusetzen?",
        "richtig": "2 – einer für jede Längsseite",
        "falsch": [
          "1",
          "Einer je Bahn",
          "4"
        ],
        "erklaerung": "Für jede Längsseite des Beckens ist ein Schwimmrichter einzuteilen – bei Meisterschaften also 2.",
        "quelle": "§ 113 (1), § 105 (2) WB-FT SW"
      },
      {
        "frage": "Worauf achtet der Schwimmrichter in erster Linie?",
        "richtig": "Dass die Regeln der Schwimmart während der Schwimmstrecke eingehalten werden",
        "falsch": [
          "Auf die Zeiten",
          "Auf die Platzierung",
          "Auf die Staffelmeldungen"
        ],
        "erklaerung": "Der Schwimmrichter achtet darauf, dass die für die Schwimmart vorgeschriebenen Regeln während der Schwimmstrecke eingehalten werden.",
        "quelle": "§ 113 (2) WB-FT SW"
      },
      {
        "frage": "Was beobachtet der Schwimmrichter zusätzlich zur Schwimmstrecke?",
        "richtig": "Wenden und Zielanschlag – zur Unterstützung von Wenderichtern und Zeitnehmern",
        "falsch": [
          "Die Uhren der Zeitnehmer",
          "Das Publikum",
          "Den Einlauf für die Platzierung"
        ],
        "erklaerung": "Der Schwimmrichter beobachtet zusätzlich die Wenden an Wenden- und Zielseite sowie den Zielanschlag.",
        "quelle": "§ 113 (3) WB-FT SW"
      },
      {
        "frage": "Welcher Kampfrichter bedient die Fehlstartleine?",
        "richtig": "Einer der Schwimmrichter",
        "falsch": [
          "Der Starter",
          "Ein Wenderichter",
          "Der Zeitnehmerobmann"
        ],
        "erklaerung": "Einem der Schwimmrichter obliegt die Bedienung der Fehlstartleine.",
        "quelle": "§ 113 (1) WB-FT SW"
      },
      {
        "frage": "Wer übernimmt bei Läufen von Schwimmern mit Behinderung die Aufgabe des Schwimmrichters?",
        "richtig": "Der Schiedsrichter",
        "falsch": [
          "Der Starter",
          "Ein Zeitnehmer",
          "Der Wenderichterobmann"
        ],
        "erklaerung": "Der Schiedsrichter nimmt während dieser Läufe die Aufgabe des Schwimmrichters wahr.",
        "quelle": "Präsentation Kampfrichterausbildung"
      },
      {
        "frage": "Welche Aufgabe hat der Wenderichterobmann?",
        "richtig": "Er weist jedem Wenderichter seinen Platz und seine Aufgabe zu",
        "falsch": [
          "Er gibt das Startsignal an der Wendeseite",
          "Er nimmt die Zwischenzeiten",
          "Er bedient die Fehlstartleine"
        ],
        "erklaerung": "Der WRO weist jedem Wenderichter Platz und Aufgabe zu und darf gleichzeitig als Wenderichter tätig sein.",
        "quelle": "§ 114 WB-FT SW"
      },
      {
        "frage": "Wie viele Wenderichter sind mindestens einzusetzen?",
        "richtig": "Einer für je zwei Bahnen",
        "falsch": [
          "Einer je Bahn",
          "Zwei insgesamt",
          "Einer für vier Bahnen"
        ],
        "erklaerung": "Es ist 1 Wenderichter für je zwei Bahnen einzusetzen – bei 6 Bahnen also 3.",
        "quelle": "§ 105 (2, 3) WB-FT SW"
      },
      {
        "frage": "Wann beginnt der Aufgabenbereich des Wenderichters?",
        "richtig": "Mit dem Beginn des letzten Armzugs vor der Wende",
        "falsch": [
          "5 m vor der Wand",
          "Mit dem Anschlag an der Wand",
          "Nach der 15-m-Marke"
        ],
        "erklaerung": "Sein Aufgabenbereich beginnt mit dem letzten Armzug vor der Wende und endet mit dem ersten (Brust: zweiten) Armzug danach.",
        "quelle": "§ 115 (1) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe gehört NICHT zum Wenderichter?",
        "richtig": "Die Zwischenzeiten nach je 100 m stoppen",
        "falsch": [
          "Die Wendenausführung überwachen",
          "Bei 400–1500 m Freistil Bahnenzähltafeln zeigen",
          "Die Rückenstarthilfe auf der Wendeseite einbauen"
        ],
        "erklaerung": "Zwischenzeiten nimmt der Zeitnehmer. Der Wenderichter überwacht die Wenden, zeigt Bahnenzähltafeln und betreut die Rückenstarthilfe an der Wendeseite.",
        "quelle": "§ 112, § 115 WB-FT SW"
      },
      {
        "frage": "Was gilt für den Wenderichter, wenn ein Rennen von der Wendeseite aus gestartet wird (z. B. 50 m auf der 50-m-Bahn)?",
        "richtig": "Er achtet wie ein Zeitnehmer auf den Start bis zum ersten Armzug (Brust: zweiten)",
        "falsch": [
          "Er hat in diesem Lauf frei",
          "Er übernimmt die Zeitnahme",
          "Er gibt das Startsignal"
        ],
        "erklaerung": "Erfolgt der Start von der Wendeseite, gilt für den Wenderichter § 112 (4) Satz 2 analog – er überwacht den Start.",
        "quelle": "§ 115 (1) WB-FT SW"
      },
      {
        "frage": "Bei welchen Strecken zeigt der Wenderichter Bahnenzähltafeln?",
        "richtig": "Bei 400, 800 und 1500 m Freistil",
        "falsch": [
          "Bei allen Strecken ab 200 m",
          "Nur bei Lagen",
          "Nur bei Staffeln"
        ],
        "erklaerung": "Bei Freistil-Einzelwettkämpfen über 400, 800 und 1500 m informiert der Wenderichter über die noch zu schwimmenden Bahnen.",
        "quelle": "§ 115 (2) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe hat der Auswerter beim Einsatz einer automatischen Zeitmessanlage?",
        "richtig": "Er kontrolliert die Anlage und die Ergebnisse anhand der Back-up-Zeiten und der Zielrichter",
        "falsch": [
          "Er drückt den Startknopf",
          "Er hängt die Ergebnisse aus",
          "Er gibt die Ergebnisse durch"
        ],
        "erklaerung": "Der Auswerter kontrolliert die Anlage und ihre Ergebnisse anhand der Back-up-Zeiten und der Zielrichter-Platzierung und entscheidet, ob die Zeiten fehlerfrei sind.",
        "quelle": "§ 116 (1, 2) WB-FT SW"
      },
      {
        "frage": "Was prüft der Auswerter bei Handzeitnahme?",
        "richtig": "Ob die Reihenfolge des Einlaufs (Zielrichter) mit den gemessenen Zeiten übereinstimmt",
        "falsch": [
          "Ob die Uhren richtig gehen",
          "Ob alle Schwimmer gemeldet waren",
          "Ob die Wassertemperatur stimmt"
        ],
        "erklaerung": "Anhand der Zielrichterunterlagen und Startkarten prüft er, ob Einlauf und Zeiten übereinstimmen; sonst legt er die Zeiten nach § 134 fest.",
        "quelle": "§ 116 (4–6) WB-FT SW"
      },
      {
        "frage": "An wen übergibt der Auswerter nach der Auswertung die Unterlagen?",
        "richtig": "An den Protokollführer",
        "falsch": [
          "An den Sprecher",
          "An den Schiedsrichter",
          "An die Vereine"
        ],
        "erklaerung": "Der Auswerter übergibt nach der Auswertung die Unterlagen dem Protokollführer.",
        "quelle": "§ 116 (7) WB-FT SW"
      },
      {
        "frage": "Was muss der Protokollführer vor der Veröffentlichung der Ergebnisse tun?",
        "richtig": "Sie durch Abzeichnung des Schiedsrichters bestätigen lassen",
        "falsch": [
          "Sie dem Sprecher vorlesen",
          "Sie per E-Mail an alle Vereine schicken",
          "Nichts"
        ],
        "erklaerung": "Der Protokollführer muss die Ergebnisse vor der Veröffentlichung durch Abzeichnung des Schiedsrichters bestätigen lassen.",
        "quelle": "§ 117 (1) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe gehört NICHT zum Protokollführer?",
        "richtig": "Die amtlichen Zeiten bei Widersprüchen festlegen",
        "falsch": [
          "Das Protokoll erstellen",
          "Die Ergebnisse auf Rekorde prüfen",
          "Die Einteilung der Zwischen- und Endläufe festlegen"
        ],
        "erklaerung": "Amtliche Zeiten legt bei Widersprüchen der Auswerter fest. Der Protokollführer erstellt das Protokoll, prüft auf Rekorde und legt die Laufeinteilung für Zwischen-/Endläufe fest.",
        "quelle": "§ 116, § 117 WB-FT SW"
      },
      {
        "frage": "Wer erstellt bei einem Rekord die Rekordanmeldung?",
        "richtig": "Der Protokollführer – der Schiedsrichter unterschreibt",
        "falsch": [
          "Der Schwimmer selbst",
          "Der Sprecher",
          "Der Zeitnehmer der Bahn"
        ],
        "erklaerung": "Bei Rekorden erstellt der Protokollführer die Rekordanmeldung und gibt sie dem Schiedsrichter zur Unterschrift.",
        "quelle": "§ 117 (4) WB-FT SW"
      },
      {
        "frage": "Muss der Sprecher ein ausgebildeter Kampfrichter sein?",
        "richtig": "Nein",
        "falsch": [
          "Ja",
          "Ja, mindestens Schiedsrichter",
          "Nur bei Meisterschaften"
        ],
        "erklaerung": "Der Sprecher arbeitet auf Weisung von Schiedsrichter, Veranstalter und/oder Ausrichter – er muss kein Kampfrichter sein.",
        "quelle": "§ 118 (1) WB-FT SW"
      },
      {
        "frage": "Welche Aufgabe gehört NICHT zum Sprecher?",
        "richtig": "Ergebnisse vor der Freigabe durch den Schiedsrichter verkünden",
        "falsch": [
          "Sportler rechtzeitig zu ihren Wettkämpfen aufrufen",
          "Disqualifikationen mit Grund bekannt geben",
          "Über Siegerehrungen informieren"
        ],
        "erklaerung": "Ergebnisse dürfen grundsätzlich erst nach Freigabe durch den Schiedsrichter bekannt gegeben werden.",
        "quelle": "§ 118, § 136 (1) WB-FT SW"
      },
      {
        "frage": "Was muss der Sprecher bei der Bekanntgabe einer Disqualifikation zusätzlich tun?",
        "richtig": "Die Uhrzeit der Bekanntgabe in den Wettkampfunterlagen vermerken",
        "falsch": [
          "Den Trainer persönlich informieren",
          "Den Schwimmer ausrufen lassen",
          "Nichts weiter"
        ],
        "erklaerung": "Die Uhrzeit der Bekanntgabe wird vermerkt – mit ihr beginnt die Einspruchsfrist von 30 Minuten.",
        "quelle": "§ 131 (15) WB-FT SW"
      },
      {
        "frage": "Was gilt allgemein für alle Kampfrichter bei ihren Entscheidungen?",
        "richtig": "Sie treffen sie selbstständig und unabhängig voneinander",
        "falsch": [
          "Sie stimmen sich vorher untereinander ab",
          "Sie folgen der Mehrheit",
          "Sie fragen den Trainer"
        ],
        "erklaerung": "Kampfrichter müssen ihre Entscheidungen selbstständig und unabhängig voneinander treffen.",
        "quelle": "§ 105 (1) WB-FT SW"
      },
      {
        "frage": "Darf einem Kampfrichter mehr als eine Funktion übertragen werden?",
        "richtig": "Grundsätzlich ja – soweit die WB nichts anderes regeln",
        "falsch": [
          "Nein, nie",
          "Nur dem Schiedsrichter",
          "Nur bei Meisterschaften"
        ],
        "erklaerung": "Kampfrichtern kann grundsätzlich eine weitere Funktion übertragen werden – Ausnahme z. B.: Zielrichter nicht gleichzeitig Zeitnehmer.",
        "quelle": "§ 105 (4), § 110 (4) WB-FT SW"
      }
    ]
  }
};
