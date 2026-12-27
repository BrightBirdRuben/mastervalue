const PAGINAS = ["", "methode/", "gratis-scan/", "scan/", "voorbeeldrapport/", "validatiescan/", "trajecten/", "the-sellable-company/", "over-ons/", "contact/", "privacy/", "cookies/", "voorwaarden/", "disclaimer/"];
export default function sitemap() {
  return PAGINAS.map((p) => ({ url: `https://www.mastervalue.be/${p}`, changeFrequency: "monthly", priority: p === "" ? 1 : p === "scan/" || p === "gratis-scan/" ? 0.9 : 0.6 }));
}
