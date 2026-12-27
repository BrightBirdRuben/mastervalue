import { isBeheerder } from "@/src/lib/beheer-auth";
import { haalBestelling, bewaarBestelling } from "@/src/lib/opslag";
import { geefToegang } from "@/src/lib/toegang";
export const dynamic = "force-dynamic";
export async function POST(req, { params }) {
  if (!(await isBeheerder())) return Response.json({ fout: "Niet aangemeld" }, { status: 401 });
  const { nr } = await params;
  const { actie } = await req.json().catch(() => ({}));
  if (actie === "betaald") {
    const r = await geefToegang(nr, new URL(req.url).origin);
    return Response.json(r, { status: r.fout ? 404 : 200 });
  }
  if (actie === "geannuleerd" || actie === "open") {
    const b = await haalBestelling(nr);
    if (!b) return Response.json({ fout: "Niet gevonden" }, { status: 404 });
    b.status = actie;
    await bewaarBestelling(b);
    return Response.json({ ok: true });
  }
  return Response.json({ fout: "Onbekende actie" }, { status: 400 });
}
