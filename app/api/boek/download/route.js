// Levert de PDF alleen met een geldig downloadtoken. Het bestand staat buiten /public.
import { readFile } from "node:fs/promises";
import path from "node:path";
import { leesToken } from "@/src/lib/token";

export async function GET(req) {
  const d = leesToken(new URL(req.url).searchParams.get("d"), "dl");
  if (!d) return Response.redirect(new URL("/link-verlopen/", req.url), 303);
  const pdf = await readFile(path.join(process.cwd(), "private", "the-sellable-company-de-essentie.pdf"));
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="The Sellable Company - De essentie.pdf"',
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}
