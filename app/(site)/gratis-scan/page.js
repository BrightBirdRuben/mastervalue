import { SlotCta } from "@/src/site/onderdelen";

export const metadata = {
  title: "Gratis Self Value Scan: hoe verkoopbaar is uw onderneming?",
  description:
    "De gratis Self Value Scan: 24 vragen over twaalf domeinen, ongeveer twaalf minuten. U ziet meteen uw score per domein, de knock-outs en drie prioriteiten.",
  alternates: { canonical: "/gratis-scan/" },
};

export default function GratisScan() {
  return (
    <>
      <section className="mv-wrap mv-hero">
        <div>
          <span className="mv-note">Gratis Self Value Scan</span>
          <h1>Hoe verkoopbaar is uw onderneming?</h1>
          <p className="mv-lead">
            Twaalf minuten, twaalf domeinen. U beantwoordt de vragen die een koper en een bank zich stellen, en ziet meteen waar uw bedrijf staat en
            welke drie verbeteringen eerst aandacht verdienen.
          </p>
          <div className="mv-acties">
            <a className="mv-btn" href="/scan/">Start de gratis scan</a>
            <a className="mv-link" href="/voorbeeldrapport/">Bekijk eerst een voorbeeld</a>
          </div>
          <p className="mv-onder-knop">Geen betaling, geen afspraak, geen verkoopverplichting.</p>
        </div>
        <div className="mv-card">
          <span className="mv-voorbeeldlabel">Voorbeeldvraag · domein 4</span>
          <h3 style={{ marginTop: 14 }}>Kan iemand anders beslissen, betalen en tekenen als u er niet bent?</h3>
          <ul className="mv-vinklijst mv-nietlijst" style={{ marginBottom: 0 }}>
            <li>Nee</li>
            <li>Voor kleine zaken</li>
            <li>Ja, binnen een vastgelegde matrix</li>
          </ul>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2>Hoe de scan is opgebouwd</h2>
            <ol className="mv-stappen" style={{ marginTop: 24 }}>
              <li><h3>Uw bedrijf</h3><p>Vier vragen over sector, grootte, omzet en uw rol. We vragen niet naar de naam van uw bedrijf.</p></li>
              <li><h3>Twaalf domeinen</h3><p>Twee vragen per domein, telkens met drie antwoorden: van “nog niet” tot “vastgelegd en aantoonbaar”.</p></li>
              <li><h3>Knock-outs</h3><p>Zes vragen over punten waarop een koper kan afhaken, plus twee extra voor productie en handel.</p></li>
              <li><h3>Uw eigen plannen</h3><p>Drie vragen over timing en uw rol na een overdracht. Ze tellen niet mee in de score, maar bepalen welke koper past.</p></li>
            </ol>
          </div>
          <div>
            <h2>Wat u krijgt</h2>
            <ul className="mv-vinklijst" style={{ marginTop: 24 }}>
              <li>Een score per pijler en per domein, op basis van de methode van <i>The Sellable Company</i>.</li>
              <li>Uw zwakste domein, dat voor een koper en een bank zwaarder weegt dan het gemiddelde.</li>
              <li>De knock-outs die een verkoop of financiering kunnen tegenhouden.</li>
              <li>Drie prioriteiten, met per domein de werkpunten die u kunt aanpakken.</li>
              <li>Een uitgebreid rapport dat u als PDF kunt bewaren.</li>
            </ul>
            <div className="mv-card" style={{ marginTop: 24 }}>
              <h3>Wat we op het einde vragen</h3>
              <p>Uw naam en e-mailadres, en optioneel uw telefoonnummer. Uw rapport verschijnt meteen daarna op het scherm. Een inschrijving op de nieuwsbrief is een aparte, vrijblijvende keuze.</p>
              <p className="mv-klein" style={{ marginBottom: 0 }}>
                Uw antwoorden blijven in uw browser tot u het rapport opvraagt. Sluit u het venster eerder, dan begint u opnieuw. De scan geeft geen
                waarde in euro: daarvoor zijn cijfers en documenten nodig.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-smal">
          <h2>Wat de scan wel en niet is</h2>
          <p>
            De scan is een zelfevaluatie: u beoordeelt uw eigen bedrijf, en de uitkomst is zo goed als uw antwoorden. Gebruik ze om prioriteiten te
            kiezen, niet als oordeel. Een koper zal elk antwoord willen zien bewezen met een document.
          </p>
          <p>
            Wilt u weten of uw antwoorden standhouden? In een <a href="/validatiescan/">validatiescan</a> toetsen we alle 107 werkpunten aan uw
            cijfers en documenten.
          </p>
        </div>
      </section>

      <SlotCta titel="Klaar om te beginnen?" />
    </>
  );
}
