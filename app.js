(function () {
  "use strict";

  const ANZAHL_FRAGEN = 10;
  const BUCHSTABEN = ["A", "B", "C", "D"];

  const $ = (id) => document.getElementById(id);
  const ansichten = { start: $("start"), fragen: $("fragen"), auswertung: $("auswertung") };

  let aktuellesQuiz = null; // Schlüssel, z. B. "quiz1"
  let runde = [];           // [{frage, antworten[], richtig, erklaerung, quelle}]
  let auswahl = [];         // gewählter Antworttext je Frage
  let index = 0;

  function mischen(liste) {
    const a = liste.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function zeige(name) {
    Object.entries(ansichten).forEach(([k, el]) => (el.hidden = k !== name));
    window.scrollTo(0, 0);
  }

  // ---------- Startseite ----------
  function baueAuswahl() {
    const box = $("quizauswahl");
    box.innerHTML = "";
    Object.entries(QUIZ_DATEN).forEach(([schluessel, quiz]) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "karte";
      b.innerHTML = "<strong></strong><span></span><em></em>";
      b.querySelector("strong").textContent = quiz.titel;
      b.querySelector("span").textContent = quiz.beschreibung;
      b.querySelector("em").textContent = quiz.fragen.length + " Fragen im Pool · 10 pro Runde";
      b.addEventListener("click", () => starte(schluessel));
      box.appendChild(b);
    });
    const a = document.createElement("a");
    a.className = "karte extra";
    a.href = "becken.html";
    a.innerHTML = "<strong>Kampfgericht am Becken</strong><span>Interaktives Becken von oben: Wer steht wo und welche Aufgaben hat er? Mit Ablauf eines Rennens.</span><em>Übersicht öffnen →</em>";
    box.appendChild(a);
  }

  // ---------- Quiz ----------
  function starte(schluessel) {
    aktuellesQuiz = schluessel;
    const quiz = QUIZ_DATEN[schluessel];
    runde = mischen(quiz.fragen)
      .slice(0, Math.min(ANZAHL_FRAGEN, quiz.fragen.length))
      .map((f) => ({
        frage: f.frage,
        richtig: f.richtig,
        antworten: mischen([f.richtig, ...f.falsch]),
        erklaerung: f.erklaerung,
        quelle: f.quelle,
      }));
    auswahl = new Array(runde.length).fill(null);
    index = 0;
    $("quizname").textContent = quiz.titel;
    zeige("fragen");
    zeigeFrage();
  }

  function zeigeFrage() {
    const f = runde[index];
    $("zaehler").textContent = "Frage " + (index + 1) + " von " + runde.length;
    $("balken").style.width = (index / runde.length) * 100 + "%";
    $("fragetext").textContent = f.frage;

    const box = $("antworten");
    box.innerHTML = "";
    f.antworten.forEach((text, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "antwort";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", auswahl[index] === text ? "true" : "false");
      b.innerHTML = '<span class="buchstabe"></span><span class="text"></span>';
      b.querySelector(".buchstabe").textContent = BUCHSTABEN[i];
      b.querySelector(".text").textContent = text;
      b.addEventListener("click", () => {
        auswahl[index] = text;
        box.querySelectorAll(".antwort").forEach((x) => x.setAttribute("aria-checked", "false"));
        b.setAttribute("aria-checked", "true");
        $("weiter").disabled = false;
      });
      box.appendChild(b);
    });

    $("zurueck").hidden = index === 0;
    $("weiter").disabled = auswahl[index] === null;
    $("weiter").textContent = index === runde.length - 1 ? "Auswerten" : "Weiter";
  }

  function weiter() {
    if (auswahl[index] === null) return;
    if (index < runde.length - 1) {
      index++;
      zeigeFrage();
      window.scrollTo(0, 0);
    } else {
      auswerten();
    }
  }

  function zurueck() {
    if (index > 0) {
      index--;
      zeigeFrage();
    }
  }

  // ---------- Auswertung ----------
  function auswerten() {
    $("balken").style.width = "100%";
    let punkte = 0;
    const liste = $("liste");
    liste.innerHTML = "";

    runde.forEach((f, i) => {
      const ok = auswahl[i] === f.richtig;
      if (ok) punkte++;
      const li = document.createElement("li");
      li.className = "eintrag " + (ok ? "richtig" : "falsch");

      const kopf = document.createElement("div");
      kopf.className = "kopfzeile";
      const sym = document.createElement("span");
      sym.className = "symbol";
      sym.textContent = ok ? "✓" : "✗";
      const ft = document.createElement("span");
      ft.textContent = i + 1 + ". " + f.frage;
      kopf.append(sym, ft);
      li.appendChild(kopf);

      const deine = document.createElement("p");
      deine.className = "deine";
      deine.textContent = "Deine Antwort: " + auswahl[i] + (ok ? " – richtig!" : " – leider falsch.");
      li.appendChild(deine);

      if (!ok) {
        const korrekt = document.createElement("p");
        korrekt.className = "korrekt";
        korrekt.textContent = "Richtige Antwort: " + f.richtig;
        li.appendChild(korrekt);
      }

      if (f.erklaerung) {
        const e = document.createElement("p");
        e.className = "erkl";
        e.textContent = f.erklaerung;
        li.appendChild(e);
      }
      if (f.quelle) {
        const q = document.createElement("p");
        q.className = "quelle";
        q.textContent = "Quelle: " + f.quelle;
        li.appendChild(q);
      }
      liste.appendChild(li);
    });

    $("punkte").textContent = punkte + " / " + runde.length;
    const quote = punkte / runde.length;
    $("urteil").textContent =
      quote === 1 ? "Perfekt – alles richtig!" :
      quote >= 0.8 ? "Sehr gut – fast alles richtig." :
      quote >= 0.6 ? "Gut – ein paar Punkte solltest du noch einmal nachlesen." :
      "Da geht noch was – schau dir die Erklärungen an und versuch es noch einmal.";
    zeige("auswertung");
  }

  // ---------- Ereignisse ----------
  $("weiter").addEventListener("click", weiter);
  $("zurueck").addEventListener("click", zurueck);
  $("abbrechen").addEventListener("click", () => zeige("start"));
  $("zurauswahl").addEventListener("click", () => zeige("start"));
  $("nochmal").addEventListener("click", () => starte(aktuellesQuiz));

  document.addEventListener("keydown", (e) => {
    if (ansichten.fragen.hidden) return;
    const n = ["1", "2", "3", "4"].indexOf(e.key);
    const buchst = ["a", "b", "c", "d"].indexOf(e.key.toLowerCase());
    const wahl = n >= 0 ? n : buchst;
    if (wahl >= 0) {
      const knopf = $("antworten").children[wahl];
      if (knopf) knopf.click();
    } else if (e.key === "Enter" && !$("weiter").disabled && document.activeElement.tagName !== "BUTTON") {
      weiter();
    }
  });

  baueAuswahl();
})();
