import { BEDRIJF } from "@/src/site/data";

export const metadata = { title: "Gebruiksvoorwaarden", alternates: { canonical: "/voorwaarden/" } };

export default function Voorwaarden() {
  return (
    <section className="mv-wrap mv-sectie mv-tekst">
      <span className="mv-note">Laatst bijgewerkt op 27 december 2026</span>
      <h1>Gebruiksvoorwaarden</h1>
      <p className="mv-lead">Deze voorwaarden gelden voor het gebruik van www.mastervalue.be, de gratis Self Value Scan en het boek De essentie.</p>

      <h2>1. Wie</h2>
      <p>De website wordt uitgebaat door {BEDRIJF.naam}, {BEDRIJF.adres}, {BEDRIJF.postcode}, ondernemingsnummer {BEDRIJF.kbo} (“MASTER VALUE”).</p>

      <h2>2. De gratis Self Value Scan</h2>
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

      <h2>5. Betalende diensten</h2>
      <p>
        Voor een validatiescan of een begeleidingstraject ontvangt u eerst een schriftelijk voorstel. De voorwaarden van dat voorstel gaan voor op deze
        gebruiksvoorwaarden. Prijzen op de website zijn exclusief btw.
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
