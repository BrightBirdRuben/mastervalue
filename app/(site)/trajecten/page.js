import { SlotCta } from "@/src/site/onderdelen";
import { FORMULES } from "@/src/site/data";

export const metadata = {
  title: "Begeleiding: van verbeterpunt naar aantoonbaar resultaat",
  description:
    "MASTER VALUE-trajecten: Basis, Plus en Intensief, met vier, zes of acht domeinen tegelijk. Elk kwartaal een nieuwe meting, met één vast aanspreekpunt.",
  alternates: { canonical: "/trajecten/" },
};

export default function Trajecten() {
  return (
    <>
      <section className="mv-wrap mv-sectie">
        <span className="mv-note">Begeleiding</span>
        <h1>Van verbeterpunt naar aantoonbaar resultaat</h1>
        <p className="mv-lead">
          Een actieplan beschrijft wat u wilt doen. Een koper en een bank willen zien wat u gedaan hebt. In een traject voeren we de werkpunten samen
          met u en uw team uit, en meten we elk kwartaal opnieuw.
        </p>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap">
          <h2>Drie formules</h2>
          <p className="mv-intro">
            De twaalf domeinen blijven het kader. De formule bepaalt aan hoeveel domeinen we tegelijk werken. Is een domein op orde, dan schuift het
            volgende door.
          </p>
          <div className="mv-grid mv-grid-3" style={{ marginTop: 26 }}>
            {FORMULES.map((f) => (
              <div className={`mv-card${f.naam === "Plus" ? " mv-uitgelicht" : ""}`} key={f.naam}>
                <span className="mv-note">{f.domeinen} domeinen tegelijk</span>
                <h3>{f.naam}</h3>
                <p className="mv-prijs">{f.prijs} <small>per maand, excl. btw</small></p>
                <p>{f.voor}</p>
              </div>
            ))}
          </div>
          <p className="mv-klein" style={{ marginTop: 18 }}>
            Welke formule past en met welke domeinen we starten, volgt uit <a href="/value-scan/#expert">Value Scan Expert</a>. Looptijd, facturatie en wat
            inbegrepen is, leggen we vast in het voorstel.
          </p>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start" }}>
          <div>
            <h2>Het eerste kwartaal</h2>
            <ol className="mv-stappen" style={{ marginTop: 24 }}>
              <li><h3>Nulmeting</h3><p>We vertrekken van het gevalideerde rapport en leggen per gekozen domein vast wat “klaar” betekent.</p></li>
              <li><h3>Werkoverleg</h3><p>Elk werkpunt krijgt een projecteigenaar in uw team, een deadline en het bewijsstuk dat we willen zien.</p></li>
              <li><h3>Opvolging</h3><p>We volgen maximaal drie kerncijfers op, zodat vooruitgang zichtbaar wordt in uw eigen rapportering.</p></li>
              <li><h3>Kwartaalbesluit</h3><p>Nieuwe meting, bespreking van wat klaar is, en keuze van de volgende stappen.</p></li>
            </ol>
          </div>
          <div>
            <h2>Wie doet wat?</h2>
            <div className="mv-card" style={{ marginTop: 24 }}>
              <h3>Ruben De Ruyck</h3>
              <p>Bespreekt met u de doelstelling, bewaakt de methode en de relatie, en is uw vaste aanspreekpunt.</p>
              <h3>Uw interne verantwoordelijke</h3>
              <p>Iemand uit uw team die de acties trekt. Zo blijft de kennis in het bedrijf, en niet bij ons.</p>
              <h3>Specialisten waar nodig</h3>
              <p style={{ marginBottom: 0 }}>
                Voor juridische, fiscale en financiële werkpunten werken we met advocaten, fiscalisten en revisoren. Uw eigen accountant blijft
                betrokken; u beslist zelf welke adviseurs meewerken.
              </p>
            </div>
          </div>
        </div>
      </section>

      <SlotCta titel="Welk traject past bij uw bedrijf?" tekst="Een kort gesprek volstaat om te bepalen of Value Scan Expert of een traject de juiste volgende stap is." knop={{ href: "/contact/?vraag=traject", tekst: "Bespreek een traject" }} tweede={{ href: "/value-scan/", tekst: "Eerst de Value Scan" }} />
    </>
  );
}
