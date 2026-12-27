import { DomeinKaarten, SlotCta } from "@/src/site/onderdelen";
import { PIJLERS, MASTER_MA } from "@/src/site/data";

export const metadata = {
  title: "Methode: hoe kijken een koper en uw bank naar uw bedrijf?",
  description:
    "De methode van The Sellable Company: vier pijlers en twaalf domeinen die een koper en een bank onderzoeken. Financierbaar, verkoopbaar en overdraagbaar, met per domein de vraag van de koper en een oefening.",
  alternates: { canonical: "/methode/" },
};

export default function Methode() {
  return (
    <>
      <section className="mv-wrap mv-sectie">
        <span className="mv-note">Methode</span>
        <h1>Hoe kijken een koper en uw bank naar uw bedrijf?</h1>
        <p className="mv-lead">
          Een koper betaalt niet voor wat hij ziet, maar voor wat hij kan controleren. Uw bank leent niet op beloftes, maar op cijfers die ze kan
          volgen. Allebei onderzoeken ze dezelfde twaalf domeinen, gegroepeerd in vier vragen. Daarom werkt de methode ook als u nooit verkoopt.
        </p>
        <div className="mv-grid mv-grid-3" style={{ marginTop: 32 }}>
          <div className="mv-card mv-pijler">
            <span className="mv-note">Uw bank</span>
            <h3>Financierbaar</h3>
            <p style={{ marginBottom: 0 }}>Krijgt u krediet voor groei, een investering of een moeilijk jaar, en tegen welke voorwaarden?</p>
          </div>
          <div className="mv-card mv-pijler">
            <span className="mv-note">Een koper</span>
            <h3>Verkoopbaar</h3>
            <p style={{ marginBottom: 0 }}>Wil iemand uw bedrijf kopen, en betaalt hij voor wat het waard is, of trekt hij af wat hij niet kan controleren?</p>
          </div>
          <div className="mv-card mv-pijler">
            <span className="mv-note">Uzelf</span>
            <h3>Overdraagbaar</h3>
            <p style={{ marginBottom: 0 }}>Draait het bedrijf zonder u: voor een opvolger, een tweede leidinggevende, of gewoon een maand vakantie?</p>
          </div>
        </div>
      </section>

      <section className="mv-sectie mv-donker mv-anker" id="financierbaarheid">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start", gap: 48 }}>
          <div>
            <span className="mv-note">Financierbaarheid</span>
            <h2>Uw bank kijkt met dezelfde ogen als een koper</h2>
            <p>
              Bijna elke eigenaar heeft een bank nodig: voor een nieuwe machine, een groter kaskrediet, een overname of een moeilijk jaar. En groei kost
              cash: meer omzet betekent vaak meer voorraad en meer openstaande facturen, nog voor er een euro extra binnenkomt.
            </p>
            <p>
              Een bank wil zien dat u dat ziet aankomen: maandcijfers die kloppen, een kasprognose, een winst die niet afhangt van één klant of van u.
              Wie dat kan tonen, voert een kredietgesprek met cijfers in plaats van met beloftes, en krijgt betere voorwaarden.
            </p>
            <div className="mv-acties"><a className="mv-btn mv-btn-goud" href="/scan/">Test uw financierbaarheid gratis</a><a className="mv-link" href="/value-scan/">Bekijk de Value Scan</a></div>
          </div>
          <div>
            <h3>Wat een bank in de Value Scan terugvindt</h3>
            <ul className="mv-vinklijst">
              <li><b>Domein 8 · Winstkwaliteit en rapportering:</b> klopt de winst, en kent u ze elke maand?</li>
              <li><b>Domein 9 · Balans, cash en financierbaarheid:</b> kasprognose, werkkapitaal, schulden en borgen.</li>
              <li><b>Domein 10 · Activa en investeringen:</b> wat moet er de komende jaren vervangen worden?</li>
              <li><b>Domeinen 3 en 4:</b> hangt de omzet aan één klant, of aan u?</li>
            </ul>
            <p style={{ marginTop: 18 }}><b>Doe deze maand:</b> zet per maand uw kaspositie na investeringen en aflossingen op een rij, voor de voorbije twaalf maanden. In welke maand was de marge het kleinst, en waarom?</p>
            <p className="mv-klein">
              Staat de cash nu al onder druk? Wacht dan niet op een scan: <a href={MASTER_MA.continuiteit}>MASTER M&amp;A Continuïteit</a> helpt bij acute situaties.
            </p>
          </div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap">
          <h2>De vier pijlers</h2>
          <div className="mv-grid mv-grid-4" style={{ marginTop: 24 }}>
            {PIJLERS.map((p) => (
              <div className="mv-card mv-pijler" key={p.naam}>
                <h3>{p.naam}</h3>
                <p>{p.vraag}</p>
                <p className="mv-klein">Domeinen {p.domeinen.join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-sectie" id="domeinen">
        <div className="mv-wrap">
          <h2>De twaalf domeinen</h2>
          <p className="mv-intro">
            Elk domein begint met de vraag die een koper stelt. Open een domein en doe deze week één observatie in uw eigen bedrijf. Samen tellen de
            domeinen 107 werkpunten.
          </p>
          <div style={{ marginTop: 26 }}><DomeinKaarten /></div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start" }}>
          <div>
            <span className="mv-note">Hoe de score werkt</span>
            <h2>De zwakste schakel weegt het zwaarst</h2>
            <p>
              In de gratis Value Scan Essentie beantwoordt u twee vragen per domein, met telkens 0, 1 of 2 punten. Per domein zijn er dus vier punten te halen,
              in totaal 48. Een pijler is het gemiddelde van zijn domeinen.
            </p>
            <p>
              Maar een koper kijkt niet naar het gemiddelde. Hij kijkt naar het zwakste domein, de <b>vloer</b>, en naar de <b>knock-outs</b>:
              punten waarop een verkoop of financiering kan afspringen, zoals een grote klant zonder contract of een achterstand bij de fiscus.
            </p>
          </div>
          <div className="mv-card">
            <span className="mv-voorbeeldlabel">Rekenvoorbeeld</span>
            <p style={{ marginTop: 14 }}>
              Een bedrijf haalt 36 op 48 punten: <b>75%</b>. Toch staat één domein op 25%, en ontbreekt een contract met de grootste klant.
            </p>
            <p>
              Het rapport toont dat signaal vóór de totaalscore, met de vraag wie het contract nakijkt en tegen wanneer. Een percentage is geen
              waardering en geen financieringsoordeel; het helpt u kiezen waar u begint.
            </p>
          </div>
        </div>
      </section>

      <SlotCta titel="Ontdek uw drie prioriteiten" knop={{ href: "/scan/", tekst: "Ontdek uw drie prioriteiten" }} tweede={{ href: "/voorbeeldrapport/", tekst: "Bekijk een voorbeeld" }} />
    </>
  );
}
