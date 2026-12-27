"use client";

import "@/src/scan/rapport.css";
import { useEffect, useState } from "react";
import UitgebreidRapport from "@/src/scan/UitgebreidRapport";
import { decodeer } from "@/src/lib/codering";

export default function RapportPagina() {
  const [staat, setStaat] = useState({ klaar: false, antwoorden: null, naam: "" });

  useEffect(() => {
    const code = decodeURIComponent(window.location.hash.slice(1));
    let naam = "";
    try {
      naam = localStorage.getItem("selfscan-naam") || "";
    } catch {}
    setStaat({ klaar: true, antwoorden: decodeer(code), naam });
    document.title = "Uitgebreid rapport · Value Scan Essentie · MASTER VALUE";
  }, []);

  if (!staat.klaar) return null;

  if (!staat.antwoorden) {
    return (
      <main>
        <div className="label">Uitgebreid rapport</div>
        <h2>Dit rapport kunnen we niet openen</h2>
        <p>De link is onvolledig. Doe de scan opnieuw, of open de link uit uw scan nog eens.</p>
        <a className="knop goud" href="/scan/">Naar de Value Scan Essentie</a>
      </main>
    );
  }

  return (
    <>
      <div className="ur-balkbovenaan geen-print">
        <div>
          <b>Uw uitgebreide rapport</b>
          <span>Wilt u het bewaren? Kies bij het afdrukken als printer “Opslaan als PDF”.</span>
        </div>
        <button className="knop goud" onClick={() => window.print()}>Afdrukken of bewaren als PDF</button>
      </div>
      <main style={{ maxWidth: 900 }}>
        <UitgebreidRapport
          antwoorden={staat.antwoorden}
          naam={staat.naam}
          datum={new Date().toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" })}
        />
      </main>
    </>
  );
}
