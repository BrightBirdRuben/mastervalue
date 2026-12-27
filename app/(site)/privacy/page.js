import { BEDRIJF } from "@/src/site/data";

export const metadata = { title: "Privacyverklaring", alternates: { canonical: "/privacy/" } };

export default function Privacy() {
  return (
    <section className="mv-wrap mv-sectie mv-tekst">
      <span className="mv-note">Laatst bijgewerkt op 27 december 2026</span>
      <h1>Privacyverklaring</h1>
      <p className="mv-lead">We vragen zo weinig mogelijk gegevens, gebruiken ze alleen waarvoor u ze gaf, en verkopen ze nooit.</p>

      <h2>Wie is verantwoordelijk?</h2>
      <p>
        MASTER VALUE is een merk van {BEDRIJF.naam}, {BEDRIJF.adres}, {BEDRIJF.postcode}, {BEDRIJF.land}, ondernemingsnummer {BEDRIJF.kbo}.
        {BEDRIJF.naam} is verantwoordelijk voor de verwerking van uw persoonsgegevens via www.mastervalue.be. Vragen over privacy stuurt u naar{" "}
        <a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a>.
      </p>

      <h2>Welke gegevens, waarvoor en hoelang</h2>
      <h3>De gratis Self Value Scan</h3>
      <p>
        Tijdens de scan blijven uw antwoorden in uw browser. Pas als u het rapport opvraagt, ontvangen wij uw naam, e-mailadres, optioneel uw
        telefoonnummer, uw antwoorden en de samenvatting van uw resultaat. We vragen niet naar de naam van uw bedrijf. We gebruiken deze gegevens om u het
        rapport te tonen en om contact met u op te nemen over de resultaten. Rechtsgrond: uw toestemming. We bewaren ze tot drie jaar na ons laatste
        contact, tenzij u eerder vraagt ze te wissen.
      </p>
      <h3>Het boek De essentie</h3>
      <p>
        Uw voornaam en e-mailadres gebruiken we om uw adres te bevestigen en u het boek te bezorgen. Rechtsgrond: uw verzoek. We bewaren ze tot drie jaar
        na de aanvraag. Een boekaanvraag is geen inschrijving op de nieuwsbrief.
      </p>
      <h3>De nieuwsbrief</h3>
      <p>
        Alleen als u dat uitdrukkelijk aanvinkt en daarna bevestigt via de link in onze mail, ontvangt u praktische inzichten van MASTER VALUE. Rechtsgrond:
        uw toestemming. Elke mail bevat een afmeldlink. Na afmelding bewaren we alleen uw adres op een afmeldlijst, zodat we u niet opnieuw mailen.
      </p>
      <h3>Het contactformulier</h3>
      <p>
        Uw naam, contactgegevens, voorkeuren en toelichting gebruiken we om op uw vraag te antwoorden en eventueel een voorstel te maken. Rechtsgrond: het
        nemen van stappen op uw verzoek vóór een overeenkomst. We bewaren ze tot twee jaar na ons laatste contact, of langer als er een opdracht volgt.
      </p>

      <h2>Wie verwerkt gegevens voor ons?</h2>
      <ul>
        <li><b>Vercel</b> host de website.</li>
        <li><b>Brevo</b> (Sendinblue SAS, Frankrijk) bewaart contacten van de scan, het boek en de nieuwsbrief en verstuurt de mails.</li>
        <li><b>Formspree</b> verwerkt het contactformulier en bezorgt het bij ons.</li>
      </ul>
      <p>
        Met deze dienstverleners gelden verwerkersafspraken. Waar gegevens buiten de Europese Economische Ruimte kunnen worden verwerkt, gebeurt dat op basis
        van de waarborgen van de AVG, zoals het EU-VS-gegevensprivacykader of de standaardcontractbepalingen. We delen uw gegevens niet met andere partijen,
        ook niet met MASTER M&amp;A of uw adviseurs, tenzij u ons dat vraagt.
      </p>

      <h2>Uw rechten</h2>
      <p>
        U kunt uw gegevens inkijken, laten verbeteren of wissen, de verwerking beperken, uw gegevens meenemen en u verzetten tegen de verwerking. Een
        toestemming kunt u altijd intrekken. Mail daarvoor naar <a href={`mailto:${BEDRIJF.email}`}>{BEDRIJF.email}</a>; we antwoorden binnen een maand.
        Bent u niet tevreden, dan kunt u klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000 Brussel,{" "}
        <a href="https://www.gegevensbeschermingsautoriteit.be">www.gegevensbeschermingsautoriteit.be</a>.
      </p>

      <h2>Beveiliging</h2>
      <p>
        Bevestigings- en downloadlinks zijn versleuteld en vervallen na zeven of dertig dagen. Persoonsgegevens komen nooit leesbaar in een webadres
        terecht. De website gebruikt geen advertentie- of meetcookies; zie de <a href="/cookies/">cookieverklaring</a>.
      </p>
    </section>
  );
}
