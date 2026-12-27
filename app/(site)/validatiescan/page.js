import { SlotCta } from "@/src/site/onderdelen";
import { MASTER_MA } from "@/src/site/data";

export const metadata = {
  title: "Validatiescan: welke antwoorden kunt u staven?",
  description:
    "In de validatiescan toetst MASTER VALUE alle 107 werkpunten aan uw cijfers en documenten. U krijgt een gevalideerd rapport, het kopertype dat past en een voorstel van aanpak. Vanaf € 1.500.",
  alternates: { canonical: "/validatiescan/" },
};

export default function Validatiescan() {
  return (
    <>
      <section className="mv-wrap mv-hero">
        <div>
          <span className="mv-note">Validatiescan · vanaf € 1.500 excl. btw</span>
          <h1>Welke antwoorden kunt u staven?</h1>
          <p className="mv-lead">
            Een koper gelooft geen antwoorden, hij controleert documenten. In de validatiescan doen we dat vóór hij het doet: we toetsen uw bedrijf
            op alle 107 werkpunten, met uw cijfers en uw stukken.
          </p>
          <div className="mv-acties">
            <a className="mv-btn" href="/contact/?vraag=validatie">Vraag een voorstel voor validatie</a>
            <a className="mv-link" href="/voorbeeldrapport/">Bekijk eerst het gratis rapport</a>
          </div>
        </div>
        <div className="mv-card">
          <span className="mv-voorbeeldlabel">Een voorbeeld</span>
          <p style={{ marginTop: 14 }}>
            Een ondernemer antwoordt in de zelfscan dat zijn team autonoom offertes opmaakt. In de validatie bekijken we een steekproef van de laatste
            offertes: wie keurde ze goed, welke uitzonderingen waren er, en binnen welke grenzen.
          </p>
          <p style={{ marginBottom: 0 }}>
            Blijkt dat de eigenaar toch elke offerte boven 10.000 euro aftekende, dan verschuift de score. We leggen uit waarom, en stellen één concrete
            actie voor.
          </p>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2>Hoe het verloopt</h2>
            <ol className="mv-stappen" style={{ marginTop: 24 }}>
              <li><h3>Kennismaking</h3><p>Een gesprek van 30 minuten over uw vraag: verkoop, financiering, opvolging of minder afhankelijkheid. Daarna een voorstel op maat.</p></li>
              <li><h3>Uw persoonlijke scan</h3><p>U krijgt een persoonlijke link naar de volledige scan met 107 werkpunten. U vult in wanneer het u past; uw antwoorden worden tussentijds bewaard.</p></li>
              <li><h3>Toetsing</h3><p>Wij vergelijken per werkpunt uw antwoord met het bewijs, en kiezen het kopertype dat bij uw plannen past.</p></li>
              <li><h3>Bespreking en rapport</h3><p>We bespreken de verschillen en geven het gevalideerde rapport vrij. Zelfbeoordeling en ons oordeel blijven zichtbaar gescheiden.</p></li>
            </ol>
          </div>
          <div>
            <h2>Wat u krijgt</h2>
            <ul className="mv-vinklijst" style={{ marginTop: 24 }}>
              <li>Een gevalideerde score op alle 107 werkpunten in twaalf domeinen.</li>
              <li>De open knock-outs, met wat er nodig is om ze te sluiten.</li>
              <li>Het kopertype dat past bij uw timing en uw rol, met de domeinen die voor die koper het zwaarst wegen.</li>
              <li>Een voorstel van aanpak: welke domeinen eerst, en welke formule van begeleiding past.</li>
            </ul>
            <div className="mv-card" style={{ marginTop: 24 }}>
              <h3>Wat het niet is</h3>
              <p style={{ marginBottom: 0 }}>
                De validatiescan is geen bedrijfswaardering in euro en geen due diligence voor een koper. Voor een waardering of een lopende transactie
                verwijzen we naar <a href={MASTER_MA.waarde}>MASTER M&amp;A</a>.
              </p>
            </div>
            <p className="mv-klein" style={{ marginTop: 16 }}>
              Vanaf € 1.500 excl. btw. Het voorstel vermeldt hoeveel gesprekken, bewijsstukken en correctierondes inbegrepen zijn.
            </p>
          </div>
        </div>
      </section>

      <SlotCta titel="Weten wat een koper zal vaststellen?" tekst="Vertel ons kort waar u staat. We stellen een validatie op maat voor, zonder verplichting." knop={{ href: "/contact/?vraag=validatie", tekst: "Vraag een voorstel voor validatie" }} />
    </>
  );
}
