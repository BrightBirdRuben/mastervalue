import BestelFormulier from "@/src/site/BestelFormulier";

export const metadata = { title: "Bestel de Value Scan", robots: { index: false }, alternates: { canonical: "/bestellen/" } };

export default function Bestellen() {
  return (
    <section className="mv-wrap mv-sectie">
      <div className="mv-grid mv-grid-2" style={{ alignItems: "start", gap: 48 }}>
        <div>
          <span className="mv-note">Bestellen</span>
          <h1>Bestel de Value Scan</h1>
          <p className="mv-lead">Vul uw gegevens in. Na de betaling krijgt u per e-mail uw persoonlijke toegang.</p>
          <div className="mv-card" style={{ marginTop: 24 }}>
            <h3>Wat er daarna gebeurt</h3>
            <ol className="mv-stappen" style={{ marginTop: 16 }}>
              <li><h3>Betaling</h3><p>U betaalt veilig online. De factuur volgt per e-mail.</p></li>
              <li><h3>Uw toegang</h3><p>U krijgt een persoonlijke link naar uw dossier met de volledige scan en het volledige boek. De toegang loopt een jaar.</p></li>
              <li><h3>Bij Expert</h3><p>We nemen contact op om de toetsing en het gesprek in te plannen.</p></li>
            </ol>
          </div>
          <p className="mv-klein" style={{ marginTop: 16 }}>Twijfelt u welk niveau past? <a href="/value-scan/">Vergelijk de drie niveaus</a> of <a href="/contact/?vraag=expert">stel ons uw vraag</a>.</p>
        </div>
        <BestelFormulier />
      </div>
    </section>
  );
}
