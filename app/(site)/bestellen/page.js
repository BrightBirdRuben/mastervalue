import BestelFormulier from "@/src/site/BestelFormulier";

export const metadata = { title: "Bestel Value Scan Compleet", robots: { index: false }, alternates: { canonical: "/bestellen/" } };

export default function Bestellen() {
  return (
    <section className="mv-wrap mv-sectie">
      <div className="mv-grid mv-grid-2" style={{ alignItems: "start", gap: 48 }}>
        <div>
          <span className="mv-note">Bestellen</span>
          <h1>Bestel Value Scan Compleet</h1>
          <p className="mv-lead">Alle 107 werkpunten, het volledige boek en een jaar toegang tot uw eigen dossier, voor € 495 excl. btw. Vul uw gegevens in; na de betaling krijgt u per e-mail uw persoonlijke toegang.</p>
          <div className="mv-card" style={{ marginTop: 24 }}>
            <h3>Wat er daarna gebeurt</h3>
            <ol className="mv-stappen" style={{ marginTop: 16 }}>
              <li><h3>Betaling</h3><p>U ontvangt de betaalgegevens per e-mail. De factuur volgt.</p></li>
              <li><h3>Uw toegang</h3><p>U krijgt een persoonlijke link naar uw dossier met de volledige scan en het volledige boek. De toegang loopt een jaar.</p></li>
              <li><h3>Later naar Expert?</h3><p>Kiest u binnen het jaar voor Value Scan Expert, dan worden de € 495 verrekend.</p></li>
            </ol>
          </div>
          <p className="mv-klein" style={{ marginTop: 16 }}>
            Online bestellen kan voorlopig voor ondernemingen met een Belgisch btw-nummer. Bent u gevestigd in een ander EU-land? Mail ons op{" "}
            <a href="mailto:deruyck@masterma.be">deruyck@masterma.be</a>; u ontvangt een factuur met verlegde btw.
          </p>
          <p className="mv-klein">Liever begeleid door een expert? <a href="/value-scan/#expert">Value Scan Expert</a> start met een <a href="/contact/?vraag=expert">kennismaking</a>.</p>
        </div>
        <BestelFormulier />
      </div>
    </section>
  );
}
