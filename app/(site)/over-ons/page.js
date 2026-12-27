import { SlotCta } from "@/src/site/onderdelen";
import { BEDRIJF, MASTER_MA } from "@/src/site/data";

export const metadata = {
  title: "Over ons: wie zit achter MASTER VALUE?",
  description: "MASTER VALUE is opgericht door Ruben De Ruyck, M&A-adviseur en auteur van The Sellable Company en Slimme Startup door Overname.",
  alternates: { canonical: "/over-ons/" },
};

export default function OverOns() {
  return (
    <>
      <section className="mv-wrap mv-sectie">
        <span className="mv-note">Over ons</span>
        <h1>Wie zit achter MASTER VALUE?</h1>
        <p className="mv-lead">
          MASTER VALUE helpt eigenaars van kmo’s om hun bedrijf minder afhankelijk van zichzelf te maken: financierbaar, verkoopbaar en overdraagbaar.
          Niet alleen voor een verkoop, maar ook voor een financiering, een opvolging, of gewoon voor de eigenaar zelf.
        </p>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap mv-auteur">
          <div className="mv-portret" aria-hidden="true">RDR</div>
          <div>
            <h2>Ruben De Ruyck</h2>
            <p>
              Ruben is M&amp;A-adviseur en ondernemer. Hij begeleidt eigenaars van Belgische kmo’s bij waardering, deal structuring, overname en verkoop,
              en is Managing Director Corporate Services bij Master Advocaten in Roeselare.
            </p>
            <p>
              Hij schreef <i>Slimme Startup door Overname</i> voor wie een bedrijf wil kopen. Met <a href="/the-sellable-company/"><i>The Sellable Company</i></a>{" "}
              schreef hij het boek voor de andere kant van de tafel: de eigenaar die op een dag zal verkopen, opvolgen of financieren.
            </p>
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2>Waar de methode vandaan komt</h2>
            <p>
              De methode groeide uit de dossiers zelf. Telkens opnieuw zag Ruben hoe biedingen zakten om dezelfde redenen: een eigenaar die alles zelf
              beslist, een grote klant zonder contract, cijfers die niet aansloten. Niet omdat het bedrijf slecht was, maar omdat een koper het niet
              kon controleren.
            </p>
            <p>
              Die redenen zijn samengebracht in twaalf domeinen en 107 werkpunten. Ze vormen de ruggengraat van het boek, de scans en de begeleiding.
            </p>
          </div>
          <div className="mv-card">
            <h3>MASTER VALUE en MASTER M&amp;A</h3>
            <p>
              MASTER VALUE werkt aan de waarde van uw bedrijf, meestal enkele jaren vóór een eventuele transactie. Voor een waardering, een concreet bod
              of een verkoopmandaat kunt u terecht bij <a href={MASTER_MA.site}>MASTER M&amp;A</a>.
            </p>
            <p className="mv-klein" style={{ marginBottom: 0 }}>
              MASTER VALUE is een merk van {BEDRIJF.naam}, {BEDRIJF.adres}, {BEDRIJF.postcode} · {BEDRIJF.kbo}.
            </p>
          </div>
        </div>
      </section>

      <SlotCta titel="Bespreek één vraag vertrouwelijk" tekst="Een kennismaking van 30 minuten is gratis. We spreken samen een moment af." knop={{ href: "/contact/", tekst: "Neem contact op" }} />
    </>
  );
}
