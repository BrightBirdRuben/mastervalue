"use client";

import "@/src/scan/rapport.css";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import VolledigRapport from "@/src/scan/VolledigRapport";

export default function VolledigRapportPagina() {
  const { token } = useParams();
  const [staat, setStaat] = useState({ laden: true });

  useEffect(() => {
    (async () => {
      const gevraagd = new URLSearchParams(location.search).get("bron");
      let scan = null;
      let beheer = false;
      if (gevraagd) {
        // Beheerder: volledige gegevens, inclusief validatie
        const r = await fetch(`/api/beheer/scans/${token}`, { cache: "no-store" });
        if (r.ok) { scan = await r.json(); beheer = true; }
      }
      if (!scan) {
        const r = await fetch(`/api/scan/${token}`, { cache: "no-store" });
        if (r.status === 401) { location.href = `/mijn-value-scan/?terug=${encodeURIComponent(location.pathname)}`; return; }
        if (!r.ok) return setStaat({ fout: true });
        scan = await r.json();
      }
      const bron = beheer ? (gevraagd === "gevalideerd" ? "gevalideerd" : "zelf") : scan.rapportVrijgegeven ? "gevalideerd" : "zelf";
      setStaat({ scan, bron });
      document.title = `Rapport · ${scan.bedrijf} · MASTER VALUE`;
    })();
  }, [token]);

  if (staat.laden) return null;
  if (staat.fout) {
    return <main><h2>Dit rapport kunnen we niet openen</h2><p>De link is niet geldig. Ga naar <a href="/mijn-value-scan/">Mijn Value Scan</a>.</p></main>;
  }

  return (
    <>
      <div className="ur-balkbovenaan geen-print">
        <div>
          <b>{staat.bron === "gevalideerd" ? "Gevalideerd rapport" : "Rapport van de zelfscan"} · {staat.scan.bedrijf}</b>
          <span>Wilt u het bewaren? Kies bij het afdrukken als printer “Opslaan als PDF”. · <a href="/mijn-value-scan/">Mijn Value Scan</a></span>
        </div>
        <button className="knop goud" onClick={() => window.print()}>Afdrukken of bewaren als PDF</button>
      </div>
      <main style={{ maxWidth: 900 }}>
        <VolledigRapport scan={staat.scan} bron={staat.bron} datum={new Date().toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" })} />
      </main>
    </>
  );
}
