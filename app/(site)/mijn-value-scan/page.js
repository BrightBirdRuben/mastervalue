import { huidigeKlant, toegangActief } from "@/src/lib/klant";
import { dossiersVanKlant, haalScan } from "@/src/lib/opslag";
import { voortgang, berekenVolledig } from "@/src/lib/volledig-scoring";
import Aanmelden from "./Aanmelden";
import { existsSync } from "node:fs";
import path from "node:path";

export const dynamic = "force-dynamic";
export const metadata = { title: "Mijn Value Scan", robots: { index: false, follow: false } };

const datum = (d) => new Date(d).toLocaleDateString("nl-BE", { day: "numeric", month: "long", year: "numeric" });

export default async function MijnValueScan({ searchParams }) {
  const email = await huidigeKlant();
  const sp = await searchParams;
  if (!email) return <Aanmelden link={sp?.link} afgemeld={sp?.afgemeld} terug={sp?.terug} />;

  const volledigBoek = existsSync(path.join(process.cwd(), "private", "the-sellable-company-volledig.pdf"));
  const tokens = await dossiersVanKlant(email);
  const dossiers = (await Promise.all(tokens.map((t) => haalScan(t)))).filter((s) => s && s.email?.toLowerCase() === email);

  return (
    <section className="mv-wrap mv-sectie">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
        <div>
          <span className="mv-note">Mijn Value Scan</span>
          <h1 style={{ marginBottom: 6 }}>Uw persoonlijke ruimte</h1>
          <p className="mv-klein">Aangemeld als {email}</p>
        </div>
        <form method="post" action="/api/uitloggen/"><button className="mv-btn mv-btn-licht" type="submit">Afmelden</button></form>
      </div>

      {dossiers.length === 0 && (
        <div className="mv-card" style={{ marginTop: 28 }}>
          <h3>Er is nog geen dossier gekoppeld aan dit adres</h3>
          <p>Bestelde u Value Scan Compleet? Dan maken we uw dossier aan zodra de betaling binnen is. Vragen? Mail <a href="mailto:deruyck@masterma.be">deruyck@masterma.be</a>.</p>
        </div>
      )}

      {dossiers.map((s) => {
        const v = voortgang(s);
        const actief = toegangActief(s);
        const r = s.status !== "open" ? berekenVolledig(s, s.rapportVrijgegeven ? "gevalideerd" : "zelf") : null;
        const wp = Object.values(s.werkpunten || {});
        const klaar = wp.filter((w) => w.status === "klaar").length;
        const bezig = wp.filter((w) => w.status === "bezig").length;
        return (
          <div key={s.token} style={{ marginTop: 32 }}>
            <div className="mv-card">
              <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
                <div>
                  <span className="mv-note">Value Scan {s.product === "compleet" ? "Compleet" : "Expert"}</span>
                  <h2 style={{ margin: 0 }}>{s.bedrijf}</h2>
                </div>
                <p className="mv-klein" style={{ margin: 0, textAlign: "right" }}>
                  {s.toegangTot ? (actief ? <>Toegang tot {datum(s.toegangTot)}</> : <b style={{ color: "var(--risk)" }}>Toegang verlopen op {datum(s.toegangTot)}</b>) : "Toegang zonder einddatum"}
                </p>
              </div>
              <div className="mv-balk" style={{ marginTop: 18 }}>
                <div className="mv-balk-kop"><span>Volledige scan</span><span>{v.ingevuld} van {v.totaal} werkpunten</span></div>
                <div className="mv-balk-spoor"><div className="mv-balk-vul" style={{ width: `${v.pct}%` }} /></div>
              </div>
              {r && <p style={{ margin: "10px 0 0" }}>{s.rapportVrijgegeven ? "Gevalideerde score" : "Uw score"}: <b>{r.totaal}%</b> · {r.vlaggen.length} open knock-outs</p>}
            </div>

            <div className="mv-grid mv-grid-4" style={{ marginTop: 18 }}>
              <a className="mv-card mv-kaart-link" href={`/volledig/${s.token}/`}>
                <span className="mv-nummer">1</span>
                <h3>Volledige scan</h3>
                <p>{s.status === "open" ? (v.ingevuld ? "Ga verder waar u gebleven was." : "Begin met de volledige scan.") : "Afgerond. Bekijk uw antwoorden."}</p>
                <span className="mv-link">{s.status === "open" ? (v.ingevuld ? "Verder invullen" : "Start de scan") : "Bekijk"}</span>
              </a>
              <a className="mv-card mv-kaart-link" href={`/volledig/${s.token}/rapport/`}>
                <span className="mv-nummer">2</span>
                <h3>Rapport</h3>
                <p>{s.rapportVrijgegeven ? "Uw gevalideerde rapport staat klaar." : s.status === "open" ? "Groeit mee met uw antwoorden." : "Score, knock-outs en kopertype."}</p>
                <span className="mv-link">Open het rapport</span>
              </a>
              <a className="mv-card mv-kaart-link" href={`/mijn-value-scan/${s.token}/werkpunten/`}>
                <span className="mv-nummer">3</span>
                <h3>Werkpunten</h3>
                <p>{wp.length ? `${klaar} klaar, ${bezig} bezig.` : "Per open werkpunt de aanpak, en uw opvolging."}</p>
                <span className="mv-link">Naar de werkpunten</span>
              </a>
              <div className="mv-card">
                <span className="mv-nummer">4</span>
                <h3>Het boek</h3>
                <p>Het volledige boek <i>The Sellable Company</i>.</p>
                {actief ? (
                  <>
                    {volledigBoek ? <><a className="mv-link" href={`/api/mijn/${s.token}/boek/?versie=volledig`}>Download het volledige boek</a><br /></> : <p className="mv-klein" style={{ marginBottom: 6 }}>Het volledige boek wordt binnenkort toegevoegd; u krijgt een mail.</p>}
                    <a className="mv-link" href={`/api/mijn/${s.token}/boek/?versie=essentie`} style={{ fontWeight: 600 }}>De essentie</a>
                  </>
                ) : <p className="mv-klein">Niet meer beschikbaar na het einde van uw toegang.</p>}
              </div>
            </div>

            {s.product === "compleet" && (
              <div className="mv-card" style={{ marginTop: 18, display: "flex", justifyContent: "space-between", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
                <div>
                  <h3 style={{ marginBottom: 4 }}>Laat uw antwoorden toetsen door een expert</h3>
                  <p className="mv-klein" style={{ margin: 0 }}>Met Value Scan Expert toetst een expert uw dossier aan uw cijfers en documenten. De € 495 van Compleet worden binnen het jaar verrekend.</p>
                </div>
                <a className="mv-btn mv-btn-licht" href="/contact/?vraag=expert">Plan een kennismaking</a>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
