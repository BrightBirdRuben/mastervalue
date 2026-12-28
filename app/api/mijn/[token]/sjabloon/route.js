// Sjablonen voor klanten met een actieve toegang (IRL en dataroomstructuur). De bestanden staan buiten /public.
import { stuurBestand } from "@/src/lib/download";
import { haalScan } from "@/src/lib/opslag";
import { magDossier, toegangActief } from "@/src/lib/klant";

const SJABLONEN = {
  irl: ["irl.xlsx", "IRL Master Value.xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  dataroom: ["dataroom.zip", "Dataroom-structuur Master Value.zip", "application/zip"],
};

export async function GET(req, { params }) {
  const { token } = await params;
  const scan = await haalScan(token);
  if (!(await magDossier(scan)) || !toegangActief(scan)) return Response.redirect(new URL("/mijn-value-scan/", req.url), 303);
  const s = SJABLONEN[new URL(req.url).searchParams.get("bestand")];
  if (!s) return new Response("Onbekend sjabloon.", { status: 404 });
  try {
    return await stuurBestand(`sjablonen/${s[0]}`, s[1], s[2]);
  } catch {
    return new Response("Dit sjabloon is tijdelijk niet beschikbaar.", { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8" } });
  }
}
