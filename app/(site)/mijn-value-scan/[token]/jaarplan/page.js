"use client";
import { useParams } from "next/navigation";
import { useDossier } from "@/src/mijn/useDossier";

const KWARTALEN = [
  { k: "Q1", naam: "Kwartaal 1 · Diagnose en fundamenten", uitleg: "Knock-outs en de basis die een koper en een bank eerst controleren." },
  { k: "Q2", naam: "Kwartaal 2 · Fundamenten", uitleg: "Cijfers, contracten, structuur en de eerste overdracht van taken." },
  { k: "Q3", naam: "Kwartaal 3 · Overdracht", uitleg: "Relaties, kennis en beslissingen loskoppelen van de eigenaar." },
  { k: "Q4", naam: "Kwartaal 4 · Bewijs", uitleg: "Aantonen wat werd bereikt: bewijsstukken, afwezigheidstest, dataroom." },
];
const kwartaal = (a) => (a?.start === "Meerjarig" ? "Q2" : ["Q1", "Q2", "Q3", "Q4"].includes(a?.start) ? a.start : "Q2");
const KLEUR = { open: "#a2412f", bezig: "#9a7b32", klaar: "#386337" };

export default function Jaarplan() {
  const { token } = useParams();
  const { d, fout, werkpunten } = useDossier(token);
  if (fout) return <section className="mv-smal mv-sectie"><h1>Jaarplan</h1><p>{fout}</p></section>;
  if (!d) return <section className="mv-smal mv-sectie"><p className="mv-klein">Laden…</p></section>;
  const open = werkpunten.filter((w) => w.ingevuld && !w.opOrde);
  return (
    <section className="mv-wrap mv-sectie">
      <a className="mv-klein" href="/mijn-value-scan/">← Mijn Value Scan</a> · <a className="mv-klein" href={`/mijn-value-scan/${token}/werkpunten/`}>Werkpunten</a> · <a className="mv-klein" href={`/mijn-value-scan/${token}/bewijsmap/`}>Bewijsmap</a>
      <span className="mv-note" style={{ display: "block", marginTop: 16 }}>Jaarplan · {d.bedrijf}</span>
      <h1>Uw eerste jaar, kwartaal per kwartaal</h1>
      <p className="mv-lead">
        Op basis van uw antwoorden en de methode van <i>The Sellable Company</i>: welke werkpunten wanneer aan bod komen.
        Werkpunten die op orde zijn, staan niet in het plan.
      </p>
      {!open.length && <p className="mv-foutblok">Nog geen open werkpunten. Vul eerst de <a href={`/volledig/${token}/`}>volledige scan</a> in.</p>}
      <div className="mv-grid mv-grid-2" style={{ marginTop: 28, alignItems: "start" }}>
        {KWARTALEN.map((q) => {
          const lijst = open.filter((w) => kwartaal(w.actie) === q.k);
          const klaar = lijst.filter((w) => w.volg.status === "klaar").length;
          return (
            <div className="mv-card mv-pijler" key={q.k}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                <h3 style={{ marginBottom: 4 }}>{q.naam}</h3>
                <span className="mv-klein" style={{ whiteSpace: "nowrap" }}>{klaar}/{lijst.length} klaar</span>
              </div>
              <p className="mv-klein">{q.uitleg}</p>
              <div className="mv-balk-spoor" style={{ marginBottom: 14 }}><div className="mv-balk-vul" style={{ width: `${lijst.length ? (klaar / lijst.length) * 100 : 0}%`, background: "#386337" }} /></div>
              {lijst.length === 0 ? <p className="mv-klein" style={{ margin: 0 }}>Geen open werkpunten in dit kwartaal.</p> : (
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {lijst.map((w) => (
                    <li key={w.id} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "7px 0", borderTop: "1px solid #efe9dc" }}>
                      <span style={{ width: 10, height: 10, borderRadius: 99, background: KLEUR[w.volg.status], flex: "none", transform: "translateY(1px)" }} aria-label={w.volg.status} />
                      <span style={{ flex: 1 }}><b>{w.id}</b> {w.werkpunt}<br /><span className="mv-klein">{w.actie?.type} · {w.actie?.weken} weken{w.volg.wie ? ` · ${w.volg.wie}` : ""}{w.volg.deadline ? ` · tegen ${new Date(w.volg.deadline).toLocaleDateString("nl-BE")}` : ""}</span></span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
      <p className="mv-klein" style={{ marginTop: 20 }}>Rood = open, goud = bezig, groen = klaar. Status, verantwoordelijke en deadline past u aan bij de <a href={`/mijn-value-scan/${token}/werkpunten/`}>werkpunten</a>.</p>
    </section>
  );
}
