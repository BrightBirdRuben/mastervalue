import { NIVEAUS, MASTER_MA } from "@/src/site/data";
import { SlotCta } from "@/src/site/onderdelen";

export const metadata = {
  title: "Value Scan: Essentie, Compleet of Expert",
  description:
    "De Value Scan van MASTER VALUE in drie niveaus: Essentie (gratis, 24 werkpunten), Compleet (€ 495, alle 107 werkpunten en het volledige boek) en Expert (€ 1.500, getoetst door een expert).",
  alternates: { canonical: "/value-scan/" },
};

const RIJEN = [
  ["Aantal werkpunten", "24 van 107", "107", "107"],
  ["Wie beoordeelt", "U zelf", "U zelf", "U, getoetst door een expert"],
  ["Rapport", "Op het scherm en per e-mail", "Volledig rapport met kopertype", "Gevalideerd rapport"],
  ["Uw antwoorden bewaard", false, true, true],
  ["Boek", "De essentie", "Volledig boek", "Volledig boek"],
  ["Opvolging van werkpunten", false, "Eén jaar", "Eén jaar"],
  ["Gesprek met een expert", false, false, true],
  ["Prijs excl. btw", "Gratis", "€ 495", "€ 1.500"],
  ["Hoe", "Meteen online", "Online bestellen", "Na een kennismaking"],
];
const cel = (w) => (w === true ? <span className="mv-ja" aria-label="ja">✓</span> : w === false ? <span className="mv-nee" aria-label="nee">—</span> : w);

export default function ValueScan() {
  return (
    <>
      <section className="mv-wrap mv-sectie" style={{ paddingBottom: 32 }}>
        <span className="mv-note">Value Scan</span>
        <h1>Hoe verkoopbaar en financierbaar is uw bedrijf zonder u?</h1>
        <p className="mv-lead">
          De Value Scan meet uw bedrijf op de twaalf domeinen die een koper en een bank onderzoeken. Kies hoe diep u wilt gaan: een eerste beeld,
          de volledige scan op eigen tempo, of de volledige scan getoetst door een expert.
        </p>
      </section>

      <section className="mv-wrap" style={{ paddingBottom: 56 }}>
        <div className="mv-niveaus">
          {NIVEAUS.map((n) => (
            <div key={n.id} className={`mv-card mv-niveau${n.id === "compleet" ? " mv-uitgelicht" : ""}`} style={{ position: "relative" }}>
              {n.id === "compleet" && <span className="mv-niveau-label">Aanbevolen</span>}
              <span className="mv-note">Value Scan</span>
              <h2 style={{ fontSize: "1.6rem", marginBottom: 4 }}>{n.naam}</h2>
              <p className="mv-prijs">{n.prijs}</p>
              <p className="mv-klein" style={{ minHeight: "2.6em" }}>{n.prijsSub || " "}</p>
              <p>{n.kort}</p>
              <ul className="mv-vinklijst">{n.inhoud.map((i) => <li key={i}>{i}</li>)}</ul>
              <a className={`mv-btn${n.id === "essentie" ? " mv-btn-licht" : ""}`} href={n.knop.href}>{n.knop.tekst}</a>
              <a className="mv-link" href={`#${n.id}`} style={{ marginTop: 12, textAlign: "center" }}>Meer over {n.naam}</a>
            </div>
          ))}
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap">
          <h2>Vergelijk</h2>
          <div className="mv-tabel-wrap" style={{ marginTop: 20 }}>
            <table className="mv-vergelijk">
              <thead><tr><th></th><th>Essentie</th><th>Compleet</th><th>Expert</th></tr></thead>
              <tbody>{RIJEN.map(([l, ...w]) => <tr key={l}><td>{l}</td>{w.map((x, i) => <td key={i}>{cel(x)}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <p className="mv-klein" style={{ marginTop: 14 }}>
            Geen van de scans geeft een waarde in euro. Voor een waardering of een concreet bod kunt u terecht bij <a href={MASTER_MA.waarde}>MASTER M&amp;A</a>.
          </p>
        </div>
      </section>

      <section className="mv-sectie mv-anker" id="essentie">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start", gap: 48 }}>
          <div>
            <span className="mv-note">Gratis</span>
            <h2>Value Scan Essentie</h2>
            <p className="mv-lead">Twaalf minuten, twee vragen per domein. U ziet meteen waar uw bedrijf staat en welke drie verbeteringen eerst aandacht verdienen.</p>
            <p>
              De Essentie is een eerste kennismaking: ze bevraagt <b>24 van de 107 werkpunten</b> van de volledige methode. Genoeg om te zien waar het
              wringt, niet genoeg om te weten hoe groot het werk is.
            </p>
            <div className="mv-acties"><a className="mv-btn" href="/scan/">Start de Value Scan Essentie</a><a className="mv-link" href="/voorbeeldrapport/">Bekijk een voorbeeld</a></div>
          </div>
          <div>
            <div className="mv-card">
              <span className="mv-voorbeeldlabel">Voorbeeldvraag · domein 4</span>
              <h3 style={{ marginTop: 14 }}>Kan iemand anders beslissen, betalen en tekenen als u er niet bent?</h3>
              <ul className="mv-vinklijst mv-nietlijst" style={{ marginBottom: 0 }}><li>Nee</li><li>Voor kleine zaken</li><li>Ja, binnen een vastgelegde matrix</li></ul>
            </div>
            <p className="mv-klein" style={{ marginTop: 16 }}>
              Op het einde vragen we uw naam en e-mailadres. U ziet uw rapport meteen en krijgt de link ook per e-mail. Tijdens het invullen blijven uw
              antwoorden in uw browser en worden ze nergens opgeslagen; sluit u het venster eerder, dan begint u opnieuw. Pas wanneer u uw rapport
              opvraagt, ontvangen wij uw antwoorden, vertrouwelijk. De scan geeft geen waarde in euro: daarvoor zijn cijfers en documenten nodig.
            </p>
          </div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak mv-anker" id="compleet">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start", gap: 48 }}>
          <div>
            <span className="mv-note">€ 495 excl. btw · één jaar toegang</span>
            <h2>Value Scan Compleet</h2>
            <p className="mv-lead">De volledige methode, op uw tempo. Alle 107 werkpunten, uw eigen dossier, en het volledige boek.</p>
            <p>
              Na uw bestelling krijgt u een persoonlijke omgeving. U vult de scan in wanneer het u past, in meerdere keren; alles wordt bewaard. Uw
              rapport toont per domein waar u staat, welke knock-outs openstaan en welk kopertype bij uw plannen past. Een jaar lang volgt u uw
              werkpunten op en meet u opnieuw.
            </p>
            <p className="mv-klein">Kiest u later voor Expert, dan worden de € 495 verrekend als u binnen het jaar overstapt.</p>
            <div className="mv-acties"><a className="mv-btn" href="/bestellen/?pakket=compleet">Bestel Value Scan Compleet</a></div>
          </div>
          <div className="mv-card">
            <h3>Wat u krijgt</h3>
            <ul className="mv-vinklijst" style={{ marginBottom: 0 }}>
              <li>Alle 107 werkpunten in twaalf domeinen, met per werkpunt het bewijsstuk dat een koper wil zien</li>
              <li>Uw eigen dossier met persoonlijke toegang, een jaar lang</li>
              <li>Volledig rapport met kopertype en weging per domein</li>
              <li>Het volledige boek <i>The Sellable Company</i></li>
              <li>Tools om uw werkpunten op te volgen en uw vooruitgang te meten</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mv-sectie mv-anker" id="expert">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start", gap: 48 }}>
          <div>
            <span className="mv-note">€ 1.500 excl. btw</span>
            <h2>Value Scan Expert</h2>
            <p className="mv-lead">Een koper gelooft geen antwoorden, hij controleert documenten. Een expert van MASTER VALUE doet dat vóór hij het doet.</p>
            <p>
              U krijgt alles van Value Scan Compleet. Daarna toetst een expert, bijvoorbeeld Ruben De Ruyck, uw antwoorden aan uw cijfers en stukken.
              We bespreken de verschillen en geven het gevalideerde rapport vrij, met uw eigen inschatting en ons oordeel naast elkaar.
            </p>
            <p className="mv-klein">Value Scan Expert start met een kennismaking; daarna ontvangt u een voorstel en een factuur. Hebt u Value Scan Compleet al? Dan betaalt u binnen het jaar nog € 1.005 excl. btw.</p>
            <div className="mv-acties"><a className="mv-btn" href="/contact/?vraag=expert">Plan een kennismaking</a></div>
          </div>
          <div>
            <div className="mv-card">
              <span className="mv-voorbeeldlabel">Een voorbeeld</span>
              <p style={{ marginTop: 14 }}>
                Een ondernemer antwoordt dat zijn team zelfstandig offertes opmaakt. De expert bekijkt een steekproef van de laatste offertes: wie keurde
                ze goed, welke uitzonderingen waren er, en binnen welke grenzen.
              </p>
              <p style={{ marginBottom: 0 }}>
                Blijkt dat de eigenaar toch elke offerte boven 10.000 euro aftekende, dan verschuift de score. We leggen uit waarom, en stellen één concrete
                actie voor.
              </p>
            </div>
            <ol className="mv-stappen" style={{ marginTop: 28 }}>
              <li><h3>Kennismaking</h3><p>Een gesprek over uw vraag en uw bedrijf. Daarna een voorstel en een factuur.</p></li>
              <li><h3>U vult de volledige scan in</h3><p>In uw eigen omgeving, wanneer het u past.</p></li>
              <li><h3>De expert toetst</h3><p>Per werkpunt antwoord, bewijs en oordeel, met het kopertype dat bij uw plannen past.</p></li>
              <li><h3>Bespreking en rapport</h3><p>We bespreken de verschillen en geven het gevalideerde rapport vrij, met een voorstel van aanpak.</p></li>
            </ol>
          </div>
        </div>
      </section>

      <SlotCta titel="Begin met een eerste beeld" tekst="De Value Scan Essentie is gratis en duurt ongeveer twaalf minuten. U ziet meteen waar u staat." knop={{ href: "/scan/", tekst: "Start gratis" }} tweede={{ href: "/bestellen/?pakket=compleet", tekst: "Meteen Compleet" }} />
    </>
  );
}
