import CookieKnop from "@/src/site/CookieKnop";
import { GELDIGE_ID } from "@/src/site/meet";

export const metadata = { title: "Cookieverklaring", alternates: { canonical: "/cookies/" } };

export default function Cookies() {
  const meting = GELDIGE_ID.test(String(process.env.GA_ID || "").trim());
  return (
    <section className="mv-wrap mv-sectie mv-tekst">
      <span className="mv-note">Laatst bijgewerkt op 28 december 2026</span>
      <h1>Cookieverklaring</h1>
      <p className="mv-lead">
        www.mastervalue.be plaatst geen advertentiecookies. Bezoekersstatistieken gebruiken we alleen als u daar zelf voor kiest.
      </p>

      <h2>Strikt noodzakelijk, zonder toestemming</h2>
      <ul>
        <li><b>mv_klant</b>: houdt u 30 dagen aangemeld in Mijn Value Scan, nadat u zich aanmeldde met de link in uw mail.</li>
        <li><b>mv_beheer</b>: houdt de beheerder van de website 12 uur aangemeld in het beheer.</li>
        <li>
          <b>Lokale opslag in uw browser</b>: de gratis scan bewaart uw voornaam, zodat het uitgebreide rapport uw naam kan tonen, en de website onthoudt
          uw cookiekeuze (sleutel <i>cookiekeuze</i>, zes maanden). Die gegevens verlaten uw toestel niet via deze opslag.
        </li>
      </ul>
      <p>De lettertypes worden vanaf onze eigen server geladen, niet van een externe dienst.</p>

      <h2>Bezoekersstatistieken, alleen met uw toestemming</h2>
      <p>
        Als u op <b>Aanvaarden</b> klikt, gebruiken we Google Analytics (Google Ireland Ltd.) om te tellen welke openbare pagina's bezocht worden en hoe vaak
        een scan wordt afgerond, een boek wordt aangevraagd, een contactformulier wordt verstuurd of een bestelling wordt geplaatst. Google plaatst dan de
        cookies <b>_ga</b> en <b>_ga_&lt;id&gt;</b>, die zes maanden bewaard worden.
      </p>
      <ul>
        <li>We meten nooit in uw persoonlijke ruimte, in de rapporten, in het beheer of op pagina's met een persoonlijke code in het adres.</li>
        <li>Uw antwoorden, scores, naam en e-mailadres gaan nooit naar Google.</li>
        <li>Advertentiefuncties en Google Signals staan uit; uw gegevens worden niet gebruikt voor advertenties.</li>
      </ul>
      <p>
        Klikt u op <b>Weigeren</b>, dan laden we Google Analytics niet. Uw keuze geldt zes maanden; daarna vragen we het opnieuw. U kunt ze altijd wijzigen
        {meting ? <>: <CookieKnop />.</> : " via de knop onderaan elke pagina."} Trekt u uw toestemming in, dan wissen we de cookies van Google Analytics.
      </p>

      <p>Meer over hoe we met gegevens omgaan, leest u in de <a href="/privacy/">privacyverklaring</a>.</p>
    </section>
  );
}
