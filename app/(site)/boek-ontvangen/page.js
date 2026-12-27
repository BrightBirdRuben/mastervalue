import Download from "./Download";
export const metadata = { title: "Uw exemplaar van De essentie", robots: { index: false, follow: false } };
export default function BoekOntvangen() {
  return (
    <section className="mv-smal mv-sectie">
      <span className="mv-note">Bevestigd</span>
      <h1>Uw exemplaar van The Sellable Company</h1>
      <Download />
      <hr />
      <h2>Begin hier</h2>
      <p>
        Lees eerst hoofdstuk 2, <i>Door de ogen van de koper</i>. Stel u daarna de vraag welke beslissingen vandaag uitsluitend door u genomen worden, en leg
        uw antwoorden naast die van uw medewerkers.
      </p>
      <p>Wilt u weten waar uw eigen bedrijf staat op de twaalf domeinen uit het boek?</p>
      <div className="mv-acties"><a className="mv-btn" href="/scan/">Doe de gratis Self Value Scan</a></div>
    </section>
  );
}
