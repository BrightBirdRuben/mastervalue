// Gedeelde gegevens voor de publieke website.

export const BEDRIJF = {
  naam: "RC2 BV",
  merk: "MASTER VALUE",
  adres: "Aimé Behaeghestraat 15",
  postcode: "8870 Kachtem",
  land: "België",
  kbo: "BE0469.155.841",
  email: "deruyck@masterma.be",
  telefoon: "+32 475 95 46 81",
  telefoonLink: "+32475954681",
};

export const FORMSPREE = "https://formspree.io/f/mdezybpg";

export const MASTER_MA = {
  site: "https://www.masterma.be",
  waarde: "https://www.masterma.be/waarde.html",
  bod: "https://www.masterma.be/overnamebod-ontvangen.html",
  continuiteit: "https://www.masterma.be/continuiteit.html",
};

export const NAV = [
  { href: "/methode/", tekst: "Methode" },
  { href: "/value-scan/", tekst: "Value Scan" },
  { href: "/trajecten/", tekst: "Begeleiding" },
  { href: "/the-sellable-company/", tekst: "Boek" },
  { href: "/over-ons/", tekst: "Over ons" },
  { href: "/contact/", tekst: "Contact" },
];

// De drie niveaus van de Value Scan. Prijzen excl. btw; de server rekent opnieuw (src/lib/producten.js).
export const NIVEAUS = [
  {
    id: "essentie", naam: "Essentie", volledig: "Value Scan Essentie", prijs: "Gratis", prijsSub: "",
    kort: "Een eerste beeld in twaalf minuten.",
    inhoud: [
      "24 van de 107 werkpunten: twee vragen per domein",
      "Score per pijler en per domein, met uw zwakste domein",
      "De knock-outs die een verkoop of financiering tegenhouden",
      "Drie prioriteiten en een uitgebreid rapport",
      "Het boek The Sellable Company — De essentie",
    ],
    knop: { href: "/scan/", tekst: "Start gratis" },
  },
  {
    id: "compleet", naam: "Compleet", volledig: "Value Scan Compleet", prijs: "€ 495", prijsSub: "excl. btw · eenmalig · één jaar toegang",
    kort: "De volledige scan, zelf in te vullen in uw eigen omgeving.",
    inhoud: [
      "Alle 107 werkpunten in twaalf domeinen",
      "Uw eigen dossier: invullen in meerdere keren, alles wordt bewaard",
      "Volledig rapport met kopertype en weging per domein",
      "Het volledige boek The Sellable Company",
      "Tools om uw werkpunten op te volgen, een jaar lang",
    ],
    knop: { href: "/bestellen/?pakket=compleet", tekst: "Bestel Compleet" },
  },
  {
    id: "expert", naam: "Expert", volledig: "Value Scan Expert", prijs: "€ 1.500", prijsSub: "excl. btw · na een kennismaking · € 495 van Compleet wordt binnen het jaar verrekend",
    kort: "Alles van Compleet, getoetst door een expert van MASTER VALUE.",
    inhoud: [
      "Alles van Value Scan Compleet",
      "Een expert toetst uw antwoorden aan uw cijfers en documenten",
      "Gesprek over de verschillen en uw prioriteiten",
      "Gevalideerd rapport, naast uw eigen inschatting",
      "Voorstel van aanpak: welke domeinen eerst, en welke begeleiding past",
    ],
    knop: { href: "/contact/?vraag=expert", tekst: "Plan een kennismaking" },
  },
];

export const PIJLERS = [
  { naam: "Aantrekkelijk", vraag: "Waarom zou een koper of een bank voor dit bedrijf kiezen, en blijft die reden bestaan zonder u?", domeinen: [1, 2, 3] },
  { naam: "Overdraagbaar", vraag: "Draait het bedrijf als u er een maand niet bent: beslissingen, mensen, processen en systemen?", domeinen: [4, 5, 6, 7] },
  { naam: "Voorspelbaar", vraag: "Kloppen de winst en de cash, komen ze terug, en kan een bank of koper erop rekenen?", domeinen: [8, 9, 10] },
  { naam: "Controleerbaar", vraag: "Kan een koper alles nagaan, en weet u welke verrassingen er nog liggen?", domeinen: [11, 12] },
];

export const DOMEINEN = [
  { nr: 1, naam: "Marktpositie, merk en groeiverhaal", pijler: "Aantrekkelijk", werkpunten: 8, vraag: "Waarom zou ik dit bedrijf kopen en niet een concurrent, en blijft die reden bestaan als de eigenaar vertrekt?", oefening: "Schrijf in drie zinnen waarom klanten voor u kiezen. Vraag daarna drie klanten hetzelfde. Hoeveel van uw redenen noemen zij?" },
  { nr: 2, naam: "Vakkennis en onderscheidend aanbod", pijler: "Aantrekkelijk", werkpunten: 7, vraag: "Wat maakt dit bedrijf moeilijk te kopiëren, is dat van het bedrijf, en blijft het na de verkoop bestaan?", oefening: "Noem de drie dingen die alleen uw bedrijf zo goed kan. Staat bij elk ervan beschreven hoe het gebeurt, of zit het in één hoofd?" },
  { nr: 3, naam: "Klanten en omzetkwaliteit", pijler: "Aantrekkelijk", werkpunten: 9, vraag: "Wat als uw grootste klant vertrekt, en blijft de omzet bestaan als u er niet meer bent?", oefening: "Neem de tien grootste klanten van vorig jaar. Welk deel van hun omzet ligt vandaag al vast in een contract of raamafspraak?" },
  { nr: 4, naam: "Eigenaarsafhankelijkheid", pijler: "Overdraagbaar", werkpunten: 8, vraag: "Als u morgen vertrekt, vertrekt de winst dan mee?", oefening: "Noteer zeven dagen lang telkens wanneer iemand op uw akkoord wacht. Welke van die beslissingen kan iemand anders nemen, binnen duidelijke grenzen?" },
  { nr: 5, naam: "Organisatie en mensen", pijler: "Overdraagbaar", werkpunten: 10, vraag: "Wie leidt dit bedrijf na de closing, en blijven de mensen die het verschil maken?", oefening: "Wie zou het bedrijf drie maanden leiden als u uitvalt? Weet die persoon dat, en heeft hij de bevoegdheden om het te doen?" },
  { nr: 6, naam: "Operations en leveranciers", pijler: "Overdraagbaar", werkpunten: 9, vraag: "Hoe gebeurt het werk hier, en hangt het af van één persoon of één leverancier?", oefening: "Volg één gewone order van offerte tot betaling. Bij welke stap moet één bepaalde persoon er zijn om verder te kunnen?" },
  { nr: 7, naam: "Systemen, data en technologie", pijler: "Overdraagbaar", werkpunten: 9, vraag: "Draaien de systemen zonder u, zijn ze veilig, en wat moet ik nog investeren?", oefening: "Op wiens naam staan de domeinnaam, de e-mailomgeving en de beheerrechten van uw belangrijkste software?" },
  { nr: 8, naam: "Winstkwaliteit en rapportering", pijler: "Voorspelbaar", werkpunten: 9, vraag: "Ik geloof uw EBITDA niet. Bewijs me dat ze klopt en dat ze terugkomt.", oefening: "Hoeveel werkdagen na het einde van de maand kent u uw resultaat? En kunt u uitleggen waarom het verschilt van vorig jaar?" },
  { nr: 9, naam: "Balans, cash en financierbaarheid", pijler: "Voorspelbaar", werkpunten: 10, vraag: "Hoeveel cash zit er echt in, wat erf ik aan verplichtingen, en kan ik dit financieren?", oefening: "Leg uw winst van vorig jaar naast de toename van uw cash. Waar zit het verschil: voorraad, klanten, investeringen of aflossingen?" },
  { nr: 10, naam: "Activa en investeringen", pijler: "Voorspelbaar", werkpunten: 7, vraag: "Welke investeringen erf ik, wat is eigenlijk van het bedrijf, en hoeveel moet ik de eerste jaren bijleggen?", oefening: "Welke machines of installaties moeten de komende vijf jaar vervangen worden, en wat kost dat?" },
  { nr: 11, naam: "Juridisch, fiscaal en compliance", pijler: "Controleerbaar", werkpunten: 11, vraag: "Welke verrassingen liggen er nog, en wie draagt ze na de closing?", oefening: "Mag uw grootste klant het contract opzeggen als uw bedrijf van eigenaar verandert? Weet u het zeker?" },
  { nr: 12, naam: "Structuur en transactiegereedheid", pijler: "Controleerbaar", werkpunten: 10, vraag: "Wat koop ik precies, waarom zou ik het kopen, en kan ik dat allemaal controleren?", oefening: "Teken uw vennootschappen op één blad. Welke activa, contracten en mensen zitten waar, en wat hoort bij een verkoop?" },
];

export const FORMULES = [
  { naam: "Basis", prijs: "€ 1.500", domeinen: 4, voor: "Een bedrijf met een stevige basis dat gericht aan zijn zwakste domeinen werkt." },
  { naam: "Plus", prijs: "€ 2.750", domeinen: 6, voor: "Werk in meerdere domeinen, of een knock-out die eerst opgelost moet worden." },
  { naam: "Intensief", prijs: "€ 3.750", domeinen: 8, voor: "Weinig tijd tot de overdracht of de financiering, of veel open knock-outs." },
];
