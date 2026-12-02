(function () {
  "use strict";

  // ------------------------------------------------------------------
  // Steckbriefe der Positionen
  // ------------------------------------------------------------------
  const ROLLEN = {
    SCH: {
      name: "Schiedsrichter", farbe: "#c0392b",
      anzahl: { M: "2", A: "1" },
      wo: "Meist an der Startseite mit Blick über das ganze Becken (übliche Aufstellung).",
      aufgaben: [
        "Leitet den Wettkampf, achtet auf die Einhaltung der WB und entscheidet alle Fragen sofort",
        "Hat die uneingeschränkte Autorität über alle Kampfrichter, weist sie ein, ersetzt oder ergänzt sie",
        "Startprozedur: mehrere kurze Pfiffe, langer Pfiff (Rücken: zweiter langer Pfiff), Übergabe an den Starter mit ausgestrecktem Arm",
        "Ist allein berechtigt, Sportler zu disqualifizieren",
        "Unterbindet Schrittmacherdienste, kann nach Verwarnung ausschließen und Störern ein Aufenthaltsverbot erteilen",
        "Gibt Ergebnisse frei, entscheidet über Einsprüche und unterschreibt das Protokoll"
      ],
      hinweis: "Mindestalter 18 Jahre.",
      quelle: "§ 105, 106, 125, 135, 136, 138 WB-FT SW"
    },
    ST: {
      name: "Starter", farbe: "#e67e22",
      anzahl: { M: "1", A: "1 (gleichzeitig Schwimmrichter)" },
      wo: "Seitlich an der Startseite, mit unversperrter Sicht auf alle Sportler; Kommando und Signal müssen gut zu hören sein (§ 107 (4)).",
      aufgaben: [
        "Übernimmt die Startabfolge, sobald der Schiedsrichter mit ausgestrecktem Arm übergibt",
        "Gibt das Kommando „Auf die Plätze“ (international: „Take your marks“)",
        "Gibt das Startsignal, wenn alle Sportler ruhig in Starthaltung sind",
        "Meldet dem Schiedsrichter Sportler, die den Start verzögern oder Anweisungen nicht folgen",
        "Entscheidet mit dem Schiedsrichter, ob der Start einwandfrei war",
        "Zwei-Start-Regel: wiederholt nach einem Fehlstart das Startsignal mehrfach"
      ],
      hinweis: "Theoretische Ausbildung ab 14, praktische ab 16 Jahren.",
      quelle: "§ 105, 107, 125 WB-FT SW"
    },
    ZR: {
      name: "Zielrichter", farbe: "#8e44ad",
      anzahl: { M: "3", A: "3" },
      wo: "In Verlängerung der Ziellinie, mit freiem Blick auf alle Bahnen und die Ziellinie (§ 110 (1)).",
      aufgaben: [
        "Entscheidet nach jedem Lauf unabhängig über die Platzierung (Einlauf) und hält sie schriftlich fest",
        "Füllt bei jedem Lauf einen Kampfrichterzettel aus",
        "Staffeln: prüft, ob der ablösende Sportler den Startblock (Rücken: die Startgriffe) noch berührt, wenn der ankommende anschlägt"
      ],
      hinweis: "Darf nicht gleichzeitig Zeitnehmer sein. Bei Deutschen Meisterschaften kann Videotechnik die Zielrichter ersetzen.",
      quelle: "§ 105, 110 WB-FT SW; Präsentation"
    },
    ZNO: {
      name: "Zeitnehmerobmann", farbe: "#1f7a8c",
      anzahl: { M: "1", A: "1 (gleichzeitig Reservezeitnehmer)" },
      wo: "Hinter den Zeitnehmern an der Startseite (übliche Aufstellung).",
      aufgaben: [
        "Kontrolliert die Einteilung der Zeitnehmer auf die Bahnen",
        "Weist den Reservezeitnehmern ihre Position zu",
        "Führt in der Kampfrichtersitzung die Uhrenkontrolle durch",
        "Darf sich von den Zeitnehmern das Messergebnis zeigen lassen"
      ],
      hinweis: "Darf gleichzeitig Reservezeitnehmer sein.",
      quelle: "§ 105, 111, 112 (3) WB-FT SW; Präsentation"
    },
    ZN: {
      name: "Zeitnehmer", farbe: "#2471a3",
      anzahl: { M: "1 je Bahn", A: "1 je Bahn" },
      wo: "Hinter dem Startblock „seiner“ Bahn an der Start-/Zielseite.",
      aufgaben: [
        "Startet die Uhr beim Startzeichen, stoppt beim Anschlag und schreibt die Zeit auf",
        "Nimmt ab 200 m (außer 200 m Lagen) die Zwischenzeiten je 100 m",
        "Staffeln: kontrolliert die gemeldete Startreihenfolge und nimmt Zwischenzeiten",
        "Ist auf seiner Bahn gleichzeitig Wenderichter an der Startseite",
        "Achtet beim Start bis zum Ende des ersten Armzuges (Brust: zweiten) auf die Regeln",
        "400/800/1500 m Freistil: gibt ein Signal, wenn noch zwei Bahnen und 5 m zu schwimmen sind",
        "Baut die Rückenstarthilfe ein und aus und setzt sie nach jedem Start auf Null",
        "Setzt die Uhr erst auf Aufforderung des Schiedsrichters zum nächsten Start zurück"
      ],
      hinweis: "Darf nicht gleichzeitig Zielrichter sein. Mindestalter 14 Jahre.",
      quelle: "§ 105, 112 WB-FT SW"
    },
    RZN: {
      name: "Reservezeitnehmer", farbe: "#5dade2",
      anzahl: { M: "1", A: "übernimmt der Zeitnehmerobmann" },
      wo: "An der Startseite beim Zeitnehmerobmann (übliche Aufstellung).",
      aufgaben: [
        "Übernimmt die Zeitnahme auf einer Bahn, wenn die Uhr eines Zeitnehmers vor oder während des Wettkampfes ausfällt",
        "Seine Position weist ihm der Zeitnehmerobmann zu"
      ],
      hinweis: "Bei anderen Wettkämpfen ist der Zeitnehmerobmann gleichzeitig Reservezeitnehmer.",
      quelle: "§ 105, 111, 112 (1) WB-FT SW"
    },
    SR: {
      name: "Schwimmrichter", farbe: "#27ae60",
      anzahl: { M: "2 (je Längsseite einer)", A: "1 (+ Starter als Schwimmrichter)" },
      wo: "An den Längsseiten des Beckens, einer pro Seite (§ 113 (1)). In der Praxis gehen sie mit den Schwimmern mit.",
      aufgaben: [
        "Achtet darauf, dass die Regeln der Schwimmart auf der ganzen Strecke eingehalten werden",
        "Beobachtet zusätzlich Wenden und Zielanschlag, um Wenderichter und Zeitnehmer zu unterstützen",
        "Einer der Schwimmrichter bedient die Fehlstartleine"
      ],
      hinweis: "Bei Läufen von Schwimmern mit Behinderung übernimmt der Schiedsrichter diese Aufgabe.",
      quelle: "§ 105, 113 WB-FT SW; Präsentation"
    },
    WRO: {
      name: "Wenderichterobmann", farbe: "#b7950b",
      anzahl: { M: "1", A: "einer der Wenderichter" },
      wo: "An der Wendeseite (übliche Aufstellung).",
      aufgaben: [
        "Weist jedem Wenderichter seinen Platz und seine Aufgabe zu",
        "Darf gleichzeitig als Wenderichter tätig sein"
      ],
      hinweis: "",
      quelle: "§ 105, 114 WB-FT SW"
    },
    WR: {
      name: "Wenderichter", farbe: "#d4ac0d",
      anzahl: { M: "1 je 2 Bahnen", A: "1 je 2 Bahnen" },
      wo: "An der Wendeseite, zuständig für zwei Bahnen. An der Startseite übernehmen die Zeitnehmer diese Aufgabe.",
      aufgaben: [
        "Überwacht die Wenden: vom Beginn des letzten Armzuges vor der Wende bis zum Ende des ersten Armzuges danach (Brust: zweiten)",
        "Wird von der Wendeseite gestartet, überwacht er den Start wie ein Zeitnehmer",
        "400/800/1500 m Freistil: zeigt mit Bahnenzähltafeln die noch zu schwimmenden Bahnen",
        "Baut auf der Wendeseite die Rückenstarthilfe ein und aus und setzt sie auf Null"
      ],
      hinweis: "Mindestalter 14 Jahre.",
      quelle: "§ 105, 112 (4), 115 WB-FT SW"
    },
    AW: {
      name: "Auswerter", farbe: "#6c3483",
      anzahl: { M: "1", A: "1" },
      wo: "Im Wettkampfbüro am Auswertetisch (übliche Aufstellung).",
      aufgaben: [
        "Kontrolliert die automatische Zeitmessanlage",
        "Prüft die Ergebnisse anhand der Back-up-Zeiten und der Zielrichter und entscheidet, ob sie fehlerfrei sind",
        "Handzeitnahme: prüft, ob Einlauf und gemessene Zeiten übereinstimmen, und legt die Reihenfolge fest",
        "Legt bei Widersprüchen die amtlichen Zeiten fest (§ 134)",
        "Übergibt die Unterlagen an den Protokollführer"
      ],
      hinweis: "Mindestalter 16 Jahre.",
      quelle: "§ 105, 116, 134 WB-FT SW"
    },
    PKF: {
      name: "Protokollführer", farbe: "#7f8c8d",
      anzahl: { M: "1", A: "1" },
      wo: "Im Wettkampfbüro (übliche Aufstellung).",
      aufgaben: [
        "Erstellt das Protokoll und lässt die Ergebnisse vor der Veröffentlichung vom Schiedsrichter abzeichnen",
        "Legt Gesamtplatzierung, Einteilung der Zwischen- und Endläufe und die Reserveschwimmer fest",
        "Prüft die Ergebnisse auf Rekorde und erstellt die Rekordanmeldung",
        "Unterschreibt das Protokolloriginal zusammen mit dem Schiedsrichter"
      ],
      hinweis: "Mindestalter 16 Jahre.",
      quelle: "§ 105, 117, 135 WB-FT SW"
    },
    SPR: {
      name: "Sprecher", farbe: "#34495e",
      anzahl: { M: "1", A: "1" },
      wo: "Am Sprecherplatz mit Mikrofon (übliche Aufstellung).",
      aufgaben: [
        "Ruft die Sportler rechtzeitig zu ihren Wettkämpfen auf",
        "Informiert Sportler und Publikum über Ablauf und Ergebnisse, aber erst nach Freigabe durch den Schiedsrichter",
        "Gibt Disqualifikationen unverzüglich mit Grund bekannt und vermerkt die Uhrzeit (Beginn der 30-Minuten-Einspruchsfrist)",
        "Sagt Siegerehrungen und den Ort des Protokollaushangs an"
      ],
      hinweis: "Muss kein Kampfrichter sein.",
      quelle: "§ 105, 118, 131 (15), 135, 136 WB-FT SW"
    }
  };
  const REIHENFOLGE = ["SCH", "ST", "ZR", "ZNO", "ZN", "RZN", "SR", "WRO", "WR", "AW", "PKF", "SPR"];

  // ------------------------------------------------------------------
  // Geometrie: 25-m-Becken, 6 Bahnen. Start/Ziel links, Wende rechts.
  // Bahn 1 liegt rechts, wenn man von der Startbrücke aufs Becken blickt (= unten).
  // ------------------------------------------------------------------
  const X0 = 150, X1 = 900, Y0 = 120, Y1 = 480, BAHNEN = 6;
  const PX_M = (X1 - X0) / 25;
  const BH = (Y1 - Y0) / BAHNEN;
  const bahnY = (n) => Y1 - (n - 0.5) * BH;

  // Punkte: modus "MA" = immer, "M" = nur Meisterschaft, "A" = nur anderer WK
  const PUNKTE = [
    { id: "sch1", rolle: "SCH", x: 235, y: 88, modus: "MA" },
    { id: "sch2", rolle: "SCH", x: 235, y: 518, modus: "M" },
    { id: "st", rolle: "ST", x: 320, y: 88, modus: "MA", zusatzA: "+ SR" },
    { id: "zr1", rolle: "ZR", x: X0, y: 34, modus: "MA" },
    { id: "zr2", rolle: "ZR", x: X0, y: 62, modus: "MA" },
    { id: "zr3", rolle: "ZR", x: X0, y: 90, modus: "MA" },
    { id: "zno", rolle: "ZNO", x: 55, y: 270, modus: "MA", zusatzA: "+ RZN" },
    { id: "rzn", rolle: "RZN", x: 55, y: 330, modus: "M" },
    { id: "sr1", rolle: "SR", x: 560, y: 88, modus: "M", bewegt: true },
    { id: "sr2", rolle: "SR", x: 560, y: 518, modus: "MA", bewegt: true },
    { id: "wro", rolle: "WRO", x: 965, y: 540, modus: "M" },
    { id: "aw", rolle: "AW", x: 400, y: 630, modus: "MA" },
    { id: "pkf", rolle: "PKF", x: 500, y: 630, modus: "MA" },
    { id: "spr", rolle: "SPR", x: 620, y: 630, modus: "MA" }
  ];
  for (let n = 1; n <= BAHNEN; n++) {
    PUNKTE.push({ id: "zn" + n, rolle: "ZN", x: 105, y: bahnY(n), modus: "MA", bahn: n });
  }
  [[1, 2], [3, 4], [5, 6]].forEach((paar, i) => {
    PUNKTE.push({
      id: "wr" + (i + 1), rolle: "WR", x: 945, y: (bahnY(paar[0]) + bahnY(paar[1])) / 2,
      modus: "MA", bahnen: paar, zusatzA: i === 2 ? "+ WRO" : null
    });
  });

  const NS = "http://www.w3.org/2000/svg";
  const svg = document.getElementById("becken");
  const el = (tag, attrs, eltern) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    (eltern || svg).appendChild(e);
    return e;
  };
  const text = (inhalt, attrs, eltern) => { const t = el("text", attrs, eltern); t.textContent = inhalt; return t; };

  let modus = "A";
  let gewaehlt = null;

  // ---------- Zeichnen ----------
  function zeichneBecken() {
    // Beckenumgang
    el("rect", { x: 0, y: 0, width: 1000, height: 700, fill: "#eef2f5" });
    // Wasser
    el("rect", { x: X0, y: Y0, width: X1 - X0, height: Y1 - Y0, fill: "#bfe3f5", stroke: "#2b6c8f", "stroke-width": 4, rx: 2 });
    // Bahnen und Leinen
    for (let n = 1; n < BAHNEN; n++) {
      const y = Y1 - n * BH;
      el("line", { x1: X0, y1: y, x2: X1, y2: y, stroke: "#e74c3c", "stroke-width": 3, "stroke-dasharray": "6 5" });
    }
    for (let n = 1; n <= BAHNEN; n++) {
      el("line", { x1: X0 + 1 * PX_M, y1: bahnY(n), x2: X1 - 1 * PX_M, y2: bahnY(n), stroke: "#2b6c8f", "stroke-width": 3, opacity: .35 });
      // Startblock
      el("rect", { x: X0 - 16, y: bahnY(n) - 12, width: 16, height: 24, fill: "#fff", stroke: "#2b6c8f", "stroke-width": 2, rx: 2 });
      text(String(n), { x: X0 - 8, y: bahnY(n) + 4, "text-anchor": "middle", "font-size": 11, "font-weight": 700, fill: "#2b6c8f" });
    }
    // 5-m-Rückenflaggen
    [5, 20].forEach((m) => {
      const x = X0 + m * PX_M;
      el("line", { x1: x, y1: Y0 - 8, x2: x, y2: Y1 + 8, stroke: "#1a5276", "stroke-width": 1.5, "stroke-dasharray": "2 4" });
      for (let y = Y0; y <= Y1; y += 20) el("path", { d: `M${x} ${y} l7 4 l-7 4 z`, fill: "#f1c40f" });
    });
    // Fehlstartleine 15 m
    const xf = X0 + 15 * PX_M;
    el("line", { id: "fehlstartleine", x1: xf, y1: Y0 - 10, x2: xf, y2: Y1 + 10, stroke: "#555", "stroke-width": 2 });
    // Beschriftungen
    const lbl = { "font-size": 13, fill: "#40566b" };
    text("Start- / Zielseite", Object.assign({ x: X0 - 70, y: 112, "text-anchor": "middle" }, lbl)).setAttribute("transform", `rotate(-90 ${X0 - 70} 112)`);
    text("Start-/Zielseite", Object.assign({ x: X0 + 4, y: Y1 + 22 }, lbl));
    text("Wendeseite", Object.assign({ x: X1 - 4, y: Y1 + 22, "text-anchor": "end" }, lbl));
    text("Fehlstartleine 15 m", Object.assign({ x: xf, y: Y0 - 14, "text-anchor": "middle" }, lbl));
    text("Rückenflaggen 5 m", Object.assign({ x: X0 + 5 * PX_M + 6, y: Y1 + 22 }, lbl));
    text("Ziellinie", Object.assign({ x: X0 + 14, y: 22 }, lbl));
    el("line", { x1: X0, y1: 14, x2: X0, y2: Y0, stroke: "#8e44ad", "stroke-width": 1.5, "stroke-dasharray": "4 4" });
    text("Bahn", { x: X0 - 8, y: Y1 + 40, "text-anchor": "middle", "font-size": 11, fill: "#40566b" });
    // Wettkampfbüro
    el("rect", { x: 340, y: 590, width: 340, height: 80, fill: "#fff", stroke: "#b0bec5", "stroke-width": 2, rx: 10 });
    text("Wettkampfbüro / Sprecherplatz", { x: 510, y: 608, "text-anchor": "middle", "font-size": 12, fill: "#40566b" });
    // Ebenen
    el("g", { id: "zonen" });
    el("g", { id: "schwimmer" });
    el("g", { id: "punkte" });
  }

  // Zuständigkeitsbereiche
  function zone(p) {
    const g = document.getElementById("zonen");
    g.innerHTML = "";
    if (!p) return;
    const f = { fill: ROLLEN[p.rolle].farbe, opacity: .28 };
    const r = (x, y, w, h) => el("rect", Object.assign({ x, y, width: w, height: h, rx: 4 }, f), g);
    switch (p.rolle) {
      case "ZN": r(X0, bahnY(p.bahn) - BH / 2, 5 * PX_M, BH); break;
      case "WR": r(X1 - 5 * PX_M, bahnY(p.bahnen[1]) - BH / 2, 5 * PX_M, BH * 2); break;
      case "SR": r(X0, Y0, X1 - X0, Y1 - Y0); break;
      case "ZR": el("line", { x1: X0, y1: Y0, x2: X0, y2: Y1, stroke: ROLLEN.ZR.farbe, "stroke-width": 12, opacity: .5 }, g); break;
      case "ST": case "SCH": r(X0, Y0, 5 * PX_M, Y1 - Y0); break;
      case "ZNO": case "RZN": r(80, Y0, 50, Y1 - Y0); break;
      case "WRO": r(925, Y0, 40, Y1 - Y0); break;
      default: r(340, 590, 340, 80);
    }
  }

  function zeichnePunkte() {
    const g = document.getElementById("punkte");
    g.innerHTML = "";
    PUNKTE.forEach((p) => {
      if (p.modus.indexOf(modus) < 0) return;
      const r = ROLLEN[p.rolle];
      const grp = el("g", { class: "punkt", "data-id": p.id, tabindex: 0, role: "button", "aria-label": r.name }, g);
      p.grp = grp;
      el("circle", { cx: 0, cy: 0, r: 15, class: "puls", fill: "none", stroke: r.farbe, "stroke-width": 4, opacity: 0 }, grp);
      el("circle", { cx: 0, cy: 0, r: 15, fill: r.farbe, stroke: "#fff", "stroke-width": 3, class: "kern" }, grp);
      text(p.rolle, { x: 0, y: 4, "text-anchor": "middle", "font-size": p.rolle.length > 2 ? 9 : 10, "font-weight": 700, fill: "#fff" }, grp);
      if (modus === "A" && p.zusatzA) text(p.zusatzA, { x: 0, y: 31, "text-anchor": "middle", "font-size": 10, "font-weight": 700, fill: "#40566b" }, grp);
      setzePos(p, p.x, p.y);
      const waehle = () => zeigeSteckbrief(p);
      grp.addEventListener("click", waehle);
      grp.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); waehle(); } });
    });
  }
  function setzePos(p, x, y) { p.ax = x; p.ay = y; if (p.grp) p.grp.setAttribute("transform", `translate(${x} ${y})`); }

  function legende() {
    const box = document.getElementById("legende");
    box.innerHTML = "";
    REIHENFOLGE.forEach((k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "leg";
      b.innerHTML = '<span class="leg-punkt"></span><span></span>';
      b.firstChild.style.background = ROLLEN[k].farbe;
      b.lastChild.textContent = k + " – " + ROLLEN[k].name;
      b.addEventListener("click", () => {
        const p = PUNKTE.find((x) => x.rolle === k && x.modus.indexOf(modus) >= 0);
        if (p) zeigeSteckbrief(p); else zeigeSteckbrief({ rolle: k, ohnePunkt: true });
      });
      box.appendChild(b);
    });
  }

  // ---------- Steckbrief ----------
  function steckbriefHTML(k, kurz) {
    const r = ROLLEN[k];
    const esc = (s) => s.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
    return `<div class="sb-kopf"><span class="sb-punkt" style="background:${r.farbe}">${k}</span><h3>${esc(r.name)}</h3></div>
      <dl>
        <dt>Anzahl</dt><dd>Meisterschaft: <b>${esc(r.anzahl.M)}</b> · anderer Wettkampf: <b>${esc(r.anzahl.A)}</b></dd>
        <dt>Wo?</dt><dd>${esc(r.wo)}</dd>
      </dl>
      <ul>${r.aufgaben.map((a) => "<li>" + esc(a) + "</li>").join("")}</ul>
      ${r.hinweis ? `<p class="sb-hinweis">${esc(r.hinweis)}</p>` : ""}
      <p class="sb-quelle">Quelle: ${esc(r.quelle)}</p>`;
  }

  function zeigeSteckbrief(p) {
    gewaehlt = p;
    document.querySelectorAll(".punkt").forEach((g) => g.classList.toggle("aktiv", !p.ohnePunkt && g.dataset.id === p.id));
    zone(p.ohnePunkt ? null : p);
    const box = document.getElementById("steckbrief");
    let extra = "";
    if (p.rolle === "ZN") extra = `<p class="sb-bahn">Dieser Zeitnehmer: Bahn ${p.bahn}</p>`;
    if (p.rolle === "WR") extra = `<p class="sb-bahn">Dieser Wenderichter: Bahnen ${p.bahnen[0]} und ${p.bahnen[1]}</p>`;
    if (modus === "A" && p.zusatzA) extra += `<p class="sb-bahn">Bei anderen Wettkämpfen übernimmt diese Person zusätzlich die Aufgabe ${p.zusatzA.replace("+ ", "")} (${ROLLEN[p.zusatzA.replace("+ ", "")].name}).</p>`;
    if (p.ohnePunkt) extra = `<p class="sb-bahn">Bei anderen Wettkämpfen gibt es für diese Position keine eigene Person, siehe „Anzahl“.</p>`;
    box.innerHTML = '<button type="button" class="sb-zu" aria-label="Schließen">×</button>' + steckbriefHTML(p.rolle) + extra;
    box.hidden = false;
    box.querySelector(".sb-zu").addEventListener("click", () => { box.hidden = true; zone(null); document.querySelectorAll(".punkt").forEach((g) => g.classList.remove("aktiv")); gewaehlt = null; });
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // ---------- Übersicht unten ----------
  function uebersicht() {
    const tb = document.getElementById("tabelle");
    const karten = document.getElementById("karten");
    REIHENFOLGE.forEach((k) => {
      const r = ROLLEN[k];
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><span class="sb-punkt klein" style="background:${r.farbe}">${k}</span> </td><td></td><td></td><td></td>`;
      tr.children[0].append(r.name);
      tr.children[1].textContent = r.anzahl.M;
      tr.children[2].textContent = r.anzahl.A;
      tr.children[3].textContent = r.wo;
      tb.appendChild(tr);
      const d = document.createElement("article");
      d.className = "karte-rolle";
      d.innerHTML = steckbriefHTML(k);
      karten.appendChild(d);
    });
  }

  // ------------------------------------------------------------------
  // Ablauf: 50 m Freistil
  // ------------------------------------------------------------------
  const SCHRITTE = [
    { t: 0, rollen: ["SCH"], txt: "Schiedsrichter: mehrere kurze Pfiffe. Die Sportler bereiten sich auf den Start vor." },
    { t: 3.5, rollen: ["SCH"], txt: "Schiedsrichter: langer Pfiff. Die Sportler steigen auf den Startblock. Wer jetzt nicht da ist, gilt als „nicht angetreten“." },
    { t: 7, rollen: ["SCH", "ST"], txt: "Der Schiedsrichter übergibt mit ausgestrecktem Arm an den Starter. Der Arm bleibt oben, bis der Start vollzogen ist." },
    { t: 10, rollen: ["ST"], txt: "Starter: „Auf die Plätze“. Mindestens ein Fuß steht an der Vorderkante des Blocks." },
    { t: 13, rollen: ["ST", "ZN"], txt: "Startsignal! Die Zeitnehmer starten ihre Uhren und beobachten den Start bis zum Ende des ersten Armzuges." },
    { t: 15.5, rollen: ["SR"], txt: "Auf der Strecke achten die Schwimmrichter an den Längsseiten auf die Regeln der Schwimmart, z. B. auf das Auftauchen spätestens nach 15 m." },
    { t: 21, rollen: ["WR"], txt: "Wende: Die Wenderichter beobachten ihre zwei Bahnen vom letzten Armzug vor der Wende bis zum ersten Armzug danach. Bei Freistil reicht ein beliebiges Körperteil an der Wand." },
    { t: 26, rollen: ["SR"], txt: "Zurück zum Ziel: Die Schwimmrichter gehen mit. Ab der 5-m-Markierung vor dem Ziel darf der Sportler vollständig untergetaucht sein." },
    { t: 31, rollen: ["ZN", "ZR"], txt: "Zielanschlag: Die Zeitnehmer stoppen und schreiben die Zeit auf. Die Zielrichter halten unabhängig voneinander den Einlauf fest." },
    { t: 35, rollen: ["AW", "PKF"], txt: "Der Auswerter vergleicht Zeiten und Zielrichter-Einlauf und legt die Reihenfolge fest. Danach erstellt der Protokollführer das Protokoll." },
    { t: 39, rollen: ["SCH", "SPR"], txt: "Der Schiedsrichter gibt das Ergebnis frei, der Sprecher gibt es bekannt. Bei Disqualifikationen beginnt jetzt die 30-Minuten-Einspruchsfrist." },
    { t: 44, rollen: [], txt: "Fertig! Klicke auf einen Punkt, um die Aufgaben im Detail zu sehen." }
  ];
  const T_START = 13, T_ENDE = 44;
  const TEMPO = [2.95, 3.1, 3.25, 3.05, 2.9, 3.15]; // m/s (Animation)
  let schwimmer = [];
  let laeuft = false, tAkt = 0, tLetzt = null, schrittIdx = -1, raf = null;

  function baueSchwimmer() {
    const g = document.getElementById("schwimmer");
    g.innerHTML = "";
    schwimmer = [];
    for (let n = 1; n <= BAHNEN; n++) {
      const c = el("circle", { cx: X0 - 8, cy: bahnY(n), r: 9, fill: "#fff", stroke: "#1a5276", "stroke-width": 3, opacity: 0 }, g);
      schwimmer.push({ el: c, bahn: n, v: TEMPO[n - 1] });
    }
  }

  function strecke(s, t) { return Math.min(50, Math.max(0, (t - T_START) * s.v)); }
  function xAus(d) { return d <= 25 ? X0 + d * PX_M : X1 - (d - 25) * PX_M; }

  function render(t) {
    // Schwimmer
    let fuehrend = 0;
    schwimmer.forEach((s) => {
      let op = t >= 3.5 ? 1 : 0, x = X0 - 8;
      if (t >= T_START) { const d = strecke(s, t); x = xAus(d) + (d <= 25 ? 0 : 0); fuehrend = Math.max(fuehrend, d); }
      s.el.setAttribute("cx", Math.min(X1 - 10, Math.max(X0 - 8, x)));
      s.el.setAttribute("opacity", op);
    });
    // Schwimmrichter gehen mit
    PUNKTE.filter((p) => p.bewegt && p.grp).forEach((p) => {
      let x = p.x;
      if (t >= T_START && fuehrend > 0 && fuehrend < 50) x = Math.min(X1 - 30, Math.max(X0 + 40, xAus(fuehrend)));
      
      setzePos(p, x, p.y);
    });
    // Schritt
    let idx = 0;
    for (let i = 0; i < SCHRITTE.length; i++) if (t >= SCHRITTE[i].t) idx = i;
    if (idx !== schrittIdx) {
      schrittIdx = idx;
      const s = SCHRITTE[idx];
      document.getElementById("schritt").textContent = s.txt;
      document.querySelectorAll(".punkt").forEach((g) => {
        const p = PUNKTE.find((x) => x.id === g.dataset.id);
        g.classList.toggle("dran", s.rollen.indexOf(p.rolle) >= 0 || (s.rollen.indexOf("SR") >= 0 && p.id === "st" && modus === "A"));
      });
      document.getElementById("fehlstartleine").classList.toggle("blink", idx === 4);
    }
  }

  function schleife(ts) {
    if (!laeuft) return;
    if (tLetzt !== null) tAkt += (ts - tLetzt) / 1000;
    tLetzt = ts;
    render(tAkt);
    if (tAkt >= T_ENDE) { stopp(); document.getElementById("abspielen").textContent = "▶ Nochmal abspielen"; tAkt = 0; return; }
    raf = requestAnimationFrame(schleife);
  }
  function start() {
    if (tAkt === 0) { schrittIdx = -1; }
    laeuft = true; tLetzt = null;
    document.getElementById("abspielen").textContent = "⏸ Pause";
    raf = requestAnimationFrame(schleife);
  }
  function stopp() {
    laeuft = false; cancelAnimationFrame(raf);
    document.getElementById("abspielen").textContent = "▶ Weiter abspielen";
  }
  function ruecksetzen() {
    stopp(); tAkt = 0; schrittIdx = -1;
    document.getElementById("abspielen").textContent = "▶ Start abspielen";
    document.getElementById("schritt").textContent = "Bereit. Drücke „Start abspielen“.";
    document.querySelectorAll(".punkt").forEach((g) => g.classList.remove("dran"));
    schwimmer.forEach((s) => { s.el.setAttribute("opacity", 0); s.el.setAttribute("cx", X0 - 8); });
    PUNKTE.filter((p) => p.bewegt && p.grp).forEach((p) => setzePos(p, p.x, p.y));
  }

  document.getElementById("abspielen").addEventListener("click", () => (laeuft ? stopp() : start()));
  document.getElementById("ruecksetzen").addEventListener("click", ruecksetzen);
  document.querySelectorAll(".umschalter button").forEach((b) => {
    b.addEventListener("click", () => {
      modus = b.dataset.modus;
      document.querySelectorAll(".umschalter button").forEach((x) => x.classList.toggle("aktiv", x === b));
      zeichnePunkte();
      ruecksetzen();
      document.getElementById("steckbrief").hidden = true;
      zone(null);
    });
  });

  zeichneBecken();
  baueSchwimmer();
  zeichnePunkte();
  legende();
  uebersicht();
})();
