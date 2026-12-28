import { BEDRIJF } from "@/src/site/data";

export const metadata = { title: "Gebruiksvoorwaarden", alternates: { canonical: "/voorwaarden/" } };

export default function Voorwaarden() {
  return (
    <section className="mv-wrap mv-sectie mv-tekst">
      <span className="mv-note">Laatst bijgewerkt op 28 december 2026</span>
      <h1>Gebruiksvoorwaarden</h1>
      <p className="mv-lead">Deze voorwaarden gelden voor het gebruik van www.mastervalue.be, de Value Scan en het boek De essentie.</p>

      <h2>1. Wie</h2>
      <p>De website wordt uitgebaat door {BEDRIJF.naam}, {BEDRIJF.adres}, {BEDRIJF.postcode}, ondernemingsnummer {BEDRIJF.kbo} (“MASTER VALUE”).</p>

      <h2>2. De Value Scan</h2>
      <p>
        De scan is een zelfevaluatie. De uitkomst is gebaseerd op uw eigen antwoorden en op een vast rekenmodel. Ze is een indicatie om prioriteiten te
        kiezen, geen waardering, geen financieringsoordeel en geen juridisch, fiscaal of financieel advies. Een score geeft geen garantie op een
        verkoop, een financiering of een prijs.
      </p>

      <h2>3. Het boek De essentie</h2>
      <p>
        U ontvangt een persoonlijk exemplaar voor eigen gebruik. U mag het lezen, bewaren en afdrukken voor uzelf en uw onderneming. Verder verspreiden,
        publiceren, verkopen of op een andere website plaatsen is niet toegestaan zonder schriftelijke toestemming van de auteur en de uitgever. Alle
        rechten blijven bij Ruben De Ruyck en Uitgeverij MASTER Academic Press.
      </p>

      <h2>4. Intellectuele eigendom</h2>
      <p>
        De methode, teksten, vragen, rapporten en vormgeving van deze website zijn beschermd. U mag ze gebruiken voor uw eigen onderneming, niet om
        er een eigen dienst of product mee te maken.
      </p>

      <h2>5. Value Scan Compleet en Expert</h2>
      <p>
        Value Scan Compleet en Value Scan Expert zijn bestemd voor ondernemingen. Prijzen op de website zijn exclusief btw. Na betaling ontvangt u
        een persoonlijke toegang tot uw dossier, de volledige scan en het volledige boek. Die toegang loopt twaalf maanden vanaf de betaling en is
        persoonlijk: u mag ze niet doorgeven of delen buiten uw onderneming.
      </p>
      <p>
        Value Scan Compleet bestelt u online; dat kan voorlopig alleen voor ondernemingen met een Belgisch btw-nummer. U betaalt online via Mollie
        (€ 495 excl. btw, € 598,95 incl. 21% btw) of, als online betalen niet beschikbaar is, via overschrijving na ontvangst van de betaalgegevens.
        Uw persoonlijke toegang start zodra de betaling bevestigd is; de factuur ontvangt u afzonderlijk per e-mail. Value Scan Expert start met
        een kennismaking en wordt gefactureerd na aanvaarding van ons voorstel. Kiest u binnen twaalf maanden na de aankoop van Value Scan Compleet
        voor Value Scan Expert, dan wordt het bedrag van Compleet (€ 495 excl. btw) verrekend. Het gevalideerde rapport is een professioneel oordeel op basis
        van de stukken die u bezorgt; het is geen waardering, geen due diligence en geen juridisch of fiscaal advies.
      </p>
      <p>
        Voor een begeleidingstraject ontvangt u eerst een schriftelijk voorstel. De voorwaarden van dat voorstel gaan voor op deze gebruiksvoorwaarden.
      </p>

      <h2>6. Aansprakelijkheid</h2>
      <p>
        We doen ons best om de website juist en bereikbaar te houden, maar kunnen niet garanderen dat ze altijd foutloos of beschikbaar is. Beslissingen
        die u neemt op basis van de scan of het boek, neemt u op eigen verantwoordelijkheid. Laat uw situatie altijd beoordelen door een advocaat,
        fiscalist, notaris of bedrijfsrevisor.
      </p>

      <h2>7. Recht en geschillen</h2>
      <p>Op deze voorwaarden is het Belgische recht van toepassing. Bevoegd zijn de rechtbanken van het arrondissement West-Vlaanderen.</p>
    </section>
  );
}
