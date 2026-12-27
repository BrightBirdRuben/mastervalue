"use client";
import { useParams } from "next/navigation";
import { useDossier } from "@/src/mijn/useDossier";

export default function Bewijsmap() {
  const { token } = useParams();
  const { d, fout, werkpunten } = useDossier(token);
  if (fout) return <section className="mv-smal mv-sectie"><h1>Bewijsmap</h1><p>{fout}</p></section>;
  if (!d) return <section className="mv-smal mv-sectie"><p className="mv-klein">Laden…</p></section>;
  const klaar = werkpunten.filter((w) => w.volg.bewijs).length;
  const pct = werkpunten.length ? Math.round((klaar / werkpunten.length) * 100) : 0;
  const perDomein = werkpunten.reduce((m, w) => ((m[w.domeinNr] = m[w.domeinNr] || { naam: w.domeinNaam, items: [] }).items.push(w), m), {});
  return (
    <section className="mv-wrap mv-sectie">
      <a className="mv-klein" href="/mijn-value-scan/">← Mijn Value Scan</a> · <a className="mv-klein" href={`/mijn-value-scan/${token}/werkpunten/`}>Werkpunten</a> · <a className="mv-klein" href={`/mijn-value-scan/${token}/jaarplan/`}>Jaarplan</a>
      <span className="mv-note" style={{ display: "block", marginTop: 16 }}>Bewijsmap · {d.bedrijf}</span>
      <h1>Wat een koper en uw bank willen zien</h1>
      <p className="mv-lead">
        Per werkpunt het bewijsstuk dat een koper of bank opvraagt. Samen vormen ze de inhoud van een dataroom, of van een sterk kredietdossier.
        Vink een bewijsstuk aan bij de werkpunten zodra het klaar is.
      </p>
      <div className="mv-card" style={{ marginTop: 24 }}>
        <div className="mv-balk-kop"><span><b>{klaar} van {werkpunten.length}</b> bewijsstukken klaar</span><span>{pct}%</span></div>
        <div className="mv-balk-spoor" style={{ height: 14 }}><div className="mv-balk-vul" style={{ width: `${pct}%`, background: "linear-gradient(90deg,#9a7b32,#386337)" }} /></div>
      </div>
      <div className="mv-grid mv-grid-2" style={{ marginTop: 24, alignItems: "start" }}>
        {Object.entries(perDomein).map(([nr, dm]) => (
          <div className="mv-card" key={nr}>
            <h3><span style={{ color: "var(--gold)" }}>{String(nr).padStart(2, "0")}</span> {dm.naam}</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {dm.items.map((w) => (
                <li key={w.id} style={{ display: "flex", gap: 10, padding: "6px 0", borderTop: "1px solid #efe9dc", alignItems: "baseline" }}>
                  <span style={{ color: w.volg.bewijs ? "#386337" : "#c9bfa9", fontWeight: 700 }} aria-label={w.volg.bewijs ? "klaar" : "nog niet"}>{w.volg.bewijs ? "✓" : "○"}</span>
                  <span><b>{w.id}</b> {w.bewijsstuk}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mv-klein" style={{ marginTop: 20 }}>Volgende stap: de volledige vragenlijst van een koper. Download de <a href={`/api/mijn/${token}/sjabloon/?bestand=irl`}>IRL (Excel)</a> en de genummerde <a href={`/api/mijn/${token}/sjabloon/?bestand=dataroom`}>mappenstructuur (zip)</a>.</p>
      <p className="mv-klein">Tip: houd de documenten zelf bij in een gedeelde map met dezelfde nummering (1.1, 1.2, …). Zo is uw dataroom klaar wanneer een koper of uw bank erom vraagt.</p>
    </section>
  );
}
