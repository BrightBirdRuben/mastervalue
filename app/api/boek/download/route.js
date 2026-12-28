// Levert de PDF alleen met een geldig downloadtoken. Het bestand staat buiten /public.
import { stuurBestand } from "@/src/lib/download";
import { leesToken } from "@/src/lib/token";

export async function GET(req) {
  const d = leesToken(new URL(req.url).searchParams.get("d"), "dl");
  if (!d) return Response.redirect(new URL("/link-verlopen/", req.url), 303);
  return stuurBestand("the-sellable-company-de-essentie.pdf", "The Sellable Company - De essentie.pdf", "application/pdf");
}
