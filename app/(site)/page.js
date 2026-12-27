import { Fragment, SlotCta } from "@/src/site/onderdelen";
import { PIJLERS, MASTER_MA } from "@/src/site/data";

export const metadata = {
  title: { absolute: "Bedrijfswaarde verhogen en uw kmo verkoopklaar maken | MASTER VALUE" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <section className="mv-wrap mv-hero">
        <div>
          <span className="mv-note">The Sellable Company · Self Value Scan</span>
          <h1>Hoe sterk is uw onderneming zonder u?</h1>
          <p className="mv-lead">
            Uw klanten kennen u. Uw medewerkers rekenen op u. Maar wat gebeurt er met offertes, planning en belangrijke beslissingen als u een
            maand weg bent? Ontdek waar uw onderneming al zelfstandig draait, en welke drie verbeteringen eerst aandacht verdienen.
          </p>
          <div className="mv-acties">
            <a className="mv-btn" href="/scan/">Start de gratis Self Value Scan</a>
            <a className="mv-link" href="/voorbeeldrapport/">Bekijk een voorbeeldrapport</a>
          </div>
          <p className="mv-onder-knop">Circa 12 minuten · 12 domeinen · geen verkoopverplichting</p>
        </div>
        <Fragment />
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap">
          <span className="mv-note">Waarom eigenaars starten</span>
          <h2>Drie vragen, één vertrekpunt</h2>
          <div className="mv-grid mv-grid-3" style={{ marginTop: 28 }}>
            <a className="mv-card mv-kaart-link" href="/scan/">
              <h3>“Ik wil vier weken weg kunnen zonder elke dag te bellen.”</h3>
              <p>U wilt uw bedrijf houden, maar minder afhankelijk zijn. De scan toont welke beslissingen, klanten en kennis nog bij u liggen.</p>
              <span className="mv-link">Onderzoek de afhankelijkheid</span>
            </a>
            <a className="mv-card mv-kaart-link" href="/methode/#financierbaarheid">
              <h3>“Mijn omzet groeit, maar mijn bank vraagt meer zekerheid.”</h3>
              <p>Een bank kijkt met dezelfde ogen als een koper: voorspelbare winst, cash die klopt, cijfers die u kunt uitleggen.</p>
              <span className="mv-link">Wat uw bank wil begrijpen</span>
            </a>
            <a className="mv-card mv-kaart-link" href="/validatiescan/">
              <h3>“Zou een koper over enkele jaren mijn prijs aanvaarden?”</h3>
              <p>Een koper betaalt voor wat hij kan controleren. Laat zien welke resultaten aantoonbaar zijn, en welke risico’s hij zal onderzoeken.</p>
              <span className="mv-link">Laat uw antwoorden toetsen</span>
            </a>
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-wrap">
          <span className="mv-note">De methode</span>
          <h2>Vier pijlers, twaalf domeinen</h2>
          <p className="mv-intro">
            Een koper en een bank stellen dezelfde vier vragen. Elke pijler bundelt de domeinen die een koper in een due diligence onderzoekt.
          </p>
          <div className="mv-grid mv-grid-4" style={{ marginTop: 28 }}>
            {PIJLERS.map((p) => (
              <div className="mv-card mv-pijler" key={p.naam}>
                <h3>{p.naam}</h3>
                <p>{p.vraag}</p>
                <p className="mv-klein">Domeinen {p.domeinen.join(", ")}</p>
              </div>
            ))}
          </div>
          <div className="mv-acties"><a className="mv-link" href="/methode/">Bekijk de twaalf domeinen</a></div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap mv-hero" style={{ padding: 0 }}>
          <div>
            <span className="mv-note">Een denkvoorbeeld</span>
            <p className="mv-quote">
              “Van de tien grootste klanten belden er acht rechtstreeks naar de eigenaar.”
            </p>
          </div>
          <div>
            <p>
              De onderneming wijst voor elk van die klanten een tweede vaste contactpersoon aan. De eigenaar neemt die persoon mee naar het
              volgende gesprek en stelt hem voor. Na drie maanden meet ze hoeveel hernieuwingen en bestellingen zelfstandig afgehandeld worden.
            </p>
            <p className="mv-klein">Dit is een illustratie van een werkpunt uit domein 4, geen gerealiseerd klantresultaat.</p>
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-wrap">
          <span className="mv-note">Hoe ver wilt u gaan?</span>
          <h2>Zelf invullen, laten toetsen of begeleid uitvoeren</h2>
          <div className="mv-grid mv-grid-3" style={{ marginTop: 28 }}>
            <div className="mv-card">
              <span className="mv-note">Gratis</span>
              <h3>Self Value Scan</h3>
              <p>24 vragen over twaalf domeinen. U ziet meteen uw score per domein, de punten waarop een koper kan afhaken en drie prioriteiten.</p>
              <a className="mv-link" href="/gratis-scan/">Over de gratis scan</a>
            </div>
            <div className="mv-card">
              <span className="mv-note">Vanaf € 1.500 excl. btw</span>
              <h3>Validatiescan</h3>
              <p>Alle 107 werkpunten, getoetst aan uw cijfers en documenten. U krijgt een gevalideerd rapport, het kopertype dat past en een voorstel van aanpak.</p>
              <a className="mv-link" href="/validatiescan/">Over de validatie</a>
            </div>
            <div className="mv-card">
              <span className="mv-note">Vanaf € 1.500 per maand</span>
              <h3>Begeleiding</h3>
              <p>Een traject waarin we de werkpunten samen met u en uw team uitvoeren, met elk kwartaal een nieuwe meting.</p>
              <a className="mv-link" href="/trajecten/">Over de trajecten</a>
            </div>
          </div>
          <p className="mv-klein" style={{ marginTop: 20 }}>
            De scans geven geen waarde in euro. Voor een waardering of een concreet bod kunt u terecht bij{" "}
            <a href={MASTER_MA.waarde}>MASTER M&amp;A</a>.
          </p>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap mv-boek">
          <a href="/the-sellable-company/"><img className="mv-omslag" src="/boek-omslag.jpg" alt="Omslag van The Sellable Company — De essentie" width="736" height="1084" /></a>
          <div>
            <span className="mv-note">Het boek · gratis</span>
            <h2>The Sellable Company — De essentie</h2>
            <p className="mv-lead">
              Van ondernemer naar onderneming. Hoe u uw bedrijf financierbaar, verkoopbaar en overdraagbaar maakt, uitgelegd aan de hand van de
              twaalf domeinen die een koper onderzoekt.
            </p>
            <p>Ruben De Ruyck schreef de methode achter de scan uit in een boek. De verkorte versie krijgt u gratis, na bevestiging van uw e-mailadres.</p>
            <div className="mv-acties"><a className="mv-btn" href="/the-sellable-company/">Ontvang De essentie</a></div>
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-smal mv-midden">
          <p className="mv-quote">“U hoeft uw bedrijf niet te willen verkopen om er vandaag aan te werken.”</p>
          <p className="mv-intro" style={{ marginTop: 18 }}>
            Een bedrijf dat zonder de eigenaar draait, is waardevoller, makkelijker te financieren en aangenamer om te leiden. Ook als u nooit verkoopt.
          </p>
          <div className="mv-acties" style={{ justifyContent: "center" }}>
            <a className="mv-btn mv-btn-licht" href="/contact/">Bespreek mijn situatie</a>
            <a className="mv-link" href={MASTER_MA.bod}>Ontving u al een concreet bod?</a>
          </div>
        </div>
      </section>

      <SlotCta />
    </>
  );
}
