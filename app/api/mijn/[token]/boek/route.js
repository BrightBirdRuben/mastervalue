// Het boek voor klanten met een actieve toegang. De bestanden staan buiten /public.
import { readFile } from "node:fs/promises";
import path from "node:path";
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
  let pdf;
  try {
    pdf = await readFile(path.join(process.cwd(), "private", bestand));
  } catch {
    return new Response("Het volledige boek wordt binnenkort toegevoegd. U krijgt een mail zodra het klaarstaat.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
  return new Response(pdf, {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${naam}"`, "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" },
  });
}
