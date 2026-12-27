import { Balk, SlotCta } from "@/src/site/onderdelen";

export const metadata = {
  title: "Voorbeeldrapport: wat leert u uit de scan?",
  description: "Bekijk een volledig uitgewerkt rapport van de Value Scan Essentie voor een fictief productiebedrijf: totaalscore, zwakste domein, knock-outs en eerste acties.",
  alternates: { canonical: "/voorbeeldrapport/" },
};

export default function Voorbeeldrapport() {
  return (
    <>
      <section className="mv-wrap mv-hero">
        <div>
          <span className="mv-note">Voorbeeldrapport</span>
          <h1>Wat leert u uit de scan?</h1>
          <p className="mv-lead">
            Zo ziet het rapport eruit voor een fictief productiebedrijf met 25 tot 49 medewerkers en een omzet tussen 5 en 10 miljoen euro. De eigenaar
            wil over twee tot vijf jaar verkopen, met een korte overgang.
          </p>
          <div className="mv-acties">
            <a className="mv-btn" href="/scan/voorbeeld/">Open het volledige voorbeeldrapport</a>
            <a className="mv-link" href="/scan/">Doe zelf de scan</a>
          </div>
          <p className="mv-onder-knop">Alle gegevens zijn verzonnen. Het rapport opent in de scanomgeving.</p>
        </div>
        <div className="mv-card mv-fragment">
          <span className="mv-voorbeeldlabel">Fictief bedrijf</span>
          <h3 style={{ marginTop: 14 }}>Wat het rapport toont</h3>
          <Balk label="Operations en leveranciers" pct={75} />
          <Balk label="Klanten en omzetkwaliteit" pct={25} />
          <Balk label="Eigenaarsafhankelijkheid" pct={0} />
          <div className="mv-signaal"><b>Knock-out.</b> Geen leidinggevende naast de eigenaar die zelfstandig beslist.</div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap">
          <h2>Hoe u het rapport leest</h2>
          <div className="mv-grid mv-grid-4" style={{ marginTop: 24 }}>
            <div className="mv-card"><span className="mv-nummer">1</span><h3>Eerst de signalen</h3><p>Knock-outs en het zwakste domein staan bovenaan, vóór de totaalscore. Daar haakt een koper het eerst af.</p></div>
            <div className="mv-card"><span className="mv-nummer">2</span><h3>Dan de score</h3><p>Per pijler en per domein, met de vraag die een koper bij dat domein stelt.</p></div>
            <div className="mv-card"><span className="mv-nummer">3</span><h3>Drie prioriteiten</h3><p>Waarmee u begint, waarom, en welk bewijs een koper later wil zien.</p></div>
            <div className="mv-card"><span className="mv-nummer">4</span><h3>Uw plannen</h3><p>Welk kopertype past bij uw timing en uw rol na de verkoop.</p></div>
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-smal">
          <h2>Essentie, Compleet of Expert?</h2>
          <p>
            Dit rapport is gebaseerd op de antwoorden van de ondernemer zelf. Een eigenaar die zegt dat zijn team zelfstandig offertes goedkeurt,
            scoort daar goed. Dit rapport steunt op 24 van de 107 werkpunten. <a href="/value-scan/#compleet">Value Scan Compleet</a> onderzoekt ze
            alle 107; in <a href="/value-scan/#expert">Value Scan Expert</a> kijkt een expert na wie de laatste offertes effectief goedkeurde. Pas dan weet
            u wat een koper zal vaststellen.
          </p>
        </div>
      </section>

      <SlotCta titel="Hoe ziet uw eigen rapport eruit?" />
    </>
  );
}
