import BoekFormulier from "@/src/site/BoekFormulier";

export const metadata = {
  title: "The Sellable Company — De essentie: van ondernemer naar onderneming",
  description:
    "Het boek van Ruben De Ruyck over financierbare, verkoopbare en overdraagbare bedrijven. Ontvang De essentie gratis, met de twaalf domeinen die een koper onderzoekt.",
  alternates: { canonical: "/the-sellable-company/" },
  openGraph: { images: ["/boek-omslag.jpg"] },
};

const INHOUD = [
  ["Deel I", "Van ondernemer naar onderneming", "Waarom wat uw bedrijf groot maakte, het vaak onverkoopbaar maakt. Hoe een koper kijkt, wat de Value Gap is, en hoe u meet waar u staat."],
  ["Deel II", "De twaalf domeinen", "Per domein de vraag van de koper, wat hij onderzoekt en welk bewijs hij wil zien. De kern van de methode."],
  ["Deel III", "Wanneer het misloopt", "De signalen dat een eigenaarsbedrijf in de problemen raakt, en wat u dan kunt doen."],
  ["Deel IV", "Het pad naar een verkoop", "Van het juiste moment tot na de closing, in vogelvlucht."],
];

export default function Boek() {
  return (
    <>
      <section className="mv-wrap mv-sectie">
        <div className="mv-boek">
          <img className="mv-omslag" src="/boek-omslag.jpg" alt="Omslag van The Sellable Company — De essentie, door Ruben De Ruyck" width="736" height="1084" />
          <div>
            <span className="mv-note">Het boek · Ruben De Ruyck</span>
            <h1>Van ondernemer naar onderneming</h1>
            <p className="mv-lead">
              <i>The Sellable Company</i> gaat over één vraag: hoe maakt u uw bedrijf financierbaar, verkoopbaar en overdraagbaar? De essentie bevat
              de volledige methode in verkorte vorm, met de twaalf domeinen die een koper onderzoekt.
            </p>
            <div style={{ maxWidth: 520, marginTop: 28 }}><BoekFormulier /></div>
          </div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-wrap">
          <h2>Wat erin staat</h2>
          <div className="mv-grid mv-grid-4" style={{ marginTop: 24 }}>
            {INHOUD.map(([deel, titel, tekst]) => (
              <div className="mv-card" key={deel}>
                <span className="mv-note">{deel}</span>
                <h3>{titel}</h3>
                <p>{tekst}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mv-sectie">
        <div className="mv-wrap mv-grid mv-grid-2" style={{ alignItems: "start" }}>
          <div>
            <span className="mv-note">Probeer het meteen</span>
            <h2>Wie beslist als u er niet bent?</h2>
            <p>
              Noteer deze week telkens wanneer iemand op uw akkoord wacht: een korting, een offerte, een betaling, een planning. Kies vrijdag één
              beslissing die iemand anders kan nemen. Welke grenzen moeten daarvoor duidelijk zijn?
            </p>
            <p>
              Leg uw lijst daarna naast die van uw medewerkers. Zij weten vaak beter dan u waar ze op u wachten. Dat is het begin van domein 4,
              eigenaarsafhankelijkheid.
            </p>
          </div>
          <div className="mv-card">
            <h3>De essentie en het volledige werkboek</h3>
            <p>
              <b>De essentie</b> is de verkorte versie: de methode, de twaalf domeinen en de kern van wat een koper onderzoekt. U ontvangt ze gratis.
            </p>
            <p style={{ marginBottom: 0 }}>
              <b>Het volledige werkboek</b> werkt elk van de 107 werkpunten uit, met aanpak, valkuilen en bewijsstukken. U krijgt het bij
              <a href="/value-scan/#compleet"> Value Scan Compleet</a> en <a href="/value-scan/#expert">Value Scan Expert</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="mv-sectie mv-vlak">
        <div className="mv-smal">
          <span className="mv-note">Over de auteur</span>
          <h2>Ruben De Ruyck</h2>
          <p>
            Ruben begeleidt al jaren eigenaars van Belgische kmo’s bij waardering, overname en verkoop. Na <i>Slimme Startup door Overname</i>, geschreven
            voor wie een bedrijf koopt, schreef hij met <i>The Sellable Company</i> het boek voor de andere kant van de tafel: de eigenaar.
          </p>
          <a className="mv-link" href="/over-ons/">Meer over ons</a>
        </div>
      </section>
    </>
  );
}
