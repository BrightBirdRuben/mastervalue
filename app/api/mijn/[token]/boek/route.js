// Het boek voor klanten met een actieve toegang. De bestanden staan buiten /public.
import { stuurBestand } from "@/src/lib/download";
import { haalScan } from "@/src/lib/opslag";
import { magDossier, toegangActief } from "@/src/lib/klant";

const BESTANDEN = {
  volledig: ["the-sellable-company-volledig.pdf", "The Sellable Company.pdf"],
  essentie: ["the-sellable-company-de-essentie.pdf", "The Sellable Company - De essentie.pdf"],
};

export async function GET(req, { params }) {
  const { token } = await params;
  const scan = await haalScan(token);
  if (!(await magDossier(scan)) || !toegangActief(scan)) return Response.redirect(new URL("/mijn-value-scan/", req.url), 303);
  const versie = new URL(req.url).searchParams.get("versie") === "essentie" ? "essentie" : "volledig";
  const [bestand, naam] = BESTANDEN[versie];
  try {
    return await stuurBestand(bestand, naam, "application/pdf");
  } catch {
    return new Response("Het volledige boek wordt binnenkort toegevoegd. U krijgt een mail zodra het klaarstaat.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
